// app/api/get-response-data/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { directus } from '@/lib/directus'; // Wir importieren wieder unseren Directus-Client
import { readItem } from '@directus/sdk';

export async function GET(req: NextRequest) {
  // Wir lesen die ID der Bewerbung aus der URL (z.B. /api/get-response-data?id=123)
  const { searchParams } = new URL(req.url);
  const applicationId = searchParams.get('id');

  // Wenn keine ID mitgegeben wurde, senden wir einen Fehler.
  if (!applicationId) {
    return NextResponse.json({ message: 'Bewerbungs-ID fehlt' }, { status: 400 });
  }

  try {
    // Wir nutzen die `readItem` Funktion vom Directus SDK, um den spezifischen
    // Eintrag aus unserer 'development_collection' zu holen.
    const applicationData = await directus.request(
      readItem('development_collection', applicationId)
    );

    // Wenn Directus für diese ID nichts findet, geben wir einen 404-Fehler zurück.
    if (!applicationData) {
        return NextResponse.json({ message: 'Bewerbung nicht gefunden' }, { status: 404 });
    }

    // Bei Erfolg senden wir die gefundenen Daten zurück an das Frontend.
    return NextResponse.json(applicationData, { status: 200 });

  } catch (error: any) {
    console.error("Fehler beim Abrufen der Bewerbungsdaten:", error);
    return NextResponse.json({ message: "Interner Serverfehler" }, { status: 500 });
  }
}