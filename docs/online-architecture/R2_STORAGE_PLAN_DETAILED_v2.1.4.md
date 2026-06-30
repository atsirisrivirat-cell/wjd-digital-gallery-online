# Cloudflare R2 Storage Plan — Detailed v2.1.4

สถานะ: แผนจัดเก็บไฟล์สำหรับ Online Phase ยังไม่เชื่อม R2 จริง

## เป้าหมาย

- วางโครง path รูปให้เป็นระบบตั้งแต่แรก
- รองรับปีการศึกษา / ระดับชั้น / ห้อง / นักเรียน
- รองรับนโยบายลบหรือ archive หลังนักเรียนจบ 2 ปี
- ลดความยุ่งยากตอนย้ายข้อมูลหรือ backup
- เตรียมฐานก่อน Online Upload Test

## Bucket ที่แนะนำ

```text
wjd-digital-gallery
```

## โครงสร้างหลัก

```text
/artworks/
/avatars/
/rooms/
/portfolio/
/system/
/archive/
```

---

## 1. Artworks / ผลงานนักเรียน

### Path template

```text
/artworks/{academicYear}/{gradeId}/{classroomId}/{studentId}/{artworkId}.webp
```

### ตัวอย่าง

```text
/artworks/2569/m5/m5-1/s123/artwork-001.webp
/artworks/2569/m5/m5-1/s123/artwork-002.webp
```

### เหตุผล

- แยกตามปีการศึกษาเพื่อจัดการ retention ได้ง่าย
- แยกตามห้องเพื่อ backup หรือ archive เฉพาะห้องได้
- ใช้ studentId และ artworkId เพื่อลดปัญหาชื่อไฟล์ซ้ำ

---

## 2. Avatars / รูปโปรไฟล์

```text
/avatars/{studentId}/avatar.webp
```

ตัวอย่าง:

```text
/avatars/s123/avatar.webp
```

หมายเหตุ: ตอนนี้ระบบยังไม่เน้น avatar เป็นหลัก แต่เตรียมไว้สำหรับอนาคต

---

## 3. Room Preview / ภาพตัวอย่างห้อง

```text
/rooms/{academicYear}/{studentId}/cover.webp
```

ตัวอย่าง:

```text
/rooms/2569/s123/cover.webp
```

ใช้ในอนาคตถ้าต้อง generate ภาพ preview ห้องแบบ snapshot

---

## 4. Portfolio PDF

```text
/portfolio/{academicYear}/{classroomId}/{studentId}/portfolio.pdf
```

ตัวอย่าง:

```text
/portfolio/2569/m5-1/s123/portfolio.pdf
```

หมายเหตุ: ตอนนี้ Portfolio สร้างจาก browser เป็นหลัก ยังไม่จำเป็นต้องเก็บ PDF บน R2 ทันที

---

## 5. System Assets

```text
/system/signatures/atsiri-signature.png
/system/shop/items/{itemId}.webp
/system/room-layouts/{layoutId}.webp
/system/badges/{badgeId}.webp
```

ใช้เก็บ assets กลางของระบบ

---

## 6. Archive / ลบหรือเก็บหลังจบ

เมื่อนักเรียนจบไปแล้ว 2 ปี อาจใช้แนวทาง:

```text
/archive/{graduationYear}/{classroomId}/{studentId}/
```

ตัวอย่าง:

```text
/archive/2571/m6-1/s123/
```

ทางเลือก:
1. ลบถาวรตามนโยบาย
2. ย้ายเข้า archive ก่อนลบ
3. เก็บเฉพาะรูปเด่น / Portfolio final

---

## Metadata ที่ต้องเก็บใน Supabase

ตาราง `artworks` ควรเก็บ:

```text
image_url
storage_path
original_file_name
original_size_kb
compressed_size_kb
width
height
format
academic_year
student_id
classroom_id
created_at
is_visible
```

## Public URL Strategy

### ตัวเลือก A: Public bucket
ง่ายที่สุดสำหรับ Gallery

ข้อดี:
- แสดงรูปเร็ว
- โค้ด frontend ง่าย

ข้อควรระวัง:
- รูปทุกไฟล์ที่มี URL จะเข้าถึงได้

### ตัวเลือก B: Signed URL
เหมาะกับระบบควบคุมสิทธิ์มากขึ้น

ข้อดี:
- คุมการเข้าถึงได้ดีกว่า

ข้อเสีย:
- โค้ดซับซ้อนขึ้น
- ต้อง refresh URL

## คำแนะนำตอนนี้

เริ่มด้วย:

```text
Public read สำหรับรูปที่อนุมัติแสดงใน Gallery
Private/Signed สำหรับไฟล์ที่ยังไม่อนุมัติหรือ archive
```

## Image Policy

ใช้ตาม v2.0.98:

```text
Format: WebP
Max width: 1600px
Target: 400–500 KB
Detailed image: 500–600 KB
Special max: 700 KB
```

## เวอร์ชันถัดไป

v2.1.5 — Online Upload Test Prep

เป้าหมาย:
- เตรียม flow อัปโหลดออนไลน์
- บีบอัดรูป
- ส่งเข้า R2
- บันทึก metadata ลง Supabase
