# Supabase Schema Draft — v2.1.0

หมายเหตุ: เป็น Draft สำหรับออกแบบ ยังไม่ใช่ SQL production

## tables

### profiles
- id uuid primary key
- email text
- display_name text
- role text: teacher | student | viewer
- created_at timestamp

### classrooms
- id text primary key
- grade_id text
- room_no int
- label text
- academic_year text
- is_active boolean

### students
- id uuid primary key
- classroom_id text references classrooms(id)
- student_no int
- full_name text
- artist_name text
- avatar text
- points int
- status text: active | graduated | archived
- created_at timestamp
- updated_at timestamp

### artworks
- id uuid primary key
- student_id uuid references students(id)
- classroom_id text references classrooms(id)
- title text
- description text
- image_url text
- storage_path text
- original_size_kb int
- compressed_size_kb int
- width int
- height int
- format text
- academic_year text
- is_visible boolean
- created_at timestamp

### artwork_reactions
- id uuid primary key
- artwork_id uuid references artworks(id)
- user_id uuid references profiles(id)
- reaction_type text: star | vote | gift
- gift_id text
- points int
- created_at timestamp

### room_styles
- id uuid primary key
- student_id uuid references students(id)
- wall text
- frame text
- nameplate text
- layout text
- decorations jsonb
- decoration_positions jsonb
- decoration_scales jsonb
- decoration_layers jsonb
- updated_at timestamp

### shop_items
- id text primary key
- name text
- category text
- price int
- image_url text
- is_active boolean

### student_inventory
- id uuid primary key
- student_id uuid references students(id)
- item_id text references shop_items(id)
- quantity int
- acquired_at timestamp

### missions
- id text primary key
- title text
- description text
- reward int
- is_active boolean

### student_missions
- id uuid primary key
- student_id uuid references students(id)
- mission_id text references missions(id)
- status text: pending | completed
- completed_at timestamp

### portfolio_settings
- id uuid primary key
- academic_year text
- teacher_name text
- teacher_position text
- signature_url text
- certificate_text text
- updated_at timestamp

## security idea

- teacher: read/write almost all school data
- student: read gallery, write own upload, edit own room
- viewer: read visible gallery only
