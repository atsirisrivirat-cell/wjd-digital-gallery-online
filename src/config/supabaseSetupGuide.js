// v2.2.0 — Supabase Setup Step-by-Step Guide
// ยังไม่เชื่อม Supabase จริง ใช้เป็น checklist สำหรับ Online Phase

export const supabaseSetupStepsV220 = [
  "sign-in-supabase",
  "create-organization",
  "create-project",
  "copy-project-url",
  "copy-anon-public-key",
  "run-sql-draft",
  "check-tables",
  "add-vercel-env-vars",
  "redeploy-vercel",
];

export const requiredSupabaseEnvV220 = [
  "VITE_SUPABASE_URL",
  "VITE_SUPABASE_ANON_KEY",
  "VITE_APP_MODE",
];

export const neverExposeSupabaseValuesV220 = [
  "SUPABASE_SERVICE_ROLE_KEY",
  "DATABASE_PASSWORD",
  "JWT_SECRET",
];
