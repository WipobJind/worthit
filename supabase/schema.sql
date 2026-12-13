-- WorthIt database. Run this once in the Supabase SQL editor (it's safe to run again).
-- Then run products.sql to put the products in.

-- one row per product, same columns as data/products.csv
create table if not exists public.products (
  barcode text primary key check (barcode ~ '^[0-9]{8,14}$'),
  product_name text not null,
  category text,
  net_weight_g numeric check (net_weight_g > 0),
  price_baht numeric check (price_baht > 0),
  -- nutrition is for the whole pack
  calories_kcal numeric check (calories_kcal >= 0),
  protein_g numeric check (protein_g >= 0),
  fat_g numeric check (fat_g >= 0),
  carbohydrate_g numeric check (carbohydrate_g >= 0),
  sugar_g numeric check (sugar_g >= 0),
  sodium_mg numeric check (sodium_mg >= 0),
  source text,
  updated_at timestamptz not null default now()
);

-- frozen, ready-to-eat or drink. set here (not in create table) so running this again updates it.
alter table public.products drop constraint if exists products_category_check;
alter table public.products add constraint products_category_check
  check (category in ('frozen', 'ready-to-eat', 'drink'));

-- the app can read products but can't change them.
-- changes go through products.sql (made from products.csv) or the Supabase dashboard.
alter table public.products enable row level security;

drop policy if exists "Anyone can read products" on public.products;
create policy "Anyone can read products"
  on public.products for select
  to anon, authenticated
  using (true);

grant select on public.products to anon, authenticated;
revoke insert, update, delete on public.products from anon, authenticated;

-- front pictures, named by barcode (e.g. 8858684526871.jpg).
-- public bucket: anyone can view a picture, only the dashboard can upload.
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do update set public = true;
