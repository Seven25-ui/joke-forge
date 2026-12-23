import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import Groq from "groq-sdk";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const { jokeId, content, language, mood } = await req.json();

    if (!content) {
      return NextResponse.json({ error: "missing content" }, { status: 400 });
    }

    const completion = await groq.chat.completions.create({
      model: "openai/gpt-oss-120b",
      messages: [
        { role: "system", content: "You output only valid JSON." },
        {
          role: "user",
          content: `Rewrite this joke to make it funnier, sharper, and more original. Keep the same language (${language}) and mood (${mood}). Max 280 characters. No quotes, no explanations.

Original joke: "${content}"

Return ONLY valid JSON: {"joke": "rewritten joke"}`,
        },
      ],
      response_format: { type: "json_object" },
      temperature: 0.9,
    });

    const raw = completion.choices[0].message.content;
    if (!raw) throw new Error("Empty response from Groq");

    const parsed = JSON.parse(raw) as { joke?: string };
    if (!parsed.joke) throw new Error("Invalid format from Groq");

    // Optionally save the remixed joke to DB
    const { data: inserted } = await supabase
      .from("jokes")
      .insert({
        content: parsed.joke,
        language: language ?? "english",
        mood: mood ?? "corny",
        source: "ai",
      })
      .select()
      .single();

    return NextResponse.json({
      joke: parsed.joke,
      id: inserted?.id,
    });
  } catch (err) {
    console.error("Remix error:", err);
    return NextResponse.json({ error: "Remix failed" }, { status: 500 });
  }
}