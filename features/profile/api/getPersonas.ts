"use server";

import { db, user, userPersonas } from "@/shared/api/db";
import { eq } from "drizzle-orm";

export async function getPersonas(userId: string) {
    try {
        const personas = await db.query.userPersonas.findMany({
            where: eq(userPersonas.userId, userId),
            orderBy: (personas, { desc }) => [desc(personas.createdAt)],
        });

        // Also fetch the user's active persona ID
        const userData = await db.query.user.findFirst({
            where: eq(user.id, userId),
            columns: {
                activePersonaId: true,
            },
        });

        return {
            success: true,
            personas,
            activePersonaId: userData?.activePersonaId || null
        };
    } catch (error) {
        console.error("Failed to fetch personas:", error);
        return { success: false, error: "Failed to fetch personas" };
    }
}
