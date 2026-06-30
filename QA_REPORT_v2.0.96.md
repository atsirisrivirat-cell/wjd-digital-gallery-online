# WJD Digital Gallery — Room No Avatar / Palette Hotfix v2.0.96

## สิ่งที่แก้
- ลบ Avatar ออกจากฉากห้องศิลปิน
- ลบรูปจานสีที่มาจาก Avatar เริ่มต้นออกจากกล่องห้องตกแต่ง
- มีผลทั้งหน้า Artist Room และหน้า Room Editor เพราะใช้ component `ArtistRoomScene.jsx` ร่วมกัน

## จุดที่เจอจากภาพ
- ในหน้า Artist Room มี avatar ตัวละครอยู่พื้นห้อง
- ในหน้า Room Editor มีรูปจานสีอยู่พื้นห้อง
- ทั้งสองจุดไม่ควรอยู่ในกล่องห้องตกแต่ง

## วิธีแก้
- ลบ `<div className="room-avatar-v204">...</div>` ออกจาก `ArtistRoomScene.jsx`
- เพิ่ม CSS fallback เพื่อซ่อน `.room-avatar-v204` หากยังมี class เก่าหลงเหลือ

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
v2.0.97 — Demo Stable Candidate
