# Accounts: what to set up (dev project, fake data only)

CLAUDE.md §3.10 and §3.11 apply: no real child data anywhere, and sign-up stays closed on the public deployment.

## Environment variables (never committed; copy `.env.example` to `.env.local`)
| Name | Where | Value |
| --- | --- | --- |
| `NEXT_PUBLIC_SIGNUP_ENABLED` | build time | `true` only on your dev/preview build. Unset or anything else = closed (the default). |
| `NEXT_PUBLIC_SUPABASE_URL` | build time | Project URL of the **dev** project. Also added to the CSP `connect-src`, and only when the switch is on. |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | build time | The anon (public) key. RLS protects the data; it is public by design. |

The service-role key is not used by the app. Never put it in an env var that starts with `NEXT_PUBLIC_`.

## One-time setup in the Supabase dev project
1. **Run the migration:** SQL editor, paste `supabase/migrations/20261221000000_accounts.sql`, run.
2. **Encryption key (certificate name and WhatsApp number are encrypted at rest):** in the SQL editor run
   `select vault.create_secret('<a long random value, 32+ characters>', 'tasawy_enc_key');`
   Keep a copy of that value in your password manager: losing it makes the encrypted names unreadable.
3. **Auth settings:**
   - Email: turn **Confirm email** on (recommended, and on in production). In that case sign-up shows an «email sent» state (text still TODO(content)) and the link brings the parent back to `/signup`, which continues at step 2. With it off, sign-up runs straight through.
   - URL configuration: add your preview URL (and `http://localhost:3000`) to **Redirect URLs**.
   - Use Supabase's built-in email with fake addresses in development (it has a low hourly limit). The production email provider is chosen after the legal review.
4. **Do not** enable any third-party login providers.

## What the app can and cannot do with these keys
- The anon key can only reach what RLS and the granted functions allow (see `supabase/tests/rls.sql`, 44 checks).
- PIN hashes, encrypted names and lock counters have no read grant: they are reachable only through the database functions.

## State of the dev project «Tasawi» (21 Dec 2026)
- Region ap-northeast-1 (Tokyo). This is a **dev** project with fake data only; the production region is chosen after the legal advice (CLAUDE.md §5).
- The accounts migration is applied (13 tables, RLS on all). A throw-away smoke run (rolled back) confirmed: certificate name round-trips through encryption, child PIN check works, 5 wrong tries lock for 30 s, `pin_hash` is not readable by the signed-in role.
- Vault secret `tasawy_enc_key` was created with a random value that was **not saved anywhere else**. Fine for dev; for production decide where the key is backed up before any real data exists.
- Auth: **Confirm email is on**, minimum password length raised from 6 to 8 (matches the sign-up copy). Site URL is still `http://localhost:3000`: add your preview URL to Redirect URLs before testing the e-mail links.
- A local `.env.local` (git-ignored) holds the project URL and the anon key for local runs.

## Certificates (22 Dec 2026)
- **Signing key:** `select vault.create_secret('<a long random value, 32+ characters>', 'tasawy_sign_key');` Done on the dev project with a random value that was not saved elsewhere. **In production, back it up:** if it is lost or changed, every issued certificate stops verifying.
- **`SITE_URL`** (server environment variable, not public): the address printed inside the QR code. Set `https://tasawy.org` in production **before** the first certificate is printed.
- The verification page (`/verify/<id>`) needs `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`; it works even if sign-up is switched off again.
