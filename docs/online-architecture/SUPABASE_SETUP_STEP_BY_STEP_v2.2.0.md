# Supabase Setup Step-by-Step Guide — v2.2.0

คู่มือสำหรับครูทิว: สร้างฐานข้อมูลออนไลน์ก้อนที่ 2  
สถานะ: เป็นคู่มือเตรียมทำจริงแบบคุยกันทีละขั้น ยังไม่เชื่อมโค้ดกับ Supabase จริงในเวอร์ชันนี้

---

## ภาพรวม

หลังจากก้อนที่ 1 สำเร็จแล้ว:

```text
GitHub ✅
Vercel ✅
เว็บมี URL จริง ✅
```

ก้อนที่ 2 คือ:

```text
Supabase
```

เป้าหมายคือสร้างฐานข้อมูลออนไลน์เพื่อเก็บ:

```text
- นักเรียน
- ห้องเรียน
- ผลงาน
- ห้องศิลปิน
- แต้ม / โหวต / ของขวัญ
- ภารกิจ
- Portfolio settings
```

---

# ขั้นตอนที่ 1 — เข้าเว็บ Supabase

ไปที่:

```text
https://supabase.com
```

กด:

```text
Start your project
```

หรือ

```text
Sign in
```

แนะนำให้ Login ด้วย GitHub เพราะเชื่อมกับระบบที่เราทำอยู่แล้ว

---

# ขั้นตอนที่ 2 — สร้าง Organization

ถ้า Supabase ถามให้สร้าง Organization ให้ตั้งชื่อประมาณนี้:

```text
WJD Art
```

หรือ

```text
Kru Tew Art
```

เลือก Plan:

```text
Free
```

---

# ขั้นตอนที่ 3 — สร้าง Project

กด:

```text
New Project
```

ตั้งค่าแบบนี้:

```text
Project name:
wjd-digital-gallery

Database Password:
ตั้งรหัสผ่านยาว ๆ แล้วจดไว้ในที่ปลอดภัย

Region:
Singapore ถ้ามี
หรือ Southeast Asia / Asia ที่ใกล้ไทยที่สุด

Pricing Plan:
Free
```

## สำคัญ

Database Password ต้องจดไว้  
ห้ามโพสต์ลงแชทสาธารณะ  
ถ้าจะให้ผมช่วยดู อย่าส่งรหัสผ่านจริงมา

---

# ขั้นตอนที่ 4 — รอ Project พร้อม

หลังสร้าง Project แล้ว Supabase จะใช้เวลาสักพัก

รอจนขึ้นหน้า Project Dashboard

สิ่งที่ต้องหาใน Dashboard:

```text
Project URL
anon public key
SQL Editor
Table Editor
Authentication
```

---

# ขั้นตอนที่ 5 — หา Project URL และ anon key

ไปที่:

```text
Project Settings
API
```

จด/Copy 2 ค่านี้:

```env
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
```

## ค่าไหนเปิดเผยได้

ใช้ใน frontend ได้:
```text
Project URL
anon public key
```

ห้ามเปิดเผย:
```text
service_role key
database password
JWT secret
```

---

# ขั้นตอนที่ 6 — รัน SQL Draft

ไปที่เมนู:

```text
SQL Editor
```

เปิดไฟล์ในโปรเจกต์:

```text
docs/online-architecture/SUPABASE_SQL_DRAFT_v2.1.3.sql
```

copy SQL ทั้งหมดไปวาง แล้วกด:

```text
Run
```

ถ้าผ่าน จะได้ตารางหลักของระบบ

---

# ตารางที่ควรเกิดขึ้น

หลังรัน SQL ควรมีตาราง:

```text
profiles
classrooms
students
artworks
artwork_reactions
room_styles
shop_items
student_inventory
missions
student_missions
portfolio_settings
```

---

# ขั้นตอนที่ 7 — ตั้งค่า Vercel Environment Variables

ไปที่ Vercel Project:

```text
wjd-digital-gallery-online
```

เข้าเมนู:

```text
Settings
Environment Variables
```

เพิ่มค่า:

```env
VITE_SUPABASE_URL=ใส่ Project URL
VITE_SUPABASE_ANON_KEY=ใส่ anon public key
VITE_APP_MODE=online
```

กด Save

หลังใส่ค่าแล้ว ต้อง Redeploy

---

# ขั้นตอนที่ 8 — Redeploy

ใน Vercel ไปที่:

```text
Deployments
```

เลือก deployment ล่าสุด แล้วกด:

```text
Redeploy
```

หมายเหตุ:
ตอน v2.2.0 แอปยังไม่อ่าน Supabase จริง  
แต่เราเตรียม environment ไว้ก่อน เพื่อเวอร์ชันถัดไปเชื่อมได้ง่าย

---

# ค่าที่ห้ามส่งให้ใคร

```text
- database password
- service_role key
- JWT secret
- R2 secret key
- .env ที่มี secret
```

# ค่าที่ส่งให้ผมช่วยตรวจได้แบบปลอดภัยกว่า

```text
- Screenshot หน้า Project Settings แบบเบลอ key
- ชื่อ Project
- รูปหน้าตารางที่สร้างแล้ว
- error message ตอนรัน SQL
```

---

# Checklist

```text
[ ] เข้า Supabase ได้
[ ] สร้าง Organization แล้ว
[ ] สร้าง Project แล้ว
[ ] เลือก Region ใกล้ไทย
[ ] ได้ Project URL
[ ] ได้ anon public key
[ ] เปิด SQL Editor ได้
[ ] รัน SUPABASE_SQL_DRAFT_v2.1.3.sql ได้
[ ] เห็นตารางหลัก
[ ] ใส่ VITE_SUPABASE_URL ใน Vercel แล้ว
[ ] ใส่ VITE_SUPABASE_ANON_KEY ใน Vercel แล้ว
[ ] Redeploy แล้ว
```

---

# เวอร์ชันถัดไป

v2.2.1 — Supabase Client Wiring Prep

เป้าหมาย:
- เพิ่ม `@supabase/supabase-js`
- เพิ่มไฟล์ `src/lib/supabaseClient.js`
- ยังไม่ย้ายข้อมูลหลักทันที
- ทดสอบ connect แบบปลอดภัย
