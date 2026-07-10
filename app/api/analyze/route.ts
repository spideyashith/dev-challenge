import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { text } = await request.json();

    if (!text || typeof text !== 'string' || text.trim().length === 0) {
      return NextResponse.json(
        { error: 'Please provide a non-empty log entry.' },
        { status: 400 }
      );
    }

    if (text.length > 5000) {
      return NextResponse.json(
        { error: 'Entry is too long. Keep it under 5000 characters.' },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'Gemini API key is not configured. Add GEMINI_API_KEY to your .env.local file.' },
        { status: 500 }
      );
    }

    const prompt = `You are the Obsession Tracker — an AI that reads a developer's daily work log and scores their passion/obsession level.

Analyze the following work log entry and return ONLY valid JSON (no markdown fences, no preamble, no extra text) in this exact shape:

{
  "score": <number 0-100>,
  "verdict": "<one punchy sentence, playful roast-or-praise tone, never generic>",
  "category": "<short 2-3 word tag>"
}

Scoring rules:
- Score should reflect intensity, depth, and emotional investment of the effort described — not just word count or hours mentioned.
- 0-20: Barely touched the keyboard. Autopilot mode.
- 21-40: Did some work but heart wasn't in it. Maintenance energy.
- 41-60: Solid effort, professional but not obsessed.
- 61-80: Genuinely locked in. This person cares.
- 81-95: Deep obsession territory. Lost track of time. Probably skipped meals.
- 96-100: Transcendent grind. Reserve for truly unhinged dedication.

Verdict rules:
- Must be one sentence, witty, specific to what they described.
- If score < 40, roast them playfully (never mean, just teasing).
- If score 40-70, acknowledge the work with a slight nudge.
- If score > 70, praise the grind with energy.
- Reference specific details from their entry.

Category examples (create your own if these don't fit):
"Debugging Grind", "Late Night Deploy", "Rabbit Hole", "4AM Rewrite", "Maintenance Mode", "Docs Day", "Feature Sprint", "Refactor Spree", "Learning Binge", "Ship It Mode"

Here is the developer's work log entry:
"""
${text.trim()}
"""

Return ONLY the JSON object. Nothing else.`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-lite-latest:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.9,
            maxOutputTokens: 256,
            responseMimeType: 'application/json',
          },
        }),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Gemini API error:', response.status, errorText);
      return NextResponse.json(
        { error: `Gemini API returned status ${response.status}. Check your API key.` },
        { status: 502 }
      );
    }

    const data = await response.json();

    const rawText =
      data?.candidates?.[0]?.content?.parts?.[0]?.text || '';

    let result;
    try {
      const cleaned = rawText.replace(/```json|```/g, "").trim();
      let jsonText = cleaned;
      const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        jsonText = jsonMatch[0];
      }
      result = JSON.parse(jsonText);
    } catch (e) {
      console.error('Failed to parse Gemini response. Raw text:', rawText);
      console.error('Parsing error details:', e);
      return NextResponse.json(
        { error: 'Failed to parse AI response. Please try again.' },
        { status: 502 }
      );
    }

    // Validate and clamp the response
    const score = Math.max(0, Math.min(100, Math.round(Number(result.score) || 50)));
    const verdict = typeof result.verdict === 'string' ? result.verdict : 'The AI is speechless.';
    const category = typeof result.category === 'string' ? result.category : 'Uncategorized';

    return NextResponse.json({ score, verdict, category });
  } catch (error) {
    console.error('Analyze API error:', error);
    return NextResponse.json(
      { error: 'An unexpected error occurred. Please try again.' },
      { status: 500 }
    );
  }
}
