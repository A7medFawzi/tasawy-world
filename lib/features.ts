/**
 * Sign-up switch (CLAUDE.md §3.11): accounts stay closed on the public deployment until the security and legal
 * reviews are done. Off by default; only `NEXT_PUBLIC_SIGNUP_ENABLED=true` opens sign-up, login and the Supabase
 * client. Guest mode never depends on it.
 */
export const SIGNUP_ENABLED = process.env.NEXT_PUBLIC_SIGNUP_ENABLED === 'true';
