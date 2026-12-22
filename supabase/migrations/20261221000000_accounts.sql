-- Tasawy World: accounts schema (CLAUDE.md §10, plus the additions approved by the founder on 21 Dec 2026:
-- child_profiles columns, schools, parent_settings, offscreen_tries, trusted_devices, consents.parent_id).
-- Row Level Security is ON for every table. Clients never read or write secrets directly:
--   * pin hashes, encrypted names and lock counters have no column grant for `authenticated`;
--   * everything that needs a secret or a rule (hashing, encryption, rate limits) goes through
--     SECURITY DEFINER functions with a fixed search_path.
-- No real data lives here: development uses fake data only (CLAUDE.md §3.10).

create extension if not exists pgcrypto with schema extensions;

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;
grant usage on schema private to authenticated;   -- needed so policies can call private.* helpers

/* ------------------------------------------------------------------------------------------------ */
/* Helpers                                                                                          */
/* ------------------------------------------------------------------------------------------------ */

-- Key for encrypting names/numbers at rest. Supabase: store it in Vault as `tasawy_enc_key`
-- (select vault.create_secret('<long random value>', 'tasawy_enc_key')). Local tests: `set app.enc_key`.
create or replace function private.enc_key() returns text
language plpgsql stable security definer set search_path = '' as $$
declare k text;
begin
  k := nullif(current_setting('app.enc_key', true), '');
  if k is null and to_regclass('vault.decrypted_secrets') is not null then
    execute $q$select decrypted_secret from vault.decrypted_secrets where name = 'tasawy_enc_key' limit 1$q$ into k;
  end if;
  if k is null or length(k) < 24 then raise exception 'encryption key is not configured'; end if;
  return k;
end $$;
revoke all on function private.enc_key() from public, anon, authenticated;

create or replace function private.encrypt_text(p text) returns bytea
language sql security definer set search_path = '' as
$$ select case when p is null or p = '' then null else extensions.pgp_sym_encrypt(p, private.enc_key()) end $$;
revoke all on function private.encrypt_text(text) from public, anon, authenticated;

create or replace function private.decrypt_text(p bytea) returns text
language sql security definer set search_path = '' as
$$ select case when p is null then null else extensions.pgp_sym_decrypt(p, private.enc_key()) end $$;
revoke all on function private.decrypt_text(bytea) from public, anon, authenticated;

/* ------------------------------------------------------------------------------------------------ */
/* Tables                                                                                           */
/* ------------------------------------------------------------------------------------------------ */

create table public.families (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  consent_version text,
  consent_at timestamptz
);

create table public.parents (
  id uuid primary key references auth.users (id) on delete cascade,   -- email and password live only in auth.users
  family_id uuid not null references public.families (id) on delete cascade,
  full_name text not null check (char_length(full_name) between 2 and 120),
  country text not null check (char_length(country) between 2 and 60),
  city text check (city is null or char_length(city) <= 80),
  created_at timestamptz not null default now()
);
create index on public.parents (family_id);

-- Deleting the last parent (account deletion, or the inactive-account job) removes the whole family and its children.
create or replace function private.delete_orphan_family() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  delete from public.families f where f.id = old.family_id and not exists (select 1 from public.parents p where p.family_id = f.id);
  return old;
end $$;
revoke all on function private.delete_orphan_family() from public, anon, authenticated;
create trigger parents_delete_family after delete on public.parents for each row execute function private.delete_orphan_family();

create table public.parent_settings (
  parent_id uuid primary key references public.parents (id) on delete cascade,
  whatsapp_enc bytea,                               -- encrypted at rest; opt-in recorded in consents
  whatsapp_opt_in boolean not null default false,
  weekly_email boolean not null default false,
  level_notice boolean not null default false,
  break_reminder text not null default 'off' check (break_reminder in ('off', '20', '30')),
  parent_code_hash text,                            -- optional 4-digit code for the parents' gate (bcrypt)
  code_failed_count int not null default 0,
  code_lockout_level int not null default 0,
  code_locked_until timestamptz
);

