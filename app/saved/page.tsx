"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  getFavorites,
  removeFavorite,
  fetchFavoritesFromDB,
  removeFavoriteFromDB,
  type SavedJoke,
} from "@/lib/favorites";
import { createClient } from "@/lib/supabase-browser";
import { toast } from "sonner";
import UserButton from "@/components/UserButton";
import Footer from "@/components/Footer";

export default function SavedPage() {
  const [list, setList] = useState<SavedJoke[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    async function load() {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const dbFavorites = await fetchFavoritesFromDB();
        setList(dbFavorites);
      } else {
        setList(getFavorites());
      }
      setLoaded(true);
    }
    load();
  }, []);

  async function remove(id: string) {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      await removeFavoriteFromDB(id);
    } else {
      removeFavorite(id);
    }
    setList((prev) => prev.filter((j) => j.id !== id));
    toast.success("Removed from saved");
  }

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
            💾 Your saved jokes
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight">
            <span className="bg-gradient-to-r from-white via-violet-200 to-violet-400 bg-clip-text text-transparent">
              Saved Jokes
            </span>{" "}
            💾
          </h1>
        </div>

        {!loaded ? (
          <p className="text-center text-zinc-500">Loading...</p>
        ) : list.length === 0 ? (
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-8 text-center backdrop-blur">
            <p className="text-zinc-400">
              Wala pa ka&apos;y saved jokes. Adto sa{" "}
              <Link href="/" className="text-violet-400 underline">
                home page
              </Link>{" "}
              ug i-save ang imong paborito!
            </p>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <div className="space-y-4">
              {list.map((j) => (
                <motion.div
                  key={j.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-2xl border border-zinc-800/80 bg-zinc-900/60 p-5 shadow-xl backdrop-blur"
                >
                  <p className="text-lg leading-relaxed text-zinc-100">{j.content}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex flex-wrap gap-2 text-xs">
                      {j.language && (
                        <span className="rounded-full border border-violet-500/20 bg-violet-500/10 px-3 py-1 text-violet-300">
                          {j.language}
                        </span>
                      )}
                      {j.mood && (
                        <span className="rounded-full border border-fuchsia-500/20 bg-fuchsia-500/10 px-3 py-1 text-fuchsia-300">
                          {j.mood}
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => remove(j.id)}
                      className="text-xs font-medium text-red-400 transition hover:text-red-300"
                    >
                      Remove ✕
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </AnimatePresence>
        )}

        <Footer />
      </div>
    </main>
  );
}