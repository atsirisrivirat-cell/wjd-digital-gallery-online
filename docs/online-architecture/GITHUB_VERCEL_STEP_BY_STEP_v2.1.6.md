# GitHub + Vercel Step-by-Step Guide — v2.1.6

คู่มือสำหรับครูทิว: ทำให้ WJD Digital Gallery มี URL ออนไลน์จริงก่อน  
สถานะ: ขั้นนี้ยังไม่เชื่อม Supabase และยังไม่เชื่อม Cloudflare R2

---

## ภาพรวม

เป้าหมายของ v2.1.6 คือ:

```text
ไฟล์แอปในเครื่อง
↓
GitHub Repository
↓
Vercel Deploy
↓
ได้ URL เว็บจริง
```

สิ่งที่จะได้:
- เว็บเปิดจากเครื่องอื่นได้
- ส่งลิงก์ให้คนอื่นดูได้
- ยังเป็น Demo Offline เดิม
- ข้อมูลยังอยู่ localStorage ของเครื่องผู้ใช้
- ยังไม่ได้เก็บรูปออนไลน์จริง

---

# ส่วนที่ 1 — เตรียมไฟล์ในเครื่อง

## 1. แตกไฟล์ ZIP

แตกไฟล์:

```text
wjd-digital-gallery-v2.1.6-github-vercel-step-by-step-guide.zip
```

จะได้โฟลเดอร์ประมาณนี้:

```text
wjd-digital-gallery-v2.1.6-github-vercel-step-by-step-guide
```

## 2. ทดสอบในเครื่องก่อน

เปิด Command Prompt / Terminal ในโฟลเดอร์โปรเจกต์ แล้วรัน:

```bash
npm install
npm run dev
```

ถ้าเปิดได้ แสดงว่าไฟล์พร้อมขึ้น GitHub

---

# ส่วนที่ 2 — สร้าง GitHub Repository

## 1. เข้า GitHub

ไปที่ GitHub แล้ว Login

## 2. กดสร้าง Repository

กดปุ่ม:

```text
New repository
```

## 3. ตั้งชื่อ repository

แนะนำชื่อ:

```text
wjd-digital-gallery
```

หรือถ้าต้องการแยกเวอร์ชัน:

```text
wjd-digital-gallery-demo
```

## 4. ตั้งค่า repository

แนะนำ:

```text
Visibility: Private ก่อน
README: ไม่ต้องติ๊ก
.gitignore: ไม่ต้องเลือก
License: ไม่ต้องเลือก
```

เหตุผล: เพราะโปรเจกต์เรามีไฟล์อยู่แล้ว

---

# ส่วนที่ 3 — อัปโหลดไฟล์ขึ้น GitHub แบบง่าย

วิธีง่ายที่สุดสำหรับครูทิวคือใช้ GitHub Desktop

## ทางเลือก A: ใช้ GitHub Desktop

1. ดาวน์โหลด GitHub Desktop
2. Login ด้วยบัญชี GitHub
3. กด File → Add local repository
4. เลือกโฟลเดอร์โปรเจกต์
5. ถ้าระบบถามให้ create repository จากโฟลเดอร์นี้ ให้กด create
6. เขียน commit message เช่น:

```text
initial upload wjd digital gallery
```

7. กด Commit to main
8. กด Publish repository

## ทางเลือก B: ใช้หน้าเว็บ GitHub Upload

ใช้ได้ แต่ไฟล์เยอะ อาจช้ากว่า

1. เข้า repository
2. กด Add file
3. กด Upload files
4. ลากไฟล์ทั้งหมดจากโฟลเดอร์โปรเจกต์เข้าไป
5. กด Commit changes

ข้อควรระวัง:
- ห้ามอัปโหลด `node_modules`
- ห้ามอัปโหลด `dist`
- ห้ามอัปโหลดไฟล์ `.env` ที่มี secret

---

# ส่วนที่ 4 — เชื่อม Vercel

## 1. เข้า Vercel

Login ด้วย GitHub จะง่ายที่สุด

## 2. Import Project

กด:

```text
Add New...
Project
Import Git Repository
```

เลือก repository:

```text
wjd-digital-gallery
```

## 3. ตั้งค่า Build

Vercel มักตรวจเจอเองว่าเป็น Vite

ค่าที่ควรเป็น:

```text
Framework Preset: Vite
Build Command: npm run build
Output Directory: dist
Install Command: npm install
```

## 4. Environment Variables

ในขั้นนี้ยังไม่ต้องใส่ Supabase/R2

ใส่ได้แค่:

```env
VITE_APP_MODE=demo
VITE_APP_VERSION=2.1.6
```

หรือยังไม่ใส่ก็ได้ เพราะตอนนี้ยังเป็น Demo Offline

## 5. กด Deploy

กดปุ่ม:

```text
Deploy
```

รอจนขึ้นคำว่า:

```text
Congratulations!
```

แล้วจะได้ URL เช่น:

```text
https://wjd-digital-gallery.vercel.app
```

---

# ส่วนที่ 5 — ทดสอบหลัง Deploy

ให้เปิด URL ที่ Vercel ให้มา แล้วตรวจ:

```text
- หน้า Login เปิดได้
- Header ไม่ล้น
- แกลเลอรี่เปิดได้
- ห้องศิลปินเปิดได้
- Upload Demo เปิดได้
- Portfolio เปิดได้
- Settings เปิดได้
```

## สำคัญ

ระบบยังเป็น Demo Offline  
ถ้าเปิดจากคนละเครื่อง ข้อมูล localStorage จะไม่เหมือนกัน  
นี่เป็นเรื่องปกติ จนกว่าเราจะเชื่อม Supabase จริง

---

# ส่วนที่ 6 — ถ้า Deploy ไม่ผ่าน ให้ดูอะไร

## Error: npm install failed

ให้เช็ก:
```text
package.json
node version
internet / registry
```

## Error: build failed

ให้รันในเครื่องก่อน:

```bash
npm install
npm run build
```

ถ้าในเครื่องไม่ผ่าน ต้องแก้ code ก่อน

## หน้าเว็บขาว

ให้ดู:
```text
Vercel → Project → Deployments → View Function Logs / Build Logs
```

---

# สิ่งที่ห้ามทำ

```text
- ห้ามอัปโหลด node_modules
- ห้ามอัปโหลด dist
- ห้ามเปิดเผย .env ที่มี secret
- ห้ามใส่ R2 Secret Key ใน frontend
- ห้ามใช้ Supabase service role key ในหน้าเว็บ
```

---

# Checklist สำหรับครูทิว

```text
[ ] แตกไฟล์ ZIP แล้ว
[ ] npm install ผ่าน
[ ] npm run dev เปิดได้
[ ] สร้าง GitHub repository แล้ว
[ ] อัปโหลดไฟล์ขึ้น GitHub แล้ว
[ ] เชื่อม Vercel แล้ว
[ ] Deploy ผ่านแล้ว
[ ] ได้ URL เว็บจริงแล้ว
[ ] ทดสอบหน้า Login / Gallery / Upload / Portfolio แล้ว
```

---

# เวอร์ชันถัดไป

v2.1.7 — Supabase Setup Step-by-Step Guide

เป้าหมาย:
- สอนสมัคร/สร้าง Supabase Project
- สอนรัน SQL draft
- สอนหา Project URL และ anon key
- สอนใส่ค่าใน Vercel Environment Variables
