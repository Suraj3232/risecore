-- RiseCore Supabase PostgreSQL Schema, Triggers, Indexes & Row Level Security
-- Safe to run repeatedly (idempotent)

-- ============================================================================
-- 1. PROFILES TABLE (User Roles: customer / admin)
-- ============================================================================
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  role text not null default 'customer' check (role in ('customer', 'admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_profiles_email on public.profiles (lower(email));
create index if not exists idx_profiles_role on public.profiles (role);

-- Auto-update updated_at timestamp
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- Automatically create a 'customer' profile when a new user signs up
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, role)
  values (new.id, lower(new.email), 'customer')
  on conflict (id) do update set email = excluded.email;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Row Level Security on profiles
alter table public.profiles enable row level security;

drop policy if exists "Users can view own profile" on public.profiles;
create policy "Users can view own profile"
  on public.profiles
  for select
  to authenticated
  using (auth.uid() = id);

-- Prevent any client-side role modification or privilege escalation
revoke insert, update, delete on public.profiles from anon, authenticated;

-- ============================================================================
-- 2. PRODUCTS TABLE
-- ============================================================================
create table if not exists public.products (
  id text primary key,
  slug text not null unique,
  name text not null,
  tagline text not null default '',
  description text not null default '',
  price integer not null check (price >= 0),
  original_price integer check (original_price is null or original_price >= 0),
  stock integer not null default 0 check (stock >= 0),
  category text not null check (category in ('stands', 'accessories', 'bundles')),
  active boolean not null default true,
  featured boolean not null default false,
  images jsonb not null default '[]'::jsonb,
  components jsonb not null default '[]'::jsonb,
  specifications jsonb not null default '[]'::jsonb,
  in_the_box jsonb not null default '[]'::jsonb,
  compatibility_notes jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_products_active on public.products (active);
create index if not exists idx_products_category on public.products (category);

drop trigger if exists products_set_updated_at on public.products;
create trigger products_set_updated_at
  before update on public.products
  for each row execute function public.set_updated_at();

alter table public.products enable row level security;

drop policy if exists "Public can view active products" on public.products;
create policy "Public can view active products"
  on public.products
  for select
  to anon, authenticated
  using (active = true);

revoke insert, update, delete on public.products from anon, authenticated;

-- ============================================================================
-- 3. STORE SETTINGS TABLE
-- ============================================================================
create table if not exists public.store_settings (
  id integer primary key default 1 check (id = 1),
  standard_shipping_fee integer not null default 0 check (standard_shipping_fee >= 0),
  free_shipping_threshold integer not null default 0 check (free_shipping_threshold >= 0),
  is_shipping_configured boolean not null default true,
  updated_at timestamptz not null default now()
);

drop trigger if exists store_settings_set_updated_at on public.store_settings;
create trigger store_settings_set_updated_at
  before update on public.store_settings
  for each row execute function public.set_updated_at();

alter table public.store_settings enable row level security;

drop policy if exists "Public can view store settings" on public.store_settings;
create policy "Public can view store settings"
  on public.store_settings
  for select
  to anon, authenticated
  using (true);

revoke insert, update, delete on public.store_settings from anon, authenticated;

-- ============================================================================
-- 4. ORDERS TABLE
-- ============================================================================
create table if not exists public.orders (
  id text primary key,
  order_number text not null unique,
  user_id uuid references auth.users(id) on delete set null,
  customer jsonb not null,
  items jsonb not null,
  subtotal integer not null check (subtotal >= 0),
  shipping integer not null default 0 check (shipping >= 0),
  discount integer not null default 0 check (discount >= 0),
  total integer not null check (total >= 0),
  total_paise integer not null check (total_paise >= 0),
  payment_method text not null check (payment_method in ('cod', 'razorpay')),
  payment_status text not null check (payment_status in ('pending', 'completed', 'failed')),
  order_status text not null check (order_status in ('pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled')),
  razorpay_order_id text,
  razorpay_payment_id text,
  tracking_number text,
  created_at timestamptz not null default now()
);

create index if not exists idx_orders_created_at on public.orders (created_at desc);
create index if not exists idx_orders_user_id on public.orders (user_id);
create index if not exists idx_orders_status on public.orders (order_status);

alter table public.orders enable row level security;

drop policy if exists "Authenticated users can view own orders" on public.orders;
create policy "Authenticated users can view own orders"
  on public.orders
  for select
  to authenticated
  using (auth.uid() = user_id);

revoke insert, update, delete on public.orders from anon, authenticated;

-- ============================================================================
-- 5. NEWSLETTER SUBSCRIBERS & CONTACT SUBMISSIONS
-- ============================================================================
create table if not exists public.newsletter_subscribers (
  id text primary key,
  email text not null unique,
  source text not null default 'website',
  subscribed_at timestamptz not null default now()
);

alter table public.newsletter_subscribers enable row level security;
revoke all on public.newsletter_subscribers from anon, authenticated;

create table if not exists public.contact_submissions (
  id text primary key,
  name text not null,
  email text not null,
  phone text,
  order_number text,
  subject text not null,
  message text not null,
  status text not null default 'new' check (status in ('new', 'replied', 'archived')),
  created_at timestamptz not null default now()
);

create index if not exists idx_contact_created_at on public.contact_submissions (created_at desc);

alter table public.contact_submissions enable row level security;
revoke all on public.contact_submissions from anon, authenticated;
