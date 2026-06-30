// v2.1.3 — Supabase Schema Design
// เป็นแผน schema สำหรับ Online Phase ยังไม่เชื่อม Supabase จริง

export const supabaseTablesV213 = [
  "profiles",
  "classrooms",
  "students",
  "artworks",
  "artwork_reactions",
  "room_styles",
  "shop_items",
  "student_inventory",
  "missions",
  "student_missions",
  "portfolio_settings",
];

export const supabaseRolesV213 = {
  teacher: "จัดการระบบโรงเรียนและข้อมูลเกือบทั้งหมด",
  student: "ดู gallery และแก้ข้อมูลของตนเอง",
  viewer: "ดู gallery ที่เผยแพร่เท่านั้น",
};
