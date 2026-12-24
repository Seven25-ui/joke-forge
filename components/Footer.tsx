import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-12 rounded-2xl border border-zinc-800/80 bg-zinc-900/40 px-6 py-5 text-center text-xs text-zinc-500 backdrop-blur">
      <div className="mb-3 flex flex-wrap justify-center gap-4">
        <Link href="/about" className="transition hover:text-zinc-300">
          About
        </Link>
        <Link href="/privacy" className="transition hover:text-zinc-300">
          Privacy
        </Link>
        <Link href="/terms" className="transition hover:text-zinc-300">
          Terms
        </Link>
        <Link href="/contact" className="transition hover:text-zinc-300">
          Contact
        </Link>
      </div>
      <p>
        Built with 🤘 by{" "}
        <a
          href="https://github.com/Seven25-ui"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-violet-400 transition hover:text-violet-300"
        >
          Seven25-ui
        </a>
        {" · "}
        <a
          href="https://github.com/Seven25-ui/joke-forge"
          target="_blank"
          rel="noopener noreferrer"
          className="transition hover:text-zinc-300"
        >
          GitHub Repo
        </a>
        {" · "}
        <a
          href="https://joke-forge.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="transition hover:text-zinc-300"
        >
          Live Demo
        </a>
      </p>
      <p className="mt-2 text-zinc-600">
        Next.js 16 · Groq LLM · Supabase · Tailwind CSS
      </p>
    </footer>
  );
}