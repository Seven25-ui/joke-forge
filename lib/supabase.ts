import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

if (!url || !serviceKey) {
  console.warn("⚠️ Supabase env vars missing — DB features disabled");
}

export const supabase = createClient(url ?? "", serviceKey ?? "", {
  auth: { persistSession: false },
});