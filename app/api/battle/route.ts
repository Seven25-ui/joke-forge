import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { generateJokes } from "@/lib/groq";
import type { Language, Mood } from "@/lib/types";

export const instant = false;

const LANGUAGES: Language[] = ["bisaya", "tagalog", "english"];
const MOODS: Mood[] = ["corny", "hugot", "programming", "office", "dark-safe"];

export async function GET(req: NextRequest) {
  try {
    // 1. Try random 2 jokes from DB
    const { data: existing, error } = await supabase.rpc("random_jokes", { n: 2 });
    if (error) throw error;

    // 2. Kung kulang (< 2), generate fresh jokes
    if (!existing || existing.length < 2) {
      const lang = LANGUAGES[Math.floor(Math.random() * LANGUAGES.length)];
      const mood = MOODS[Math.floor(Math.random() * MOODS.length)];

      const fresh = await generateJokes(lang, mood, 2);
      const { data: inserted } = await supabase
        .from("jokes")
        .insert(fresh.map((content) => ({ content, language: lang, mood })))
        .select();

      return NextResponse.json({ jokes: inserted ?? [] });
    }

    return NextResponse.json({ jokes: existing });
  } catch (err) {
    console.error("Battle error:", err);
    return NextResponse.json(
      { error: "Failed to load battle" },
      { status: 500 }
    );
  }
}