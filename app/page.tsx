import Link from "next/link";
import Generator from "@/components/Generator";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-zinc-950 to-zinc-900 p-6 text-zinc-100">
      <div className="mx-auto max-w-2xl">
        {/* Nav */}
        <nav className="mb-8 flex items-center justify-between text-sm">
          <span className="font-bold text-violet-400">JokeForge 🎭</span>
          <div className="flex gap-4">
            <Link href="/battle" className="text-zinc-400 hover:text-white">
              Battle ⚔️
            </Link>
            <Link href="/leaderboard" className="text-zinc-400 hover:text-white">
              Leaderboard 🏆
            </Link>
          </div>
        </nav>

        <h1 className="mb-2 text-4xl font-bold">JokeForge 🎭</h1>
        <p className="mb-8 text-zinc-400">
          AI-powered Pinoy jokes. Bisaya, Tagalog, English.
        </p>

        <Generator />
      </div>
    </main>
  );
}