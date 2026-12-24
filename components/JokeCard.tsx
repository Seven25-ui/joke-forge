"use client";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { toast } from "sonner";
import {
  isFavorite,
  toggleFavorite,
  saveFavoriteToDB,
  removeFavoriteFromDB,
  type SavedJoke,
} from "@/lib/favorites";
import { createClient } from "@/lib/supabase-browser";
import { MOOD_THEMES } from "@/lib/moodTheme";
import { playPop, speak } from "@/lib/sound";
import type { Mood } from "@/lib/types";
import Mascot from "./Mascot";

const ShareCard = dynamic(() => import("./ShareCard"), {
  ssr: false,
  loading: () => (
    <div className="h-40 animate-pulse rounded-2xl border border-zinc-800 bg-zinc-900/60" />
  ),
});

interface Props {
  content: string;
  language?: string;
  mood?: Mood;
  jokeId?: string;
}

export default function JokeCard({ content, language, mood, jokeId }: Props) {
  const [copied, setCopied] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [reacted, setReacted] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [remixing, setRemixing] = useState(false);
  const [displayContent, setDisplayContent] = useState(content);

  const theme = mood ? MOOD_THEMES[mood] : null;

  useEffect(() => {
    setDisplayContent(content);
  }, [content]);

  useEffect(() => {
    if (!jokeId) return;
    const id = jokeId;
    let active = true;
    async function check() {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (!active) return;
      if (user) {
        try {
          const res = await fetch("/api/favorites");
          const data = await res.json();
          const inDB = (data.favorites ?? []).some(
            (f: { joke_id: string }) => f.joke_id === id
          );
          if (active) setSaved(inDB);
        } catch {
          if (active) setSaved(false);
        }
      } else {
        if (active) setSaved(isFavorite(id));
      }
    }
    check();
    return () => {
      active = false;
    };
  }, [jokeId]);

  async function copy() {
    await navigator.clipboard.writeText(displayContent);
    setCopied(true);
    toast.success("Copied to clipboard! 📋");
    setTimeout(() => setCopied(false), 1500);
  }

  async function react(type: "laugh" | "fire" | "skull") {
    if (!jokeId || reacted) return;
    setReacted(type);
    playPop();
    try {
      await fetch("/api/react", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jokeId, reaction: type }),
      });
      toast.success("Reacted! 😂");
    } catch (err) {
      console.error(err);
    }
  }

  async function toggleSave() {
    if (!jokeId) return;
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();

    const joke: SavedJoke = {
      id: jokeId,
      content: displayContent,
      language,
      mood,
      savedAt: Date.now(),
    };

    if (user) {
      if (saved) {
        const ok = await removeFavoriteFromDB(jokeId);
        if (ok) {
          setSaved(false);
          toast.success("Removed from saved");
        }
      } else {
        const ok = await saveFavoriteToDB(joke);
        if (ok) {
          setSaved(true);
          toast.success("Saved! 💾");
        }
      }
    } else {
      const nowSaved = toggleFavorite(joke);
      setSaved(nowSaved);
      toast.success(nowSaved ? "Saved! 💾" : "Removed from saved");
    }
    playPop();
  }

  function listen() {
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    setSpeaking(true);
    speak(displayContent);
    setTimeout(() => setSpeaking(false), displayContent.length * 80);
  }

  async function remix() {
    if (remixing) return;
    setRemixing(true);
    try {
      const res = await fetch("/api/remix", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jokeId,
          content: displayContent,
          language,
          mood,
        }),
      });
      if (!res.ok) throw new Error("Remix failed");
      const data = await res.json();
      setDisplayContent(data.joke);
      toast.success("Remixed! 🔄");
    } catch (err) {
      console.error(err);
      toast.error("Remix failed 😢");
    } finally {
      setRemixing(false);
    }
  }

  function shareUrl(platform: "facebook" | "twitter" | "whatsapp" | "telegram") {
    const url = encodeURIComponent("https://joke-forge.vercel.app");
    const text = encodeURIComponent(`"${displayContent}" — JokeForge 🎭`);
    const map = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${text}`,
      twitter: `https://twitter.com/intent/tweet?text=${text}&url=${url}`,
      whatsapp: `https://wa.me/?text=${text}%20${url}`,
      telegram: `https://t.me/share/url?url=${url}&text=${text}`,
    };
    window.open(map[platform], "_blank", "noopener,noreferrer");
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`group relative overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-900/60 p-5 shadow-xl backdrop-blur transition ${
        theme?.cardBorder ?? "hover:border-violet-500/50"
      } hover:shadow-violet-900/20`}
    >
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${
          theme?.gradient ?? "from-violet-500/5 via-transparent to-fuchsia-500/5"
        } opacity-0 transition group-hover:opacity-100`}
      />

      <div className="relative">
        <div className="flex items-start gap-3">
          {mood && <Mascot mood={mood} size="sm" />}
          <p className="flex-1 text-lg leading-relaxed text-zinc-100">
            {displayContent}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex flex-wrap gap-2 text-xs">
            {language && (
              <span className="rounded-full border border-violet-500/20 bg-violet-500/10 px-3 py-1 text-violet-300">
                {language}
              </span>
            )}
            {mood && theme && (
              <span className={`rounded-full border px-3 py-1 ${theme.badge}`}>
                {theme.label}
              </span>
            )}
          </div>

          <div className="flex flex-wrap gap-3">
            {jokeId && (
              <button
                type="button"
                onClick={() => react("laugh")}
                disabled={!!reacted}
                className={`text-xs transition ${
                  reacted === "laugh" ? "opacity-50" : "hover:scale-125"
                }`}
              >
                😂
              </button>
            )}
            {jokeId && (
              <button
                type="button"
                onClick={() => react("fire")}
                disabled={!!reacted}
                className={`text-xs transition ${
                  reacted === "fire" ? "opacity-50" : "hover:scale-125"
                }`}
              >
                🔥
              </button>
            )}
            {jokeId && (
              <button
                type="button"
                onClick={() => react("skull")}
                disabled={!!reacted}
                className={`text-xs transition ${
                  reacted === "skull" ? "opacity-50" : "hover:scale-125"
                }`}
              >
                💀
              </button>
            )}
            {jokeId && (
              <button
                type="button"
                onClick={toggleSave}
                className="text-xs font-medium text-violet-400 transition hover:text-violet-300"
              >
                {saved ? "Saved 💾" : "Save 💾"}
              </button>
            )}
            <button
              type="button"
              onClick={remix}
              disabled={remixing}
              className="text-xs font-medium text-violet-400 transition hover:text-violet-300 disabled:opacity-50"
            >
              {remixing ? "Remixing... 🔄" : "Remix 🔄"}
            </button>
            <button
              type="button"
              onClick={listen}
              className="text-xs font-medium text-violet-400 transition hover:text-violet-300"
            >
              {speaking ? "Stop 🔊" : "Listen 🔊"}
            </button>
            <button
              type="button"
              onClick={() => setShowShare(!showShare)}
              className="text-xs font-medium text-violet-400 transition hover:text-violet-300"
            >
              {showShare ? "Close" : "Share 🖼️"}
            </button>
            <button
              type="button"
              onClick={copy}
              className="text-xs font-medium text-violet-400 transition hover:text-violet-300"
            >
              {copied ? "Copied ✅" : "Copy"}
            </button>
          </div>
        </div>

        {showShare && (
          <div className="mt-4 space-y-4 border-t border-zinc-800 pt-4">
            <ShareCard
              content={displayContent}
              language={language ?? "english"}
              mood={mood ?? "corny"}
            />

            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
                Share via
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => shareUrl("facebook")}
                  className="rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-xs font-medium text-blue-300 transition hover:bg-blue-500/20"
                >
                  Facebook
                </button>
                <button
                  type="button"
                  onClick={() => shareUrl("twitter")}
                  className="rounded-full border border-zinc-500/30 bg-zinc-500/10 px-4 py-2 text-xs font-medium text-zinc-300 transition hover:bg-zinc-500/20"
                >
                  X / Twitter
                </button>
                <button
                  type="button"
                  onClick={() => shareUrl("whatsapp")}
                  className="rounded-full border border-green-500/30 bg-green-500/10 px-4 py-2 text-xs font-medium text-green-300 transition hover:bg-green-500/20"
                >
                  WhatsApp
                </button>
                <button
                  type="button"
                  onClick={() => shareUrl("telegram")}
                  className="rounded-full border border-sky-500/30 bg-sky-500/10 px-4 py-2 text-xs font-medium text-sky-300 transition hover:bg-sky-500/20"
                >
                  Telegram
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}