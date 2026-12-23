"use client";
import { motion } from "framer-motion";
import type { Mood } from "@/lib/types";
import { MOOD_THEMES } from "@/lib/moodTheme";

interface Props {
  mood: Mood;
  size?: "sm" | "md" | "lg";
}

export default function Mascot({ mood, size = "md" }: Props) {
  const theme = MOOD_THEMES[mood];
  const sizeClass = size === "lg" ? "text-7xl" : size === "sm" ? "text-2xl" : "text-4xl";

  return (
    <motion.div
      animate={{
        y: [0, -8, 0],
        rotate: [0, 4, -4, 0],
      }}
      transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      className={`${sizeClass} drop-shadow-[0_0_20px_rgba(168,85,247,0.5)]`}
    >
      {theme.mascot}
    </motion.div>
  );
}