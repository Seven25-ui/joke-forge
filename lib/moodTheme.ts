import type { Mood } from "./types";

export interface MoodTheme {
  label: string;
  mascot: string;
  gradient: string;
  glow: string;
  badge: string;
  cardBorder: string;
}

export const MOOD_THEMES: Record<Mood, MoodTheme> = {
  corny: {
    label: "Corny",
    mascot: "🤪",
    gradient: "from-yellow-500/20 via-orange-500/10 to-transparent",
    glow: "bg-yellow-500/20",
    badge: "border-yellow-500/30 bg-yellow-500/10 text-yellow-300",
    cardBorder: "hover:border-yellow-500/50",
  },
  hugot: {
    label: "Hugot",
    mascot: "😢",
    gradient: "from-pink-500/20 via-fuchsia-500/10 to-transparent",
    glow: "bg-pink-500/20",
    badge: "border-pink-500/30 bg-pink-500/10 text-pink-300",
    cardBorder: "hover:border-pink-500/50",
  },
  programming: {
    label: "Programming",
    mascot: "🤓",
    gradient: "from-emerald-500/20 via-cyan-500/10 to-transparent",
    glow: "bg-emerald-500/20",
    badge: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
    cardBorder: "hover:border-emerald-500/50",
  },
  office: {
    label: "Office",
    mascot: "😑",
    gradient: "from-blue-500/20 via-indigo-500/10 to-transparent",
    glow: "bg-blue-500/20",
    badge: "border-blue-500/30 bg-blue-500/10 text-blue-300",
    cardBorder: "hover:border-blue-500/50",
  },
  "dark-safe": {
    label: "Dark-Safe",
    mascot: "😈",
    gradient: "from-red-500/20 via-zinc-500/10 to-transparent",
    glow: "bg-red-500/20",
    badge: "border-red-500/30 bg-red-500/10 text-red-300",
    cardBorder: "hover:border-red-500/50",
  },
};