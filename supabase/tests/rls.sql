-- Local check of RLS, secrets and the PIN limits (fake data only). Needs a scratch database with
-- supabase/tests/shim.sql and the migration applied:   psql -v ON_ERROR_STOP=1 -q -f supabase/tests/rls.sql
-- Every line of output must read "PASS"; any "FAIL" makes the script exit with an error.
\o /dev/null
set app.enc_key = 'test-only-key-0123456789abcdefghij';
set app.sign_key = 'test-only-signing-key-0123456789abcdefghij';
create schema tst;
create table tst.results(name text, ok boolean);
grant all on tst.results to authenticated, anon;
create function tst.as_user(u text) returns void language sql as $$ select set_config('request.jwt.claim.sub', u, false) $$;
create function tst.expect(n text, ok boolean) returns void language sql as $$ insert into tst.results values (n, coalesce(ok, false)) $$;
create function tst.fails(q text) returns boolean language plpgsql as $$ begin execute q; return false; exception when others then return true; end $$;
create function tst.rows(q text) returns bigint language plpgsql as $$ declare n bigint; begin execute 'select count(*) from (' || q || ') s' into n; return n; end $$;
create function tst.affected(q text) returns bigint language plpgsql as $$ declare n bigint; begin execute q; get diagnostics n = row_count; return n; end $$;
grant usage on schema tst to authenticated, anon;
grant execute on all functions in schema tst to authenticated, anon;
insert into auth.users (id, email) values ('00000000-0000-0000-0000-00000000000a', 'a@example.com'), ('00000000-0000-0000-0000-00000000000b', 'b@example.com');

set role authenticated;
select tst.as_user('00000000-0000-0000-0000-00000000000a');
select public.create_family_account('أحمد تجريبي', 'مصر', 'الإسكندرية', '+20 10 0000 0000', true);
select public.record_consents('1.0', true, true, true);
select public.register_trusted_device('جهاز تجريبي') as dev \gset
select public.create_child('لولو', 'av_fennec', 7, 2, null, 'ليلى تجريبية', 'pictures', 'star|moon|sun') as kid \gset
select tst.as_user('00000000-0000-0000-0000-00000000000b');
select public.create_family_account('بسمة تجريبية', 'مصر', null, null, false);
select public.record_consents('1.0', true, true, true);
select public.register_trusted_device('جهاز ب') as devb \gset
select public.create_child('زيزو', 'av_cat', 8, 3, null, null, 'digits', '4321') as kidb \gset

