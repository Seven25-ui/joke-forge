import Link from "next/link";

export const metadata = {
  title: "Privacy Policy",
  description: "JokeForge privacy policy — how we handle your data.",
};

export default function PrivacyPage() {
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
            Privacy Policy
          </span>
        </h1>

        <div className="space-y-6 text-sm text-zinc-300">
          <p>
            JokeForge respects your privacy. This page explains what data we
            collect and how we use it.
          </p>

          <h2 className="pt-4 text-xl font-bold text-zinc-100">
            What we collect
          </h2>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <strong>Account data</strong> — email address and hashed password
              (via Supabase Auth) if you sign up.
            </li>
            <li>
              <strong>Jokes</strong> — generated jokes are saved to our database
              (anonymously) for the Leaderboard and Battle features.
            </li>
            <li>
              <strong>Favorites</strong> — if you sign in, your saved jokes are
              stored in our database linked to your account.
            </li>
            <li>
              <strong>Reactions</strong> — laugh/fire/skull counts are stored
              per joke.
            </li>
          </ul>

          <h2 className="pt-4 text-xl font-bold text-zinc-100">
            What we don&apos;t collect
          </h2>
          <ul className="list-disc space-y-2 pl-6">
            <li>We don&apos;t sell your data to third parties.</li>
            <li>We don&apos;t use tracking ads or third-party trackers.</li>
            <li>We don&apos;t store your IP address in our application database.</li>
          </ul>

          <h2 className="pt-4 text-xl font-bold text-zinc-100">
            Third-party services
          </h2>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <strong>Groq</strong> — for AI joke generation
            </li>
            <li>
              <strong>Supabase</strong> — for database and authentication
            </li>
            <li>
              <strong>Vercel</strong> — for hosting
            </li>
          </ul>

          <h2 className="pt-4 text-xl font-bold text-zinc-100">
            Your rights
          </h2>
          <p>
            You can request deletion of your account and data by contacting
            the developer. If you sign in, you can also remove your saved
            jokes at any time.
          </p>

          <p className="pt-4 text-zinc-500">
            Last updated: December 2026
          </p>
        </div>
      </div>
    </main>
  );
}