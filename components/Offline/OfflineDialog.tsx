'use client';

import { useEffect, useRef, useState } from 'react';
import type { Unit } from '@/lib/content-types';
import { toArabicDigits } from '@/lib/arabic';
import { downloadUnit, topUpAudio, useDownloadedUnits } from '@/lib/offline';
import { uiText } from '@/lib/ui-texts';
import styles from './Offline.module.css';

const T = (where: string, i = 0) => uiText('Off-2', where, i);

function CloudDownIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 18a4.5 4.5 0 01-.6-8.96A6 6 0 0117.7 8.4 4 4 0 0117 18" />
      <path d="M12 11v8M9 16l3 3 3-3" />
    </svg>
  );
}

/** The «العب بدون إنترنت» pill in the map's top bar (board Off-1). */
export function OfflinePill({ onClick, className }: { onClick: () => void; className?: string }) {
  return (
    <button type="button" className={className} onClick={onClick}>
      {uiText('Off-1', 'زر')}
      <CloudDownIcon size={20} />
    </button>
  );
}

/**
 * Board Off-2: one row per unit: ready (green check), downloading (a bar, no numbers) or «حمّل».
 * Downloading only stores the unit's lesson files on this device; nothing is sent.
 */
export function OfflineDialog({ units, onClose }: { units: Unit[]; onClose: () => void }) {
  const downloaded = useDownloadedUnits();
  const [loading, setLoading] = useState<Record<string, number>>({});
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    void topUpAudio();
    return () => before?.focus?.();
  }, []);

  const get = async (unitId: string) => {
    setLoading((l) => ({ ...l, [unitId]: 0.02 }));
    await downloadUnit(unitId, (f) => setLoading((l) => ({ ...l, [unitId]: Math.max(0.02, f) })));
    setLoading((l) => {
      const { [unitId]: _gone, ...rest } = l;
      return rest;
    });
  };

  // Escape closes; Tab stays inside the dialog.
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') onClose();
    if (e.key !== 'Tab') return;
    const items = [...(dialogRef.current?.querySelectorAll<HTMLElement>('button:not([disabled])') ?? [])];
    if (!items.length) return;
    const first = items[0]!;
    const last = items.at(-1)!;
    if (e.shiftKey && document.activeElement === first) (e.preventDefault(), last.focus());
    else if (!e.shiftKey && document.activeElement === last) (e.preventDefault(), first.focus());
  };

  return (
    <div className={styles.overlay} onKeyDown={onKeyDown}>
      <div ref={dialogRef} className={styles.dialog} role="dialog" aria-modal="true" aria-labelledby="offline-dialog-title">
        <div className={styles.dialogHead}>
          <h2 id="offline-dialog-title">{T('عنوان النافذة')}</h2>
          <button ref={closeRef} type="button" className={styles.round} aria-label={T('زر (وصف صوتي)')} onClick={onClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <p className={styles.sub}>{T('سطر تحت العنوان')}</p>
        <ol className={styles.rows}>
          {units.map((u, i) => {
            const state = loading[u.id] !== undefined ? 'loading' : downloaded.includes(u.id) ? 'ready' : 'idle';
            return (
              <li key={u.id} className={styles.row} data-state={state}>
                <span className={styles.unit}>
                  <span className={styles.num} aria-hidden="true">
                    {toArabicDigits(i + 1)}
                  </span>
                  {u.sign}
                </span>
                {state === 'ready' && (
                  <span className={styles.ready}>
                    <span className={styles.tick} aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                    </span>
                    {T('حالة الوحدة', 0)}
                  </span>
                )}
                {state === 'loading' && (
                  <span className={styles.loading} role="status">
                    {T('حالة الوحدة', 1)}
                    <span className={styles.bar} aria-hidden="true">
                      <span style={{ inlineSize: `${Math.round(loading[u.id]! * 100)}%` }} />
                    </span>
                  </span>
                )}
                {state === 'idle' && (
                  <button type="button" className={styles.get} aria-label={`${T('زر')} ${u.sign}`} onClick={() => void get(u.id)}>
                    {T('زر')}
                  </button>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
