
import { google } from "@ai-sdk/google";
import { generateText } from "ai";

interface UpdateNoteParams {
    currentNote: string | null;
    goalTitle: string;
    taskTitle: string;
    logContent: string;
    feedback: string;
    coachName: string;
    coachTone: string;
}

export async function updateGoalNote({
    currentNote,
    goalTitle,
    taskTitle,
    logContent,
    feedback,
    coachName,
    coachTone
}: UpdateNoteParams) {
    const prompt = `
    You are an AI Coach named ${coachName} with a ${coachTone} tone.
    The user is working on a goal: "${goalTitle}".
    They just completed a milestone/task: "${taskTitle}".
    
    User's Reflection Log: "${logContent}"
    Your Feedback to User: "${feedback}"

    Current Goal Note (Markdown):
    ${currentNote || "(Empty)"}

    **Task**:
    Update the "Current Goal Note" to be an **Evolving Instruction Manual** for this goal.
    This document should eventually become a complete guide on "How to maintain this routine/skill" once all milestones are finished.
    
    **Guidelines**:
    1. **Structure it as a Guide**: Use sections like "Prerequisites", "Core Concepts", "Step-by-Step Routine", "Tips & Tricks".
    2. **Integrate New Knowledge**: Use the user's recent milestone log ("${taskTitle}") to add or refine specific instructions in the manual.
    3. **Refine, Don't Just Append**: Do NOT just add valid log entries at the bottom. Instead, update the relevant sections of the guide with the new insights.
    4. **Coach's Wisdom**: Incorporate your feedback advice into the "Tips" or "Best Practices" section.
    5. **Tone**: Educational, encouraging, and structured.
    6. Return ONLY the raw Markdown content. Do NOT wrap it in JSON or code blocks (like \`\`\`markdown).
    `;

    try {
        const { text } = await generateText({
            model: google("gemini-2.0-flash"),
            prompt: prompt,
        });

        // Clean up response if it wraps in ```markdown ... ```
        const cleanText = text.replace(/^```markdown\s*/i, "").replace(/```$/, "").trim();
        return cleanText;
    } catch (error) {
        console.error("Failed to update goal note:", error);
        return currentNote || ""; // Fallback to original on error
    }
}
