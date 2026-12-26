import type { SupabaseClient } from '@supabase/supabase-js';
import { SIGNUP_ENABLED } from '@/lib/features';

/**
 * The only door to Supabase. The library is imported on first use, so with sign-up closed (and in guest mode)
 * it is never downloaded and no request leaves our own origin. Keys come from environment variables:
 *   NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY (the anon key is public by design; RLS protects the data).
 * The service-role key is never used in the app.
 */
let client: Promise<SupabaseClient> | null = null;

export function getSupabase(): Promise<SupabaseClient> {
  if (!SIGNUP_ENABLED) return Promise.reject(new Error('accounts are closed'));
  client ??= (async () => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key) throw new Error('Supabase is not configured: set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY');
    const { createClient } = await import('@supabase/supabase-js');
    return createClient(url, key, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storage: sessionStore } });
  })();
  return client;
}

/**
 * Where the parent's session is kept. On the family device: localStorage, so it stays. On any other device:
 * sessionStorage, so it ends when the tab is closed.
 */
const TEMP_KEY = 'tasawy.session.temp';
const isTemp = () => window.localStorage.getItem(TEMP_KEY) === '1';
const sessionStore = {
  getItem: (k: string) => { try { return window.sessionStorage.getItem(k) ?? window.localStorage.getItem(k); } catch { return null; } },
  setItem: (k: string, v: string) => {
    try {
      const [to, from] = isTemp() ? [window.sessionStorage, window.localStorage] : [window.localStorage, window.sessionStorage];
      to.setItem(k, v); from.removeItem(k);
    } catch { /* storage blocked */ }
  },
  removeItem: (k: string) => { try { window.sessionStorage.removeItem(k); window.localStorage.removeItem(k); } catch { /* storage blocked */ } },
};
export function sessionIsTemporary(): boolean {
  try { return isTemp(); } catch { return false; }
}
/** Keeps the current session on this device, or lets it end with the tab; a session already stored is moved. */
export function keepSession(keep: boolean) {
  try {
    if (keep) window.localStorage.removeItem(TEMP_KEY); else window.localStorage.setItem(TEMP_KEY, '1');
    const [to, from] = keep ? [window.localStorage, window.sessionStorage] : [window.sessionStorage, window.localStorage];
    for (const k of Object.keys(from).filter((x) => x.startsWith('sb-'))) { to.setItem(k, from.getItem(k)!); from.removeItem(k); }
  } catch { /* storage blocked */ }
}

const DEVICE_KEY = 'tasawy.device';
/** The id of this trusted device (set when the parent signs up or signs in here). Strictly necessary storage. */
export function getDeviceId(): string | null {
  try { return localStorage.getItem(DEVICE_KEY); } catch { return null; }
}
export function setDeviceId(id: string) {
  try { localStorage.setItem(DEVICE_KEY, id); } catch { /* private mode: the parent registers again next time */ }
}
