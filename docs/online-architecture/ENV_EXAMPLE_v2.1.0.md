# Environment Variables Example — v2.1.0

ยังไม่ต้องใส่ค่าจริงใน GitHub public repo

```env
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=

VITE_APP_MODE=demo
VITE_APP_VERSION=2.1.0

R2_ACCOUNT_ID=
R2_ACCESS_KEY_ID=
R2_SECRET_ACCESS_KEY=
R2_BUCKET_NAME=
R2_PUBLIC_BASE_URL=
```

## หมายเหตุ

- ค่า R2 secret ไม่ควรอยู่ฝั่ง frontend
- การอัปโหลดจริงควรผ่าน serverless function หรือ backend endpoint
- Supabase anon key ใช้ใน frontend ได้ แต่ต้องมี Row Level Security
