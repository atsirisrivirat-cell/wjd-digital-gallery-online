# QUICK DEPLOY CHECKLIST — v2.1.6

## คำสั่งทดสอบในเครื่อง

```bash
npm install
npm run dev
```

## คำสั่งทดสอบ build

```bash
npm install
npm run build
```

## ค่า Vercel

```text
Framework Preset: Vite
Install Command: npm install
Build Command: npm run build
Output Directory: dist
```

## ไฟล์/โฟลเดอร์ที่ไม่ควรอัปโหลด

```text
node_modules
dist
.env ที่มี secret
```

## ขั้นตอนสั้นที่สุด

```text
1. แตก ZIP
2. npm install
3. npm run dev
4. สร้าง GitHub repo
5. Upload/Publish ขึ้น GitHub
6. Import repo เข้า Vercel
7. Deploy
8. ได้ URL
```
