import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { MOOD_THEMES } from "@/lib/moodTheme";
import type { Mood } from "@/lib/types";

export default async function TrendingFeed() {
  const { data: jokes } = await supabase
    .from("jokes")
    .select("id, content, language, mood, elo")
    .order("elo", { ascending: false })
    .limit(5);

  if (!jokes || jokes.length === 0) return null;

  return (
    <div className="mb-8">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-zinc-500">
          🔥 Trending Jokes
        </h2>
        <Link
          href="/leaderboard"
          className="text-xs font-medium text-violet-400 transition hover:text-violet-300"
        >
          View all →
        </Link>
      </div>
      <div className="flex gap-3 overflow-x-auto pb-2">
        {jokes.map((j) => {
          const theme = MOOD_THEMES[j.mood as Mood];
          return (
            <div
              key={j.id}
              className="min-w-[260px] max-w-[260px] rounded-2xl border border-zinc-800/80 bg-zinc-900/60 p-4 shadow-lg backdrop-blur"
            >
              <div className="mb-2 flex items-center justify-between">
                <span className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${theme?.badge ?? ""}`}>
                  {theme?.label ?? j.mood}
                </span>
                <span className="text-[10px] text-zinc-500">Elo {j.elo}</span>
              </div>
              <p className="line-clamp-4 text-sm leading-relaxed text-zinc-200">
                {j.content}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}