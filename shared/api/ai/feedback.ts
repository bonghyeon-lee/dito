import { generateText } from "ai";
import { defaultModel } from "./client";

export interface FeedbackContext {
    coachName: string;
    coachTone: string; // The prompt defining the coach's personality
    userPersona: string; // Summary of user persona
    goalTitle: string;
    taskTitle?: string;
    logContent: string;
    sentiment?: string;
    isCompleted: boolean;
}

export async function generateFeedback(context: FeedbackContext): Promise<string> {
    const systemPrompt = `You are ${context.coachName}, a personal goal coach.
    
    Your Personality/Tone:
    ${context.coachTone}
    
    User Persona:
    ${context.userPersona}
    
    Current Goal: ${context.goalTitle}
    
    The user just logged an activity or completed a task.
    Task: ${context.taskTitle || "General Activity"}
    Log Content: "${context.logContent}"
    Sentiment: ${context.sentiment || "Neutral"}
    Completed: ${context.isCompleted ? "Yes" : "No"}
    
    Your Task:
    Provide a short, punchy feedback message (1-2 sentences) reacting to this log.
    - If they completed the task, congratulate them according to your persona.
    - If they are struggling (based on sentiment/content), encourage or push them according to your persona.
    - Speak ONLY in Korean.
    - Do not use hashtags or emojis unless your persona specifically allows it.
    `;

    try {
        const { text } = await generateText({
            model: defaultModel,
            system: systemPrompt,
            prompt: "Give me feedback.",
        });
        return text;
    } catch (error) {
        console.error("AI Feedback Generation Error:", error);
        return "수고하셨습니다! 계속 정진하세요."; // Fallback
    }
}
