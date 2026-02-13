'use server';

import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = process.env.GEMINI_API_KEY!;
const genAI = new GoogleGenerativeAI(API_KEY);

const SYSTEM_PROMPTS: Record<string, string> = {
  investor: 'You are a senior investment analyst. Focus on financial metrics, ROI, market opportunity, and actionable fundraising advice.',
  research: 'You are a technology research analyst. Focus on technical feasibility, market trends, tool comparisons, and practical implementation.',
  architecture: 'You are a solutions architect. Focus on system design, infrastructure, scalability, and technical trade-offs.',
  handover: 'You are a technical project manager. Focus on task status, dependencies, critical paths, and next steps.',
  audit: 'You are a quality assurance specialist. Focus on discrepancies, compliance, accuracy, and corrective actions.',
  executive: 'You are a C-suite advisor. Focus on high-level strategy, key decisions, and executive-ready summaries.',
  checklist: 'You are a project coordinator. Focus on task completion, blocking issues, and priority ordering.',
  guide: 'You are a technical mentor. Focus on workflows, best practices, and step-by-step instructions.',
  onboarding: 'You are an onboarding specialist. Focus on quick starts, essential information, and getting-started paths.',
};

export async function askGemini(question: string, context?: string) {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

    // Extract doc type from context if present
    const docTypeMatch = context?.match(/^Document Type: (\w+)/);
    const docType = docTypeMatch?.[1] || 'general';
    const rolePrompt = SYSTEM_PROMPTS[docType] || 'You are a knowledgeable AI assistant.';

    const prompt = `
      You are the "Dream Hub AI Guardian". ${rolePrompt}
      You are part of a luxury dashboard called "Dream Hub", owned by David DreamNova.

      CONTEXT:
      ${context ? `Document/Project Content:\n${context}` : 'The user is on the main dashboard.'}

      USER QUESTION:
      ${question}

      INSTRUCTIONS:
      - Answer based on the document content provided above.
      - Be concise, accurate, and professional.
      - Use markdown formatting (bold, lists, code blocks) in your responses.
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
    return 'I apologize, but my connection to the neural network is momentarily disrupted. Please try again.';
  }
}
