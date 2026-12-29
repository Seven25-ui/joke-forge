"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import JokeCard from "./JokeCard";
import MoodSelector from "./MoodSelector";
import Mascot from "./Mascot";
import WalkingSkeleton from "./WalkingSkeleton";
import { MOOD_THEMES } from "@/lib/moodTheme";
import { playDrumRoll } from "@/lib/sound";
import type { Joke, Mood } from "@/lib/types";

const LANGUAGES = ["bisaya", "tagalog", "english"] as const;
const MOODS = ["corny", "hugot", "programming", "office", "dark-safe"] as const;

export default function Generator() {
  const [language, setLanguage] = useState<string>("bisaya");
  const [mood, setMood] = useState<Mood>("corny");
  const [jokes, setJokes] = useState<Joke[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const theme = MOOD_THEMES[mood];

  async function generate() {
    setLoading(true);
    setError(null);
    setJokes([]);
    playDrumRoll();
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ language, mood }),
      });
      if (!res.ok) throw new Error("API error");
      const data = await res.json();
      setJokes(data.jokes ?? []);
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
    <>
    <div
      className={`space-y-6 rounded-3xl border border-zinc-800/80 bg-zinc-900/40 p-6 backdrop-blur transition-colors ${
        theme?.glow ? `shadow-lg ${theme.glow}` : ""
      }`}
    >
      {/* Mascot + Mood indicator */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Mascot mood={mood} size="md" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
              Current mood
            </p>
            <p className="text-lg font-bold text-zinc-100">{theme?.label ?? mood}</p>
          </div>
        </div>
      </div>

      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-zinc-500">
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
                  ? "bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-lg shadow-violet-600/30"
                  : "bg-zinc-800/80 text-zinc-300 hover:bg-zinc-700"
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-zinc-500">
          Mood
        </p>
        <MoodSelector moods={MOODS} selected={mood} onSelect={(m) => setMood(m as Mood)} />
      </div>

      <motion.button
        type="button"
        onClick={generate}
        disabled={loading}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full rounded-xl bg-gradient-to-r from-violet-600 via-fuchsia-600 to-violet-600 bg-[length:200%_100%] py-3.5 font-semibold text-white shadow-lg shadow-violet-600/30 transition-all hover:bg-[position:100%_0] disabled:opacity-50"
      >
        {loading ? "Generating jokes... ✨" : "Generate Jokes 🔥"}
      </motion.button>

      {error && (
        <p className="rounded-xl border border-red-900/50 bg-red-950/40 px-4 py-3 text-sm text-red-300">
          {error}
        </p>
      )}

      {loading && (
        <div className="space-y-4">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-32 animate-pulse rounded-2xl border border-zinc-700 bg-zinc-800/80"
            >
              <div className="space-y-3 p-5">
                <div className="h-4 w-3/4 rounded bg-zinc-700" />
                <div className="h-4 w-1/2 rounded bg-zinc-700" />
                <div className="mt-4 flex gap-2">
                  <div className="h-6 w-16 rounded-full bg-zinc-700" />
                  <div className="h-6 w-20 rounded-full bg-zinc-700" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && (
        <div className="space-y-4">
          {jokes.map((j) => (
            <JokeCard
              key={j.id}
              content={j.content}
              language={j.language}
              mood={j.mood as Mood}
              jokeId={j.id}
            />
          ))}
        </div>
      )}
    </div>
    {!loading && jokes.length === 0 && <WalkingSkeleton />}
    </>
  );
}