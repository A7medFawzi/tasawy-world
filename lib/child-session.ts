/**
 * The child who is playing on this device right now (after the PIN). The session itself stays the parent's: this is
 * only which profile the screens show. sessionStorage, so it ends with the tab; it holds the display name and avatar,
 * which are the only names the platform shows to a child, and nothing else.
 */
export interface ActiveChild { id: string; name: string; avatar: string }
const KEY = 'tasawy.activeChild';

/** «ضيف» was chosen on a family device: the map opens without asking again, until the tab is closed. */
const GUEST = 'tasawy.guestChosen';
export const guestChosen = () => { try { return sessionStorage.getItem(GUEST) === '1'; } catch { return false; } };
export const chooseGuest = () => { try { sessionStorage.setItem(GUEST, '1'); } catch { /* private mode */ } };

export function getActiveChild(): ActiveChild | null {
  try { const v = sessionStorage.getItem(KEY); return v ? (JSON.parse(v) as ActiveChild) : null; } catch { return null; }
}
export function setActiveChild(c: ActiveChild | null) {
  try { if (c) sessionStorage.setItem(KEY, JSON.stringify(c)); else sessionStorage.removeItem(KEY); } catch { /* private mode */ }
  try { window.dispatchEvent(new Event('tasawy:child')); } catch { /* ignore */ }
}
