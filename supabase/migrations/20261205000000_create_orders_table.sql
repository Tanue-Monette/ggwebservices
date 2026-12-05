create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  paypal_order_id text not null unique,
  paypal_capture_id text,
  plan_id text not null,
  plan_name text not null,
  amount numeric(10, 2) not null,
  currency text not null default 'CAD',
  status text not null,
  customer_name text,
  company_name text,
  siret text,
  customer_email text,
  customer_phone text,
  customer_address text
);

alter table public.orders enable row level security;
