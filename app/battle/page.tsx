"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

interface Joke {
  id: string;
  content: string;
}

export default function BattlePage() {
  const [jokes, setJokes] = useState<Joke[]>([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");

  async function load() {
    setLoading(true);
    setMsg("");
    try {
      const res = await fetch("/api/battle");
      const data = await res.json();
      setJokes(data.jokes ?? []);
    } catch (err) {
      console.error(err);
      setMsg("Wala makaload og battle.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function vote(winnerId: string, loserId: string) {
    if (!winnerId || !loserId) return;
    setMsg("Voting...");
    try {
      await fetch("/api/vote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          winnerId,
          loserId,
          voterFingerprint: crypto.randomUUID(),
        }),
      });
      setMsg("Voted! Next battle...");
      setTimeout(load, 800);
    } catch (err) {
      console.error(err);
      setMsg("Vote failed.");
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-zinc-950 to-zinc-900 p-6 text-zinc-100">
      <div className="mx-auto max-w-3xl">
        <nav className="mb-8 flex items-center justify-between text-sm">
          <Link href="/" className="font-bold text-violet-400">
            JokeForge 🎭
          </Link>
          <div className="flex gap-4">
            <Link href="/" className="text-zinc-400 hover:text-white">
              Generator
            </Link>
            <Link href="/leaderboard" className="text-zinc-400 hover:text-white">
              Leaderboard 🏆
            </Link>
          </div>
        </nav>

        <h1 className="mb-2 text-3xl font-bold">Joke Battle ⚔️</h1>
        <p className="mb-6 text-sm text-zinc-400">
          Tap the funnier joke — Elo updates live.
        </p>

        {msg && <p className="mb-4 text-sm text-violet-400">{msg}</p>}

        {loading ? (
          <p className="text-zinc-400">Loading battle... ⚔️</p>
        ) : jokes.length < 2 ? (
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-6 text-center">
            <p className="text-zinc-400">
              Kulang pa ang jokes sa pool. Generate sa{" "}
              <Link href="/" className="text-violet-400 underline">
                home page
              </Link>{" "}
              una.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {jokes.map((j) => {
              const other = jokes.find((x) => x.id !== j.id);
              return (
                <button
                  key={j.id}
                  type="button"
                  onClick={() => vote(j.id, other?.id ?? "")}
                  className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5 text-left text-zinc-100 transition hover:border-violet-500 hover:bg-zinc-900"
                >
                  {j.content}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}