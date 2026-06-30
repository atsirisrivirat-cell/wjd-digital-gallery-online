# WJD Digital Gallery — Header Menu Fit Hotfix v2.1.2

## ปัญหาที่แก้
จากภาพทดสอบ Header มีแท็บเมนูยาวเกินพื้นที่ ทำให้เกิดแถบเลื่อนแนวนอนใต้เมนู

## สิ่งที่ปรับ
- ปรับ Header เป็น grid: brand / menu / tools
- ลด padding และ gap ของปุ่มเมนู
- ย่อชื่อเมนูบางรายการ:
  - ห้องของตนเอง → ห้องของฉัน
  - อัปโหลดผลงาน → อัปโหลด
  - ร้านค้าครูทิว → ร้านครูทิว
  - ภารกิจศิลป์ → ภารกิจ
- ย่อปุ่ม role / sound / logout
- ซ่อนชื่อ avatar เฉพาะจอ PC ที่แคบมาก เพื่อไม่ให้เกิด scroll
- ยึด PC เป็นหลักตาม roadmap ปัจจุบัน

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
v2.1.3 — Supabase Schema Design