create table public.schools (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 120),
  city text check (city is null or char_length(city) <= 80),
  country text not null,
  status text not null default 'pending' check (status in ('pending', 'approved', 'merged')),
  merged_into uuid references public.schools (id),
  suggested_by_family uuid references public.families (id) on delete set null,
  created_at timestamptz not null default now()
);
create unique index schools_unique_name on public.schools (lower(name), lower(coalesce(city, '')), country) where status <> 'merged';
create index on public.schools (country, status);

create table public.child_profiles (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references public.families (id) on delete cascade,
  display_name text not null check (char_length(display_name) between 1 and 40),
  cert_name_enc bytea,                              -- only when the parent asked for a different certificate name
  cert_name_on_verify boolean not null default true,
  avatar_id text not null check (avatar_id in ('av_camel', 'av_cat', 'av_fennec', 'av_hoopoe', 'av_owl', 'av_turtle',
                                                'av_camel_cool', 'av_cat_cool', 'av_fennec_cool', 'av_hoopoe_cool', 'av_owl_cool', 'av_turtle_cool')),
  age_years smallint not null check (age_years between 6 and 12),   -- years only, never a birth date
  grade smallint not null check (grade between 1 and 9),             -- 1–6 primary, 7–9 preparatory
  age_band text generated always as (case when age_years <= 8 then '6-8' else '9-12' end) stored,
  school_id uuid references public.schools (id) on delete set null,
  pin_type text check (pin_type in ('pictures', 'digits')),
  pin_hash text,                                    -- bcrypt (pgcrypto), never readable by clients
  pin_failed_count int not null default 0,
  pin_lockout_level int not null default 0,
  pin_locked_until timestamptz,
  created_at timestamptz not null default now()
);
create index on public.child_profiles (family_id);

create table public.progress (
  profile_id uuid not null references public.child_profiles (id) on delete cascade,
  lesson_id text not null,
  lesson_version int not null default 1,
  last_slide_id text,                               -- slide ids, never indexes
  status text not null default 'started' check (status in ('started', 'completed')),
  stars smallint not null default 0 check (stars between 0 and 3),
  attempts int not null default 0,
  updated_at timestamptz not null default now(),
  primary key (profile_id, lesson_id)
);

create table public.badges (
  profile_id uuid not null references public.child_profiles (id) on delete cascade,
  badge_id text not null,
  earned_at timestamptz not null default now(),
  primary key (profile_id, badge_id)
);

create table public.creations (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.child_profiles (id) on delete cascade,
  kind text not null,
  data jsonb not null,
  created_at timestamptz not null default now()
);
create index on public.creations (profile_id);

create table public.consents (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references public.families (id) on delete cascade,
  parent_id uuid references public.parents (id) on delete set null,
  type text not null check (type in ('guardian_18', 'privacy_policy', 'certificate_name', 'whatsapp')),
  version text not null,
  at timestamptz not null default now()
);
create index on public.consents (family_id);

create table public.certificates (
  id text primary key check (id ~ '^TSW-L[1-3]-[A-Z0-9]{4}-[A-Z0-9]{4}$'),
  profile_id uuid not null references public.child_profiles (id) on delete cascade,
  level smallint not null check (level between 1 and 3),
  issued_at timestamptz not null default now(),
  printed_name_enc bytea not null,
  signature text not null                           -- server-side signature; written only by the service role
);
create index on public.certificates (profile_id);

create table public.aggregate_stats (                -- no identifiers; service role only
  lesson_id text not null,
  date date not null,
  completions int not null default 0,
  pre_avg numeric,
  post_avg numeric,
  primary key (lesson_id, date)
);

create table public.offscreen_tries (
  profile_id uuid not null references public.child_profiles (id) on delete cascade,
  unit_id text not null,
  tried_at timestamptz not null default now(),
  primary key (profile_id, unit_id)
);

