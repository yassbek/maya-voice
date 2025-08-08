// lib/directus.ts

import { createDirectus, rest, staticToken } from "@directus/sdk";

// Definiert das Schema für Typsicherheit
type Schema = {
  development_collection: {
    id: string;
    bewertung_1: number;
    bewertung_2: number;
    bewertung_3: number;
    bewertung_4: number;
    bewertung_5: number;
    bewertung_6: number;
    ai_verbesserung_1: object;
    ai_verbesserung_2: object;
    ai_verbesserung_3: object;
    transcript: object;
  }[];
};

const directusUrl = process.env.DIRECTUS_URL;
const directusToken = process.env.DIRECTUS_STATIC_TOKEN;

if (!directusUrl || !directusToken) {
  throw new Error("Directus URL oder Token fehlen in .env.local");
}

export const directus = createDirectus<Schema>(directusUrl)
  .with(staticToken(directusToken))
  .with(rest());