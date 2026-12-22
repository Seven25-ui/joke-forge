"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import ShareCard from "./ShareCard";

interface Props {
  content: string;
  language?: string;
  mood?: string;
}

export default function JokeCard({ content, language, mood }: Props) {
  const [copied, setCopied] = useState(false);
  const [showShare, setShowShare] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(content);
    setCopied(true);
    toast.success("Copied to clipboard! 📋");
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="group relative overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-900/60 p-5 shadow-xl backdrop-blur transition hover:border-violet-500/50 hover:shadow-violet-900/20"
    >
      {/* subtle gradient glow */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-violet-500/5 via-transparent to-fuchsia-500/5 opacity-0 transition group-hover:opacity-100" />

      <div className="relative">
        <p className="text-lg leading-relaxed text-zinc-100">{content}</p>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex flex-wrap gap-2 text-xs">
            {language && (
              <span className="rounded-full border border-violet-500/20 bg-violet-500/10 px-3 py-1 text-violet-300">
                {language}
              </span>
            )}
            {mood && (
              <span className="rounded-full border border-fuchsia-500/20 bg-fuchsia-500/10 px-3 py-1 text-fuchsia-300">
                {mood}
              </span>
            )}
          </div>

          <div className="flex gap-3">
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
          <div className="mt-4 border-t border-zinc-800 pt-4">
            <ShareCard
              content={content}
              language={language ?? "english"}
              mood={mood ?? "corny"}
            />
          </div>
        )}
      </div>
    </motion.div>
  );
}