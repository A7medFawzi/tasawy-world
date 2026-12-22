-- Level certificates (CLAUDE.md §3.5; approved by the founder, 22 Dec 2026). The record is issued and signed in the
-- database, never by the app: HMAC-SHA256 over id, child, level, date and the printed name, with a key kept in Supabase
-- Vault as `tasawy_sign_key` (local tests: `set app.sign_key`). Anyone may verify by id; a verification returns only
-- validity, level, date and, unless the parent hid it, the printed name.

create unique index certificates_one_per_level on public.certificates (profile_id, level);

create or replace function private.sign_key() returns text
language plpgsql stable security definer set search_path = '' as $$
declare k text;
begin
  k := nullif(current_setting('app.sign_key', true), '');
  if k is null and to_regclass('vault.decrypted_secrets') is not null then
    execute $q$select decrypted_secret from vault.decrypted_secrets where name = 'tasawy_sign_key' limit 1$q$ into k;
  end if;
  if k is null or length(k) < 32 then raise exception 'signing key is not configured'; end if;
  return k;
end $$;

create or replace function private.certificate_signature(p_id text, p_profile uuid, p_level int, p_issued timestamptz, p_name text) returns text
language sql stable security definer set search_path = '' as $$
  select encode(extensions.hmac(
    convert_to(concat_ws(chr(31), p_id, p_profile, p_level, floor(extract(epoch from p_issued))::bigint, p_name), 'utf8'),
    convert_to(private.sign_key(), 'utf8'), 'sha256'), 'hex')
$$;

-- The lessons a child must complete for a level (content/units). Levels 2 and 3 have no certificate yet.
create or replace function private.level_lessons(p_level int) returns text[]
language sql immutable set search_path = '' as $$
  select case p_level when 1 then array['L1-U1-1.1', 'L1-U1-1.2', 'L1-U1-1.3', 'L1-U1-1.4', 'L1-U2-2.1', 'L1-U2-2.2', 'L1-U2-2.3', 'L1-U2-2.4', 'L1-U3-3.1', 'L1-U3-3.2', 'L1-U3-3.3', 'L1-U3-3.4', 'L1-U3-3.5', 'L1-U4-4.1', 'L1-U4-4.2', 'L1-U4-4.3', 'L1-U4-4.4', 'L1-U4-4.5'] end
$$;

revoke execute on function private.sign_key(), private.certificate_signature(text, uuid, int, timestamptz, text), private.level_lessons(int)
  from public, anon, authenticated;

-- Called by the parent. Returns the child's certificate for the level, issuing it the first time if every lesson of
-- the level is complete on the server.
create or replace function public.issue_certificate(p_child uuid, p_level int) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  fam uuid := private.my_family_id();
  c public.child_profiles%rowtype;
  cert public.certificates%rowtype;
  lessons text[] := private.level_lessons(p_level);
  done int; finished timestamptz; nm text; new_id text; b bytea; i int;
  abc constant text := '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';   -- 32 symbols, no look-alikes
begin
  if fam is null then raise exception 'not signed in' using errcode = '28000'; end if;
  select * into c from public.child_profiles where id = p_child and family_id = fam for update;  -- one issue at a time
  if not found then raise exception 'unknown child' using errcode = '42501'; end if;
  select * into cert from public.certificates where profile_id = p_child and level = p_level;
  if not found then
    if lessons is null then raise exception 'no certificate for this level'; end if;
    select count(*), max(updated_at) into done, finished from public.progress
      where profile_id = p_child and status = 'completed' and lesson_id = any (lessons);
    if done < cardinality(lessons) then raise exception 'level not complete'; end if;
    nm := coalesce(private.decrypt_text(c.cert_name_enc), c.display_name);
    finished := date_trunc('second', least(finished, now()));   -- the device's clock cannot date it in the future
    loop
      b := extensions.gen_random_bytes(8);
      new_id := 'TSW-L' || p_level || '-';
      for i in 0..7 loop
        new_id := new_id || substr(abc, (get_byte(b, i) % 32) + 1, 1) || case when i = 3 then '-' else '' end;
      end loop;
      exit when not exists (select 1 from public.certificates where id = new_id);
    end loop;
    insert into public.certificates (id, profile_id, level, issued_at, printed_name_enc, signature)
      values (new_id, p_child, p_level, finished, private.encrypt_text(nm),
              private.certificate_signature(new_id, p_child, p_level, finished, nm))
      returning * into cert;
  end if;
  return jsonb_build_object('id', cert.id, 'level', cert.level, 'issued_at', cert.issued_at, 'name', private.decrypt_text(cert.printed_name_enc));
end $$;

-- The public check. A record whose signature does not match its content is reported as not found.
create or replace function public.verify_certificate(p_id text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare cert public.certificates%rowtype; nm text; show boolean;
begin
  select * into cert from public.certificates where id = upper(trim(p_id));
  if not found then return jsonb_build_object('valid', false); end if;
  nm := private.decrypt_text(cert.printed_name_enc);
  if cert.signature is distinct from private.certificate_signature(cert.id, cert.profile_id, cert.level, cert.issued_at, nm) then
    return jsonb_build_object('valid', false);
  end if;
  select cert_name_on_verify into show from public.child_profiles where id = cert.profile_id;
  return jsonb_build_object('valid', true, 'id', cert.id, 'level', cert.level, 'issued_at', cert.issued_at, 'name', case when show then nm end);
end $$;

revoke execute on function public.issue_certificate(uuid, int), public.verify_certificate(text) from public, anon, authenticated;
grant execute on function public.issue_certificate(uuid, int) to authenticated;
grant execute on function public.verify_certificate(text) to anon, authenticated;