-- isolation between families (user B)
select tst.expect('B sees only own child', tst.rows('select 1 from public.child_profiles') = 1);
select tst.expect('B sees only own family', tst.rows('select 1 from public.families') = 1);
select tst.expect('B sees only own parent row', tst.rows('select 1 from public.parents') = 1);
select tst.expect('B sees only own consents', tst.rows('select 1 from public.consents') = 3);
select tst.expect('B cannot update A child', tst.affected(format($q$update public.child_profiles set display_name='x' where id='%s'$q$, :'kid')) = 0);
select tst.expect('B cannot write progress for A child', tst.fails(format($q$insert into public.progress (profile_id, lesson_id) values ('%s','L1-U1-1.1')$q$, :'kid')));
select tst.expect('B cannot write creation for A child', tst.fails(format($q$insert into public.creations (profile_id, kind, data) values ('%s','card','{}')$q$, :'kid')));
select tst.expect('B cannot verify A child pin', tst.fails(format($q$select public.verify_child_pin('%s','star|moon|sun','%s')$q$, :'kid', :'devb')));
select tst.expect('B cannot read A certificate name', tst.fails(format($q$select public.get_certificate_name('%s')$q$, :'kid')));
select tst.expect('B can write own progress', not tst.fails(format($q$insert into public.progress (profile_id, lesson_id) values ('%s','L1-U1-1.1')$q$, :'kidb')));
-- secrets are not readable by clients
select tst.expect('pin_hash not readable', tst.fails('select pin_hash from public.child_profiles'));
select tst.expect('cert_name_enc not readable', tst.fails('select cert_name_enc from public.child_profiles'));
select tst.expect('pin counters not readable', tst.fails('select pin_failed_count from public.child_profiles'));
select tst.expect('whatsapp_enc not readable', tst.fails('select whatsapp_enc from public.parent_settings'));
select tst.expect('parent_code_hash not readable', tst.fails('select parent_code_hash from public.parent_settings'));
select tst.expect('no direct insert into families', tst.fails('insert into public.families default values'));
select tst.expect('no direct insert into consents', tst.fails(format($q$insert into public.consents (family_id, type, version) select family_id, 'privacy_policy', '1.0' from public.parents$q$)));
select tst.expect('no direct insert into certificates', tst.fails(format($q$insert into public.certificates (id, profile_id, level, printed_name_enc, signature) values ('TSW-L1-AAAA-BBBB','%s',1,'\x00','x')$q$, :'kidb')));
select tst.expect('aggregate_stats closed', tst.fails('select * from public.aggregate_stats'));
select tst.expect('cannot change family_id of a child', tst.fails(format($q$update public.child_profiles set family_id = (select family_id from public.parents limit 1) where id='%s'$q$, :'kidb')));
select tst.expect('age outside 6-12 rejected', tst.fails(format($q$select public.create_child('س','av_cat',5,1,null,null,'digits','1111')$q$)));
select tst.expect('weak/odd PIN rejected', tst.fails(format($q$select public.create_child('س','av_cat',8,1,null,null,'digits','12')$q$)));
select tst.expect('consent withheld is rejected', tst.fails($q$select public.record_consents('1.0', true, true, false)$q$));
-- user A's view and the certificate name
select tst.as_user('00000000-0000-0000-0000-00000000000a');
select tst.expect('A sees own child and certificate name', tst.rows('select 1 from public.child_profiles') = 1 and public.get_certificate_name(:'kid') = 'ليلى تجريبية');
select tst.expect('A consents recorded (3 + whatsapp)', tst.rows('select 1 from public.consents') = 4);
-- PIN limits: 5 wrong -> 30 s; 5 more -> 60 s; 5 more -> 300 s; right PIN while locked is refused
select tst.expect('wrong tries 1-4 count down', (select bool_and((public.verify_child_pin(:'kid','moon|moon|moon',:'dev')->>'tries_left')::int = 5 - i) from generate_series(1,4) i));
select tst.expect('5th wrong try locks for 30 s', (public.verify_child_pin(:'kid','moon|moon|moon',:'dev')->>'wait_seconds')::int = 30);
select tst.expect('right PIN is refused while locked', (public.verify_child_pin(:'kid','star|moon|sun',:'dev')->>'ok')::boolean = false);
reset role;
update public.child_profiles set pin_locked_until = now() - interval '1 second';   -- fast-forward (test only)
set role authenticated; select tst.as_user('00000000-0000-0000-0000-00000000000a');
select tst.expect('second lock is 60 s', (select max((public.verify_child_pin(:'kid','moon|moon|moon',:'dev')->>'wait_seconds')::int) from generate_series(1,5)) = 60);
reset role; update public.child_profiles set pin_locked_until = now() - interval '1 second';
set role authenticated; select tst.as_user('00000000-0000-0000-0000-00000000000a');
select tst.expect('third lock is 300 s', (select max((public.verify_child_pin(:'kid','moon|moon|moon',:'dev')->>'wait_seconds')::int) from generate_series(1,5)) = 300);
reset role; update public.child_profiles set pin_locked_until = now() - interval '1 second';
set role authenticated; select tst.as_user('00000000-0000-0000-0000-00000000000a');
select tst.expect('right PIN works after the wait and resets counters', (public.verify_child_pin(:'kid','star|moon|sun',:'dev')->>'ok')::boolean);
select tst.expect('next lock starts again at 30 s', (select max((public.verify_child_pin(:'kid','moon|moon|moon',:'dev')->>'wait_seconds')::int) from generate_series(1,5)) = 30);
select tst.expect('parent can unlock the child', not tst.fails(format($q$select public.reset_child_pin('%s', null, null)$q$, :'kid')) and (public.verify_child_pin(:'kid','star|moon|sun',:'dev')->>'ok')::boolean);
select tst.expect('a revoked/unknown device is refused', tst.fails(format($q$select public.verify_child_pin('%s','star|moon|sun','%s')$q$, :'kid', :'devb')));
-- parent code gate
select public.set_parent_code('2468');
select tst.expect('parent code works', (public.verify_parent_code('2468')->>'ok')::boolean);
select tst.expect('parent code locks after 5 wrong', (select max((public.verify_parent_code('0000')->>'wait_seconds')::int) from generate_series(1,5)) = 30);
-- anonymous users get nothing
reset role; select set_config('request.jwt.claim.sub', '', false); set role anon;
select tst.expect('anon reads no child', tst.fails('select 1 from public.child_profiles'));
select tst.expect('anon cannot call any public function', not exists (select 1 from pg_proc p join pg_namespace n on n.oid = p.pronamespace
  where n.nspname = 'public' and p.proname <> 'verify_certificate' and has_function_privilege('anon', p.oid, 'execute')));
