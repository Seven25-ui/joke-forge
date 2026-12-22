"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import JokeCard from "./JokeCard";
import MoodSelector from "./MoodSelector";
import type { Joke } from "@/lib/types";

const LANGUAGES = ["bisaya", "tagalog", "english"] as const;
const MOODS = ["corny", "hugot", "programming", "office", "dark-safe"] as const;

export default function Generator() {
  const [language, setLanguage] = useState<string>("bisaya");
  const [mood, setMood] = useState<string>("corny");
  const [jokes, setJokes] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function generate() {
    setLoading(true);
    setError(null);
    setJokes([]);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ language, mood }),
      });
      if (!res.ok) throw new Error("API error");
      const data = await res.json();
      setJokes(
        data.jokes?.map((j: Joke | { content: string }) => j.content) ?? []
      );
      toast.success("Jokes generated! 🔥");
    } catch (err) {
      console.error(err);
      setError("Wala makagenerate og jokes. Check API keys / console.");
      toast.error("Generation failed 😢");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Language selector */}
      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">
          Language
        </p>
        <div className="flex flex-wrap gap-2">
          {LANGUAGES.map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => setLanguage(l)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                language === l
                  ? "bg-violet-600 text-white shadow-md shadow-violet-600/30"
                  : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      {/* Mood selector */}
      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">
          Mood
        </p>
        <MoodSelector moods={MOODS} selected={mood} onSelect={setMood} />
      </div>

      {/* Generate button */}
      <motion.button
        type="button"
        onClick={generate}
        disabled={loading}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full rounded-xl bg-violet-600 py-3 font-semibold text-white transition hover:bg-violet-500 disabled:opacity-50"
      >
        {loading ? "Nag-isip pa ang AI... 🤔" : "Generate Jokes 🔥"}
      </motion.button>

      {/* Error */}
      {error && (
        <p className="rounded-lg bg-red-950/50 px-4 py-2 text-sm text-red-400">
          {error}
        </p>
      )}

      {/* Jokes */}
      <div className="space-y-4">
        {jokes.map((j, i) => (
          <JokeCard key={i} content={j} language={language} mood={mood} />
        ))}
      </div>
    </div>
  );
}