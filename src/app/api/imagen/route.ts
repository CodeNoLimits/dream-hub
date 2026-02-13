import { NextResponse } from 'next/server';

const API_KEY = process.env.GEMINI_API_KEY!;
const API_KEY_2 = process.env.GEMINI_API_KEY_2 || API_KEY;

async function tryImagen4(apiKey: string, prompt: string) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${apiKey}`;
  const payload = {
    instances: [{ prompt }],
    parameters: { sampleCount: 1 },
  };

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Imagen4: ${response.status} - ${errText.slice(0, 150)}`);
  }

  const data = await response.json();
  const base64 = data.predictions?.[0]?.bytesBase64Encoded;
  if (!base64) throw new Error('No image in Imagen 4 response');

  return { imageUrl: `data:image/png;base64,${base64}`, model: 'imagen-4.0' };
}

async function tryGeminiFlashImage(apiKey: string, prompt: string) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-image:generateContent?key=${apiKey}`;

  const payload = {
    contents: [{
      parts: [{ text: `Generate a high-quality, visually stunning image: ${prompt}` }]
    }],
    generationConfig: {
      responseModalities: ["TEXT", "IMAGE"]
    }
  };

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Gemini Flash Image: ${response.status} - ${errText.slice(0, 150)}`);
  }

  const data = await response.json();
  const parts = data.candidates?.[0]?.content?.parts || [];
  const imagePart = parts.find((p: any) => p.inlineData?.mimeType?.startsWith('image/'));

  if (imagePart) {
    return {
      imageUrl: `data:${imagePart.inlineData.mimeType};base64,${imagePart.inlineData.data}`,
      model: 'gemini-2.5-flash-image'
    };
  }

  throw new Error('No image in Gemini 2.5 Flash response');
}

export async function POST(request: Request) {
  try {
    const { prompt } = await request.json();

    if (!prompt || typeof prompt !== 'string') {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 });
    }

    // Strategy: Imagen 4 first (best quality), then Gemini 2.5 Flash Image
    const attempts = [
      () => tryImagen4(API_KEY, prompt),
      () => tryImagen4(API_KEY_2, prompt),
      () => tryGeminiFlashImage(API_KEY, prompt),
      () => tryGeminiFlashImage(API_KEY_2, prompt),
    ];

    const errors: string[] = [];

    for (const attempt of attempts) {
      try {
        const result = await attempt();
        return NextResponse.json(result);
      } catch (err: any) {
        errors.push(err.message);
        continue;
      }
    }

    return NextResponse.json(
      { error: 'All image generation methods failed', details: errors.join(' | ') },
      { status: 500 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { error: 'Request failed', details: error?.message },
      { status: 500 }
    );
  }
}
