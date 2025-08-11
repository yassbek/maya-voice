// app/api/get-response-data/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { directus } from '@/lib/directus'; // Wir importieren wieder unseren Directus-Client
import { readItem } from '@directus/sdk';

export async function GET(req: NextRequest) {
  // Wir lesen die ID aus der URL (z.B. /api/get-response-data?id=123)
  const { searchParams } = new URL(req.url);
  const sessionId = searchParams.get('id');

  // Wenn keine ID mitgegeben wurde, senden wir einen Fehler.
  if (!sessionId) {
    return NextResponse.json({ message: 'Session-ID fehlt' }, { status: 400 });
  }

  try {
    // Wir nutzen die `readItem` Funktion vom Directus SDK, um den spezifischen
    // Eintrag aus unserer 'coaching_sessions' zu holen.
    const sessionData = await directus.request(
      readItem('coaching_sessions', sessionId)
    );

    // Wenn Directus für diese ID nichts findet, geben wir einen 404-Fehler zurück.
    if (!sessionData) {
        return NextResponse.json({ message: 'Session nicht gefunden' }, { status: 404 });
    }

    // Bei Erfolg senden wir die gefundenen Daten zurück an das Frontend.
    return NextResponse.json(sessionData, { status: 200 });

  } catch (error: unknown) {
    console.error("Fehler beim Abrufen der Bewerbungsdaten:", error);
    return NextResponse.json({ message: "Interner Serverfehler" }, { status: 500 });
  }
}