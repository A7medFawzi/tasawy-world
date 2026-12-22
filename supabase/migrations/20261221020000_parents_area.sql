-- Parents' area: data export, deleting a child or the whole account, and signing out everywhere. Functions only,
-- no change to the data model. Deleting needs a password sign-in in the last 5 minutes (read from the token's `amr`
-- claim, so the app cannot skip it; password guesses are limited by Supabase Auth's own sign-in limits).

create or replace function private.recent_password() returns boolean
language sql stable set search_path = '' as $$
  select exists (
    select 1 from jsonb_array_elements(coalesce(nullif(current_setting('request.jwt.claims', true), '')::jsonb -> 'amr', '[]'::jsonb)) a
    where a ->> 'method' = 'password' and (a ->> 'timestamp')::bigint > extract(epoch from now()) - 300)
$$;
revoke all on function private.recent_password() from public, anon, authenticated;

-- A child profile is deleted only through delete_child().
revoke delete on public.child_profiles from authenticated;

create or replace function public.delete_child(p_child uuid) returns void
language plpgsql security definer set search_path = '' as $$
declare fam uuid := private.my_family_id();
begin
  if fam is null then raise exception 'not signed in' using errcode = '28000'; end if;
  if not private.recent_password() then raise exception 'password confirmation required' using errcode = '42501'; end if;
  delete from public.child_profiles where id = p_child and family_id = fam;
  if not found then raise exception 'unknown child' using errcode = '42501'; end if;
end $$;

-- Removes the auth user; the parent row, the family and every child row follow (cascades and trigger).
create or replace function public.delete_my_account() returns void
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'not signed in' using errcode = '28000'; end if;
  if not private.recent_password() then raise exception 'password confirmation required' using errcode = '42501'; end if;
  delete from auth.users where id = uid;
end $$;

create or replace function public.revoke_all_devices() returns void
language plpgsql security definer set search_path = '' as $$
begin
  if private.my_family_id() is null then raise exception 'not signed in' using errcode = '28000'; end if;
  update public.trusted_devices set revoked_at = now() where parent_id = auth.uid() and revoked_at is null;
end $$;

-- Everything the platform keeps about this family, as one JSON file. PIN and code hashes and signatures are left out.
create or replace function public.export_family() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); fam uuid := private.my_family_id();
begin
  if fam is null then raise exception 'not signed in' using errcode = '28000'; end if;
  return jsonb_build_object(
    'exported_at', now(),
    'account', (select jsonb_build_object('email', u.email, 'full_name', p.full_name, 'country', p.country, 'city', p.city, 'created_at', p.created_at)
                from public.parents p join auth.users u on u.id = p.id where p.id = uid),
    'settings', (select jsonb_build_object('whatsapp_opt_in', s.whatsapp_opt_in, 'whatsapp', private.decrypt_text(s.whatsapp_enc),
                  'weekly_email', s.weekly_email, 'level_notice', s.level_notice, 'break_reminder', s.break_reminder)
                 from public.parent_settings s where s.parent_id = uid),
    'consents', coalesce((select jsonb_agg(jsonb_build_object('type', type, 'version', version, 'at', at) order by at) from public.consents where family_id = fam), '[]'::jsonb),
    'trusted_devices', coalesce((select jsonb_agg(jsonb_build_object('created_at', created_at, 'last_seen_at', last_seen_at, 'revoked_at', revoked_at)) from public.trusted_devices where parent_id = uid), '[]'::jsonb),
    'children', coalesce((select jsonb_agg(jsonb_build_object(
        'display_name', c.display_name, 'certificate_name', private.decrypt_text(c.cert_name_enc), 'name_on_verification', c.cert_name_on_verify,
        'avatar', c.avatar_id, 'age_years', c.age_years, 'grade', c.grade, 'pin_type', c.pin_type, 'created_at', c.created_at,
        'school', (select name from public.schools sc where sc.id = c.school_id),
        'progress', coalesce((select jsonb_agg(to_jsonb(pr) - 'profile_id') from public.progress pr where pr.profile_id = c.id), '[]'::jsonb),
        'badges', coalesce((select jsonb_agg(to_jsonb(b) - 'profile_id') from public.badges b where b.profile_id = c.id), '[]'::jsonb),
        'creations', coalesce((select jsonb_agg(to_jsonb(cr) - 'profile_id') from public.creations cr where cr.profile_id = c.id), '[]'::jsonb),
        'off_screen_tries', coalesce((select jsonb_agg(to_jsonb(o) - 'profile_id') from public.offscreen_tries o where o.profile_id = c.id), '[]'::jsonb),
        'certificates', coalesce((select jsonb_agg(jsonb_build_object('id', ce.id, 'level', ce.level, 'issued_at', ce.issued_at, 'printed_name', private.decrypt_text(ce.printed_name_enc))) from public.certificates ce where ce.profile_id = c.id), '[]'::jsonb)
      ) order by c.created_at) from public.child_profiles c where c.family_id = fam), '[]'::jsonb));
end $$;

revoke execute on function public.delete_child(uuid), public.delete_my_account(), public.revoke_all_devices(), public.export_family() from public, anon, authenticated;
grant execute on function public.delete_child(uuid), public.delete_my_account(), public.revoke_all_devices(), public.export_family() to authenticated;
