"use server";

import { db } from "@/shared/api/db";
import { taskHistory } from "@/shared/api/db/schema";
import { revalidatePath } from "next/cache";
import { eq, and } from "drizzle-orm";

export async function toggleTask(taskId: number, userId: string, isRoutine: boolean) {
    const todayStr = new Date().toISOString().split('T')[0];

    try {
        // Check if existing record exists
        const existingRecord = await db.query.taskHistory.findFirst({
            where: and(
                eq(taskHistory.taskId, taskId),
                eq(taskHistory.userId, userId),
                // For Routines, we check date. For Milestones, we check existence (or date doesn't matter much if only one record allowed)
                isRoutine ? eq(taskHistory.completionDate, todayStr) : undefined
            )
        });

        if (existingRecord) {
            // If exists, toggle it (or delete it to uncheck?)
            // If we simply delete rows for "uncheck":
            await db.delete(taskHistory).where(eq(taskHistory.id, existingRecord.id));
        } else {
            // If not exists, insert it
            await db.insert(taskHistory).values({
                taskId,
                userId,
                completionDate: todayStr,
                isCompleted: true
            });
        }

        revalidatePath("/");
        return { success: true };
    } catch (error) {
        console.error("Toggle Task Error:", error);
        return { success: false, error: "Failed to update task" };
    }
}
