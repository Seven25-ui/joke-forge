import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  try {
    const { winnerId, loserId, voterFingerprint } = await req.json();

    const { data: jokes, error } = await supabase
      .from("jokes")
      .select("id, elo")
      .in("id", [winnerId, loserId]);

    if (error || !jokes || jokes.length < 2) {
      return NextResponse.json({ error: "jokes not found" }, { status: 404 });
    }

    const winner = jokes.find((j) => j.id === winnerId)!;
    const loser = jokes.find((j) => j.id === loserId)!;

    const expected = 1 / (1 + 10 ** ((loser.elo - winner.elo) / 400));
    const newWinnerElo = Math.round(winner.elo + 32 * (1 - expected));
    const newLoserElo = Math.round(loser.elo + 32 * (0 - (1 - expected)));

    await supabase.from("jokes").update({ elo: newWinnerElo }).eq("id", winnerId);
    await supabase.from("jokes").update({ elo: newLoserElo }).eq("id", loserId);

    await supabase.from("battles").insert({
      joke_a_id: winnerId,
      joke_b_id: loserId,
      winner_id: winnerId,
      voter_fingerprint: voterFingerprint ?? null,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Vote error:", err);
    return NextResponse.json({ error: "Vote failed" }, { status: 500 });
  }
}