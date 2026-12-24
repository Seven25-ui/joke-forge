import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-zinc-950 p-6 text-zinc-100">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-violet-600/20 blur-3xl" />
      </div>

      <div className="relative text-center">
        <div className="mb-6 text-8xl">🎭</div>
        <h1 className="mb-2 text-6xl font-extrabold tracking-tight">
          <span className="bg-gradient-to-r from-white via-violet-200 to-violet-400 bg-clip-text text-transparent">
            404
          </span>
        </h1>
        <p className="mb-8 text-lg text-zinc-400">
          Wala&apos;y joke diri — page not found.
        </p>
        <Link
          href="/"
          className="inline-block rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-3 font-semibold text-white shadow-lg shadow-violet-600/30 transition hover:opacity-90"
        >
          ← Back to Generator
        </Link>
      </div>
    </main>
  );
}