import type { Language, Mood } from "./types";

export const MOOD_PROMPTS: Record<Mood, string> = {
  corny: "deliberately cheesy, dad-joke energy, pun-heavy",
  hugot: "bitter-sweet, relatable heartbreak or life lesson, hugot lines style",
  programming: "developer humor, bugs, deploy friday, stack overflow, git",
  office: "corporate satire, meetings, deadlines, 'per my last email'",
  "dark-safe": "edgy but not offensive, self-deprecating, existential humor",
};

export const LANGUAGE_PROMPTS: Record<Language, string> = {
  bisaya:
    "Cebuano/Bisaya with natural code-switching to English. Use 'bai', 'lingaw', 'grabe' naturally. NOT forced.",
  tagalog: "Taglish, natural Manila conversational tone",
  english: "Filipino-English humor, relatable to PH context",
};

export function buildJokePrompt(
  language: Language,
  mood: Mood,
  count = 3
): string {
  return `You are a Filipino stand-up comedian writing jokes.
Language style: ${LANGUAGE_PROMPTS[language]}
Mood: ${MOOD_PROMPTS[mood]}

Generate ${count} original joke(s). Rules:
- Max 280 characters each
- Must be genuinely funny, not generic AI slop
- No explanations, no numbering, no quotes
- Avoid: politics, religion, sensitive topics, anything that punches down

Return ONLY valid JSON in this exact shape:
{"jokes": ["joke 1", "joke 2", "joke 3"]}`;
}