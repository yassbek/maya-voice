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
      return NextResponse.json({ message: 'Transcript is missing' }, { status: 400 });
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-pro-latest' });
    const prompt = `${systemPrompt}\n\nCoaching transcript:\n${transcript}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    let text = response.text();

    text = text.replace(/```json/g, '').replace(/```/g, '').trim();
    const parsedResponse = JSON.parse(text);
    const { scores, recommendations, action_plan } = parsedResponse;

    const newApplication = await directus.request(
      createItem('coaching_sessions', {
        // Persist detailed scoring aligned with coaching rubric
        score_active_listening_empathy: scores.active_listening_empathy,
        score_self_awareness_reflection: scores.self_awareness_reflection,
        score_goal_orientation_solution_focus: scores.goal_orientation_solution_focus,
        score_communication_feedback: scores.communication_feedback,
        score_emotional_intelligence: scores.emotional_intelligence,
        score_openness_growth_mindset: scores.openness_growth_mindset,
        score_cbt_neuroscience_application: scores.cbt_neuroscience_application,
        score_team_building_leadership: scores.team_building_leadership,
        score_confidence_motivation: scores.confidence_motivation,

        // Store structured recommendations and action plan
        recommendations,
        action_plan,

        // Raw transcript for traceability
        transcript,
      })
    );

    return NextResponse.json(
      { success: true, sessionId: newApplication.id },
      { status: 201 }
    );

  } catch (error: unknown) {
    // Ensure we don't violate no-explicit-any and still log a useful error message
    const message = error instanceof Error ? error.message : String(error);
    console.error("Error in /api/analyze-transcript:", error);
    return NextResponse.json(
      { message: `Internal server error: ${message}` },
      { status: 500 }
    );
  }
}