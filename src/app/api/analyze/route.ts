import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const SYSTEM_PROMPT = `You are an expert historian and analyst. Given a topic, perform deep analysis and produce a structured timeline of key events.

Return ONLY valid JSON matching this schema:
{
  "topic": "string - the analyzed topic",
  "summary": "string - 2-3 sentence overview of the topic's history/development",
  "events": [
    {
      "id": "string - unique id like '1', '2', etc.",
      "title": "string - concise event title",
      "date": "string - date like '2024-03-15' or '1969' or '2020-06'",
      "description": "string - 2-3 sentence detailed description",
      "category": "string - one of: milestone, technology, policy, culture, conflict, setback, discovery, economic",
      "importance": 1 | 2 | 3,
      "location": {
        "name": "string - place name",
        "lat": number,
        "lng": number
      },
      "tags": ["string"]
    }
  ],
  "insights": ["string - 3-5 key analytical insights about patterns/trends"]
}

Requirements:
- Generate 8-15 events covering the full timeline of the topic
- Each event MUST have a valid location with real coordinates
- Importance: 1=critical, 2=significant, 3=minor
- Events should be in chronological order
- Provide diverse categories to enable rich visualization
- Include geographic diversity when applicable
- Insights should reveal patterns, not just summarize events`;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { topic } = body;

    if (!topic || typeof topic !== "string") {
      return NextResponse.json(
        { error: "Topic is required" },
        { status: 400 }
      );
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "OpenAI API key not configured. Set OPENAI_API_KEY in .env.local" },
        { status: 500 }
      );
    }

    const client = new OpenAI({ apiKey });

    const response = await client.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        {
          role: "user",
          content: `Analyze this topic and create a detailed timeline: "${topic}"`,
        },
      ],
      response_format: { type: "json_object" },
      temperature: 0.7,
      max_tokens: 4000,
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      return NextResponse.json(
        { error: "No response from AI" },
        { status: 500 }
      );
    }

    const analysis = JSON.parse(content);
    return NextResponse.json(analysis);
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Internal server error";
    console.error("Analysis error:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
