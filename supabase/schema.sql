-- Run in Supabase SQL Editor
create table admin_users(user_id uuid primary key references auth.users on delete cascade, role text not null default 'admin');
create or replace function is_admin() returns boolean language sql security definer stable as $$ select exists(select 1 from admin_users where user_id=auth.uid()) $$;
create table leads(id uuid primary key default gen_random_uuid(), lead_no serial, name text not null, company text, phone text, email text not null, service text, budget text, requirements text, source text default 'website', status text not null default 'New Lead', assigned_to text, follow_up date, notes text, created_at timestamptz default now());
create table projects(id uuid primary key default gen_random_uuid(), title text not null, category text not null, description text, media_type text not null check (media_type in ('image','video','youtube','instagram')), media_url text not null, published boolean default true, created_at timestamptz default now());
create table activity_logs(id uuid primary key default gen_random_uuid(), actor uuid, action text, detail text, created_at timestamptz default now());
alter table admin_users enable row level security; alter table leads enable row level security; alter table projects enable row level security; alter table activity_logs enable row level security;
create policy "self read" on admin_users for select using (user_id=auth.uid());
create policy "public can submit lead" on leads for insert with check (status='New Lead' and assigned_to is null and notes is null);
create policy "admin leads" on leads for all using (is_admin()) with check (is_admin());
create policy "public reads published" on projects for select using (published or is_admin());
create policy "admin projects" on projects for all using (is_admin()) with check (is_admin());
create policy "admin logs" on activity_logs for all using (is_admin()) with check (is_admin());
insert into storage.buckets(id,name,public) values('portfolio','portfolio',true) on conflict do nothing;
create policy "public read media" on storage.objects for select using (bucket_id='portfolio');
create policy "admin write media" on storage.objects for all using (bucket_id='portfolio' and is_admin()) with check (bucket_id='portfolio' and is_admin());
-- After creating your user in Auth > Users, run:
-- insert into admin_users(user_id) select id from auth.users where email='YOUR@EMAIL';
