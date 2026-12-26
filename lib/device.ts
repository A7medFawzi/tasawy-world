import type { SupabaseClient } from '@supabase/supabase-js';
import { getDeviceId, setDeviceId } from '@/lib/supabase';

/** Only the kind of device is kept, never the browser string or an address. */
export const deviceKind = (): 'mobile' | 'desktop' => (/Android|iPhone|iPad|iPod|Mobi/i.test(navigator.userAgent) ? 'mobile' : 'desktop');

/**
 * Registers this device as a family device, unless it already is one. An id that was removed from the parents' area
 * (or by «خروج من الكلّ») is replaced by a new registration.
 */
/** Whether this device is registered to the signed-in family (and not removed). */
export async function isTrustedDevice(sb: SupabaseClient): Promise<boolean> {
  const id = getDeviceId();
  if (!id) return false;
  const { data } = await sb.from('trusted_devices').select('id').eq('id', id).is('revoked_at', null).maybeSingle();
  return !!data;
}

export async function ensureTrustedDevice(sb: SupabaseClient): Promise<void> {
  if (await isTrustedDevice(sb)) return;
  const { data, error } = await sb.rpc('register_trusted_device', { p_label: deviceKind() });
  if (error) throw error;
  setDeviceId(data as string);
}