create table public.trusted_devices (
  id uuid primary key default gen_random_uuid(),
  parent_id uuid not null references public.parents (id) on delete cascade,
  label text check (label is null or char_length(label) <= 60),
  created_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  revoked_at timestamptz
);
create index on public.trusted_devices (parent_id);

/* ------------------------------------------------------------------------------------------------ */
/* RLS helpers (need the tables above)                                                              */
/* ------------------------------------------------------------------------------------------------ */

create or replace function private.my_family_id() returns uuid
language sql stable security definer set search_path = '' as
$$ select family_id from public.parents where id = (select auth.uid()) $$;

create or replace function private.owns_profile(p uuid) returns boolean
language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.child_profiles c where c.id = p and c.family_id = private.my_family_id()) $$;

revoke all on function private.my_family_id(), private.owns_profile(uuid) from public, anon;
grant execute on function private.my_family_id(), private.owns_profile(uuid) to authenticated;

/* ------------------------------------------------------------------------------------------------ */
/* Row Level Security                                                                               */
/* ------------------------------------------------------------------------------------------------ */

alter table public.families enable row level security;
alter table public.parents enable row level security;
alter table public.parent_settings enable row level security;
alter table public.schools enable row level security;
alter table public.child_profiles enable row level security;
alter table public.progress enable row level security;
alter table public.badges enable row level security;
alter table public.creations enable row level security;
alter table public.consents enable row level security;
alter table public.certificates enable row level security;
alter table public.aggregate_stats enable row level security;
alter table public.offscreen_tries enable row level security;
alter table public.trusted_devices enable row level security;

-- Start from nothing: Supabase grants new tables to anon/authenticated by default.
revoke all on all tables in schema public from anon, authenticated;
revoke all on all functions in schema public from anon, authenticated, public;
alter default privileges in schema public revoke all on tables from anon, authenticated;
alter default privileges in schema public revoke execute on functions from anon, authenticated, public;

-- families: read own; written only by functions
grant select on public.families to authenticated;
create policy families_select on public.families for select to authenticated using (id = private.my_family_id());

-- parents: read own row, edit name/country/city of own row
grant select (id, family_id, full_name, country, city, created_at) on public.parents to authenticated;
grant update (full_name, country, city) on public.parents to authenticated;
create policy parents_select on public.parents for select to authenticated using (id = (select auth.uid()));
create policy parents_update on public.parents for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));

-- parent_settings: switches only; the code hash, lock counters and the encrypted number are not readable
grant select (parent_id, whatsapp_opt_in, weekly_email, level_notice, break_reminder) on public.parent_settings to authenticated;
grant update (weekly_email, level_notice, break_reminder) on public.parent_settings to authenticated;
create policy parent_settings_select on public.parent_settings for select to authenticated using (parent_id = (select auth.uid()));
create policy parent_settings_update on public.parent_settings for update to authenticated using (parent_id = (select auth.uid())) with check (parent_id = (select auth.uid()));

-- schools: approved ones for everybody signed in, plus the family's own suggestions; new ones only via suggest_school()
grant select (id, name, city, country, status) on public.schools to authenticated;
create policy schools_select on public.schools for select to authenticated
  using (status = 'approved' or suggested_by_family = private.my_family_id());

-- child_profiles: own family; secrets (pin hash, counters, encrypted name) are not granted
grant select (id, family_id, display_name, cert_name_on_verify, avatar_id, age_years, grade, age_band, school_id, pin_type, pin_locked_until, created_at)
  on public.child_profiles to authenticated;
grant update (display_name, avatar_id, age_years, grade, school_id, cert_name_on_verify) on public.child_profiles to authenticated;
grant delete on public.child_profiles to authenticated;
create policy child_select on public.child_profiles for select to authenticated using (family_id = private.my_family_id());
create policy child_update on public.child_profiles for update to authenticated using (family_id = private.my_family_id()) with check (family_id = private.my_family_id());
create policy child_delete on public.child_profiles for delete to authenticated using (family_id = private.my_family_id());

