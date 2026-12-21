-- Approved by the founder on 21 Dec 2026: finished slides travel with progress (slide ids only, nothing typed),
-- so a lesson resumed on another device keeps them.
alter table public.progress add column done_slides text[] not null default '{}'
  check (cardinality(done_slides) <= 100);
