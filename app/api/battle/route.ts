import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export const instant = false;

export async function GET() {
  try {
    const { data, error } = await supabase.rpc("random_jokes", { n: 2 });
    if (error) throw error;
    return NextResponse.json({ jokes: data });
  } catch (err) {
    console.error("Battle error:", err);
    return NextResponse.json(
      { error: "Failed to load battle" },
      { status: 500 }
    );
  }
}