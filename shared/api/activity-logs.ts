"use server";

import { db } from "./db";
import { activityLogs, taskHistory, user, aiFeedback } from "./db/schema";
import { desc, eq, and, sql } from "drizzle-orm";

export type ActivityLogData = {
    userId: string;
    goalId: number;
    taskId?: number;
    content: string;
    imageUrl?: string;
    sentiment?: string;
    durationMinutes?: number;
};


export async function logActivity(data: ActivityLogData) {
    let newLogId = 0;

    try {
        await db.transaction(async (tx) => {
            // 1. Create Activity Log
            const [insertedLog] = await tx.insert(activityLogs).values({
                userId: data.userId,
                goalId: data.goalId,
                taskId: data.taskId,
                content: data.content,
                imageUrl: data.imageUrl,
                sentiment: data.sentiment,
                durationMinutes: data.durationMinutes,
            }).returning({ id: activityLogs.id });

            newLogId = insertedLog.id;

            // 2. If Task ID exists, mark as completed (create history)
            if (data.taskId) {
                const todayStr = new Date().toISOString().split('T')[0];
                const existing = await tx.query.taskHistory.findFirst({
                    where: and(
                        eq(taskHistory.taskId, data.taskId),
                        eq(taskHistory.userId, data.userId),
                        eq(taskHistory.completionDate, todayStr)
                    )
                });

                if (!existing) {
                    await tx.insert(taskHistory).values({
                        userId: data.userId,
                        taskId: data.taskId,
                        isCompleted: true,
                        completionDate: todayStr,
                    });
                }
            }

            // 3. Grant XP for Image Log (Bonus +5 XP)
            if (data.imageUrl) {
                const BONUS_XP = 5;
                // Fetch current user data to update XP
                const currentUser = await tx.query.user.findFirst({
                    where: eq(user.id, data.userId)
                });

                if (currentUser) {
                    const newXp = (currentUser.xp || 0) + BONUS_XP;
                    // Formula: Level = floor(XP / 100) + 1 (Simple)
                    // Or keep existing level logic if complex.
                    const newLevel = Math.floor(newXp / 100) + 1;

                    await tx.update(user)
                        .set({ xp: newXp, level: newLevel })
                        .where(eq(user.id, data.userId));
                }
            }
        });

        return { success: true, logId: newLogId };
    } catch (error) {
        console.error("Failed to log activity:", error);
        return { success: false, error: "Failed to log activity" };
    }
}


export async function getRecentActivities(userId: string, limit: number = 20) {
    try {
        const logs = await db.query.activityLogs.findMany({
            where: eq(activityLogs.userId, userId),
            orderBy: desc(activityLogs.createdAt),
            limit: limit,
            with: {
                aiFeedback: true,
            }
        });

        return { success: true, data: logs };
    } catch (error) {
        console.error("Failed to fetch activity logs:", error);
        return { success: false, error: "Failed to fetch activity logs" };
    }
}

export async function getGoalActivities(goalId: number, limit: number = 20) {
    try {
        const logs = await db.query.activityLogs.findMany({
            where: eq(activityLogs.goalId, goalId),
            orderBy: desc(activityLogs.createdAt),
            limit: limit,
            with: {
                aiFeedback: true,
            }
        });

        return { success: true, data: logs };
    } catch (error) {
        console.error("Failed to fetch goal activity logs:", error);
        return { success: false, error: "Failed to fetch goal activity logs" };
    }
}

export async function saveAiFeedback(data: { activityLogId: number, goalId: number, coachId: string, content: string }) {
    try {
        await db.insert(aiFeedback).values({
            activityLogId: data.activityLogId,
            goalId: data.goalId,
            coachId: data.coachId,
            content: data.content,
        });
        return { success: true };
    } catch (error) {
        console.error("Failed to save AI feedback:", error);
        return { success: false, error: "Failed to save AI feedback" };
    }
}


