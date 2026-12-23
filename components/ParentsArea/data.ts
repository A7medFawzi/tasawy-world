import { loadProgressFor, childProgressKey } from '@/engine/progress';
import { getSupabase } from '@/lib/supabase';
import u1 from '@/content/units/L1-U1.json';
import u2 from '@/content/units/L1-U2.json';
import u3 from '@/content/units/L1-U3.json';
import u4 from '@/content/units/L1-U4.json';

/** What the parents' area shows. Never anything a child typed, no comparisons, no streaks, no rankings. */
export const UNITS = [u1, u2, u3, u4];
export const LEVEL_LESSONS = UNITS.flatMap((u) => u.lessons.map((l) => l.id));

export interface Child {
  id: string; display_name: string; avatar_id: string; age_years: number; grade: number; age_band: '6-8' | '9-12';
  pin_type: 'pictures' | 'digits' | null; pin_locked_until: string | null; cert_name_on_verify: boolean; school: string | null;
  completed: Set<string>; lastAt: string | null;
}
export interface Family {
  email: string; fullName: string; country: string; city: string | null;
  settings: { weekly_email: boolean; level_notice: boolean; break_reminder: 'off' | '20' | '30'; whatsapp_opt_in: boolean };
  consents: { type: string; version: string; at: string }[];
  devices: { id: string; label: string | null; last_seen_at: string }[];
  children: Child[];
  tried: Set<string>; // unit ids the family marked «جرّبناه»
}

export async function loadFamily(): Promise<Family> {
  const sb = await getSupabase();
  const { data: s } = await sb.auth.getSession();
  if (!s.session) throw new Error('signed out');
  const [parent, settings, kids, progress, consents, devices, schools, tries] = await Promise.all([
    sb.from('parents').select('full_name, country, city').maybeSingle(),
    sb.from('parent_settings').select('weekly_email, level_notice, break_reminder, whatsapp_opt_in').maybeSingle(),
    sb.from('child_profiles').select('id, display_name, avatar_id, age_years, grade, age_band, pin_type, pin_locked_until, cert_name_on_verify, school_id').order('created_at'),
    sb.from('progress').select('profile_id, lesson_id, status, updated_at'),
    sb.from('consents').select('type, version, at').order('at'),
    sb.from('trusted_devices').select('id, label, last_seen_at').is('revoked_at', null).order('last_seen_at', { ascending: false }),
    sb.from('schools').select('id, name'),
    sb.from('offscreen_tries').select('unit_id'),
  ]);
  const bad = [parent, settings, kids, progress, consents, devices, schools, tries].find((r) => r.error);
  if (bad?.error) throw bad.error;
  if (!parent.data || !settings.data) throw new Error('no account');
  const schoolName = new Map((schools.data ?? []).map((x) => [x.id as string, x.name as string]));
  const children: Child[] = (kids.data ?? []).map((k) => {
    const rows = (progress.data ?? []).filter((r) => r.profile_id === k.id);
    // also count what this device holds for the child and has not been able to send yet
    const local = loadProgressFor(childProgressKey(k.id as string)).lessons;
    const completed = new Set<string>(rows.filter((r) => r.status === 'completed').map((r) => r.lesson_id as string));
    for (const [id, l] of Object.entries(local)) if (l.status === 'completed') completed.add(id);
    const dates = [...rows.map((r) => r.updated_at as string), ...Object.values(local).map((l) => l.updatedAt)].sort();
    return { ...(k as unknown as Child), school: k.school_id ? (schoolName.get(k.school_id as string) ?? null) : null, completed, lastAt: dates.at(-1) ?? null };
  });
  return {
    email: s.session.user.email ?? '',
    fullName: parent.data.full_name as string, country: parent.data.country as string, city: parent.data.city as string | null,
    settings: settings.data as Family['settings'],
    consents: (consents.data ?? []) as Family['consents'],
    devices: (devices.data ?? []) as Family['devices'],
    children,
    tried: new Set((tries.data ?? []).map((t) => t.unit_id as string)),
  };
}

export const badgesOf = (c: Child) => UNITS.filter((u) => u.lessons.every((l) => c.completed.has(l.id)));
export const currentUnit = (c: Child) => UNITS.find((u) => !u.lessons.every((l) => c.completed.has(l.id))) ?? UNITS[UNITS.length - 1]!;
export const ar = (n: number) => n.toLocaleString('ar-EG');
export const arDigits = (s: string) => s.replace(/[0-9]/g, (d) => ar(Number(d))).replace(/\./g, '٫');
export const arDate = (iso: string) => new Intl.DateTimeFormat('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(iso));
export const daysAgo = (iso: string) => {
  const day = (d: Date) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
  return Math.max(0, Math.round((day(new Date()) - day(new Date(iso))) / 86_400_000));
};

/** The gate stays open for 10 minutes in this tab (friction for children, not security: see security-review-points). */
const GATE = 'tasawy.parents.unlocked';
export const gateOpen = () => { try { return Date.now() - Number(sessionStorage.getItem(GATE) ?? 0) < 10 * 60_000; } catch { return false; } };
export const openGate = () => { try { sessionStorage.setItem(GATE, String(Date.now())); } catch { /* private mode */ } };
export const closeGate = () => { try { sessionStorage.removeItem(GATE); } catch { /* private mode */ } };
