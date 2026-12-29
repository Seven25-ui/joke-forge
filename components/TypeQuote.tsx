"use client";
import { useEffect, useState } from "react";
import { Caveat } from "next/font/google";

const caveat = Caveat({ subsets: ["latin"], weight: "700" });

const QUOTE = "\u201CLife is short, smile while you still have teeth.\u201D";
const SPEED = 130; // ms kada letra: dakoa para mas hinay
const CYCLE = 12000; // parehas sa lakaw sa skeleton

export default function TypeQuote() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const start = Date.now();
    const id = setInterval(() => {
      setCount(Math.min(QUOTE.length, Math.floor(((Date.now() - start) % CYCLE) / SPEED)));
    }, 50);
    return () => clearInterval(id);
  }, []);

  return (
    <p aria-label={QUOTE} className={`${caveat.className} px-4 text-center text-3xl sm:text-4xl leading-snug bg-gradient-to-r from-violet-300 via-fuchsia-300 to-violet-300 bg-clip-text text-transparent`}>
      <span aria-hidden="true">
        {QUOTE.slice(0, count)}
        <span className="animate-pulse text-violet-300">|</span>
        <span className="invisible">{QUOTE.slice(count)}</span>
      </span>
    </p>
  );
}
