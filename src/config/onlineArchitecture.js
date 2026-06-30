// v2.1.0 — Online Architecture Prep
// ไฟล์นี้เป็น config placeholder สำหรับ Phase Online ยังไม่เชื่อม Supabase/R2 จริง

export const onlineArchitecture = {
  version: "2.1.0",
  mode: "demo-offline",
  frontend: "Vite + React",
  deploy: "Vercel",
  database: "Supabase PostgreSQL",
  storage: "Cloudflare R2",
  auth: "Supabase Auth / role-based access",
  roles: ["teacher", "student", "viewer"],
  pcFirst: true,
  tabletLater: true,
  mobileViewerLater: true,
};

export const onlineRoadmap = [
  "v2.1.1 — Login Screen",
  "v2.1.2 — Supabase Schema Design",
  "v2.1.3 — Cloudflare R2 Storage Plan",
  "v2.1.4 — Online Upload Test",
];
