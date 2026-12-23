"use client";
import { useRouter, useSearchParams } from "next/navigation";

const LANGUAGES = ["", "bisaya", "tagalog", "english"];
const MOODS = ["", "corny", "hugot", "programming", "office", "dark-safe"];

interface Props {
  language?: string;
  mood?: string;
}

export default function LeaderboardFilters({ language, mood }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();

  function update(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.push(`/leaderboard?${params.toString()}`);
  }

  return (
    <div className="mb-6 flex flex-wrap gap-3 rounded-2xl border border-zinc-800/80 bg-zinc-900/50 p-4 backdrop-blur">
      <div className="flex-1">
        <label className="mb-1 block text-[10px] font-semibold uppercase tracking-widest text-zinc-500">
          Language
        </label>
        <select
          value={language ?? ""}
          onChange={(e) => update("language", e.target.value)}
          className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100 focus:border-violet-500 focus:outline-none"
        >
          {LANGUAGES.map((l) => (
            <option key={l} value={l}>
              {l || "All languages"}
            </option>
          ))}
        </select>
      </div>
      <div className="flex-1">
        <label className="mb-1 block text-[10px] font-semibold uppercase tracking-widest text-zinc-500">
          Mood
        </label>
        <select
          value={mood ?? ""}
          onChange={(e) => update("mood", e.target.value)}
          className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100 focus:border-violet-500 focus:outline-none"
        >
          {MOODS.map((m) => (
            <option key={m} value={m}>
              {m || "All moods"}
            </option>
          ))}
        </select>
      </div>
      {(language || mood) && (
        <div className="flex items-end">
          <button
            type="button"
            onClick={() => router.push("/leaderboard")}
            className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2 text-sm font-medium text-red-300 transition hover:bg-red-500/20"
          >
            Clear
          </button>
        </div>
      )}
    </div>
  );
}