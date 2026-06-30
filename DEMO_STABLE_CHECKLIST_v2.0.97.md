# WJD Digital Gallery — Demo Stable Candidate v2.0.97

สถานะ: Demo Offline ใกล้เสถียร  
ฐานที่ใช้: v2.0.96 — Room No Avatar / Palette Hotfix

## ประเมินภาพรวม
Demo Offline: ประมาณ 88–90%

## Flow นักเรียนที่ควรทดสอบ
1. หน้าแรก
2. แกลเลอรี่ / เลือกระดับชั้น / ห้องเรียน
3. คลิกดูรูปใหญ่
4. ให้ดาว / โหวต / ของขวัญ
5. ห้องศิลปิน
6. แก้ไขห้อง / เลือกของตกแต่ง
7. อัปโหลดผลงาน Demo
8. สร้าง Portfolio PDF A4
9. ร้านครูทิว
10. ภารกิจศิลป์

## Flow ครูที่ควรทดสอบ
1. เข้าโหมดครู
2. ดูรายชื่อนักเรียน
3. เพิ่ม / ลบ / กู้คืนนักเรียน
4. แจกแต้ม / ลบแต้ม
5. ย้ายห้อง / เลื่อนชั้น
6. ดูและลบผลงานที่ไม่ต้องการ
7. Backup / Restore
8. ตรวจ Portfolio PDF

## จุดที่ถือว่าผ่านแล้ว
- Portfolio PDF A4 ผ่านแล้ว
- Artist Room / Room Editor ไม่แสดง Avatar หรือจานสีในห้องแล้ว
- Upload Demo ใช้งานได้
- ตกแต่งห้องใช้ของตกแต่งได้สูงสุด 8 ชิ้น
- Missions / Shop / Teacher Dashboard ยังไม่ต้องแก้ UI ใหญ่

## จุดที่ควรเฝ้าดู
- CSS สะสมหลายเวอร์ชัน อาจชนกันถ้าแก้ selector กว้างเกินไป
- Room Editor ห้ามปรับ layout ใหญ่แบบ v2.0.81
- Upload ถ้ามี text contrast bug อีก ให้แก้ class จริงหรือ inline style
- Save PDF ต้องตั้ง A4 / Scale 100% / ปิด Header-Footer
- Backup / Restore ควรทดสอบซ้ำก่อนใช้งานจริง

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
v2.0.98 — Image Compression Policy
