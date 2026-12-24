import Link from "next/link";

export const metadata = {
  title: "Contact",
  description: "Get in touch with the JokeForge team.",
};

export default function ContactPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-zinc-950 text-zinc-100">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-violet-600/20 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-fuchsia-600/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-2xl p-6">
        <nav className="mb-10 flex items-center justify-between rounded-2xl border border-zinc-800/80 bg-zinc-900/50 px-4 py-3 backdrop-blur">
          <Link href="/" className="font-bold text-violet-400">
            JokeForge 🎭
          </Link>
          <Link href="/" className="text-sm text-zinc-400 hover:text-white">
            ← Back
          </Link>
        </nav>

        <h1 className="mb-6 text-4xl font-extrabold tracking-tight">
          <span className="bg-gradient-to-r from-white via-violet-200 to-violet-400 bg-clip-text text-transparent">
            Contact
          </span>
        </h1>

        <p className="mb-8 text-zinc-300">
          Questions, feedback, or suggestions? Reach out via GitHub or email.
        </p>

        <div className="space-y-4">
          <a
            href="https://github.com/Seven25-ui/joke-forge/issues"
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-2xl border border-zinc-800/80 bg-zinc-900/60 p-5 transition hover:border-violet-500/50"
          >
            <p className="font-semibold text-zinc-100">🐛 Report an issue</p>
            <p className="text-sm text-zinc-400">
              Open an issue on GitHub — bugs, feature requests, or feedback.
            </p>
          </a>

          <a
            href="https://github.com/Seven25-ui"
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-2xl border border-zinc-800/80 bg-zinc-900/60 p-5 transition hover:border-violet-500/50"
          >
            <p className="font-semibold text-zinc-100">👤 GitHub Profile</p>
            <p className="text-sm text-zinc-400">
              Follow the developer — Seven25-ui.
            </p>
          </a>
        </div>
      </div>
    </main>
  );
}