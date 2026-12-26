-- Homework stickers (founder approved the new table, 26 Dec 2026). In the parents' area the parent reviews the
-- homework with the child, presses «حللناه معًا» and picks one sticker. The sticker shows in that child's record,
-- visible only to the family. One sticker per child per lesson; picking again replaces it.
-- Data kept: child, lesson id, sticker id (a short key such as 'star_sun', the picture lives in the app), time.
-- No text, no score, no streak. The sticker list itself is content (`content/stickers.json`), not data.

create table public.homework_stickers (
  profile_id uuid not null references public.child_profiles (id) on delete cascade,
  lesson_id text not null check (lesson_id ~ '^L[1-3]-U[0-9]{1,2}-[0-9]{1,2}\.[0-9]{1,2}$'),
  sticker_id text not null check (sticker_id ~ '^[a-z][a-z0-9_]{1,39}$'),
  created_at timestamptz not null default now(),
  primary key (profile_id, lesson_id)
);

alter table public.homework_stickers enable row level security;
create policy homework_stickers_select on public.homework_stickers for select to authenticated using (private.owns_profile(profile_id));
create policy homework_stickers_insert on public.homework_stickers for insert to authenticated with check (private.owns_profile(profile_id));
create policy homework_stickers_update on public.homework_stickers for update to authenticated using (private.owns_profile(profile_id)) with check (private.owns_profile(profile_id));
-- Explicit grants, as for every table here (nothing by default). Only the sticker can change, and rows go only with
-- the child or the account (cascade).
grant select, insert on public.homework_stickers to authenticated;
grant update (sticker_id) on public.homework_stickers to authenticated;

-- The family export includes the stickers (CLAUDE.md §10: per-family data export).
create or replace function public.export_family() returns jsonb
language plpgsql security definer set search_path = '' as $$
begin
  if private.my_family_id() is null then raise exception 'not signed in' using errcode = '28000'; end if;
  if not private.recent_password() then raise exception 'password confirmation required' using errcode = '42501'; end if;
  return private.family_data()
    || jsonb_build_object('trusted_devices', coalesce((
         select jsonb_agg(jsonb_build_object('kind', label, 'created_at', created_at, 'last_seen_at', last_seen_at, 'revoked_at', revoked_at))
         from public.trusted_devices where parent_id = auth.uid()), '[]'::jsonb))
    || jsonb_build_object('homework_stickers', coalesce((
         select jsonb_agg(jsonb_build_object('child', c.display_name, 'lesson', s.lesson_id, 'sticker', s.sticker_id, 'at', s.created_at) order by s.created_at)
         from public.homework_stickers s join public.child_profiles c on c.id = s.profile_id
         where c.family_id = private.my_family_id()), '[]'::jsonb));
end $$;
revoke execute on function public.export_family() from public, anon, authenticated;
grant execute on function public.export_family() to authenticated;
