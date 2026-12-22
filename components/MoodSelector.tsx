"use client";

interface Props {
  moods: readonly string[];
  selected: string;
  onSelect: (mood: string) => void;
}

export default function MoodSelector({ moods, selected, onSelect }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      {moods.map((m) => (
        <button
          key={m}
          type="button"
          onClick={() => onSelect(m)}
          className={`rounded-full px-4 py-2 text-sm font-medium transition ${
            selected === m
              ? "bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-lg shadow-violet-600/30"
              : "bg-zinc-800/80 text-zinc-300 hover:bg-zinc-700"
          }`}
        >
          {m}
        </button>
      ))}
    </div>
  );
}