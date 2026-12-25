"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import UserButton from "@/components/UserButton";
import Footer from "@/components/Footer";

interface Joke {
  id: string;
  content: string;
}

export default function BattlePage() {
  const [jokes, setJokes] = useState<Joke[]>([]);
  const [loading, setLoading] = useState(true);
  const [voting, setVoting] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch("/api/battle");
      const data = await res.json();
      setJokes(data.jokes ?? []);
    } catch (err) {
      console.error(err);
      toast.error("Wala makaload og battle 😢");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function vote(winnerId: string, loserId: string) {
    if (!winnerId || !loserId || voting) return;
    setVoting(true);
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
      toast.success("Voted! Elo updated ⚔️");
      setTimeout(() => {
        load();
        setVoting(false);
      }, 800);
    } catch (err) {
      console.error(err);
      toast.error("Vote failed 😢");
      setVoting(false);
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-zinc-950 text-zinc-100">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-violet-600/20 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-fuchsia-600/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-3xl p-6">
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
            ⚔️ Tap to vote · Elo updates live
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight">
            <span className="bg-gradient-to-r from-white via-violet-200 to-violet-400 bg-clip-text text-transparent">
              Joke Battle
            </span>{" "}
            ⚔️
          </h1>

          <div className="mt-4 flex justify-center">
            <button
              type="button"
              onClick={load}
              disabled={loading || voting}
              className="rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-xs font-medium text-violet-300 transition hover:bg-violet-500/20 disabled:opacity-50"
            >
              {loading ? "Loading..." : "🔄 New Battle"}
            </button>
          </div>
        </div>

        {loading ? (
          <div className="grid gap-4 md:grid-cols-2">
            {[0, 1].map((i) => (
              <div
                key={i}
                className="h-40 animate-pulse rounded-2xl border border-zinc-700 bg-zinc-800/80"
              />
            ))}
          </div>
        ) : jokes.length < 2 ? (
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-8 text-center backdrop-blur">
            <p className="text-zinc-400">
              Kulang pa ang jokes sa pool. Generate sa{" "}
              <Link href="/" className="text-violet-400 underline">
                home page
              </Link>{" "}
              una.
            </p>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={jokes.map((j) => j.id).join("-")}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid gap-4 md:grid-cols-2"
            >
              {jokes.map((j) => {
                const other = jokes.find((x) => x.id !== j.id);
                return (
                  <motion.button
                    key={j.id}
                    type="button"
                    disabled={voting}
                    whileHover={{ scale: 1.02, y: -4 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => vote(j.id, other?.id ?? "")}
                    className="group relative overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-900/60 p-6 text-left text-zinc-100 shadow-xl backdrop-blur transition hover:border-violet-500/60 hover:shadow-violet-900/30 disabled:opacity-50"
                  >
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-violet-500/5 via-transparent to-fuchsia-500/5 opacity-0 transition group-hover:opacity-100" />
                    <p className="relative text-lg leading-relaxed">{j.content}</p>
                    <p className="relative mt-4 text-xs font-medium text-violet-400 opacity-0 transition group-hover:opacity-100">
                      Vote this → 🏆
                    </p>
                  </motion.button>
                );
              })}
            </motion.div>
          </AnimatePresence>
        )}

        <Footer />
      </div>
    </main>
  );
}