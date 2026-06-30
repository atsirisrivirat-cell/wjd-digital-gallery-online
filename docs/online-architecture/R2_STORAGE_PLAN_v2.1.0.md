# Cloudflare R2 Storage Plan — v2.1.0

## Storage path proposal

### Artworks
```text
/artworks/{academicYear}/{gradeId}/{classroomId}/{studentId}/{artworkId}.webp
```

ตัวอย่าง:
```text
/artworks/2569/m5/m5-1/s123/artwork-001.webp
```

### Avatars
```text
/avatars/{studentId}/avatar.webp
```

### Room preview / cover
```text
/rooms/{studentId}/cover.webp
```

### Portfolio PDF
```text
/portfolio/{academicYear}/{classroomId}/{studentId}/portfolio.pdf
```

### System assets
```text
/system/signatures/atsiri-signature.png
/system/shop/items/{itemId}.webp
/system/room-layouts/{layoutId}.webp
```

## Image rules

ใช้ตาม v2.0.98:
- WebP
- max width 1600px
- target 400–500 KB
- special max 700 KB

## Metadata ที่ควรเก็บใน Supabase

- storage_path
- public_url หรือ signed_url strategy
- original_file_name
- original_size_kb
- compressed_size_kb
- width
- height
- format
- uploaded_at
