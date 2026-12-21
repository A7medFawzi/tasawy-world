'use client';

import { useState } from 'react';
import { PIN_PICTURES, type PinPictureId } from '@/components/Signup/data';
import { getSupabase } from '@/lib/supabase';
import { uiText } from '@/lib/ui-texts';
import signup from '@/components/Signup/Signup.module.css';
import sheet from '@/components/Sync/Sync.module.css';
import styles from './ParentsArea.module.css';
import { Dialog } from './Dialog';

/** Set a new secret code for a child (the picker and the texts of sign-up step 4). */
export function PinDialog({ child, type, onClose, onSaved }: { child: { id: string; name: string }; type: 'pictures' | 'digits'; onClose: () => void; onSaved: () => void }) {
  const [pics, setPics] = useState<PinPictureId[]>([]);
  const [digits, setDigits] = useState('');
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const B = 'Signup-4-PIN';
  const fill = (s: string) => s.replace('{name}', () => child.name);
  const ok = type === 'pictures' ? pics.length === 3 : digits.length === 4;

  async function save() {
    if (!ok || busy) return;
    setBusy(true); setFailed(false);
    try {
      const sb = await getSupabase();
      const { error } = await sb.rpc('reset_child_pin', { p_child: child.id, p_pin_type: type, p_pin: type === 'pictures' ? pics.join('|') : digits });
      if (error) throw error;
      onSaved();
    } catch { setFailed(true); setBusy(false); }
  }

  return (
    <Dialog title={fill(uiText(B, 'عنوان الصفحة'))} onClose={onClose}>
      {type === 'pictures' && <p>{uiText(B, 'سطر تحت العنوان')}</p>}
      {type === 'pictures' ? (
        <>
          <div className={signup.slots} style={{ justifyContent: 'center' }}>
            {[0, 1, 2].map((i) => (
              <span key={i} className={signup.slot} data-filled={!!pics[i]}>
                {pics[i] && <svg width="44" height="44" viewBox="0 0 64 64" aria-hidden="true" dangerouslySetInnerHTML={{ __html: PIN_PICTURES.find((p) => p.id === pics[i])!.svg }} />}
              </span>
            ))}
          </div>
          <div className={signup.pics} style={{ alignSelf: 'center' }}>
            {PIN_PICTURES.map((p, i) => (
              <button key={p.id} type="button" className={signup.pic} aria-pressed={pics.includes(p.id)} aria-label={uiText(B, 'أسماء الصور', i)}
                onClick={() => setPics((c) => (c.includes(p.id) ? c.filter((x) => x !== p.id) : c.length < 3 ? [...c, p.id] : c))}>
                <svg width="48" height="48" viewBox="0 0 64 64" aria-hidden="true" dangerouslySetInnerHTML={{ __html: p.svg }} />
              </button>
            ))}
          </div>
        </>
      ) : (
        <label className={styles.field}>
          <span>{uiText('Login-3-NumPIN', 'سطر تحت العنوان')}</span>
          <input inputMode="numeric" dir="ltr" maxLength={4} value={digits} onChange={(e) => setDigits(e.target.value.replace(/\D/g, '').slice(0, 4))} autoFocus />
        </label>
      )}
      {failed && <p role="alert" className={styles.error}>TODO(content)</p>}
      <button type="button" className={sheet.primary} aria-disabled={!ok || busy} onClick={save}>{fill(uiText(B, 'زر'))}</button>
      <button type="button" className={sheet.secondary} onClick={onClose}>{uiText('D-DeleteChild', 'زر ثانوي')}</button>
    </Dialog>
  );
}
