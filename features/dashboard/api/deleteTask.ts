"use server";

import { db } from "@/shared/api/db";
import { tasks, taskHistory, activityLogs } from "@/shared/api/db/schema";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export async function deleteTask(taskId: number) {
    try {
        // We need to handle references first: taskHistory and activityLogs
        // Since we don't have CASCADE DELETE in definitions explicitly shown (usually managed by DB),
        // we should manually clean up or wrap in transaction if strict FKs are enforced without cascade.
        // Assuming standard behavior, let's try strict deletion in order.

        await db.transaction(async (tx) => {
            // 1. Delete history
            await tx.delete(taskHistory).where(eq(taskHistory.taskId, taskId));

            // 2. Delete logs (optional: might want to keep isolated logs? But they reference taskId)
            // If logs are critical, maybe just set taskId to null? 
            // For now, let's delete to keep clean.
            await tx.delete(activityLogs).where(eq(activityLogs.taskId, taskId));

            // 3. Delete the task
            await tx.delete(tasks).where(eq(tasks.id, taskId));
        });

        revalidatePath("/goals");
        return { success: true };
    } catch (error) {
        console.error("Delete Task Error:", error);
        return { success: false, error: "Failed to delete task" };
    }
}
