"use client";
import { useRef } from "react";
import { toast } from "sonner";

interface Props {
  content: string;
  language: string;
  mood: string;
}

export default function ShareCard({ content, language, mood }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  async function download() {
    if (!ref.current) return;
    try {
      const html2canvas = (await import("html2canvas-pro")).default;
      const canvas = await html2canvas(ref.current, {
        backgroundColor: "#18181b",
        scale: 2,
        useCORS: true,
        logging: false,
      });

      const dataUrl = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.download = `jokeforge-${Date.now()}.png`;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast.success("Image downloaded! 🖼️");
    } catch (err) {
      console.error("Download failed:", err);
      toast.error("Download failed 😢 Check console");
    }
  }

  return (
    <div>
      <div
        ref={ref}
        className="rounded-2xl bg-zinc-900 p-6 text-zinc-100 border border-zinc-800"
        style={{ width: 400 }}
      >
        <p className="text-xl font-medium leading-relaxed">{content}</p>
        <div className="mt-4 text-xs text-zinc-500">
          {language} · {mood} · JokeForge 🎭
        </div>
      </div>
      <button
        type="button"
        onClick={download}
        className="mt-3 rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-violet-500"
      >
        Download PNG
      </button>
    </div>
  );
}