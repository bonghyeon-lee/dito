import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { generateObject } from "ai";
import { z } from "zod";

// Create a custom Google Generative AI provider with the API key
const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY;
const google = createGoogleGenerativeAI({
    apiKey: apiKey,
});

// Define the schema using Zod
const PersonaSchema = z.object({
    title: z.string().describe("A creative title for the persona (e.g., 'Strategic Architect')"),
    core_motivation: z.string().describe("The user's core motivation (e.g., 'Efficiency & Accuracy')"),
    growth_style: z.string().describe("How the user grows best (e.g., 'Systematic Routines')"),
    traits: z.array(z.object({
        label: z.string(),
        level: z.string().describe("A percentage string like '95%'"),
        icon: z.enum(["Zap", "Target", "Shield"]).describe("Zap for Execution, Target for Oriented, Shield for Resilience")
    })).describe("3 key dynamic traits"),
    description: z.string().describe("A warm, encouraging summary of the user's personality (Korean)"),
    coach_style: z.enum(["sparring", "tender", "logic"]).describe("Recommended coach style"),
});

export const maxDuration = 60;

export async function POST(req: Request) {
    try {
        const { messages } = await req.json();

        const result = await generateObject({
            model: google("gemini-2.0-flash"),
            system: `You are an expert psychological analyst. 
            Analyze the following conversation history between an AI Coach and a User.
            Determine the user's specific persona traits, motivations, and optimal growth path.
            Output must be in KOREAN (except for enum keys if needed, but text should be Korean).
            
            Traits Icon Mapping:
            - Zap: For Action/Execution/Speed
            - Target: For Goal-Oriented/Focus/Result
            - Shield: For Resilience/Stability/Patience
            
            Coach Styles:
            - sparring: A tough, drill-sergeant style coach
            - tender: A warm, supportive, mom-like coach
            - logic: A data-driven, analytical coach`,
            messages,
            schema: PersonaSchema,
        });

        return Response.json(result.object);
    } catch (error) {
        console.error("Analysis Error:", error);
        return Response.json({ error: "Failed to analyze persona" }, { status: 500 });
    }
}
