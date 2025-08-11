// lib/directus.ts

import { createDirectus, rest, staticToken } from "@directus/sdk";

// Definiert das Schema für Typsicherheit
type Schema = {
  coaching_sessions: {
    id: string;
    // Scores (1-5)
    score_active_listening_empathy: number;
    score_self_awareness_reflection: number;
    score_goal_orientation_solution_focus: number;
    score_communication_feedback: number;
    score_emotional_intelligence: number;
    score_openness_growth_mindset: number;
    score_cbt_neuroscience_application: number;
    score_team_building_leadership: number;
    score_confidence_motivation: number;
    // Arrays of strings
    recommendations: string[];
    action_plan: string[];
    // Raw transcript (array of messages or text)
    transcript: unknown;
    created_at?: string;
    application_id?: string | null;
  }[];
  development_collection: {
    id: string;
    bewertung_1: number;
    bewertung_2: number;
    bewertung_3: number;
    bewertung_4: number;
    bewertung_5: number;
    bewertung_6: number;
    ai_verbesserung_1: string;
    ai_verbesserung_2: string;
    ai_verbesserung_3: string;
    transcript: unknown;
    created_at?: string;
  }[];
};

const directusUrl = process.env.DIRECTUS_URL;
const directusToken = process.env.DIRECTUS_STATIC_TOKEN;

if (!directusUrl || !directusToken) {
  throw new Error("Missing env vars: set DIRECTUS_URL and DIRECTUS_STATIC_TOKEN in .env.local");
}

export const directus = createDirectus<Schema>(directusUrl)
  .with(staticToken(directusToken))
  .with(rest());