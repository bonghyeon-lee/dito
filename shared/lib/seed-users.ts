"use server";

import { db } from "../api/db";
import { coachPresets } from "../api/db/schema";
import { PROMPTS } from "../config/prompts";

export async function seedCoachPresets() {
    try {
        const presets = [
            {
                id: "coach_sparta",
                name: "스파르타 교관",
                description: "변명은 통하지 않습니다. 오직 결과로 증명하세요.",
                tonePrompt: PROMPTS.COACH_PERSONAS.SPARTA,
                avatarImageUrl: "https://api.dicebear.com/7.x/miniavs/svg?seed=sparta&backgroundColor=b6e3f4"
            },
            {
                id: "coach_supportive",
                name: "따뜻한 멘토",
                description: "천천히 가도 괜찮아요. 중요한 건 멈추지 않는 마음입니다.",
                tonePrompt: PROMPTS.COACH_PERSONAS.SUPPORTIVE,
                avatarImageUrl: "https://api.dicebear.com/7.x/miniavs/svg?seed=supportive&backgroundColor=c0eb75"
            }
        ];

        console.log("Seeding coach presets...");

        // Upsert presets
        for (const preset of presets) {
            await db.insert(coachPresets)
                .values(preset)
                .onConflictDoUpdate({
                    target: coachPresets.id,
                    set: preset
                });
        }

        console.log("Coach presets seeded successfully.");
        return { success: true };
    } catch (error) {
        console.error("Failed to seed coach presets:", error);
        return { success: false, error: "Failed to seed coach presets" };
    }
}
