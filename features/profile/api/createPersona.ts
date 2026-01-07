"use server";

import { db, userPersonas } from "@/shared/api/db";
import { revalidatePath } from "next/cache";

export async function createPersona(userId: string, data: { name: string; traits: any; summary: string }) {
    try {
        const [newPersona] = await db.insert(userPersonas)
            .values({
                userId,
                name: data.name,
                traits: data.traits,
                summary: data.summary,
                isActive: false // Default to false, activation is separate if needed, or controlled by caller? 
                // Plan said: "Save new persona on goal creation or immediately to get an ID"
                // Let's default false, but maybe we want to return it so UI can select it.
            })
            .returning();

        revalidatePath("/settings/profile");

        return { success: true, personaId: newPersona.id, persona: newPersona };
    } catch (error) {
        console.error("Failed to create persona:", error);
        return { success: false, error: "Failed to create persona" };
    }
}
