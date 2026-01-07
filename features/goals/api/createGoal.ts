"use server";

import { db } from "@/shared/api/db";
import { goals, tasks, userPersonas, coachPresets } from "@/shared/api/db/schema";
import { revalidatePath } from "next/cache";
import { eq, and } from "drizzle-orm";

export async function createGoal(
    userId: string,
    goalData: { title: string; description?: string; coachId: string },
    personaData: import("@/shared/model/types").Persona | { traits: import("@/shared/model/types").PersonaTraits, description: string }, // Accept full Persona or partial data
    roadmap: {
        milestones: { title: string; deadline: string }[],
        routines: { title: string; frequency: string }[]
    }
) {
    console.log("createGoal Action Started", { userId, goalData });

    try {
        await db.transaction(async (tx) => {
            // 1. Ensure Coach Preset Exists (Upsert-like logic or just ignore if exists)
            // Ideally this should be seeded, but for robustness we'll ensure it here
            const existingCoach = await tx.query.coachPresets.findFirst({
                where: eq(coachPresets.id, goalData.coachId)
            });

            if (!existingCoach) {
                // Insert a placeholder if not exists to satisfy FK
                await tx.insert(coachPresets).values({
                    id: goalData.coachId,
                    name: "AI Coach", // Fallback name
                    tonePrompt: "Default",
                });
            }

            // 2. Prepare Persona Data
            // If it has an ID, we use it for reference but also snapshot the data.
            // If no ID (Instant), we just snapshot.

            const personaId = (personaData as any).id || null; // existing ID or null
            let userPersonaId = null;

            if (personaId) {
                // Verify ownership if needed, or just trust for now since it comes from client state that was loaded from DB
                // but checking DB is safer.
                const existing = await tx.query.userPersonas.findFirst({
                    where: and(eq(userPersonas.id, personaId), eq(userPersonas.userId, userId))
                });
                if (existing) {
                    userPersonaId = existing.id;
                }
            }

            // Construct Snapshot
            const personaSnapshot = {
                name: (personaData as any).name || "Unknown",
                traits: personaData.traits,
                summary: personaData.description, // 'description' form UI maps to 'summary' usually, or description
                description: personaData.description
            };

            // 3. Create Goal
            const [newGoal] = await tx.insert(goals).values({
                userId: userId,
                userPersonaId: userPersonaId, // Nullable now
                personaSnapshot: personaSnapshot, // New JSONB column
                coachPresetId: goalData.coachId,
                title: goalData.title,
                description: goalData.description,
                status: "ACTIVE",
                startDate: new Date().toISOString(),
            }).returning({ id: goals.id });

            // 4. Create Tasks (Milestones)
            if (roadmap.milestones.length > 0) {
                await tx.insert(tasks).values(
                    roadmap.milestones.map((m, index) => ({
                        goalId: newGoal.id,
                        title: m.title,
                        type: "MILESTONE",
                        dueDate: null, // Logic to parse relative deadline is complex, leaving null or string for now? Schema says 'date'.
                        // Note: The schema 'dueDate' is a 'date' type. 'm.deadline' is a string like "1 week". 
                        // For MVP, we'll leave dueDate null or we need a helper to parse it. 
                        // Let's just store it in title or description if schema allowed, but schema is strict.
                        // We will skip actual date calculation for now to avoid complexity or set NULL.
                        orderIndex: index
                    }))
                );
            }

            // 5. Create Tasks (Routines)
            if (roadmap.routines.length > 0) {
                await tx.insert(tasks).values(
                    roadmap.routines.map((r, index) => ({
                        goalId: newGoal.id,
                        title: r.title,
                        type: "ROUTINE",
                        frequency: { value: r.frequency }, // Store frequency string in jsonb
                        orderIndex: index
                    }))
                );
            }
        });

        revalidatePath("/");
        return { success: true };
    } catch (error) {
        console.error("Failed to create goal:", error);
        return { success: false, error: "Failed to create goal" };
    }
}
