// app/api/create-application/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { directus } from '@/lib/directus'; // Importieren unseren sauberen Directus-Client
import { createItem } from '@directus/sdk';

export async function POST(req: NextRequest) {
  try {
    // 1. Lese die JSON-Daten direkt aus dem Frontend
    // Wir erwarten, dass die Daten bereits in der richtigen Struktur ankommen.
    const body = await req.json();

    const {
      bewertung_1,
      bewertung_2,
      bewertung_3,
      bewertung_4,
      bewertung_5,
      bewertung_6,
      ai_verbesserung_1,
      ai_verbesserung_2,
      ai_verbesserung_3,
      transcript,
    } = body;

    // Optional validation
    if (!transcript || bewertung_1 === undefined) {
       return NextResponse.json({ message: 'Missing data in request body' }, { status: 400 });
    }

    // 2. Send data to Directus
    const newApplication = await directus.request(
        createItem('development_collection', {
            bewertung_1,
            bewertung_2,
            bewertung_3,
            bewertung_4,
            bewertung_5,
            bewertung_6,
            ai_verbesserung_1,
            ai_verbesserung_2,
            ai_verbesserung_3,
            transcript,
        })
    );

    // 3. Return the created item id
    return NextResponse.json(
      {
        message: 'Item created in Directus',
        applicationId: newApplication.id, // Die ID aus der Directus-Antwort
      },
      { status: 201 } // 201 "Created" ist der korrekte Statuscode
    );

  } catch (error: unknown) {
    console.error("Error in /api/create-application:", error);
    // More detailed dev message while being type-safe
    let errorMessage = 'Internal server error';
    if (error && typeof error === 'object') {
      const maybeAny = error as { errors?: Array<{ message?: string }> };
      errorMessage = maybeAny.errors?.[0]?.message || errorMessage;
    }
    return NextResponse.json({ message: errorMessage }, { status: 500 });
  }
}