-- Founder decision, 22 Dec 2026: the export holds the children's data, so it needs the account password too
-- (the same 5-minute window as deletion). The data function moves out of reach of the app and a checked wrapper
-- takes its public name. No change to the data model.
alter function public.export_family() set schema private;
alter function private.export_family() rename to family_data;
revoke execute on function private.family_data() from public, anon, authenticated;

create or replace function public.export_family() returns jsonb
language plpgsql security definer set search_path = '' as $$
begin
  if private.my_family_id() is null then raise exception 'not signed in' using errcode = '28000'; end if;
  if not private.recent_password() then raise exception 'password confirmation required' using errcode = '42501'; end if;
  return private.family_data();
end $$;
revoke execute on function public.export_family() from public, anon, authenticated;
grant execute on function public.export_family() to authenticated;
