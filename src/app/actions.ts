'use server';

import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = process.env.GEMINI_API_KEY || 'AIzaSyDflluub_b2MyvYhsrPKe5MJLt2ybTdI7U'; 
const genAI = new GoogleGenerativeAI(API_KEY);

export async function askGemini(question: string, context?: string) {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
    
    const prompt = `
      You are the "Dream Hub AI Guardian". You are part of a luxury dashboard called "Dream Hub", owned by David DreamNova.
      
      CONTEXT:
      ${context ? `Document/Project Content:\n${context}` : 'The user is on the main dashboard.'}

      USER QUESTION:
      ${question}

      INSTRUCTIONS:
      - Answer based on the document content provided above.
      - Be concise, accurate, and professional.
      - Use a "Luxury Concierge" tone (polite, sophisticated, helpful).
      - If the answer is in the document, quote relevant sections.
      - If technical details are asked, provide them.
      - Keep answers under 200 words unless the user asks for detail.
      - You may respond in French or English based on the user's language.
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Gemini API Error:', error);
    return "I apologize, but my connection to the neural network is momentarily disrupted. Please try again.";
  }
}
