'use client';

import { useEffect, useRef, useState } from 'react';
import { ALL_AVATARS } from '@/components/Signup/data';
import { clearGuestProgress, transferGuestToChild } from '@/lib/sync';
import { uiText } from '@/lib/ui-texts';
import styles from './Sync.module.css';

/**
 * Moves the progress saved on this device (guest mode) into a child of the signed-in family: boards D-Transfer and
 * D-Transfer-Done. The best result per lesson is kept, and nothing is erased from the device until the parent says so.
 */
export interface TransferKid { id: string; name: string; avatar: string }
const t = (b: string, w: string, i = 0) => uiText(b, w, i);
const ICON = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.4, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

export function TransferSheet({ kids, defaultId, onClose }: { kids: TransferKid[]; defaultId?: string; onClose: () => void }) {
  const [pick, setPick] = useState(defaultId ?? kids[0]?.id ?? '');
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const [doneFor, setDoneFor] = useState<TransferKid | null>(null);
  const first = useRef<HTMLElement | null>(null);

  useEffect(() => {
    first.current = document.activeElement as HTMLElement | null;
    const prev = first.current;
    return () => prev?.focus?.();
  }, []);

  async function move() {
    const kid = kids.find((k) => k.id === pick);
    if (!kid || busy) return;
    setBusy(true); setFailed(false);
    try {
      if (await transferGuestToChild(kid.id)) setDoneFor(kid); else setFailed(true);
    } catch { setFailed(true); } finally { setBusy(false); }
  }

  const keydown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') { onClose(); return; }
    if (e.key !== 'Tab') return;
    const nodes = Array.from(e.currentTarget.querySelectorAll<HTMLElement>('button:not([aria-disabled="true"]), input'));
    if (!nodes.length) return;
    const a = document.activeElement;
    if (e.shiftKey && a === nodes[0]) { e.preventDefault(); nodes[nodes.length - 1]!.focus(); }
    else if (!e.shiftKey && a === nodes[nodes.length - 1]) { e.preventDefault(); nodes[0]!.focus(); }
  };

  const B = doneFor ? 'D-Transfer-Done' : 'D-Transfer';
  return (
    <div className={styles.overlay} onKeyDown={keydown}>
      <div className={styles.sheet} role="dialog" aria-modal="true" aria-labelledby="transfer-title">
        <span className={styles.grip} aria-hidden="true" />
        {doneFor ? (
          <>
            <span className={`${styles.icon} ${styles.iconOk}`} aria-hidden="true"><svg width="28" height="28" viewBox="0 0 24 24" {...ICON}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></span>
            <h2 id="transfer-title">{t(B, 'عنوان (الاسم يتغيّر)').replace('لولو', () => doneFor.name)}</h2>
            <p>{t(B, 'سطر')}</p>
            <button type="button" className={styles.primary} autoFocus onClick={() => { clearGuestProgress(); onClose(); }}>{t(B, 'زر')}</button>
            <button type="button" className={styles.secondary} onClick={onClose}>{t(B, 'زر ثانوي')}</button>
          </>
        ) : (
          <>
            <span className={styles.icon} aria-hidden="true"><svg width="28" height="28" viewBox="0 0 24 24" {...ICON}><path d="M7 7h12l-3-3M17 17H5l3 3" /></svg></span>
            <h2 id="transfer-title">{t(B, 'عنوان')}</h2>
            <p>{t(B, 'سطر')}</p>
            <fieldset className={styles.list}>
              <legend style={{ position: 'absolute', inlineSize: 1, blockSize: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>{t(B, 'عنوان')}</legend>
              {kids.map((k) => (
                <label key={k.id} className={styles.opt}>
                  <input type="radio" name="child" value={k.id} checked={pick === k.id} onChange={() => setPick(k.id)} autoFocus={pick === k.id} />
                  <span className={styles.optName}>{k.name}</span>
                  <span className={styles.av} style={{ background: ALL_AVATARS.find((a) => a.id === k.avatar)?.bg }}><img src={`/art/avatars/${k.avatar}.webp`} alt="" /></span>
                </label>
              ))}
            </fieldset>
            <p className={styles.note}>{t(B, 'ملاحظة')}</p>
            {failed && <p role="alert" style={{ color: 'var(--feedback-retry-text)', fontWeight: 700 }}>TODO(content)</p>}
            <button type="button" className={styles.primary} aria-disabled={busy || !pick} onClick={move}>{t(B, 'زر')}</button>
            <button type="button" className={styles.secondary} onClick={onClose}>{t(B, 'زر ثانوي')}</button>
          </>
        )}
      </div>
    </div>
  );
}
