# Login Center + Logout Contrast Hotfix — v2.1.8

## ปัญหาจากภาพทดสอบ

1. หน้า Login card ยังอยู่ค่อนไปทางซ้าย ไม่อยู่กลางจอ
2. ปุ่ม “ออก” มุมขวาบนอ่านยาก สีตัวหนังสือกลืนกับพื้นหลัง

## สิ่งที่แก้

- ปรับ `.login-standalone-v217` ให้ใช้ flex center
- จัด Login card ให้อยู่กลางจอ PC
- คงโลโก้ WJD ไว้ซ้ายบน
- ปรับปุ่ม “ออก” ให้เป็นโทนทอง อ่านชัดขึ้น
- ไม่แก้ระบบ Login / Auth
- ยังไม่ทับ GitHub หรือ Deploy อัตโนมัติ

## วิธีอัปเดตขึ้น GitHub/Vercel

1. แตก ZIP v2.1.8
2. Copy ไฟล์ทั้งหมดทับ repo `wjd-digital-gallery-online`
3. GitHub Desktop:
   - Summary: `fix login center and logout contrast v2.1.8`
   - Commit to main
   - Push origin
4. รอ Vercel deploy อัตโนมัติ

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

v2.1.9 — Supabase Setup Step-by-Step Guide
