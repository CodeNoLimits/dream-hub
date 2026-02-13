import { NextResponse } from 'next/server';

const API_KEY = process.env.GEMINI_API_KEY!;

function pcm16ToWavBase64(pcmBase64: string, sampleRate = 24000): string {
  const binaryString = atob(pcmBase64);
  const pcmBytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) {
    pcmBytes[i] = binaryString.charCodeAt(i);
  }

  const buffer = new ArrayBuffer(44 + pcmBytes.byteLength);
  const view = new DataView(buffer);

  // RIFF header
  writeString(view, 0, 'RIFF');
  view.setUint32(4, 36 + pcmBytes.byteLength, true);
  writeString(view, 8, 'WAVE');
  writeString(view, 12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, 1, true); // Mono
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeString(view, 36, 'data');
  view.setUint32(40, pcmBytes.byteLength, true);

  const wavBytes = new Uint8Array(buffer, 44);
  wavBytes.set(pcmBytes);

  // Convert to base64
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

export async function POST(request: Request) {
  try {
    const { text, voice = 'Kore' } = await request.json();

    if (!text || typeof text !== 'string') {
      return NextResponse.json({ error: 'Text is required' }, { status: 400 });
    }

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${API_KEY}`;

    const payload = {
      contents: [{
        parts: [{ text: text.slice(0, 3000) }],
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
      throw new Error(`TTS API error: ${response.status}`);
    }

    const data = await response.json();
    const inlineData = data.candidates?.[0]?.content?.parts?.[0]?.inlineData;

    if (!inlineData) {
      return NextResponse.json({ error: 'No audio generated' }, { status: 500 });
    }

    // Check if the response is already a playable format or PCM
    const mimeType = inlineData.mimeType || 'audio/L16';

    if (mimeType.includes('wav') || mimeType.includes('mp3') || mimeType.includes('ogg')) {
      // Already a playable format
      return NextResponse.json({
        audioUrl: `data:${mimeType};base64,${inlineData.data}`,
      });
    }

    // PCM16 → WAV conversion
    const wavBase64 = pcm16ToWavBase64(inlineData.data, 24000);
    return NextResponse.json({
      audioUrl: `data:audio/wav;base64,${wavBase64}`,
    });
  } catch (error: any) {
    console.error('TTS Error:', error?.message || error);
    return NextResponse.json(
      { error: 'TTS generation failed', details: error?.message },
      { status: 500 }
    );
  }
}
