import { NextRequest, NextResponse } from "next/server";
import { createServerSupabase } from "@/lib/supabase-server";

export async function GET() {
  try {
    const supabase = await createServerSupabase();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ favorites: [] });
    }

    const { data, error } = await supabase
      .from("favorites")
      .select("id, joke_id, content, language, mood, created_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (error) throw error;
    return NextResponse.json({ favorites: data ?? [] });
  } catch (err) {
    console.error("GET favorites error:", err);
    return NextResponse.json({ error: "Failed to load favorites" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const supabase = await createServerSupabase();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }

    const { jokeId, content, language, mood } = await req.json();

    const { data, error } = await supabase
      .from("favorites")
      .upsert({
        user_id: user.id,
        joke_id: jokeId,
        content,
        language,
        mood,
      })
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json({ favorite: data });
  } catch (err) {
    console.error("POST favorites error:", err);
    return NextResponse.json({ error: "Failed to save favorite" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const supabase = await createServerSupabase();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const jokeId = searchParams.get("jokeId");

    if (!jokeId) {
      return NextResponse.json({ error: "Missing jokeId" }, { status: 400 });
    }

    const { error } = await supabase
      .from("favorites")
      .delete()
      .eq("user_id", user.id)
      .eq("joke_id", jokeId);

    if (error) throw error;
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("DELETE favorites error:", err);
    return NextResponse.json({ error: "Failed to remove favorite" }, { status: 500 });
  }
}