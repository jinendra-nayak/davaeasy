-- davaeasy — Supabase / PostgreSQL schema (not yet wired in; see README).
-- Customer data is private: RLS is enabled everywhere and NO public policies are
-- granted on customer / order / prescription tables. Server code uses the service role.

create extension if not exists "pgcrypto";

create type dosage_form as enum ('Tablet','Capsule','Syrup','Ointment','Gel','Drops','Spray','Sachet','Device','Supply');
create type order_status as enum ('order_received','availability_confirmed','order_preparing','ready_for_dispatch','handed_to_delivery','completed','cancelled','on_hold');
create type prescription_status as enum ('not_required','pending','verified','rejected');
create type admin_role as enum ('admin','pharmacist','staff');

create table categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null, name text not null, description text not null default '',
  icon text not null default 'stethoscope', image_url text, sort_order int not null default 0
);
create table brands (id uuid primary key default gen_random_uuid(), name text unique not null);

create table products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null, name text not null, generic_name text, composition text,
  brand_id uuid references brands(id), manufacturer text,
  category_id uuid not null references categories(id),
  strength text, dosage_form dosage_form not null, pack_size text,
  mrp numeric(10,2) not null check (mrp > 0),
  price numeric(10,2) not null check (price > 0 and price <= mrp),
  available boolean not null default true, requires_prescription boolean not null default false,
  description text, storage text, safety_info text, image_url text,
  featured boolean not null default false, archived boolean not null default false,
  is_demo boolean not null default false, created_at timestamptz not null default now()
);
create table product_images (id uuid primary key default gen_random_uuid(), product_id uuid not null references products(id) on delete cascade, url text not null, sort_order int not null default 0);
create table inventory (product_id uuid primary key references products(id) on delete cascade, stock int not null default 0 check (stock >= 0), low_stock_threshold int not null default 20, updated_at timestamptz not null default now());

create table customers (id uuid primary key default gen_random_uuid(), name text not null, phone text not null, address text, city text, pincode text, created_at timestamptz not null default now());

create table order_enquiries (
  id uuid primary key default gen_random_uuid(),
  reference text unique not null, customer_id uuid references customers(id),
  customer_name text not null, phone text not null, address text not null, city text not null, pincode text not null, notes text,
  total numeric(10,2) not null, status order_status not null default 'order_received', resume_status order_status,
  prescription_status prescription_status not null default 'not_required', created_at timestamptz not null default now()
);
create table order_items (
  id uuid primary key default gen_random_uuid(), order_id uuid not null references order_enquiries(id) on delete cascade,
  product_id uuid references products(id), name text not null, quantity int not null check (quantity > 0),
  unit_price numeric(10,2) not null, requires_prescription boolean not null default false
);
create table order_status_history (
  id uuid primary key default gen_random_uuid(), order_id uuid not null references order_enquiries(id) on delete cascade,
  status order_status not null, note text, changed_by text not null, changed_at timestamptz not null default now()
);
-- Metadata only. Never store prescription images at a public URL; use a PRIVATE storage bucket with signed URLs.
create table prescription_records (
  id uuid primary key default gen_random_uuid(), order_id uuid not null references order_enquiries(id) on delete cascade,
  status prescription_status not null default 'pending', verified_by text, verified_at timestamptz, private_storage_path text
);
create table admin_users (user_id uuid primary key references auth.users(id) on delete cascade, email text unique not null, role admin_role not null default 'staff');

alter table categories enable row level security;
alter table brands enable row level security;
alter table products enable row level security;
alter table product_images enable row level security;
alter table inventory enable row level security;
alter table customers enable row level security;
alter table order_enquiries enable row level security;
alter table order_items enable row level security;
alter table order_status_history enable row level security;
alter table prescription_records enable row level security;
alter table admin_users enable row level security;

-- Public read of the catalogue only.
create policy "catalogue read" on categories for select using (true);
create policy "brands read" on brands for select using (true);
create policy "products read" on products for select using (not archived);
create policy "images read" on product_images for select using (true);
-- Everything else: no policy => denied for anon/authenticated; access via service role on the server.
