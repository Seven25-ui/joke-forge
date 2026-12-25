"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

const LANGUAGES = ["", "bisaya", "tagalog", "english"];
const MOODS = ["", "corny", "hugot", "programming", "office", "dark-safe"];

interface Props {
  q?: string;
  language?: string;
  mood?: string;
}

export default function SearchFilters({ q, language, mood }: Props) {
  const router = useRouter();
  const [query, setQuery] = useState(q ?? "");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (language) params.set("language", language);
    if (mood) params.set("mood", mood);
    router.push(`/search?${params.toString()}`);
  }

  function updateFilter(key: string, value: string) {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (key === "language" ? value : language) {
      params.set("language", key === "language" ? value : language ?? "");
    }
    if (key === "mood" ? value : mood) {
      params.set("mood", key === "mood" ? value : mood ?? "");
    }
    router.push(`/search?${params.toString()}`);
  }

  return (
    <div className="mb-6 space-y-4 rounded-2xl border border-zinc-800/80 bg-zinc-900/50 p-4 backdrop-blur">
      <form onSubmit={submit} className="flex gap-2">
        <input
          type="text"
          placeholder="Search jokes... (e.g., coffee, git, love)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100 focus:border-violet-500 focus:outline-none"
        />
        <button
          type="submit"
          className="rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-600 px-5 py-2 text-sm font-medium text-white transition hover:opacity-90"
        >
          Search 🔍
        </button>
      </form>

      <div className="flex flex-wrap gap-3">
        <div className="flex-1">
          <label className="mb-1 block text-[10px] font-semibold uppercase tracking-widest text-zinc-500">
            Language
          </label>
          <select
            value={language ?? ""}
            onChange={(e) => updateFilter("language", e.target.value)}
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
            onChange={(e) => updateFilter("mood", e.target.value)}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100 focus:border-violet-500 focus:outline-none"
          >
            {MOODS.map((m) => (
              <option key={m} value={m}>
                {m || "All moods"}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}