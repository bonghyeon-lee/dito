import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { generateObject } from "ai";
import { z } from "zod";

const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY;
const google = createGoogleGenerativeAI({
    apiKey: apiKey,
});

// Define the schema for the roadmap
const RoadmapSchema = z.object({
    vision: z.string().describe("Refined, inspiring version of the user's goal (Korean)"),
    milestones: z.array(z.object({
        title: z.string().describe("Major milestone title"),
        deadline: z.string().describe("Suggested relative deadline (e.g., '1 week', '1 month')"),
        tasks: z.array(z.object({
            title: z.string().describe("Specific actionable step to achieve this milestone"),
        })).describe("3-5 specific tasks for this milestone"),
    })).describe("3-5 key milestones to achieve the goal"),
    routines: z.array(z.object({
        title: z.string().describe("Daily or weekly recurring habit"),
        frequency: z.string().describe("e.g., 'Daily', 'Mon/Wed/Fri'"),
    })).describe("1-3 habits to build consistency"),
    coach_comment: z.string().describe("A short, encouraging comment from the coach explaining this plan (Korean)"),
});

export const maxDuration = 60;

export async function POST(req: Request) {
    try {
        const { goal_title, goal_description, user_persona, coach_style } = await req.json();

        // Construct a rich prompt based on persona and coach style
        const systemPrompt = `You are Dito, an expert AI Coach.
        
        User Persona: ${JSON.stringify(user_persona)}
        Coach Style: ${coach_style} (e.g., 'sparring' = tough/direct, 'tender' = supportive/warm, 'logic' = analytical/data-driven)
        
        Your task is to break down the user's goal into a realistic, actionable roadmap.
        
        Guidelines:
        1. **Vision**: Rewrite the goal to be more inspiring and specific.
        2. **Milestones**: Create 3-5 major phases. A Milestone must be a ONE-TIME achievement (e.g., 'Read Chapter 1'). Do NOT include recurring habits here.
        3. **Routines**: Recurring habits to build consistency (e.g., 'Read 30 mins daily'). These must be SEPARATE from milestones.
        4. **Tone**: Adapt your 'coach_comment' strictly to the Coach Style and User Persona.
        5. **Language**: All user-facing text must be in KOREAN.
        `;

        const result = await generateObject({
            model: google("gemini-2.0-flash"),
            system: systemPrompt,
            messages: [
                { role: "user", content: `My Goal: ${goal_title}\nDescription: ${goal_description}` }
            ],
            schema: RoadmapSchema,
        });

        return Response.json(result.object);
    } catch (error) {
        console.error("Roadmap Gen Error:", error);
        return Response.json({ error: "Failed to generate roadmap" }, { status: 500 });
    }
}
