"use server";

import { db, user, userPersonas } from "@/shared/api/db";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export async function completeOnboarding(userId: string, persona: any) {
    console.log("Server Action: completeOnboarding called");
    console.log("UserID:", userId);

    try {
        // 1. Deactivate all existing personas for this user (optional, or just rely on activePersonaId on user)
        // With the new schema, multiple can be 'isActive', but user.activePersonaId points to the current one.
        // Let's stick to the checklist plan: insert new and update user.activePersonaId.

        // 2. Insert new Persona
        const [newPersona] = await db.insert(userPersonas)
            .values({
                userId,
                traits: persona.traits,
                summary: persona.description, // using description as summary
                name: persona.title || "New Persona", // Default name
                isActive: true
            })
            .returning();

        // 3. Update User's activePersonaId and lastOnboardedAt
        const result = await db.update(user)
            .set({
                lastOnboardedAt: new Date(),
                activePersonaId: newPersona.id,
            })
            .where(eq(user.id, userId))
            .returning();

        console.log("DB Update Result:", result);

        revalidatePath("/");
        revalidatePath("/settings/profile");

        return { success: true, personaId: newPersona.id };
    } catch (error) {
        console.error("Failed to complete onboarding:", error);
        return { success: false, error: "Database update failed" };
    }
}
