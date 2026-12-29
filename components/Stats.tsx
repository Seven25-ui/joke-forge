import { supabase } from "@/lib/supabase";

export default async function Stats() {
  // Fetch all jokes for stats
  const { data: jokes } = await supabase
    .from("jokes")
    .select("language, mood");

  const { count: battlesCount } = await supabase
    .from("battles")
    .select("*", { count: "exact", head: true });

  if (!jokes || jokes.length === 0) return null;

  const total = jokes.length;

  // Count languages
  const langCount: Record<string, number> = {};
  const moodCount: Record<string, number> = {};
  jokes.forEach((j) => {
    langCount[j.language] = (langCount[j.language] || 0) + 1;
    moodCount[j.mood] = (moodCount[j.mood] || 0) + 1;
  });

  const topLang = Object.entries(langCount).sort((a, b) => b[1] - a[1])[0];
  const topMood = Object.entries(moodCount).sort((a, b) => b[1] - a[1])[0];

  const stats = [
    { label: "Total Jokes", value: total, icon: "🎭" },
    { label: "Battles Voted", value: battlesCount ?? 0, icon: "⚔️" },
    { label: "Top Language", value: topLang?.[0] ?? "—", icon: "🌏" },
    { label: "Top Mood", value: topMood?.[0] ?? "—", icon: "🔥" },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-2">
      {stats.map((s) => (
        <div
          key={s.label}
          className="rounded-2xl border border-zinc-800/80 bg-zinc-900/50 p-4 text-center backdrop-blur transition hover:border-violet-500/40"
        >
          <div className="text-2xl">{s.icon}</div>
          <div className="mt-1 text-lg font-bold text-zinc-100">{s.value}</div>
          <div className="text-[10px] font-semibold uppercase tracking-widest text-zinc-500">
            {s.label}
          </div>
        </div>
      ))}
    </div>
  );
}