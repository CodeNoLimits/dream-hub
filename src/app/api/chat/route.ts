import { NextResponse } from 'next/server';

const API_KEY = process.env.GEMINI_API_KEY!;

export async function POST(request: Request) {
  try {
    const { message, imageBase64, context } = await request.json();

    if (!message && !imageBase64) {
      return NextResponse.json({ error: 'Message or image required' }, { status: 400 });
    }

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${API_KEY}`;

    const parts: any[] = [];

    if (message) {
      const systemPrompt = context
        ? `You are the Dream Hub AI Guardian, a luxury concierge AI. Context: ${context}\n\nUser: ${message}`
        : `You are the Dream Hub AI Guardian, a luxury concierge AI. Respond in the user's language (French or English). Be concise and helpful. Use markdown formatting.\n\nUser: ${message}`;
      parts.push({ text: systemPrompt });
    }

    if (imageBase64) {
      const cleanBase64 = imageBase64.includes(',') ? imageBase64.split(',')[1] : imageBase64;
      parts.push({
        inlineData: {
          mimeType: 'image/png',
          data: cleanBase64,
        },
      });
      if (!message) {
        parts.unshift({ text: 'Analyse cette image en détail. Réponds en Français.' });
      }
    }

    const payload = {
      contents: [{ parts }],
      generationConfig: { responseMimeType: 'text/plain' },
    };

    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Gemini error: ${response.status}`);
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || 'Aucune réponse.';

    return NextResponse.json({ text });
  } catch (error: any) {
    console.error('Chat error:', error?.message || error);
    return NextResponse.json(
      { error: 'Chat failed', details: error?.message },
      { status: 500 }
    );
  }
}