-- progress, badges, creations, offscreen_tries: only for children of the own family
grant select, insert, update on public.progress to authenticated;
create policy progress_select on public.progress for select to authenticated using (private.owns_profile(profile_id));
create policy progress_insert on public.progress for insert to authenticated with check (private.owns_profile(profile_id));
create policy progress_update on public.progress for update to authenticated using (private.owns_profile(profile_id)) with check (private.owns_profile(profile_id));

grant select, insert on public.badges to authenticated;
create policy badges_select on public.badges for select to authenticated using (private.owns_profile(profile_id));
create policy badges_insert on public.badges for insert to authenticated with check (private.owns_profile(profile_id));

grant select, insert, update, delete on public.creations to authenticated;
create policy creations_all on public.creations for all to authenticated using (private.owns_profile(profile_id)) with check (private.owns_profile(profile_id));

grant select, insert, delete on public.offscreen_tries to authenticated;
create policy offscreen_all on public.offscreen_tries for all to authenticated using (private.owns_profile(profile_id)) with check (private.owns_profile(profile_id));

-- consents: read own family's log; rows are added only by record_consents()/create_family_account()
grant select on public.consents to authenticated;
create policy consents_select on public.consents for select to authenticated using (family_id = private.my_family_id());

-- certificates: the family sees its children's certificates without the encrypted name; issuing is service-role only
grant select (id, profile_id, level, issued_at) on public.certificates to authenticated;
create policy certificates_select on public.certificates for select to authenticated using (private.owns_profile(profile_id));

-- aggregate_stats: no policy, no grant: service role only

-- trusted_devices: list own devices; created by register_trusted_device(); revoked by the parent
grant select (id, parent_id, label, created_at, last_seen_at, revoked_at) on public.trusted_devices to authenticated;
create policy devices_select on public.trusted_devices for select to authenticated using (parent_id = (select auth.uid()));

/* ------------------------------------------------------------------------------------------------ */
/* Functions the app calls (SECURITY DEFINER, fixed search_path, execute only for signed-in parents) */
/* ------------------------------------------------------------------------------------------------ */

-- Step 1 (after the auth user has a session): creates the family, the parent row and the settings.
create or replace function public.create_family_account(p_full_name text, p_country text, p_city text, p_whatsapp text, p_whatsapp_opt_in boolean)
returns uuid language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); fam uuid;
begin
  if uid is null then raise exception 'not signed in' using errcode = '28000'; end if;
  if exists (select 1 from public.parents where id = uid) then raise exception 'account already exists' using errcode = '23505'; end if;
  if coalesce(p_whatsapp_opt_in, false) and coalesce(trim(p_whatsapp), '') = '' then raise exception 'whatsapp number missing'; end if;
  if p_whatsapp is not null and trim(p_whatsapp) <> '' and p_whatsapp !~ '^\+?[0-9 ]{7,20}$' then raise exception 'whatsapp number invalid'; end if;
  insert into public.families default values returning id into fam;
  insert into public.parents (id, family_id, full_name, country, city) values (uid, fam, trim(p_full_name), trim(p_country), nullif(trim(coalesce(p_city, '')), ''));
  insert into public.parent_settings (parent_id, whatsapp_enc, whatsapp_opt_in)
    values (uid, case when p_whatsapp_opt_in then private.encrypt_text(trim(p_whatsapp)) end, coalesce(p_whatsapp_opt_in, false));
  if coalesce(p_whatsapp_opt_in, false) then
    insert into public.consents (family_id, parent_id, type, version) values (fam, uid, 'whatsapp', 'whatsapp-1.0');
  end if;
  return fam;
end $$;

