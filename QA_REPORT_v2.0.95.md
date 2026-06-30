# WJD Digital Gallery — Quick QA Pass v2.0.95

สถานะ: ตรวจเร็วทั้งระบบแบบไม่แก้ UI ใหญ่  
ฐานที่ใช้: v2.0.94 — Portfolio A4 Emergency Fix

## สรุปผล QA

### ผ่าน / ใช้ต่อได้
- Portfolio: ถือว่าผ่านแล้ว ใช้เป็นฐานต่อ ไม่แก้ต่อในรอบนี้
- Build: `npm install` และ `npm run build` ผ่าน
- โครงสร้างไฟล์: ยังเป็น Vite/React เดิม ใช้คำสั่งเดิมได้
- ระบบหลักยังแยกหน้าเดิมครบ: หน้าแรก, แกลเลอรี่, อัปโหลด, ห้องศิลปิน, แก้ไขห้อง, ร้านครูทิว, ภารกิจ, Portfolio, ครู, ตั้งค่า

### จุดที่เจอ / ควรเฝ้าดู
1. Room Editor เคยมีปัญหาเมื่อแก้ UI ใหญ่ใน v2.0.81  
   แนวทาง: ต่อไปถ้าแก้หน้าแก้ไขห้อง ให้แก้เฉพาะจุด ไม่ปรับ layout รวมทั้งหน้า

2. Upload เคยมีปัญหา CSS scope ไม่โดนจุดจริง  
   แนวทาง: ถ้าเจอข้อความจางอีก ให้แก้ที่ component/class จริง ไม่ใช้ selector กว้าง ๆ

3. Portfolio PDF ผ่านแล้ว แต่ตอน Save เป็น PDF ต้องใช้ค่า Browser ให้ถูก:
   - Paper size: A4
   - Scale: 100%
   - ปิด Headers and footers
   - เปิด Background graphics ถ้าต้องการเส้นกรอบ/สีครบ

4. CSS เริ่มยาวและมีหลายเวอร์ชันทับกันมาก
   แนวทาง: ตั้งแต่ v2.1.x ควรเริ่มแยก CSS ตามหน้า/Component เพื่อลดปัญหาแก้จุดหนึ่งแล้วพังอีกจุด

## คำสั่งทดสอบ

```bash
npm install
npm run dev
```

## ทดสอบ build

```bash
npm install
npm run build
```

## เวอร์ชันถัดไปที่แนะนำ

v2.0.96 — Demo Stable Candidate

เป้าหมาย:
- ไม่เพิ่มฟังก์ชันใหญ่
- ไม่แก้ layout ใหญ่
- ตรวจ flow นักเรียนและครู
- ตรวจสร้าง Portfolio PDF
- ตรวจ backup/restore
- เตรียมเป็นฐานก่อนเข้าสู่ Image Compression / Data Retention
