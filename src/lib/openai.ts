
import OpenAI from "openai";

// Initialize OpenAI Client
// Uses process.env.OPENAI_API_KEY by default
export const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});
