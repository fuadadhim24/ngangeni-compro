import { GoogleGenAI } from "@google/genai";
import { SYSTEM_INSTRUCTION } from "../constants";

// Initialize Gemini Client
// IMPORTANT: API_KEY must be provided via environment variable or build configuration
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const createChatSession = () => {
  return ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.7,
      maxOutputTokens: 200,
    },
  });
};
