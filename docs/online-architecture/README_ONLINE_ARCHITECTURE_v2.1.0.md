# WJD Digital Gallery — Online Architecture Prep v2.1.0

สถานะ: วางสถาปัตยกรรมออนไลน์ ยังไม่ย้ายระบบขึ้นออนไลน์จริง

## เป้าหมาย v2.1.0

- เตรียม GitHub / Vercel / Supabase / Cloudflare R2
- วางโครงสร้างฐานข้อมูล
- วางโครงสร้างที่เก็บรูป
- วางแนวคิดสิทธิ์ผู้ใช้
- ยังไม่เปลี่ยนระบบ Demo Offline เดิม
- ยังไม่เชื่อม API จริง

## Stack ที่แนะนำ

### Frontend
- Vite + React
- Deploy: Vercel
- ใช้งานหลัก: PC / Notebook

### Database
- Supabase PostgreSQL
- ใช้เก็บข้อมูล:
  - students
  - classrooms
  - artworks
  - profiles
  - votes
  - gifts
  - missions
  - shop inventory
  - room style
  - portfolio settings

### Storage
- Cloudflare R2
- ใช้เก็บไฟล์:
  - รูปผลงานนักเรียน
  - รูป Avatar ถ้ามีในอนาคต
  - ไฟล์ Portfolio PDF ถ้าต้องเก็บ
  - รูปประกอบระบบ

### Auth
- Supabase Auth หรือระบบ login ที่ออกแบบทับ Supabase
- บทบาทหลัก:
  - teacher
  - student
  - viewer

## หลักสำคัญ

1. Gallery First
   - แกนหลักคือแกลเลอรี่ผลงานนักเรียน
   - ไม่ทำให้กลายเป็น LMS เต็มรูปแบบ

2. PC First
   - ใช้งานหลักบน PC / Notebook
   - Tablet และ Mobile ค่อยทำ viewer mode ภายหลัง

3. Image Policy
   - ใช้กฎจาก v2.0.98
   - WebP
   - กว้างสูงสุด 1600px
   - เป้าหมาย 400–500 KB / รูป

4. Data Retention
   - เก็บผลงานนักเรียนระหว่างเรียน
   - หลังจบไปแล้ว 2 ปี ควรมีระบบลบ/Archive

## Roadmap หลัง v2.1.0

- v2.1.1 — Login Screen
- v2.1.2 — Supabase Schema Design
- v2.1.3 — Cloudflare R2 Storage Plan
- v2.1.4 — Online Upload Test
