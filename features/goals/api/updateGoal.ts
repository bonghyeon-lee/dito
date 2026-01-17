"use server";

import { db } from "@/shared/api/db";
import { goals } from "@/shared/api/db/schema";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

interface UpdateGoalData {
    title?: string;
    description?: string;
    endDate?: string | null;
    noteContent?: string;
}

export async function updateGoal(goalId: number, data: UpdateGoalData) {
    try {
        await db.update(goals)
            .set(data)
            .where(eq(goals.id, goalId));

        revalidatePath("/goals");
        revalidatePath("/");
        return { success: true };
    } catch (error) {
        console.error("Update Goal Error:", error);
        return { success: false, error: "Failed to update goal" };
    }
}
