
import { GoogleGenAI, Type } from "@google/genai";
import type { Profile, Advice } from "../types";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export async function classifyPersonality(profileData: Omit<Profile, 'id' | 'color' | 'rationale'>): Promise<{ color: any, rationale: string }> {
  const model = 'gemini-2.5-flash';
  
  const prompt = `
    Based on the DISC personality model (Red: Dominant, Yellow: Influential, Green: Stable, Blue: Analytical), 
    analyze the following person's profile and classify them into one color.
    
    Profile: ${JSON.stringify(profileData)}
    
    Respond with a JSON object containing the color and a brief, one-sentence rationale.
  `;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          color: {
            type: Type.STRING,
            enum: ['RED', 'YELLOW', 'GREEN', 'BLUE'],
            description: 'The personality color based on DISC model.'
          },
          rationale: {
            type: Type.STRING,
            description: 'A brief, one-sentence rationale for the classification.'
          }
        },
        required: ['color', 'rationale']
      },
    },
  });

  const jsonResponse = JSON.parse(response.text);
  return jsonResponse;
}

export async function getAdvice(profile: Profile): Promise<Advice> {
  const model = 'gemini-2.5-flash';

  const prompt = `
    You are an expert in interpersonal communication based on the DISC model. 
    Analyze the following profile of a ${profile.color}-type person and provide actionable advice.
    
    Profile: ${JSON.stringify(profile)}
    
    Provide concise advice on these topics:
    1. How to communicate effectively.
    2. How to handle conflicts.
    3. How to motivate them.
    4. What to avoid in conversations.

    Format your response as a JSON object.
  `;
  
  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          communication: { type: Type.STRING },
          conflict: { type: Type.STRING },
          motivation: { type: Type.STRING },
          avoid: { type: Type.STRING },
        },
        required: ['communication', 'conflict', 'motivation', 'avoid']
      },
    },
  });
  
  return JSON.parse(response.text);
}


export async function getChatbotResponse(profile: Profile, question: string, chatHistory: { message: string, role: 'user' | 'model' }[]): Promise<string> {
  const model = 'gemini-2.5-flash';
  const chat = ai.chats.create({
    model,
    config: {
        systemInstruction: `You are a helpful assistant. You are answering a question about a person with the following profile: ${JSON.stringify(profile)}. Your task is to answer the user's question from the perspective of this person, adopting their personality, tone, and communication style based on their ${profile.color} personality type. Be helpful but stay in character as this person. Do not break character or mention that you are an AI.`,
    },
  });

  const response = await chat.sendMessage({ message: question });
  
  return response.text;
}
