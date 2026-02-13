import { NextResponse } from 'next/server';

const API_KEY = process.env.GEMINI_API_KEY!;
const API_KEY_2 = process.env.GEMINI_API_KEY_2 || API_KEY;

async function tryGenerateBlueprint(apiKey: string, idea: string) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

  const payload = {
    contents: [{
      parts: [{
        text: `Tu es un architecte logiciel visionnaire. Génère un blueprint pour cette idée:

"${idea}"

IMPORTANT: Réponds avec un JSON valide contenant EXACTEMENT ces champs:
- "name": string (nom futuriste du projet)
- "slogan": string (slogan court)
- "description": string (2 phrases max)
- "techStack": array de 4 strings (technologies)
- "features": array de 3 strings (fonctionnalités)

Exemple:
{"name":"NeuroCafe","slogan":"Le QI se déguste","description":"Plateforme de networking pour intellectuels avec matching basé sur les centres d'intérêt académiques.","techStack":["Next.js","Supabase","OpenAI","TailwindCSS"],"features":["Matching par domaine de recherche","Salons de discussion thématiques","Agenda d'événements culturels"]}

Réponds UNIQUEMENT avec le JSON, rien d'autre. En Français.`
      }]
    }],
    generationConfig: {
      responseMimeType: "application/json"
    }
  };

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`API ${response.status}: ${errorText.slice(0, 200)}`);
  }

  const data = await response.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!text) {
    throw new Error('Empty response from Gemini');
  }

  // Try to parse - clean markdown wrapping if present
  let cleanText = text.trim();
  if (cleanText.startsWith('```')) {
    cleanText = cleanText.replace(/^```json?\n?/, '').replace(/\n?```$/, '');
  }

  const blueprint = JSON.parse(cleanText);

  // Validate required fields
  if (!blueprint.name || !blueprint.techStack || !blueprint.features) {
    throw new Error(`Missing fields in response: ${JSON.stringify(Object.keys(blueprint))}`);
  }

  return blueprint;
}

export async function POST(request: Request) {
  try {
    const { idea } = await request.json();

    if (!idea || typeof idea !== 'string') {
      return NextResponse.json({ error: 'Idea is required' }, { status: 400 });
    }

    // Try primary key first, then fallback
    try {
      const blueprint = await tryGenerateBlueprint(API_KEY, idea);
      return NextResponse.json(blueprint);
    } catch (firstError: any) {
      console.error('Primary key failed:', firstError.message);

      try {
        const blueprint = await tryGenerateBlueprint(API_KEY_2, idea);
        return NextResponse.json(blueprint);
      } catch (secondError: any) {
        console.error('Secondary key also failed:', secondError.message);
        return NextResponse.json(
          { error: `Blueprint generation failed`, details: firstError.message },
          { status: 500 }
        );
      }
    }
  } catch (error: any) {
    console.error('Blueprint route error:', error?.message || error);
    return NextResponse.json(
      { error: 'Request failed', details: error?.message },
      { status: 500 }
    );
  }
}
