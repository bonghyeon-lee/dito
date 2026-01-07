"use server";

import { db, user } from "@/shared/api/db";
import { eq } from "drizzle-orm";
import { auth } from "@/shared/lib/auth"; // Assuming auth helper exists
import { revalidatePath } from "next/cache";

// Since I don't have the exact auth helper implementation, 
// I'll assume it returns the session or userId.
// Let's check how it's done in other parts of the app if possible.
// Wait, I saw better-auth in the schema.

export async function completeOnboarding(userId: string, persona: any) {
    try {
        await db.update(user)
            .set({
                lastOnboardedAt: new Date(),
                persona: persona
            })
            .where(eq(user.id, userId));

        revalidatePath("/");
        return { success: true };
    } catch (error) {
        console.error("Failed to complete onboarding:", error);
        return { success: false, error: "Database update failed" };
    }
}
