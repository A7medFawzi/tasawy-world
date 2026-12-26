-- Parents' area (founder, 23 Dec 2026): remove one trusted device. A removed device can no longer be used for
-- children's PIN login. No change to the data model: the existing `label` column now holds the coarse device kind
-- ('mobile' or 'desktop'), nothing more (no IP, no browser string). The export includes it.

create or replace function public.revoke_device(p_device uuid) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if private.my_family_id() is null then raise exception 'not signed in' using errcode = '28000'; end if;
  update public.trusted_devices set revoked_at = now() where id = p_device and parent_id = auth.uid() and revoked_at is null;
  if not found then raise exception 'unknown device' using errcode = '42501'; end if;
end $$;
revoke execute on function public.revoke_device(uuid) from public, anon, authenticated;
grant execute on function public.revoke_device(uuid) to authenticated;

create or replace function public.export_family() returns jsonb
language plpgsql security definer set search_path = '' as $$
begin
  if private.my_family_id() is null then raise exception 'not signed in' using errcode = '28000'; end if;
  if not private.recent_password() then raise exception 'password confirmation required' using errcode = '42501'; end if;
  return private.family_data() || jsonb_build_object('trusted_devices', coalesce((
    select jsonb_agg(jsonb_build_object('kind', label, 'created_at', created_at, 'last_seen_at', last_seen_at, 'revoked_at', revoked_at))
    from public.trusted_devices where parent_id = auth.uid()), '[]'::jsonb));
end $$;
