import { GoogleGenAI } from '@google/genai';
import { NextResponse } from 'next/server';

const GEMINI_API_KEY = 'AIzaSyDflluub_b2MyvYhsrPKe5MJLt2ybTdI7U';

export async function POST(request: Request) {
  try {
    const { text } = await request.json();
    
    if (!text || typeof text !== 'string') {
      return NextResponse.json({ error: 'Text is required' }, { status: 400 });
    }

    const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-preview-tts',
      contents: [
        {
          role: 'user',
          parts: [{ text: text.slice(0, 1500) }],
        }
      ],
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: {
              voiceName: 'Kore',
            },
          },
        },
      },
    });

    // Extract audio data
    const candidate = response.candidates?.[0];
    if (!candidate?.content?.parts?.[0]?.inlineData) {
      return NextResponse.json({ error: 'No audio generated' }, { status: 500 });
    }

    const audioData = candidate.content.parts[0].inlineData;
    const audioUrl = `data:${audioData.mimeType};base64,${audioData.data}`;

    return NextResponse.json({ audioUrl });
  } catch (error: any) {
    console.error('TTS Error:', error?.message || error);
    return NextResponse.json(
      { error: 'TTS generation failed', details: error?.message },
      { status: 500 }
    );
  }
}
