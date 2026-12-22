import Groq from "groq-sdk";
import { buildJokePrompt } from "./prompts";
import type { Language, Mood } from "./types";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function generateJokes(
  language: Language,
  mood: Mood,
  count = 3
): Promise<string[]> {
  const completion = await groq.chat.completions.create({
    model: "openai/gpt-oss-120b", // ✅ gigamit ang bag-ong Groq production model
    messages: [
      { role: "system", content: "You output only valid JSON." },
      { role: "user", content: buildJokePrompt(language, mood, count) },
    ],
    response_format: { type: "json_object" },
    temperature: 0.9,
  });

  const raw = completion.choices[0].message.content;
  if (!raw) throw new Error("Empty response from Groq");

  const parsed = JSON.parse(raw) as { jokes?: string[] };
  if (!parsed.jokes || !Array.isArray(parsed.jokes)) {
    throw new Error("Invalid joke format from Groq");
  }
  return parsed.jokes;
}