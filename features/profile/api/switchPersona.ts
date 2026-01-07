"use server";

import { db, user } from "@/shared/api/db";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export async function switchPersona(userId: string, personaId: number) {
    try {
        await db.update(user)
            .set({ activePersonaId: personaId })
            .where(eq(user.id, userId));

        revalidatePath("/settings/profile");
        revalidatePath("/"); // Update anywhere persona is used

        return { success: true };
    } catch (error) {
        console.error("Failed to switch persona:", error);
        return { success: false, error: "Failed to switch persona" };
    }
}
