"use server";

import { db } from "@/shared/api/db";
import { dailyBriefings, goals, taskHistory, userPersonas, user, activityLogs } from "@/shared/api/db/schema";
import { and, eq, gte } from "drizzle-orm";
import { google } from "@ai-sdk/google";
import { generateObject } from "ai";
import { z } from "zod";

export async function generateDailyBriefing(userId: string) {
    const today = new Date().toISOString().split('T')[0];

    // 1. Check Cache
    const existing = await db.query.dailyBriefings.findFirst({
        where: and(
            eq(dailyBriefings.userId, userId),
            eq(dailyBriefings.date, today)
        )
    });

    if (existing) {
        return {
            content: existing.content,
            quote: existing.quote as { text: string; author: string }
        };
    }

    // 2. Fetch Context Data
    const [userData, activeGoal, yesterdayHistory, yesterdayLogs] = await Promise.all([
        db.query.user.findFirst({
            where: eq(user.id, userId),
            with: { personas: { where: eq(userPersonas.isActive, true) } }
        }),
        db.query.goals.findFirst({
            where: and(eq(goals.userId, userId), eq(goals.status, "ACTIVE"))
        }),
        // Fetch tasks completed in the last 24 hours or yesterday
        db.select().from(taskHistory).where(
            and(
                eq(taskHistory.userId, userId),
                eq(taskHistory.isCompleted, true),
                gte(taskHistory.completionDate, new Date(Date.now() - 86400000).toISOString())
            )
        ),
        // Fetch activity logs from the last 24 hours
        db.select().from(activityLogs).where(
            and(
                eq(activityLogs.userId, userId),
                gte(activityLogs.createdAt, new Date(Date.now() - 86400000))
            )
        )
    ]);

    const nickname = userData?.nickname || userData?.name || "User";
    const persona = userData?.personas?.[0]?.traits || {};
    const goalTitle = activeGoal?.title || "finding a new goal";

    const logsSummary = yesterdayLogs.map(l => `- ${l.content} (Sentiment: ${l.sentiment || 'N/A'})`).join('\n');
    const recentAchievements = `Completed ${yesterdayHistory.length} tasks recently.`;

    // 3. Generate with AI
    const systemPrompt = `
    You are the user's AI Life Coach.
    User Name: ${nickname}
    User Persona Traits: ${JSON.stringify(persona)}
    Current Goal: ${goalTitle}
    Recent Achievements: ${recentAchievements}
    Recent Logs (User's Reflections):
    ${logsSummary}
    
    Mission: Write a short, personalized daily briefing for the user.
    - Tone: Matches the user's persona (if known) or generally encouraging, professional yet warm.
    - Structure: A warm greeting, a comment on their goal or recent effort, and a motivating thought for today.
    - Length: Keep the content under 150 characters (Korean).
    - Also provide a relevant quote.
    `;

    try {
        const { object } = await generateObject({
            model: google("gemini-2.0-flash"),
            schema: z.object({
                content: z.string().describe("The daily briefing message (max 150 chars, Korean)"),
                quote: z.object({
                    text: z.string(),
                    author: z.string()
                })
            }),
            prompt: systemPrompt
        });

        // 4. Save to DB
        await db.insert(dailyBriefings).values({
            userId,
            date: today,
            content: object.content,
            quote: object.quote
        });

        return object;

    } catch (error) {
        console.error("Failed to generate daily briefing:", error);
        // Fallback
        return {
            content: "오늘도 당신의 목표를 향해 한 걸음 더 나아가세요!",
            quote: { text: "시작이 반이다.", author: "속담" }
        };
    }
}
