# WJD Digital Gallery — PC Final QA Pass v2.0.99

สถานะ: ตรวจรอบสุดท้ายสำหรับ PC เป็นหลัก  
ฐานที่ใช้: v2.0.98 — Image Compression Policy

## เป้าหมายรอบนี้

- ไม่เพิ่มฟังก์ชันใหญ่
- ไม่แก้ layout ใหญ่
- ตรวจว่าระบบ Demo Offline พร้อมเป็นฐานก่อนเข้าสู่ Online Phase
- ยึด PC / Notebook เป็นอุปกรณ์หลัก

## Checklist หน้าใช้งานหลัก

### 1. Home / หน้าแรก
- เปิดหน้าแรกได้
- ปุ่มทางเข้าหลักยังทำงาน
- Header แสดงเวอร์ชันล่าสุด

### 2. Gallery
- เข้าเมนูแกลเลอรี่ได้
- เลือกระดับชั้น / ห้องได้
- คลิกดูรูปใหญ่ได้
- ปุ่มดูห้องศิลปินยังชัดเจน

### 3. Upload
- หน้า Upload เปิดได้
- กล่อง Upload Final Flow อ่านได้
- มีป้ายนโยบายรูปจาก v2.0.98
- Upload Demo ยังทำงานแบบ localStorage/DataURL

### 4. Artist Room
- ห้องศิลปินเปิดได้
- ไม่แสดง Avatar / จานสีในพื้นที่ห้อง
- รูปผลงานบนผนังไม่ครอปแบบผิดปกติ

### 5. Room Editor
- เปิดหน้าแก้ไขห้องได้
- Live Room Preview ใช้งานได้
- ไม่มี Avatar / จานสีใน preview
- ของตกแต่งสูงสุด 8 ชิ้น
- หลีกเลี่ยงแก้ layout ใหญ่ในอนาคต

### 6. Shop
- ร้านครูทิวเปิดได้
- ปุ่มแลกของยังทำงานแบบ Demo
- สินค้าและแต้มยังแสดงผล

### 7. Missions
- ภารกิจศิลป์เปิดได้
- ภารกิจ 15 รายการยังอยู่
- ไม่ผูกกับ Portfolio

### 8. Portfolio
- Portfolio ผ่านแล้ว
- หน้า PDF เป็น A4
- หน้า 1 ไม่ล้น
- หน้า 2 รูปไม่ครอป
- นักเรียนสร้าง PDF ได้ทันที
- Teacher-only settings นักเรียนไม่ควรเห็น

### 9. Teacher Dashboard
- เข้าโหมดครูได้
- ดู/เพิ่ม/ลบ/กู้คืนนักเรียนได้แบบ Demo
- แจกแต้ม / ย้ายห้อง / เลื่อนชั้นยังอยู่
- ควรทดสอบอีกครั้งก่อนใช้งานจริง

### 10. Settings / Backup
- Export / Import ยังควรทดสอบซ้ำ
- Manual / Roadmap แสดงเวอร์ชันล่าสุด

## จุดที่เจอ / ควรเฝ้าดู

1. CSS สะสมหลายเวอร์ชัน  
   เมื่อเข้าสู่ Online Phase ควรเริ่มแยก CSS ตามหน้า/Component

2. Room Editor  
   เคยพังจากการแก้ layout ใหญ่ใน v2.0.81 ห้ามแก้กว้าง

3. Upload  
   เคยเจอปัญหา selector ไม่ตรง class จริง ถ้าแก้ต่อให้แก้ที่ component/class ตรงจุด

4. Portfolio  
   ผ่านแล้ว ไม่ควรแก้ต่อถ้าไม่มีปัญหาจาก PDF จริง

5. Online Phase  
   ต้องวาง schema และ storage ก่อนเริ่มอัปโหลดจริง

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

v2.1.0 — Online Architecture Prep

เป้าหมาย:
- เตรียม GitHub / Vercel / Supabase / Cloudflare R2
- วางโครงสร้างฐานข้อมูล
- วางโครงสร้างที่เก็บรูป
- ยังไม่ย้ายออนไลน์จริงทันที
