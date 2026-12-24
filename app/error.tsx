"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-zinc-950 p-6 text-zinc-100">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-red-600/20 blur-3xl" />
      </div>

      <div className="relative text-center">
        <div className="mb-6 text-8xl">😵</div>
        <h1 className="mb-2 text-4xl font-extrabold tracking-tight">
          <span className="bg-gradient-to-r from-white to-red-400 bg-clip-text text-transparent">
            Something went wrong
          </span>
        </h1>
        <p className="mb-8 text-zinc-400">
          Wala makagenerate og joke. Sulayi og usab.
        </p>
        <div className="flex justify-center gap-4">
          <button
            type="button"
            onClick={() => reset()}
            className="rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-3 font-semibold text-white shadow-lg shadow-violet-600/30"
          >
            Try again 🔄
          </button>
          <Link
            href="/"
            className="rounded-xl border border-zinc-700 px-6 py-3 font-semibold text-zinc-300 hover:bg-zinc-800"
          >
            Home
          </Link>
        </div>
      </div>
    </main>
  );
}