-- Kumo Collective — skema Supabase (dijalankan owner di SQL Editor Supabase)
-- Secret/service key TIDAK boleh ada di frontend; hanya di Environment Variables hosting.

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  sort_order int not null default 0
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null default 'Lainnya',
  variant text not null default '',
  description text not null default '',
  price bigint not null default 0,
  old_price bigint,
  stock int not null default 0,
  active boolean not null default true,
  label text not null default '' check (label in ('', 'NEW', 'HOT', 'SALE')),
  icon text not null default '☁️',
  icon_url text,
  color text not null default '#ffd6e8',
  arrival boolean not null default false,
  arrival_order int not null default 99,
  created_at timestamptz not null default now()
);

create table if not exists public.phone_apps (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  icon text not null default '☁️',
  icon_url text,
  color text not null default '#ffd6e8',
  type text not null default 'info',
  url text,
  active boolean not null default true,
  sort_order int not null default 99
);

create table if not exists public.packs (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('robux', 'pulsa', 'kuota')),
  label text not null,
  price bigint, -- null = tampil "Tanya admin"
  note text,
  active boolean not null default true,
  sort_order int not null default 99
);

create table if not exists public.customers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  contact text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  customer_name text not null,
  contact text not null,
  total bigint not null default 0,
  status text not null default 'MENUNGGU' check (status in ('MENUNGGU', 'PAID', 'BATAL')),
  created_at timestamptz not null default now()
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_name text not null,
  variant text not null default '',
  qty int not null default 1,
  price bigint not null default 0
);

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  method text not null default 'DANA manual',
  amount bigint not null default 0,
  verified_by_owner boolean not null default false,
  verified_at timestamptz
);

create table if not exists public.favorites (
  id uuid primary key default gen_random_uuid(),
  customer_contact text not null,
  product_id uuid not null references public.products(id) on delete cascade,
  unique (customer_contact, product_id)
);

create table if not exists public.store_settings (
  id int primary key default 1 check (id = 1),
  store_name text not null default 'Kumo Collective',
  hours text not null default '08.00–23.00',
  boot_text text not null default 'Kumo Collective ☁️',
  wallpaper_url text,
  wa_group text, tg_group text, bot_url text, fb_url text, ig_url text, wa_admin text
);

-- Row Level Security: publik hanya membaca data aktif; tulis hanya owner terautentikasi.
alter table public.products enable row level security;
alter table public.phone_apps enable row level security;
alter table public.packs enable row level security;
alter table public.categories enable row level security;
alter table public.store_settings enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.payments enable row level security;
alter table public.customers enable row level security;
alter table public.favorites enable row level security;

create policy "publik baca produk aktif" on public.products for select using (active = true);
create policy "publik baca aplikasi aktif" on public.phone_apps for select using (active = true);
create policy "publik baca paket aktif" on public.packs for select using (active = true);
create policy "publik baca kategori" on public.categories for select using (true);
create policy "publik baca pengaturan" on public.store_settings for select using (true);
create policy "owner kelola produk" on public.products for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "owner kelola aplikasi" on public.phone_apps for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "owner kelola paket" on public.packs for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "owner kelola pesanan" on public.orders for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "owner kelola item" on public.order_items for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "owner kelola pembayaran" on public.payments for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "owner kelola pengaturan" on public.store_settings for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
-- Catatan: status PAID hanya diubah owner setelah verifikasi bukti DANA manual.
