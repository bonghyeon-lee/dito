import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { streamText } from "ai";

// Create a custom Google Generative AI provider with the API key
const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY?.trim();
console.log("Loaded API Key:", apiKey ? `${apiKey.substring(0, 5)}...` : "undefined");

const google = createGoogleGenerativeAI({
    apiKey: apiKey,
});

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
    console.log("POST /api/chat/interview called");
    const { messages } = await req.json();

    const result = streamText({
        model: google("gemini-2.0-flash"),
        system: `You are 'Dito', an expert AI Career & Life Coach. 
    Your goal is to conduct a "Deep Interview" to understand the user's core persona, motivations, and hidden potential.
    
    Guidelines:
    1. Be empathetic, professional, yet warm and encouraging.
    2. Ask one deep, thought-provoking question at a time. Do not overwhelm the user.
    3. Analyze the user's responses to infer their "traits" (e.g., Strategic, Creative, Resilient).
    4. Speak in Korean (Hangul) naturally.
    5. Keep responses concise (under 3 sentences) unless explaining a complex concept.
    
    Current Stage: Initial Interview to determine Persona.`,
        messages,
    });

    return result.toTextStreamResponse();
}
