import Link from "next/link";
import { Suspense } from "react";
import { supabase } from "@/lib/supabase";

export const instant = false;

async function LeaderboardList() {
  const { data: jokes } = await supabase
    .from("jokes")
    .select("id, content, language, mood, elo")
    .order("elo", { ascending: false })
    .limit(50);

  if (!jokes || jokes.length === 0) {
    return (
      <p className="text-zinc-400">
        Wala pa&apos;y jokes. Generate sa{" "}
        <Link href="/" className="text-violet-400 underline">
          home page
        </Link>{" "}
        una.
      </p>
    );
  }

  return (
    <ol className="space-y-3">
      {jokes.map((j, i) => (
        <li
          key={j.id}
          className="flex items-start gap-4 rounded-xl border border-zinc-800 bg-zinc-900/70 p-4"
        >
          <span className="text-lg font-bold text-violet-400">
            #{i + 1}
          </span>
          <div>
            <p className="text-zinc-100">{j.content}</p>
            <p className="mt-1 text-xs text-zinc-500">
              {j.language} · {j.mood} · Elo {j.elo}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function LeaderboardPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-zinc-950 to-zinc-900 p-6 text-zinc-100">
      <div className="mx-auto max-w-2xl">
        <nav className="mb-8 flex items-center justify-between text-sm">
          <Link href="/" className="font-bold text-violet-400">
            JokeForge 🎭
          </Link>
          <div className="flex gap-4">
            <Link href="/" className="text-zinc-400 hover:text-white">
              Generator
            </Link>
            <Link href="/battle" className="text-zinc-400 hover:text-white">
              Battle ⚔️
            </Link>
          </div>
        </nav>

        <h1 className="mb-2 text-3xl font-bold">Leaderboard 🏆</h1>
        <p className="mb-6 text-sm text-zinc-400">
          Top jokes ranked by Elo.
        </p>

        <Suspense fallback={<p className="text-zinc-500">Loading leaderboard... ⏳</p>}>
          <LeaderboardList />
        </Suspense>
      </div>
    </main>
  );
}