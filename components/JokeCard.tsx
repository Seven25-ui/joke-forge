"use client";
import { useState } from "react";

interface Props {
  content: string;
  language?: string;
  mood?: string;
}

export default function JokeCard({ content, language, mood }: Props) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5 shadow-lg backdrop-blur">
      <p className="text-lg leading-relaxed text-zinc-100">{content}</p>
      <div className="mt-4 flex items-center justify-between">
        <div className="flex flex-wrap gap-2 text-xs">
          {language && (
            <span className="rounded-full bg-zinc-800 px-3 py-1 text-zinc-400">
              {language}
            </span>
          )}
          {mood && (
            <span className="rounded-full bg-zinc-800 px-3 py-1 text-zinc-400">
              {mood}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={copy}
          className="text-xs font-medium text-violet-400 transition hover:text-violet-300"
        >
          {copied ? "Copied ✅" : "Copy"}
        </button>
      </div>
    </div>
  );
}