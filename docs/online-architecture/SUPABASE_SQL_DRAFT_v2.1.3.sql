-- WJD Digital Gallery — Supabase SQL Draft v2.1.3
-- สถานะ: Draft สำหรับออกแบบ ยังไม่ควรรัน production ทันที
-- เป้าหมาย: เตรียมฐานข้อมูลสำหรับ Online Phase แบบ Gallery First / PC First

create extension if not exists "pgcrypto";

-- ---------- ENUMS ----------

do $$ begin
  create type public.user_role as enum ('teacher', 'student', 'viewer');
exception when duplicate_object then null;
end $$;

do $$ begin
  create type public.student_status as enum ('active', 'graduated', 'archived');
exception when duplicate_object then null;
end $$;

do $$ begin
  create type public.reaction_type as enum ('star', 'vote', 'gift');
exception when duplicate_object then null;
end $$;

do $$ begin
  create type public.mission_status as enum ('pending', 'completed');
exception when duplicate_object then null;
end $$;

-- ---------- CORE TABLES ----------

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  display_name text not null,
  role public.user_role not null default 'viewer',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.classrooms (
  id text primary key,
  grade_id text not null,
  room_no int not null,
  label text not null,
  academic_year text not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.students (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references public.profiles(id) on delete set null,
  classroom_id text not null references public.classrooms(id) on delete restrict,
  student_no int,
  full_name text not null,
  artist_name text,
  avatar text,
  points int not null default 0,
  status public.student_status not null default 'active',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.artworks (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  classroom_id text not null references public.classrooms(id) on delete restrict,
  title text not null,
  description text,
  image_url text not null,
  storage_path text not null,
  original_file_name text,
  original_size_kb int,
  compressed_size_kb int,
  width int,
  height int,
  format text not null default 'webp',
  academic_year text not null,
  is_visible boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.artwork_reactions (
  id uuid primary key default gen_random_uuid(),
  artwork_id uuid not null references public.artworks(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete set null,
  reaction public.reaction_type not null,
  gift_id text,
  points int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.room_styles (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null unique references public.students(id) on delete cascade,
  wall text,
  frame text,
  nameplate text,
  layout text,
  featured_artworks jsonb not null default '[]'::jsonb,
  decorations jsonb not null default '[]'::jsonb,
  decoration_positions jsonb not null default '{}'::jsonb,
  decoration_scales jsonb not null default '{}'::jsonb,
  decoration_layers jsonb not null default '{}'::jsonb,
  decoration_locks jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.shop_items (
  id text primary key,
  name text not null,
  category text not null,
  price int not null default 0,
  image_url text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.student_inventory (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  item_id text not null references public.shop_items(id) on delete restrict,
  quantity int not null default 1,
  acquired_at timestamptz not null default now(),
  unique(student_id, item_id)
);

create table if not exists public.missions (
  id text primary key,
  title text not null,
  description text,
  reward int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.student_missions (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  mission_id text not null references public.missions(id) on delete restrict,
  status public.mission_status not null default 'pending',
  completed_at timestamptz,
  unique(student_id, mission_id)
);

create table if not exists public.portfolio_settings (
  id uuid primary key default gen_random_uuid(),
  academic_year text not null,
  teacher_name text not null,
  teacher_position text not null,
  signature_url text,
  certificate_text text,
  updated_at timestamptz not null default now()
);

-- ---------- INDEXES ----------

create index if not exists idx_students_classroom_id on public.students(classroom_id);
create index if not exists idx_students_status on public.students(status);
create index if not exists idx_artworks_student_id on public.artworks(student_id);
create index if not exists idx_artworks_classroom_id on public.artworks(classroom_id);
create index if not exists idx_artworks_visible_year on public.artworks(is_visible, academic_year);
create index if not exists idx_reactions_artwork_id on public.artwork_reactions(artwork_id);
create index if not exists idx_inventory_student_id on public.student_inventory(student_id);

-- ---------- RLS DRAFT ----------

alter table public.profiles enable row level security;
alter table public.classrooms enable row level security;
alter table public.students enable row level security;
alter table public.artworks enable row level security;
alter table public.artwork_reactions enable row level security;
alter table public.room_styles enable row level security;
alter table public.shop_items enable row level security;
alter table public.student_inventory enable row level security;
alter table public.missions enable row level security;
alter table public.student_missions enable row level security;
alter table public.portfolio_settings enable row level security;

-- Helper idea:
-- teacher อ่าน/แก้ได้เกือบทั้งหมด
-- student อ่าน gallery ได้ และแก้เฉพาะข้อมูลของตนเอง
-- viewer อ่านข้อมูล public ที่ is_visible = true

-- หมายเหตุ: Policy จริงควรทดสอบละเอียดใน Supabase ก่อนใช้งานจริง
