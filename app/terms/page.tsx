import Link from "next/link";

export const metadata = {
  title: "Terms of Service",
  description: "JokeForge terms of service.",
};

export default function TermsPage() {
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
            Terms of Service
          </span>
        </h1>

        <div className="space-y-6 text-sm text-zinc-300">
          <p>
            By using JokeForge, you agree to these terms. JokeForge is a free
            tool provided as-is, with no warranty.
          </p>

          <h2 className="pt-4 text-xl font-bold text-zinc-100">
            Acceptable use
          </h2>
          <ul className="list-disc space-y-2 pl-6">
            <li>Don&apos;t spam the API or abuse the rate limits.</li>
            <li>Don&apos;t use the tool for illegal or harmful purposes.</li>
            <li>
              Don&apos;t attempt to reverse-engineer or attack the service.
            </li>
          </ul>

          <h2 className="pt-4 text-xl font-bold text-zinc-100">
            Content
          </h2>
          <p>
            Jokes are AI-generated and may occasionally be inaccurate,
            offensive, or inappropriate. JokeForge is not responsible for
            AI-generated content. Use your judgment.
          </p>

          <h2 className="pt-4 text-xl font-bold text-zinc-100">
            Availability
          </h2>
          <p>
            The service is provided free and may be interrupted, modified, or
            discontinued at any time without notice.
          </p>

          <h2 className="pt-4 text-xl font-bold text-zinc-100">
            Changes
          </h2>
          <p>
            These terms may be updated at any time. Continued use of the
            service means you accept the updated terms.
          </p>

          <p className="pt-4 text-zinc-500">
            Last updated: December 2026
          </p>
        </div>
      </div>
    </main>
  );
}