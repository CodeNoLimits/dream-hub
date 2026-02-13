import { NextResponse } from 'next/server';

const API_KEY = process.env.GEMINI_API_KEY!;
const API_KEY_2 = process.env.GEMINI_API_KEY_2 || API_KEY;

function pcm16ToWavBase64(pcmBase64: string, sampleRate = 24000): string {
  const binaryString = atob(pcmBase64);
  const pcmBytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) {
    pcmBytes[i] = binaryString.charCodeAt(i);
  }

  const buffer = new ArrayBuffer(44 + pcmBytes.byteLength);
  const view = new DataView(buffer);

  writeString(view, 0, 'RIFF');
  view.setUint32(4, 36 + pcmBytes.byteLength, true);
  writeString(view, 8, 'WAVE');
  writeString(view, 12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeString(view, 36, 'data');
  view.setUint32(40, pcmBytes.byteLength, true);

  const wavBytes = new Uint8Array(buffer, 44);
  wavBytes.set(pcmBytes);

  const fullWav = new Uint8Array(buffer);
  let binary = '';
  for (let i = 0; i < fullWav.byteLength; i++) {
    binary += String.fromCharCode(fullWav[i]);
  }
  return btoa(binary);
}

function writeString(view: DataView, offset: number, str: string) {
  for (let i = 0; i < str.length; i++) {
    view.setUint8(offset + i, str.charCodeAt(i));
  }
}

async function tryGenerateSong(apiKey: string, description: string, voice: string) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${apiKey}`;

  // Create a song prompt that instructs Gemini to sing/perform
  const songPrompt = `You are a talented singer and musician. Perform a short song based on this description:

"${description}"

Sing it expressively with emotion. Include melody, rhythm variations, and musical phrasing. Make it sound like a real performance, not just speech. If lyrics aren't specified, create fitting lyrics in the appropriate language. Keep it under 60 seconds.`;

  const payload = {
    contents: [{
      parts: [{ text: songPrompt }],
    }],
    generationConfig: {
      responseModalities: ['AUDIO'],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: {
            voiceName: voice,
          },
        },
      },
    },
  };

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Song API: ${response.status} - ${errText.slice(0, 200)}`);
  }

  const data = await response.json();
  const inlineData = data.candidates?.[0]?.content?.parts?.[0]?.inlineData;

  if (!inlineData) {
    throw new Error('No audio in song response');
  }

  return inlineData;
}

export async function POST(request: Request) {
  try {
    const { description, voice = 'Kore' } = await request.json();

    if (!description || typeof description !== 'string') {
      return NextResponse.json({ error: 'Song description is required' }, { status: 400 });
    }

    // Try with both keys
    const attempts = [
      () => tryGenerateSong(API_KEY, description, voice),
      () => tryGenerateSong(API_KEY_2, description, voice),
    ];

    const errors: string[] = [];

    for (const attempt of attempts) {
      try {
        const inlineData = await attempt();
        const mimeType = inlineData.mimeType || 'audio/L16';

        if (mimeType.includes('wav') || mimeType.includes('mp3') || mimeType.includes('ogg')) {
          return NextResponse.json({
            audioUrl: `data:${mimeType};base64,${inlineData.data}`,
          });
        }

        // PCM16 to WAV
        const wavBase64 = pcm16ToWavBase64(inlineData.data, 24000);
        return NextResponse.json({
          audioUrl: `data:audio/wav;base64,${wavBase64}`,
        });
      } catch (err: any) {
        errors.push(err.message);
        continue;
      }
    }

    return NextResponse.json(
      { error: 'Song generation failed', details: errors.join(' | ') },
      { status: 500 }
    );
  } catch (error: any) {
    console.error('Song Error:', error?.message || error);
    return NextResponse.json(
      { error: 'Song generation failed', details: error?.message },
      { status: 500 }
    );
  }
}
