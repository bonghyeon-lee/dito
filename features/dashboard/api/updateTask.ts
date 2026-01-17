"use server";

import { db } from "@/shared/api/db";
import { tasks } from "@/shared/api/db/schema";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

interface UpdateTaskData {
    title?: string;
    dueDate?: string | null;
}

export async function updateTask(taskId: number, data: UpdateTaskData) {
    try {
        await db.update(tasks)
            .set({
                ...data,
                // If dueDate is passed as null explicitly, it handles clearing.
                // If undefined, it's ignored by spread in set? No, we should be explicit.
                ...(data.dueDate !== undefined ? { dueDate: data.dueDate } : {})
            })
            .where(eq(tasks.id, taskId));

        revalidatePath("/goals");
        revalidatePath("/"); // Update dashboard if needed
        return { success: true };
    } catch (error) {
        console.error("Update Task Error:", error);
        return { success: false, error: "Failed to update task" };
    }
}