-- Step 2: the three required consents, with the privacy-policy version. All or nothing.
create or replace function public.record_consents(p_policy_version text, p_guardian_18 boolean, p_privacy boolean, p_certificate_name boolean)
returns void language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); fam uuid;
begin
  fam := private.my_family_id();
  if uid is null or fam is null then raise exception 'not signed in' using errcode = '28000'; end if;
  if not (coalesce(p_guardian_18, false) and coalesce(p_privacy, false) and coalesce(p_certificate_name, false)) then
    raise exception 'all three consents are required';
  end if;
  if p_policy_version is null or p_policy_version !~ '^[0-9]+(\.[0-9]+)*$' then raise exception 'bad policy version'; end if;
  insert into public.consents (family_id, parent_id, type, version) values
    (fam, uid, 'guardian_18', p_policy_version), (fam, uid, 'privacy_policy', p_policy_version), (fam, uid, 'certificate_name', p_policy_version);
  update public.families set consent_version = p_policy_version, consent_at = now() where id = fam;
end $$;

-- A device the parent is signed in on and trusts for children's PIN login.
create or replace function public.register_trusted_device(p_label text) returns uuid
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); d uuid;
begin
  if uid is null or private.my_family_id() is null then raise exception 'not signed in' using errcode = '28000'; end if;
  insert into public.trusted_devices (parent_id, label) values (uid, left(p_label, 60)) returning id into d;
  return d;
end $$;

-- A school the parent typed that is not in the list: goes to the admin review queue (pending). Max 5 pending per family.
create or replace function public.suggest_school(p_name text, p_city text, p_country text) returns uuid
language plpgsql security definer set search_path = '' as $$
declare fam uuid := private.my_family_id(); s uuid; nm text := trim(coalesce(p_name, ''));
begin
  if fam is null then raise exception 'not signed in' using errcode = '28000'; end if;
  if char_length(nm) < 2 then raise exception 'school name too short'; end if;
  select id into s from public.schools
    where lower(name) = lower(nm) and lower(coalesce(city, '')) = lower(coalesce(trim(p_city), '')) and country = p_country and status <> 'merged' limit 1;
  if s is not null then return s; end if;
  if (select count(*) from public.schools where suggested_by_family = fam and status = 'pending') >= 5 then
    raise exception 'too many pending school suggestions';
  end if;
  insert into public.schools (name, city, country, suggested_by_family) values (nm, nullif(trim(coalesce(p_city, '')), ''), p_country, fam) returning id into s;
  return s;
end $$;

-- A PIN is 'pictures' (three picture ids separated by '|', e.g. star|moon|sun) or 'digits' (four digits).
create or replace function private.pin_is_valid(p_type text, p_pin text) returns boolean
language sql immutable set search_path = '' as $$
  select case p_type
    when 'digits' then p_pin ~ '^[0-9]{4}$'
    when 'pictures' then p_pin ~ '^(star|moon|sun|apple|fish|rose|car|tree|heart)\|(star|moon|sun|apple|fish|rose|car|tree|heart)\|(star|moon|sun|apple|fish|rose|car|tree|heart)$'
    else false end $$;

-- Step 3 + 4 in one call: the child, with the PIN chosen together. The PIN is hashed with bcrypt (cost 10).
create or replace function public.create_child(
  p_display_name text, p_avatar_id text, p_age_years int, p_grade int, p_school_id uuid,
  p_cert_name text, p_pin_type text, p_pin text) returns uuid
