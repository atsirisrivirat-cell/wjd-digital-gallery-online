# Supabase Schema Design — v2.1.3

สถานะ: ออกแบบฐานข้อมูลละเอียดขึ้น ยังไม่เชื่อมจริง

## แนวคิดหลัก

- Gallery First: ตาราง `artworks` คือแกนหลัก
- PC First: รองรับการจัดการผ่าน Teacher Dashboard บน PC
- Online Ready: เตรียมสำหรับ Supabase + Cloudflare R2
- ไม่ทำเป็น LMS เต็มรูปแบบ

## ตารางหลัก

### profiles
เก็บบัญชีผู้ใช้จาก Supabase Auth
- teacher
- student
- viewer

### classrooms
เก็บห้องเรียนตามปีการศึกษา เช่น `m5-1`

### students
เก็บข้อมูลนักเรียน, artist name, แต้ม, สถานะ active/graduated/archived

### artworks
เก็บข้อมูลผลงานและ URL ของรูปที่อยู่ใน Cloudflare R2

### artwork_reactions
เก็บดาว, โหวต, ของขวัญ

### room_styles
เก็บค่าตกแต่งห้องทั้งหมดเป็น jsonb

### shop_items / student_inventory
เก็บร้านค้าและของที่นักเรียนมี

### missions / student_missions
เก็บภารกิจและสถานะการทำภารกิจ

### portfolio_settings
เก็บข้อมูลครูผู้รับรอง ลายเซ็น และข้อความรับรอง

## สิทธิ์เบื้องต้น

### teacher
- อ่าน/แก้ไขข้อมูลโรงเรียนได้
- จัดการนักเรียน ผลงาน แต้ม ห้อง และ Portfolio ได้

### student
- ดู Gallery ได้
- อัปโหลดผลงานของตนเอง
- แก้ห้องของตนเอง
- สร้าง Portfolio ของตนเอง

### viewer
- ดู Gallery ที่เปิดเผยเท่านั้น
- ไม่แก้ไขข้อมูล

## ไฟล์ที่เพิ่ม

- `docs/online-architecture/SUPABASE_SQL_DRAFT_v2.1.3.sql`
- `docs/online-architecture/SUPABASE_SCHEMA_DESIGN_v2.1.3.md`

## เวอร์ชันถัดไป

v2.1.4 — Cloudflare R2 Storage Plan
