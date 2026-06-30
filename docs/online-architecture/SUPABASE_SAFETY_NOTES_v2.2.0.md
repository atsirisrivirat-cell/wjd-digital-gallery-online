# Supabase Safety Notes — v2.2.0

## ค่าอะไรใช้ใน frontend ได้

ใช้ได้:
```text
VITE_SUPABASE_URL
VITE_SUPABASE_ANON_KEY
```

แต่ต้องตั้ง Row Level Security ให้ถูก

## ค่าอะไรห้ามใส่ frontend

ห้าม:
```text
SUPABASE_SERVICE_ROLE_KEY
DATABASE_PASSWORD
JWT_SECRET
```

## เวลาส่งภาพให้ช่วยดู

ส่งได้:
- หน้า Table Editor
- หน้า SQL error
- หน้า Project list

ควรเบลอ:
- anon key ถ้าสบายใจกว่า
- URL ไม่ค่อยอันตราย แต่เบลอก็ได้

ห้ามส่ง:
- service_role key
- database password
