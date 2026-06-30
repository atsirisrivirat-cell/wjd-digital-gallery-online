import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL ?? "";
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY ?? "";

export const supabaseEnvStatus = {
  hasUrl: Boolean(supabaseUrl),
  hasAnonKey: Boolean(supabaseAnonKey),
  mode: import.meta.env.VITE_APP_MODE ?? "demo",
};

export const isSupabaseConfigured = supabaseEnvStatus.hasUrl && supabaseEnvStatus.hasAnonKey;

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;

export async function testSupabaseConnection() {
  if (!supabase) {
    return {
      ok: false,
      reason: "missing-env",
      message: "ยังไม่พบ VITE_SUPABASE_URL หรือ VITE_SUPABASE_ANON_KEY",
    };
  }

  try {
    const { error, count } = await supabase
      .from("classrooms")
      .select("id", { count: "exact", head: true });

    if (error) {
      return {
        ok: false,
        reason: "query-error",
        message: error.message,
      };
    }

    return {
      ok: true,
      reason: "connected",
      count: count ?? 0,
      message: "เชื่อมต่อ Supabase ได้แล้ว",
    };
  } catch (error) {
    return {
      ok: false,
      reason: "unexpected-error",
      message: error instanceof Error ? error.message : "Unknown error",
    };
  }
}