language plpgsql security definer set search_path = '' as $$
declare fam uuid := private.my_family_id(); c uuid; cn text := nullif(trim(coalesce(p_cert_name, '')), '');
begin
  if fam is null then raise exception 'not signed in' using errcode = '28000'; end if;
  if not exists (select 1 from public.families where id = fam and consent_at is not null) then raise exception 'consent is required first'; end if;
  if not private.pin_is_valid(p_pin_type, p_pin) then raise exception 'invalid pin'; end if;
  if cn is not null and char_length(cn) > 120 then raise exception 'certificate name too long'; end if;
  if (select count(*) from public.child_profiles where family_id = fam) >= 8 then raise exception 'too many children'; end if;
  if p_school_id is not null and not exists (
    select 1 from public.schools where id = p_school_id and (status = 'approved' or suggested_by_family = fam)) then raise exception 'unknown school'; end if;
  insert into public.child_profiles (family_id, display_name, cert_name_enc, avatar_id, age_years, grade, school_id, pin_type, pin_hash)
    values (fam, trim(p_display_name), private.encrypt_text(cn), p_avatar_id, p_age_years, p_grade, p_school_id, p_pin_type,
            extensions.crypt(p_pin, extensions.gen_salt('bf', 10)))
    returning id into c;
  return c;
end $$;

-- Waiting time after wrong tries: every 5th wrong try locks for 30 s, then 1 min, then 5 min (and 5 min after that).
create or replace function private.lock_seconds(p_level int) returns int
language sql immutable set search_path = '' as $$ select case when p_level <= 1 then 30 when p_level = 2 then 60 else 300 end $$;

-- Child PIN check on a trusted device. Returns {ok, wait_seconds, tries_left}. The counters live in the row, so the
-- limit cannot be reset by reloading the page or by calling the function again.
create or replace function public.verify_child_pin(p_child uuid, p_pin text, p_device uuid) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); fam uuid := private.my_family_id(); c public.child_profiles%rowtype; wait int; lvl int; n int;
begin
  if uid is null or fam is null then raise exception 'not signed in' using errcode = '28000'; end if;
  if not exists (select 1 from public.trusted_devices where id = p_device and parent_id = uid and revoked_at is null) then
    raise exception 'untrusted device' using errcode = '42501';
  end if;
  update public.trusted_devices set last_seen_at = now() where id = p_device;
  select * into c from public.child_profiles where id = p_child and family_id = fam for update;
  if not found then raise exception 'unknown child' using errcode = '42501'; end if;
  if c.pin_hash is null then return jsonb_build_object('ok', false, 'wait_seconds', 0, 'tries_left', 0); end if;
  if c.pin_locked_until is not null and c.pin_locked_until > now() then
    return jsonb_build_object('ok', false, 'wait_seconds', ceil(extract(epoch from c.pin_locked_until - now()))::int, 'tries_left', 0);
  end if;
  if private.pin_is_valid(c.pin_type, p_pin) and extensions.crypt(p_pin, c.pin_hash) = c.pin_hash then
    update public.child_profiles set pin_failed_count = 0, pin_lockout_level = 0, pin_locked_until = null where id = c.id;
    return jsonb_build_object('ok', true, 'wait_seconds', 0, 'tries_left', 5);
  end if;
  n := c.pin_failed_count + 1; lvl := c.pin_lockout_level; wait := 0;
  if n >= 5 then lvl := lvl + 1; wait := private.lock_seconds(lvl); n := 0; end if;
  update public.child_profiles set pin_failed_count = n, pin_lockout_level = lvl,
    pin_locked_until = case when wait > 0 then now() + make_interval(secs => wait) else null end where id = c.id;
  return jsonb_build_object('ok', false, 'wait_seconds', wait, 'tries_left', 5 - n);
end $$;

-- The parent unlocks a child, or changes the child's code.
create or replace function public.reset_child_pin(p_child uuid, p_pin_type text, p_pin text) returns void
language plpgsql security definer set search_path = '' as $$
declare fam uuid := private.my_family_id();
begin
  if fam is null then raise exception 'not signed in' using errcode = '28000'; end if;
  if not exists (select 1 from public.child_profiles where id = p_child and family_id = fam) then raise exception 'unknown child' using errcode = '42501'; end if;
  if p_pin is null then
    update public.child_profiles set pin_failed_count = 0, pin_lockout_level = 0, pin_locked_until = null where id = p_child;
  else
    if not private.pin_is_valid(p_pin_type, p_pin) then raise exception 'invalid pin'; end if;
    update public.child_profiles set pin_type = p_pin_type, pin_hash = extensions.crypt(p_pin, extensions.gen_salt('bf', 10)),
      pin_failed_count = 0, pin_lockout_level = 0, pin_locked_until = null where id = p_child;
  end if;
