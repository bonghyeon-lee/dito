"use server";

import { db, user } from "@/shared/api/db";
import { eq } from "drizzle-orm";
import { auth } from "@/shared/lib/auth";
import { headers } from "next/headers";

export async function updateProfile(data: { nickname?: string; avatarUrl?: string }) {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session) {
        throw new Error("Unauthorized");
    }

    const userId = session.user.id;

    try {
        await db
            .update(user)
            .set({
                nickname: data.nickname,
                avatarUrl: data.avatarUrl,
                updatedAt: new Date(),
            })
            .where(eq(user.id, userId));

        return { success: true };
    } catch (error) {
        console.error("Failed to update profile:", error);
        return { success: false, error: "Failed to update profile" };
    }
}
