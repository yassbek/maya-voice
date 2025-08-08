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

    // Optional: Validierung, um sicherzustellen, dass alle Felder vorhanden sind
    if (!transcript || bewertung_1 === undefined) {
       return NextResponse.json({ message: 'Fehlende Daten im Request-Body' }, { status: 400 });
    }

    // 2. Sende die Daten direkt an Directus
    // Kein mühsames Transformieren mehr. Die Daten passen perfekt zum Schema.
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

    // 3. Gib die ID des neuen Eintrags an das Frontend zurück
    return NextResponse.json(
      {
        message: 'Anwendung erfolgreich in Directus erstellt',
        applicationId: newApplication.id, // Die ID aus der Directus-Antwort
      },
      { status: 201 } // 201 "Created" ist der korrekte Statuscode
    );

  } catch (error: any) {
    console.error("Fehler in /api/create-application:", error);
    // Detailliertere Fehlermeldung für die Entwicklung
    const errorMessage = error.errors?.[0]?.message || 'Interner Serverfehler';
    return NextResponse.json({ message: errorMessage }, { status: 500 });
  }
}