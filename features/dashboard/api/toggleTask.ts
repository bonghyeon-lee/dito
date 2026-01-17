"use server";

import { db } from "@/shared/api/db";
import { taskHistory, user, tasks } from "@/shared/api/db/schema";
import { revalidatePath } from "next/cache";
import { eq, and, sql } from "drizzle-orm";

export async function toggleTask(taskId: number, userId: string, isRoutine: boolean) {
    const todayStr = new Date().toISOString().split('T')[0];
    const XP_REWARD = isRoutine ? 10 : 50;

    try {
        // 1. Transaction to ensure consistency
        await db.transaction(async (tx) => {
            // Check existing record
            const existingRecord = await tx.query.taskHistory.findFirst({
                where: and(
                    eq(taskHistory.taskId, taskId),
                    eq(taskHistory.userId, userId),
                    isRoutine ? eq(taskHistory.completionDate, todayStr) : undefined
                )
            });

            let xpChange = 0;

            if (existingRecord) {
                // DELETE (Uncheck) -> Subtract XP
                await tx.delete(taskHistory).where(eq(taskHistory.id, existingRecord.id));
                xpChange = -XP_REWARD;
            } else {
                // INSERT (Check) -> Add XP
                await tx.insert(taskHistory).values({
                    taskId,
                    userId,
                    completionDate: todayStr,
                    isCompleted: true
                });
                xpChange = XP_REWARD;
            }

            // Update User XP & Level
            // Fetch current user data
            const currentUser = await tx.query.user.findFirst({
                where: eq(user.id, userId)
            });

            if (currentUser) {
                const newXp = Math.max(0, (currentUser.xp || 0) + xpChange);
                const newLevel = Math.floor(newXp / 100) + 1;

                await tx.update(user)
                    .set({ xp: newXp, level: newLevel })
                    .where(eq(user.id, userId));
            }
        });

        revalidatePath("/");
        revalidatePath(`/goals`); // If details page uses this
        return { success: true };
    } catch (error) {
        console.error("Toggle Task Error:", error);
        return { success: false, error: "Failed to update task" };
    }
}
