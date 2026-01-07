"use server";

import { db } from "./db";
import { activityLogs } from "./db/schema";
import { desc, eq } from "drizzle-orm";

export type ActivityLogData = {
    userId: string;
    goalId: number;
    taskId?: number;
    content: string;
    imageUrl?: string;
    sentiment?: string;
};

export async function logActivity(data: ActivityLogData) {
    try {
        await db.insert(activityLogs).values({
            userId: data.userId,
            goalId: data.goalId,
            taskId: data.taskId,
            content: data.content,
            imageUrl: data.imageUrl,
            sentiment: data.sentiment,
        });
        return { success: true };
    } catch (error) {
        console.error("Failed to log activity:", error);
        return { success: false, error: "Failed to log activity" };
    }
}

export async function getRecentActivities(userId: string, limit: number = 20) {
    try {
        const logs = await db
            .select()
            .from(activityLogs)
            .where(eq(activityLogs.userId, userId))
            .orderBy(desc(activityLogs.createdAt))
            .limit(limit);

        return { success: true, data: logs };
    } catch (error) {
        console.error("Failed to fetch activity logs:", error);
        return { success: false, error: "Failed to fetch activity logs" };
    }
}
