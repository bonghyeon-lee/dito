"use server";

import { db, userPersonas, goals } from "@/shared/api/db";
import { revalidatePath } from "next/cache";
import { eq, and } from "drizzle-orm";

export async function deletePersona(userId: string, personaId: number) {
    try {
        // Check for active goals linked to this persona
        const linkedGoals = await db.select({ id: goals.id }).from(goals).where(eq(goals.userPersonaId, personaId)).limit(1);

        if (linkedGoals.length > 0) {
            return {
                success: false,
                error: "이 페르소나와 연결된 목표가 있어 삭제할 수 없습니다. 목표를 먼저 정리해주세요."
            };
        }

        await db.delete(userPersonas)
            .where(and(
                eq(userPersonas.id, personaId),
                eq(userPersonas.userId, userId)
            ));

        revalidatePath("/settings/profile");
        return { success: true };
    } catch (error) {
        console.error("Failed to delete persona:", error);
        return { success: false, error: "페르소나 삭제 중 오류가 발생했습니다." };
    }
}
