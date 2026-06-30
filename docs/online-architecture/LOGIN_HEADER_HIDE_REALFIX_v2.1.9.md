# Login Header Hide Real Fix — v2.1.9

## ปัญหาจากภาพทดสอบ

หน้า Login ยังเห็น Header / แท็บเมนูด้านบนอยู่ ทั้งที่ควรเป็นหน้า Login เดี่ยว

## สาเหตุ

ใน v2.1.8 มี CSS สำหรับหน้า Login แล้ว แต่ใน `src/app/App.jsx` ยัง render `<Header />` ตลอดทุกหน้าอยู่  
จึงทำให้หน้า Login ยังมีเมนูด้านบน

## สิ่งที่แก้

- เพิ่มตัวแปร `isLoginPage = route.page === "login"`
- ให้ Header แสดงเฉพาะเมื่อ `!isLoginPage`
- เพิ่ม class `route-login-v217` ให้ app shell ตอนอยู่หน้า Login
- เพิ่ม CSS fallback ซ่อน `.app-header` ถ้าอยู่ใน route login
- ไม่แก้หน้าหลัง Login

## วิธีอัปเดตขึ้น GitHub/Vercel

1. แตก ZIP v2.1.9
2. Copy ไฟล์ทั้งหมดทับ repo `wjd-digital-gallery-online`
3. GitHub Desktop:
   - Summary: `fix login hide header v2.1.9`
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

v2.2.0 — Supabase Setup Step-by-Step Guide
