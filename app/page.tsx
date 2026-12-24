import Link from "next/link";
import Generator from "@/components/Generator";
import TrendingFeed from "@/components/TrendingFeed";
import Stats from "@/components/Stats";
import UserButton from "@/components/UserButton";
import { supabase } from "@/lib/supabase";

export const instant = false;

export default async function Home() {
  const { data: topJokes } = await supabase
    .from("jokes")
    .select("id, content, language, mood, elo")
    .order("elo", { ascending: false })
    .limit(1);

  const jokeOfTheDay = topJokes?.[0];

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
              href="/saved"
              className="whitespace-nowrap text-zinc-400 transition hover:text-white"
            >
              Saved 💾
            </Link>
            <Link
              href="/leaderboard"
              className="hidden whitespace-nowrap text-zinc-400 transition hover:text-white sm:inline"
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
            ✨ AI-Powered · Bisaya · Tagalog · English
          </div>
          <h1 className="text-5xl font-extrabold tracking-tight">
            <span className="bg-gradient-to-r from-white via-violet-200 to-violet-400 bg-clip-text text-transparent">
              JokeForge
            </span>{" "}
            <span className="drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]">🎭</span>
          </h1>
          <p className="mt-3 text-zinc-400">
            Generate original Pinoy jokes in seconds — powered by AI.
          </p>
        </div>

        {jokeOfTheDay && (
          <div className="mb-8 rounded-2xl border border-violet-500/30 bg-gradient-to-br from-violet-950/40 to-zinc-900/60 p-6 shadow-xl backdrop-blur">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-300">
              🏆 Joke of the Day
            </div>
            <p className="text-lg leading-relaxed text-zinc-100">
              {jokeOfTheDay.content}
            </p>
            <div className="mt-3 flex flex-wrap gap-2 text-xs">
              <span className="rounded-full border border-violet-500/20 bg-violet-500/10 px-3 py-1 text-violet-300">
                {jokeOfTheDay.language}
              </span>
              <span className="rounded-full border border-fuchsia-500/20 bg-fuchsia-500/10 px-3 py-1 text-fuchsia-300">
                {jokeOfTheDay.mood}
              </span>
              <span className="rounded-full bg-zinc-800 px-3 py-1 text-zinc-400">
                Elo {jokeOfTheDay.elo}
              </span>
            </div>
          </div>
        )}

        <Stats />

        <TrendingFeed />

        <Generator />

        <footer className="mt-12 rounded-2xl border border-zinc-800/80 bg-zinc-900/40 px-6 py-5 text-center text-xs text-zinc-500 backdrop-blur">
          <p>
            Built with 🤘 by{" "}
            <a
              href="https://github.com/Seven25-ui"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-violet-400 transition hover:text-violet-300"
            >
              Seven25-ui
            </a>
            {" · "}
            <a
              href="https://github.com/Seven25-ui/joke-forge"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-zinc-300"
            >
              GitHub Repo
            </a>
            {" · "}
            <a
              href="https://joke-forge.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-zinc-300"
            >
              Live Demo
            </a>
          </p>
          <p className="mt-2 text-zinc-600">
            Next.js 16 · Groq LLM · Supabase · Tailwind CSS
          </p>
        </footer>
      </div>
    </main>
  );
}