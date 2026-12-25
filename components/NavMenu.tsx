"use client";
import { useState } from "react";
import Link from "next/link";

const LINKS = [
  { href: "/", label: "Generator 🎭" },
  { href: "/search", label: "Search 🔍" },
  { href: "/battle", label: "Battle ⚔️" },
  { href: "/saved", label: "Saved 💾" },
  { href: "/leaderboard", label: "Leaderboard 🏆" },
];

export default function NavMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
        className="rounded-lg border border-zinc-700 bg-zinc-800 p-2 text-zinc-300 transition hover:bg-zinc-700"
      >
        {open ? (
          <span className="text-sm">✕</span>
        ) : (
          <span className="text-sm">☰</span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 top-full z-50 mt-2 w-48 rounded-2xl border border-zinc-800 bg-zinc-900 p-2 shadow-xl">
          <div className="flex flex-col">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm text-zinc-300 transition hover:bg-zinc-800 hover:text-white"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}