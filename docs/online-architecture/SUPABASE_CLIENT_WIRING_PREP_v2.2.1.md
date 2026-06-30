# Supabase Client Wiring Prep — v2.2.1

## สิ่งที่เพิ่ม
- เพิ่ม package `@supabase/supabase-js`
- เพิ่มไฟล์ `src/lib/supabaseClient.js`
- เพิ่ม component `src/components/SupabaseStatusPanel.jsx`
- เพิ่ม panel ตรวจการเชื่อม Supabase ในหน้า Settings
- อ่านค่า env `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_APP_MODE`
- ทดสอบ query เบื้องต้นกับตาราง `classrooms`

## สิ่งที่ยังไม่ทำ
- ยังไม่ย้าย Gallery ไปใช้ Supabase จริง
- ยังไม่ย้าย Upload ไปใช้ Supabase/R2 จริง
- ยังไม่เปิด Auth จริง
- ยังไม่บันทึกข้อมูลนักเรียนจริง

## วิธีทดสอบหลัง Deploy
1. Copy v2.2.1 ทับ repo
2. Commit + Push
3. รอ Vercel deploy
4. เปิดเว็บ
5. Login เป็นครู
6. ไปหน้า Settings
7. กด “ทดสอบเชื่อมต่อ Supabase”

## เวอร์ชันถัดไป
v2.2.2 — Supabase Seed Classrooms
