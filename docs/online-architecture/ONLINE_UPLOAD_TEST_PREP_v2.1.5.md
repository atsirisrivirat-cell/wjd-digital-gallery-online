# Online Upload Test Prep — v2.1.5

สถานะ: เตรียม flow สำหรับทดลองอัปโหลดออนไลน์จริง  
หมายเหตุ: เวอร์ชันนี้ยังไม่เชื่อม Supabase/R2 จริง แต่เริ่มวางขั้นตอนให้ครูทิวทำตามได้

## เป้าหมาย

- เตรียม flow อัปโหลดออนไลน์
- เตรียมขั้นบีบอัดรูปก่อนอัปโหลด
- เตรียมส่งไฟล์เข้า Cloudflare R2
- เตรียมบันทึก metadata ลง Supabase
- เตรียมคู่มือเชื่อมออนไลน์แบบทีละขั้นตอน

## Flow ที่จะเกิดขึ้นตอนออนไลน์จริง

```text
นักเรียนเลือกรูป
↓
ตรวจชนิดไฟล์ / ขนาดไฟล์
↓
บีบอัดรูปเป็น WebP
↓
ตั้งชื่อไฟล์และ storage path
↓
ส่งไฟล์ไป Cloudflare R2
↓
รับ URL หรือ storage path กลับมา
↓
บันทึกข้อมูลลง Supabase table: artworks
↓
Gallery ดึงข้อมูลจาก Supabase มาแสดง
```

## สิ่งที่ต้องเตรียมก่อนอัปโหลดจริง

### 1. Supabase

ต้องมี:
- Project URL
- anon key
- ตาราง `artworks`
- ตาราง `students`
- ตาราง `classrooms`
- Row Level Security เบื้องต้น

### 2. Cloudflare R2

ต้องมี:
- Account ID
- Bucket name
- Access Key ID
- Secret Access Key
- Public URL หรือ Custom Domain
- CORS policy

### 3. Vercel

ต้องมี Environment Variables:
```env
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
VITE_APP_MODE=online
```

ค่า R2 secret ไม่ควรใส่ใน frontend โดยตรง  
ควรใช้ผ่าน serverless function หรือ backend endpoint

## Metadata ที่จะส่งเข้า Supabase

```json
{
  "student_id": "s123",
  "classroom_id": "m5-1",
  "title": "ชื่องาน",
  "description": "คำอธิบาย",
  "image_url": "https://...",
  "storage_path": "/artworks/2569/m5/m5-1/s123/artwork-001.webp",
  "original_file_name": "IMG_001.jpg",
  "original_size_kb": 2450,
  "compressed_size_kb": 480,
  "width": 1600,
  "height": 1200,
  "format": "webp",
  "academic_year": "2569",
  "is_visible": true
}
```

## คู่มือสำหรับครูทิว: ไม่ต้องทำเองทั้งหมดในครั้งเดียว

ให้ทำเป็น 4 ก้อน:

### ก้อนที่ 1: GitHub + Vercel

เป้าหมาย:
- เว็บออนไลน์ก่อน
- ยังไม่ต้องมีฐานข้อมูล
- ยังไม่ต้องอัปโหลดจริง

### ก้อนที่ 2: Supabase

เป้าหมาย:
- สร้างฐานข้อมูล
- สร้างตาราง
- ทดสอบอ่านข้อมูล

### ก้อนที่ 3: Cloudflare R2

เป้าหมาย:
- สร้าง Bucket
- ตั้งค่า CORS
- ทดสอบอัปโหลดไฟล์ตัวอย่าง

### ก้อนที่ 4: Online Upload

เป้าหมาย:
- อัปโหลดรูปจริง
- เก็บไฟล์ที่ R2
- เก็บ metadata ที่ Supabase
- แสดงรูปใน Gallery

## Checklist ก่อนเชื่อมจริง

- [ ] มี GitHub repository
- [ ] Deploy ผ่าน Vercel ได้
- [ ] Supabase project สร้างแล้ว
- [ ] ตารางหลักสร้างแล้ว
- [ ] R2 bucket สร้างแล้ว
- [ ] มี Environment Variables
- [ ] รู้ว่าค่าไหนห้ามเปิดเผย
- [ ] ทดสอบ upload ด้วยรูปเล็กก่อน
- [ ] ทดสอบรูปผลงานนักเรียนจริง 3–5 รูป

## เวอร์ชันถัดไป

v2.1.6 — GitHub + Vercel Step-by-Step Guide

เป้าหมาย:
- สอนสร้าง GitHub repository
- สอนอัปโหลดโปรเจกต์ขึ้น GitHub
- สอนเชื่อม Vercel
- สอน deploy เว็บให้มี URL จริง
