import Link from "next/link";
import { Suspense } from "react";
import { supabase } from "@/lib/supabase";
import UserButton from "@/components/UserButton";
import Footer from "@/components/Footer";
import SearchFilters from "@/components/SearchFilters";

export const instant = false;

interface Props {
  searchParams: Promise<{ q?: string; language?: string; mood?: string }>;
}

async function SearchResults({
  q,
  language,
  mood,
}: {
  q?: string;
  language?: string;
  mood?: string;
}) {
  let query = supabase
    .from("jokes")
    .select("id, content, language, mood, elo")
    .order("elo", { ascending: false })
    .limit(50);

  if (q) query = query.ilike("content", `%${q}%`);
  if (language) query = query.eq("language", language);
  if (mood) query = query.eq("mood", mood);

  const { data: jokes } = await query;

  if (!jokes || jokes.length === 0) {
    return (
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-8 text-center backdrop-blur">
        <p className="text-zinc-400">
          Wala&apos;y jokes nga mo-match sa imong search. Sulayi og laing
          keyword o{" "}
          <Link href="/search" className="text-violet-400 underline">
            clear
          </Link>{" "}
          ang filters.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <p className="text-xs text-zinc-500">
        {jokes.length} ka joke{jokes.length > 1 ? "s" : ""} nga nakit-an
      </p>
      <ol className="space-y-3">
        {jokes.map((j) => (
          <li
            key={j.id}
            className="group relative overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-900/60 p-5 shadow-xl backdrop-blur transition hover:border-violet-500/50"
          >
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-violet-500/5 via-transparent to-fuchsia-500/5 opacity-0 transition group-hover:opacity-100" />
            <div className="relative">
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
          </li>
        ))}
      </ol>
    </div>
  );
}

export default async function SearchPage({ searchParams }: Props) {
  const params = await searchParams;
  const q = params.q;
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
          <div className="flex items-center gap-2 text-xs sm:gap-4 sm:text-sm">
            <Link
              href="/battle"
              className="whitespace-nowrap text-zinc-400 transition hover:text-white"
            >
              Battle ⚔️
            </Link>
            <Link
              href="/leaderboard"
              className="whitespace-nowrap text-zinc-400 transition hover:text-white"
            >
              Leaderboard 🏆
            </Link>
          </div>
          <div className="shrink-0">
            <UserButton />
          </div>
        </nav>

        <div className="mb-8 text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1 text-xs font-medium text-violet-300">
            🔍 Search & Filter
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight">
            <span className="bg-gradient-to-r from-white via-violet-200 to-violet-400 bg-clip-text text-transparent">
              Search Jokes
            </span>{" "}
            🔍
          </h1>
          <p className="mt-2 text-sm text-zinc-400">
            Pangitaa ang joke pinaagi sa keyword, language, o mood.
          </p>
        </div>

        <SearchFilters q={q} language={language} mood={mood} />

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
          <SearchResults q={q} language={language} mood={mood} />
        </Suspense>

        <Footer />
      </div>
    </main>
  );
}