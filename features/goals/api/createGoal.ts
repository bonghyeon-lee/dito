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
        milestones: { title: string; deadline: string; tasks?: { title: string }[] }[],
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
                // We need to insert milestones one by one to get their IDs for sub-tasks
                for (let i = 0; i < roadmap.milestones.length; i++) {
                    const m = roadmap.milestones[i];

                    const [milestoneTask] = await tx.insert(tasks).values({
                        goalId: newGoal.id,
                        title: m.title,
                        type: "MILESTONE",
                        dueDate: null,
                        orderIndex: i
                    }).returning({ id: tasks.id });

                    // Insert Sub-tasks
                    if (m.tasks && m.tasks.length > 0) {
                        await tx.insert(tasks).values(
                            m.tasks.map((t, tIndex) => ({
                                goalId: newGoal.id,
                                title: t.title,
                                type: "TASK",
                                parentId: milestoneTask.id,
                                orderIndex: tIndex
                            }))
                        );
                    }
                }
            }

            // 5. Create Tasks (Routines)
            if (roadmap.routines.length > 0) {
                for (let i = 0; i < roadmap.routines.length; i++) {
                    const r = roadmap.routines[i];

                    // Create Parent Routine Task
                    const [routineTask] = await tx.insert(tasks).values({
                        goalId: newGoal.id,
                        title: r.title,
                        type: "ROUTINE",
                        frequency: { value: r.frequency },
                        orderIndex: 100 + i // Offset to appear after milestones
                    }).returning({ id: tasks.id });

                    // Auto-generate 14 days of sub-tasks (2 weeks)
                    const subTasks = Array.from({ length: 14 }).map((_, day) => ({
                        goalId: newGoal.id,
                        title: `${r.title} (Day ${day + 1})`,
                        type: "TASK",
                        parentId: routineTask.id,
                        orderIndex: day
                    }));

                    await tx.insert(tasks).values(subTasks);
                }
            }
        });

        revalidatePath("/");
        return { success: true };
    } catch (error) {
        console.error("Failed to create goal:", error);
        return { success: false, error: "Failed to create goal" };
    }
}
