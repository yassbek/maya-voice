// app/api/analyze-transcript/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { directus } from '@/lib/directus';
import { createItem } from '@directus/sdk';
import { systemPrompt } from './prompt';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { transcript } = body;

    if (!transcript) {
      return NextResponse.json({ message: 'Transkript fehlt' }, { status: 400 });
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-pro-latest' });
    const prompt = `${systemPrompt}\n\nInterview-Transkript:\n${transcript}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    let text = response.text();

    text = text.replace(/```json/g, '').replace(/```/g, '').trim();
    const parsedResponse = JSON.parse(text);
    const { bewertung, verbesserungen } = parsedResponse;
    
    const newApplication = await directus.request(
      createItem('development_collection', {
        bewertung_1: bewertung.problem,
        bewertung_2: bewertung.loesung,
        bewertung_3: bewertung.markt,
        bewertung_4: bewertung.team,
        bewertung_5: bewertung.traction,
        bewertung_6: bewertung.timing,
        ai_verbesserung_1: { vorschlag: verbesserungen[0] },
        ai_verbesserung_2: { vorschlag: verbesserungen[1] },
        ai_verbesserung_3: { vorschlag: verbesserungen[2] },
        transcript: { text: transcript },
      })
    );

    return NextResponse.json(
      { success: true, applicationId: newApplication.id },
      { status: 201 }
    );

  } catch (error: any) {
    console.error("Fehler in /api/analyze-transcript:", error);
    return NextResponse.json(
      { message: `Interner Serverfehler: ${error.message}` },
      { status: 500 }
    );
  }
}