select tst.expect('anon cannot call functions', tst.fails($q$select public.verify_parent_code('1234')$q$));
select tst.expect('anon cannot read schools', tst.fails('select 1 from public.schools'));
reset role;
-- secrets really are encrypted / hashed at rest
select tst.expect('cert name is ciphertext', (select position('ليلى'::bytea in cert_name_enc) = 0 and cert_name_enc is not null from public.child_profiles where display_name = 'لولو'));
select tst.expect('pin hash is bcrypt', (select bool_and(pin_hash like '$2a$10$%') from public.child_profiles));
select tst.expect('whatsapp is ciphertext', (select position('0000'::bytea in whatsapp_enc) = 0 and whatsapp_enc is not null from public.parent_settings where whatsapp_opt_in));
-- certificates: only when the level is complete, only for the own family, signed, and publicly verifiable
set role authenticated; select tst.as_user('00000000-0000-0000-0000-00000000000a');
select tst.expect('no certificate before the level is complete', tst.fails(format($q$select public.issue_certificate('%s',1)$q$, :'kid')));
reset role;
insert into public.progress (profile_id, lesson_id, status, stars) select :'kid', x, 'completed', 1 from unnest(private.level_lessons(1)) x
  on conflict (profile_id, lesson_id) do update set status = 'completed';
set role authenticated; select tst.as_user('00000000-0000-0000-0000-00000000000b');
select tst.expect('B cannot issue a certificate for A child', tst.fails(format($q$select public.issue_certificate('%s',1)$q$, :'kid')));
select tst.as_user('00000000-0000-0000-0000-00000000000a');
select public.issue_certificate(:'kid', 1) ->> 'id' as cert \gset
select tst.expect('certificate id has the expected shape', :'cert' ~ '^TSW-L1-[2-9A-Z]{4}-[2-9A-Z]{4}$');
select tst.expect('issuing again returns the same certificate', public.issue_certificate(:'kid', 1) ->> 'id' = :'cert');
select tst.expect('signature is not readable', tst.fails('select signature from public.certificates'));
reset role; select set_config('request.jwt.claim.sub', '', false); set role anon;
select tst.expect('anyone verifies: valid with the certificate name', public.verify_certificate(lower(:'cert')) ->> 'name' = 'ليلى تجريبية' and (public.verify_certificate(:'cert') ->> 'valid')::boolean);
select tst.expect('an unknown id is not found', not (public.verify_certificate('TSW-L1-AAAA-AAAA') ->> 'valid')::boolean);
select tst.expect('verification shows only validity, id, level, date and name', (select array_agg(k order by k) from jsonb_object_keys(public.verify_certificate(:'cert')) k) = array['id','issued_at','level','name','valid']);
reset role; update public.child_profiles set cert_name_on_verify = false where id = :'kid';
select tst.expect('a hidden name is not returned', public.verify_certificate(:'cert') ->> 'name' is null and (public.verify_certificate(:'cert') ->> 'valid')::boolean);
update public.certificates set issued_at = issued_at - interval '1 day' where id = :'cert';
select tst.expect('an altered record no longer verifies', not (public.verify_certificate(:'cert') ->> 'valid')::boolean);
update public.certificates set issued_at = issued_at + interval '1 day' where id = :'cert';
-- deleting the auth user removes the whole family
delete from auth.users where id = '00000000-0000-0000-0000-00000000000a';
select tst.expect('deleting the account removes the family and its children', (select count(*) = 0 from public.families where id not in (select family_id from public.parents)) and (select count(*) = 1 from public.child_profiles));

\o
select name, case when ok then 'PASS' else 'FAIL' end as result from tst.results order by ok, name;
do $$ begin if exists (select 1 from tst.results where not ok) then raise exception 'some checks failed'; end if; end $$;
