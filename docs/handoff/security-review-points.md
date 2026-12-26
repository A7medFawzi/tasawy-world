# Points for the professional security review (CLAUDE.md §3.11, blocking before any real child signs up)

Kept up to date as accounts are built. Each point says what is in place and what the reviewer should try to break.

## Child PIN brute force (founder asked for this list)
- **Space:** 3 pictures out of 9, in order, no repeats in the UI (504 codes; the database accepts repeats, 729); or 4 digits (10,000 codes). Small by nature.
- **The only real defence is the limit**, enforced in the database (`verify_child_pin`), not in the browser: the counters live in the child's row, are updated atomically (`for update`), and cannot be reset by reloading or by calling the function again.
- **Limit:** every 5th wrong try locks the child for 30 s; the next 5 for 1 min; then 5 min every time (5 min stays). A right PIN after the wait resets everything. The parent can unlock from the parents' area (`reset_child_pin`).
- **Worst case for a guesser:** about 5 tries per 5 minutes once at the top level: roughly 8 hours to cover the 504 picture codes and about 7 days for the 10,000 digit codes, if nobody notices. The parent is not alerted today (no notification built). **Reviewer: is a daily cap or a parent notice needed?**
- **Who can try:** only a signed-in parent session on a registered, non-revoked trusted device of the same family. Without the parent's session nothing can be tried at all.
- **Bcrypt cost 10** (pgcrypto). A stolen hash table would be quick to brute force offline (small space): hashes are not readable by any client role, only by the database owner.
- **What a child login unlocks:** only the child's own progress and creations in the UI. The session is still the parent's (see next point).

## Parents' gate
- The grown-up check (arithmetic) and the optional 4-digit parent code are **friction for children, not security**: the parent's session is already on the device. The code uses the same lock steps as the child PIN (`verify_parent_code`). **Reviewer: should the database refuse parent-area reads unless a recent gate check passed?** Today RLS lets the signed-in parent read the family's rows at any time.

## Secrets and encryption
- Certificate name and WhatsApp number: `pgp_sym_encrypt` with a key kept in Supabase Vault (`tasawy_enc_key`), readable only inside SECURITY DEFINER functions. The certificate name is decrypted only by `get_certificate_name` (parent only).
- Passwords and e-mail: Supabase Auth only. The app never logs e-mails, names or child data.
- The anon key is public by design; the service-role key is not used by the app.

## RLS summary (see `supabase/tests/rls.sql`)
- Every table has RLS on; `anon` has no table or function access; `authenticated` has column-level grants that leave out pin hashes, counters and encrypted columns.
- Writes that need a rule (account, consents, child with PIN, schools, devices) are SECURITY DEFINER functions with a fixed `search_path`.
- Deleting the last parent row removes the family and every child row (trigger). Deleting the auth user is still an admin action: account deletion with a confirmation is built after the founder's boards arrive.

## Known gaps to review
- No server-side check that a device id belongs to the browser using it (the id is random and stored in local storage).
- E-mail verification is a Supabase setting, not enforced in SQL: the functions require a signed-in user, and Supabase issues a session only after confirmation when "Confirm email" is on.
- Rate limits on sign-up and password reset are Supabase's defaults.
- **Child login screen:** the active child is only a tab-level label (`sessionStorage`); it is not a credential. A child who reloads or opens a new tab must enter the PIN again; a parent who signs out ends everything. The screen never shows how many tries are left.
- **Progress sync:** rows are written with the parent's session under RLS (`owns_profile`), so a child's tab cannot write another family's rows. Sync trusts the device copy for the lessons it pushes: a child on a trusted device can edit their own local progress (and so their server rows) with the browser tools. That affects only their own stars and completion, not other data. **Reviewer: is that acceptable, given the certificate depends on the 18 completed lessons?** (Certificate issuing is server-side and will need its own check.)
- **Destructive actions:** `delete_child` and `delete_my_account` require a password sign-in in the last 5 minutes (the token's `amr` claim), so a child on the parent's session cannot delete without the password. `export_family` needs the same recent password (founder, 22 Dec). Reading family data and changing settings do **not**: they are protected only by the client-side gate. **Keep on the review list: the gate is enforced in the browser only.**
- **Certificates:** issue and signature are inside the database; the check is public by id. The id has 8 characters of 32 symbols (about 1.1 × 10^12), with no rate limit of our own beyond Supabase's: **review whether verification needs one.** The signature detects a changed record, not a person with database-owner access. Completion is read from `progress`, which a trusted child device can write (see above): **a determined user can earn a certificate without doing the lessons.**
- **Parent password tries:** the wait after 5 wrong passwords (30 s, 1 min, 5 min) is kept in the browser and can be cleared. The server-side protection is Supabase Auth's rate limit: **review its settings, or add a server-side lockout.**
- **Where the session is stored:** localStorage on a registered family device, sessionStorage elsewhere. The choice is made in the browser; review it together with the client-side parent gate.
