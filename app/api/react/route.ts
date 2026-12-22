import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  try {
    const { jokeId, reaction } = await req.json();

    if (!jokeId || !reaction) {
      return NextResponse.json({ error: "missing params" }, { status: 400 });
    }

    const { error } = await supabase.rpc("increment_reaction", {
      joke_id: jokeId,
      reaction_type: reaction,
    });

    if (error) throw error;
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("React error:", err);
    return NextResponse.json({ error: "Reaction failed" }, { status: 500 });
  }
}