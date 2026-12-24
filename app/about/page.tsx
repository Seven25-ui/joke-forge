import Link from "next/link";

export const metadata = {
  title: "About",
  description: "Learn more about JokeForge — AI-powered Pinoy joke generator.",
};

export default function AboutPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-zinc-950 text-zinc-100">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-violet-600/20 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-fuchsia-600/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-2xl p-6">
        <nav className="mb-10 flex items-center justify-between rounded-2xl border border-zinc-800/80 bg-zinc-900/50 px-4 py-3 backdrop-blur">
          <Link href="/" className="font-bold text-violet-400">
            JokeForge 🎭
          </Link>
          <div className="flex gap-4 text-sm">
            <Link href="/" className="text-zinc-400 transition hover:text-white">
              Generator
            </Link>
            <Link href="/battle" className="text-zinc-400 transition hover:text-white">
              Battle ⚔️
            </Link>
            <Link href="/leaderboard" className="text-zinc-400 transition hover:text-white">
              Leaderboard 🏆
            </Link>
          </div>
        </nav>

        <h1 className="mb-6 text-4xl font-extrabold tracking-tight">
          <span className="bg-gradient-to-r from-white via-violet-200 to-violet-400 bg-clip-text text-transparent">
            About JokeForge
          </span>
        </h1>

        <div className="space-y-6 text-zinc-300">
          <p>
            <strong className="text-zinc-100">JokeForge</strong> is an
            AI-powered Pinoy joke generator built with Next.js 16, Groq LLM,
            and Supabase. It generates original jokes in Bisaya, Tagalog, and
            English across five moods: corny, hugot, programming, office, and
            dark-safe.
          </p>

          <p>
            The app features a <strong>Joke Battle</strong> system with Elo
            ranking, a <strong>Leaderboard</strong> with filters,{" "}
            <strong>Favorites</strong> synced to your account,{" "}
            <strong>Remix</strong> (AI rewrites jokes),{" "}
            <strong>Share Card</strong> (download PNG), and{" "}
            <strong>Voice TTS</strong> (listen to jokes).
          </p>

          <h2 className="pt-4 text-2xl font-bold text-zinc-100">
            Tech Stack
          </h2>
          <ul className="list-disc space-y-2 pl-6">
            <li>Next.js 16 (App Router, Turbopack)</li>
            <li>TypeScript + Tailwind CSS v4</li>
            <li>Groq LLM (openai/gpt-oss-120b)</li>
            <li>Supabase (PostgreSQL + Auth + RLS)</li>
            <li>Framer Motion + Sonner</li>
            <li>html2canvas-pro (PNG export)</li>
            <li>Vercel (deployment)</li>
          </ul>

          <h2 className="pt-4 text-2xl font-bold text-zinc-100">
            Built by
          </h2>
          <p>
            <a
              href="https://github.com/Seven25-ui"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-violet-400 hover:text-violet-300"
            >
              Seven25-ui
            </a>{" "}
            — built with 🤘 for the Pinoy developer community.
          </p>
        </div>

        <div className="mt-12 rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-6 text-center text-sm text-zinc-500 backdrop-blur">
          <Link href="/" className="text-violet-400 hover:text-violet-300">
            ← Back to Generator
          </Link>
        </div>
      </div>
    </main>
  );
}