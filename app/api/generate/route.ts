import { NextRequest, NextResponse } from "next/server";
import { generateJokes } from "@/lib/groq";
import { supabase } from "@/lib/supabase";
import type { Language, Mood } from "@/lib/types";

export async function POST(req: NextRequest) {
  try {
    const { language, mood } = (await req.json()) as {
      language: Language;
      mood: Mood;
    };

    if (!language || !mood) {
      return NextResponse.json({ error: "missing params" }, { status: 400 });
    }

    const jokes = await generateJokes(language, mood, 3);

    const { data, error } = await supabase
      .from("jokes")
      .insert(jokes.map((content) => ({ content, language, mood })))
      .select();

    if (error) {
      console.error("DB insert error:", error);
      return NextResponse.json({ jokes: jokes.map((content) => ({ content })) });
    }

    return NextResponse.json({ jokes: data });
  } catch (err) {
    console.error("Generate error:", err);
    return NextResponse.json(
      { error: "Failed to generate jokes" },
      { status: 500 }
    );
  }
}