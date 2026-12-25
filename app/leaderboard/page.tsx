import Link from "next/link";
import { Suspense } from "react";
import { supabase } from "@/lib/supabase";
import LeaderboardFilters from "@/components/LeaderboardFilters";
import UserButton from "@/components/UserButton";
import Footer from "@/components/Footer";

export const instant = false;

interface Props {
  searchParams: Promise<{ language?: string; mood?: string }>;
}

async function LeaderboardList({
  language,
  mood,
}: {
  language?: string;
  mood?: string;
}) {
  let query = supabase
    .from("jokes")
    .select("id, content, language, mood, elo")
    .order("elo", { ascending: false })
    .limit(50);

  if (language) query = query.eq("language", language);
  if (mood) query = query.eq("mood", mood);

  const { data: jokes } = await query;

  if (!jokes || jokes.length === 0) {
    return (
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-8 text-center backdrop-blur">
        <p className="text-zinc-400">
          Wala pa&apos;y jokes nga mo-match sa filter. Sulayi og usab o{" "}
          <Link href="/" className="text-violet-400 underline">
            generate
          </Link>{" "}
          una.
        </p>
      </div>
    );
  }

  const medals = ["🥇", "🥈", "🥉"];

  return (
    <ol className="space-y-3">
      {jokes.map((j, i) => (
        <li
          key={j.id}
          className="group relative overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-900/60 p-5 shadow-xl backdrop-blur transition hover:border-violet-500/50 hover:shadow-violet-900/20"
        >
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-violet-500/5 via-transparent to-fuchsia-500/5 opacity-0 transition group-hover:opacity-100" />
          <div className="relative flex items-start gap-4">
            <span className="w-10 shrink-0 text-lg font-bold text-violet-400">
              {i < 3 ? medals[i] : `#${i + 1}`}
            </span>
            <div className="flex-1">
              <p className="leading-relaxed text-zinc-100">{j.content}</p>
              <div className="mt-3 flex flex-wrap gap-2 text-xs">
                <span className="rounded-full border border-violet-500/20 bg-violet-500/10 px-3 py-1 text-violet-300">
                  {j.language}
                </span>
                <span className="rounded-full border border-fuchsia-500/20 bg-fuchsia-500/10 px-3 py-1 text-fuchsia-300">
                  {j.mood}
                </span>
                <span className="rounded-full bg-zinc-800 px-3 py-1 text-zinc-400">
                  Elo {j.elo}
                </span>
              </div>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}

export default async function LeaderboardPage({ searchParams }: Props) {
  const params = await searchParams;
  const language = params.language;
  const mood = params.mood;

  return (
    <main className="relative min-h-screen overflow-hidden bg-zinc-950 text-zinc-100">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-violet-600/20 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-fuchsia-600/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-2xl p-6">
        <nav className="mb-10 flex items-center justify-between gap-2 rounded-2xl border border-zinc-800/80 bg-zinc-900/50 px-3 py-2.5 backdrop-blur sm:px-4 sm:py-3">
          <Link href="/" className="shrink-0 font-bold text-violet-400">
            JokeForge 🎭
          </Link>

          <div className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto text-xs sm:gap-4 sm:text-sm">
            <Link
              href="/search"
              className="whitespace-nowrap text-zinc-400 transition hover:text-white"
            >
              Search 🔍
            </Link>
            <Link
              href="/"
              className="hidden whitespace-nowrap text-zinc-400 transition hover:text-white sm:inline"
            >
              Generator
            </Link>
            <Link
              href="/battle"
              className="whitespace-nowrap text-zinc-400 transition hover:text-white"
            >
              Battle ⚔️
            </Link>
            <Link
              href="/saved"
              className="whitespace-nowrap text-zinc-400 transition hover:text-white"
            >
              Saved 💾
            </Link>
          </div>

          <div className="shrink-0">
            <UserButton />
          </div>
        </nav>

        <div className="mb-8 text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1 text-xs font-medium text-violet-300">
            🏆 Top jokes ranked by Elo
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight">
            <span className="bg-gradient-to-r from-white via-violet-200 to-violet-400 bg-clip-text text-transparent">
              Leaderboard
            </span>{" "}
            🏆
          </h1>
        </div>

        <LeaderboardFilters language={language} mood={mood} />

        <Suspense
          fallback={
            <div className="space-y-3">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="h-28 animate-pulse rounded-2xl border border-zinc-700 bg-zinc-800/80"
                />
              ))}
            </div>
          }
        >
          <LeaderboardList language={language} mood={mood} />
        </Suspense>

        <Footer />
      </div>
    </main>
  );
}