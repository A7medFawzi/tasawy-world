/**
 * The public certificate check, on our server: it calls `verify_certificate` in our own database with the public
 * (anon) key. It works whenever the database is configured, also if sign-up is closed again later.
 */
export const CERTIFICATE_ID = /^TSW-L[1-3]-[2-9A-Z]{4}-[2-9A-Z]{4}$/;

export type Verification =
  | { status: 'valid'; id: string; level: number; issuedAt: string; name: string | null }
  | { status: 'notfound' }
  | { status: 'unavailable' };

export async function verifyCertificate(raw: string): Promise<Verification> {
  const id = raw.trim().toUpperCase();
  if (!CERTIFICATE_ID.test(id)) return { status: 'notfound' };
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return { status: 'unavailable' };
  try {
    const res = await fetch(`${url}/rest/v1/rpc/verify_certificate`, {
      method: 'POST', cache: 'no-store',
      headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_id: id }),
    });
    if (!res.ok) return { status: 'unavailable' };
    const d = (await res.json()) as { valid: boolean; id: string; level: number; issued_at: string; name: string | null };
    return d.valid ? { status: 'valid', id: d.id, level: d.level, issuedAt: d.issued_at, name: d.name ?? null } : { status: 'notfound' };
  } catch {
    return { status: 'unavailable' };
  }
}
