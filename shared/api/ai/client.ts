import { google } from "@ai-sdk/google";

export const aiClient = google;

export const AI_MODELS = {
    GEMINI_FLASH: google("gemini-2.0-flash-exp"), // Using 2.0 Flash as requested
};

export const defaultModel = AI_MODELS.GEMINI_FLASH;