end $$;

-- Parent code for the parents' area gate (optional 4 digits). Same back-off as the child PIN.
create or replace function public.set_parent_code(p_code text) returns void
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid();
begin
  if uid is null or private.my_family_id() is null then raise exception 'not signed in' using errcode = '28000'; end if;
  if p_code is not null and p_code !~ '^[0-9]{4}$' then raise exception 'invalid code'; end if;
  update public.parent_settings set parent_code_hash = case when p_code is null then null else extensions.crypt(p_code, extensions.gen_salt('bf', 10)) end,
    code_failed_count = 0, code_lockout_level = 0, code_locked_until = null where parent_id = uid;
end $$;

create or replace function public.verify_parent_code(p_code text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); s public.parent_settings%rowtype; n int; lvl int; wait int := 0;
begin
  if uid is null or private.my_family_id() is null then raise exception 'not signed in' using errcode = '28000'; end if;
  select * into s from public.parent_settings where parent_id = uid for update;
  if s.parent_code_hash is null then return jsonb_build_object('ok', true, 'wait_seconds', 0, 'tries_left', 5); end if;
  if s.code_locked_until is not null and s.code_locked_until > now() then
    return jsonb_build_object('ok', false, 'wait_seconds', ceil(extract(epoch from s.code_locked_until - now()))::int, 'tries_left', 0);
  end if;
  if p_code ~ '^[0-9]{4}$' and extensions.crypt(p_code, s.parent_code_hash) = s.parent_code_hash then
    update public.parent_settings set code_failed_count = 0, code_lockout_level = 0, code_locked_until = null where parent_id = uid;
    return jsonb_build_object('ok', true, 'wait_seconds', 0, 'tries_left', 5);
  end if;
  n := s.code_failed_count + 1; lvl := s.code_lockout_level;
  if n >= 5 then lvl := lvl + 1; wait := private.lock_seconds(lvl); n := 0; end if;
  update public.parent_settings set code_failed_count = n, code_lockout_level = lvl,
    code_locked_until = case when wait > 0 then now() + make_interval(secs => wait) else null end where parent_id = uid;
  return jsonb_build_object('ok', false, 'wait_seconds', wait, 'tries_left', 5 - n);
end $$;

-- The certificate name is shown to the parent only (parents' area), never to kids' screens.
create or replace function public.get_certificate_name(p_child uuid) returns text
language plpgsql security definer set search_path = '' as $$
declare fam uuid := private.my_family_id(); c public.child_profiles%rowtype;
begin
  if fam is null then raise exception 'not signed in' using errcode = '28000'; end if;
  select * into c from public.child_profiles where id = p_child and family_id = fam;
  if not found then raise exception 'unknown child' using errcode = '42501'; end if;
  return coalesce(private.decrypt_text(c.cert_name_enc), c.display_name);
end $$;

-- Functions are executable by PUBLIC by default, and Supabase also grants them to anon: take both away, then grant by name.
revoke execute on all functions in schema public from public, anon, authenticated;

grant execute on function
  public.create_family_account(text, text, text, text, boolean),
  public.record_consents(text, boolean, boolean, boolean),
  public.register_trusted_device(text),
  public.suggest_school(text, text, text),
  public.create_child(text, text, int, int, uuid, text, text, text),
  public.verify_child_pin(uuid, text, uuid),
  public.reset_child_pin(uuid, text, text),
  public.set_parent_code(text),
  public.verify_parent_code(text),
  public.get_certificate_name(uuid)
to authenticated;
