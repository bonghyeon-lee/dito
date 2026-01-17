"use server";

import { db } from "@/shared/api/db";
import { goals, tasks, taskHistory, activityLogs, aiFeedback, chatSessions } from "@/shared/api/db/schema";
import { eq, inArray } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function deleteGoal(goalId: number, userId: string) {
    if (!userId) return { success: false, error: "Unauthorized" };

    try {
        await db.transaction(async (tx) => {
            // 1. Get all Task IDs for this goal to delete linked history/logs
            const goalTasks = await tx.select({ id: tasks.id }).from(tasks).where(eq(tasks.goalId, goalId));
            const taskIds = goalTasks.map(t => t.id);

            // 2. Get all Activity Log IDs to delete linked AI Feedback
            const goalLogs = await tx.select({ id: activityLogs.id }).from(activityLogs).where(eq(activityLogs.goalId, goalId));
            const logIds = goalLogs.map(l => l.id);

            // 3. Delete AI Feedback
            // (Linked to Activity Logs)
            if (logIds.length > 0) {
                await tx.delete(aiFeedback).where(inArray(aiFeedback.activityLogId, logIds));
            }

            // 4. Delete Activity Logs
            // (Linked to Goal directly, and also Tasks)
            await tx.delete(activityLogs).where(eq(activityLogs.goalId, goalId));

            // 5. Delete Task History
            // (Linked to Tasks)
            if (taskIds.length > 0) {
                await tx.delete(taskHistory).where(inArray(taskHistory.taskId, taskIds));
            }

            // 6. Delete Tasks
            await tx.delete(tasks).where(eq(tasks.goalId, goalId));

            // 7. Delete Chat Sessions
            await tx.delete(chatSessions).where(eq(chatSessions.goalId, goalId));

            // 8. Delete Goal
            await tx.delete(goals).where(eq(goals.id, goalId));
        });

        revalidatePath("/");
        return { success: true };
    } catch (error) {
        console.error("Failed to delete goal:", error);
        return { success: false, error: "Failed to delete goal" };
    }
}
