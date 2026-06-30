# Login Standalone Pixel Background — v2.1.7

## สิ่งที่แก้

- แยกหน้า Login ออกจาก Header เมนูหลัก
- หน้า Login ไม่แสดงแท็บเมนูด้านบนทั้งหมด
- นำภาพพื้นหลัง Pixel Art Gallery ที่ครูทิวแนบมาใส่จริงในระบบ
- วางภาพไว้ที่ `public/assets/login/login-pixel-gallery-bg-v217.png`
- ปรับ Login card ให้เหมาะกับพื้นหลัง
- ปุ่มออกจากระบบพากลับหน้า Login

## แนวคิด UX

ก่อน Login:
- เห็นเฉพาะหน้าเข้าสู่ระบบ
- เลือกบทบาท นักเรียน / ครู / ผู้ชม
- ไม่มีเมนู Gallery / Upload / Portfolio / ครู / ตั้งค่า

หลัง Login:
- เห็น Header เมนูหลักตามปกติ
- ใช้งานระบบตามบทบาท Demo

## คำสั่งรัน

```bash
npm install
npm run dev
```

## คำสั่งทดสอบ build

```bash
npm install
npm run build
```

## เวอร์ชันถัดไป

v2.1.8 — Supabase Setup Step-by-Step Guide
