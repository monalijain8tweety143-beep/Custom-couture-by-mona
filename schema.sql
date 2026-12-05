-- Run in Supabase SQL editor. Review before production.
create table profiles (id uuid primary key references auth.users on delete cascade, name text, role text not null default 'customer', created_at timestamptz default now());
create table categories (id uuid primary key default gen_random_uuid(), name text not null unique, parent text);
create table products (id text primary key, name text not null, price int not null check (price >= 0), was int, category text not null, colours text[] default '{}', sizes text[] default '{}', images text[] default '{}', stock int not null default 0, slug text unique, sku text, featured boolean default false, in_stock boolean not null default true, is_new boolean default false, best boolean default false, description text);
create table coupons (code text primary key, percent int not null check (percent between 1 and 90), active boolean not null default true);
create table banners (id uuid primary key default gen_random_uuid(), title text not null, image text, link text, active boolean default true);
create table orders (id uuid primary key default gen_random_uuid(), user_id uuid references auth.users, items jsonb not null, customer jsonb not null, method text not null, coupon text, amount int not null, status text not null default 'pending', razorpay_order_id text, razorpay_payment_id text, created_at timestamptz default now());
create or replace function is_admin() returns boolean language sql security definer stable as $$ select exists (select 1 from profiles where id = auth.uid() and role = 'admin') $$;
create or replace function handle_new_user() returns trigger language plpgsql security definer as $$ begin insert into profiles (id, name) values (new.id, new.raw_user_meta_data->>'name'); return new; end $$;
create trigger on_signup after insert on auth.users for each row execute function handle_new_user();
alter table profiles enable row level security; alter table categories enable row level security; alter table products enable row level security; alter table coupons enable row level security; alter table banners enable row level security; alter table orders enable row level security;
create policy "own profile" on profiles for select using (id = auth.uid() or is_admin());
create policy "admin manages profiles" on profiles for update using (is_admin());
create policy "public read" on categories for select using (true); create policy "public read" on products for select using (true); create policy "public read" on banners for select using (active or is_admin());
create policy "admin write" on categories for all using (is_admin()) with check (is_admin());
create policy "admin write" on products for all using (is_admin()) with check (is_admin());
create policy "admin write" on banners for all using (is_admin()) with check (is_admin());
create policy "admin only" on coupons for all using (is_admin()) with check (is_admin());
create policy "own orders" on orders for select using (user_id = auth.uid() or is_admin());
create policy "admin updates orders" on orders for update using (is_admin());
-- Orders are inserted only by the create-order Edge Function (service role). No public insert policy on purpose.
insert into storage.buckets (id, name, public) values ('products', 'products', true) on conflict do nothing;
create policy "public read images" on storage.objects for select using (bucket_id = 'products');
create policy "admin upload images" on storage.objects for insert with check (bucket_id = 'products' and is_admin());
-- Make yourself admin after signing up: update profiles set role = 'admin' where id = (select id from auth.users where email = 'YOU@EXAMPLE.COM');
