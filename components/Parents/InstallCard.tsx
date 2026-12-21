'use client';

import { useEffect, useRef, useState } from 'react';
import { dismissInstall, useInstallMode } from '@/lib/install';
import { uiText } from '@/lib/ui-texts';
import styles from './Parents.module.css';

const I1 = (where: string) => uiText('Inst-1', where);
const I2 = (where: string) => uiText('Inst-2', where);

/** Boards Inst-1 and Inst-2: «ثبّت عالم تساوي على جهازك». Parents' area only; hidden where install is not possible. */
export function InstallCard() {
  const { mode, install } = useInstallMode();
  const [steps, setSteps] = useState(false);
  if (!mode) return null;
  return (
    <>
      <section className={styles.installCard} aria-labelledby="install-title" data-testid="install-card" data-mode={mode}>
        <img className={styles.installIcon} src="/art/brand/app-icon/icon-192.png" alt="" width={64} height={64} />
        <div className={styles.installText}>
          <h2 id="install-title">{I1('عنوان البطاقة')}</h2>
          <p>{I1('سطر البطاقة')}</p>
        </div>
        <div className={styles.installButtons}>
          <button type="button" className={styles.deepButton} onClick={() => (mode === 'prompt' ? void install() : setSteps(true))}>
            {mode === 'prompt' ? I1('زر') : I1('زر (آيفون)')}
          </button>
          <button type="button" className={styles.textButton} onClick={dismissInstall}>
            {I1('زر ثانوي')}
          </button>
        </div>
      </section>
      {steps && <IosSteps onClose={() => setSteps(false)} />}
    </>
  );
}

function ShareIcon() {
  return (
    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 15V4M8 8l4-4 4 4" />
      <path d="M5 12v7a1 1 0 001 1h12a1 1 0 001-1v-7" />
    </svg>
  );
}
function AddIcon() {
  return (
    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" rx="4" />
      <path d="M12 8v8M8 12h8" />
    </svg>
  );
}

/** Board Inst-2: the three steps for iPhone and iPad. */
function IosSteps({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const done = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    done.current?.focus();
    return () => before?.focus?.();
  }, []);
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') onClose();
    if (e.key !== 'Tab') return;
    const items = [...(ref.current?.querySelectorAll<HTMLElement>('button') ?? [])];
    const first = items[0]!;
    const last = items.at(-1)!;
    if (e.shiftKey && document.activeElement === first) (e.preventDefault(), last.focus());
    else if (!e.shiftKey && document.activeElement === last) (e.preventDefault(), first.focus());
  };
  const rows = [
    { n: '١', text: I2('الخطوة ١'), icon: <ShareIcon /> },
    { n: '٢', text: I2('الخطوة ٢'), icon: <AddIcon /> },
    { n: '٣', text: I2('الخطوة ٣'), icon: <img src="/art/brand/app-icon/icon-192.png" alt="" width={36} height={36} /> },
  ];
  return (
    <div className={styles.overlay} onKeyDown={onKeyDown}>
      <div ref={ref} className={styles.dialog} role="dialog" aria-modal="true" aria-labelledby="ios-title">
        <div className={styles.dialogHead}>
          <h2 id="ios-title">{I2('عنوان النافذة')}</h2>
          <button type="button" className={styles.round} aria-label={uiText('Off-2', 'زر (وصف صوتي)')} onClick={onClose}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <ol className={styles.stepList}>
          {rows.map((r) => (
            <li key={r.n}>
              <span className={styles.stepNum} aria-hidden="true">
                {r.n}
              </span>
              <span className={styles.stepText}>{r.text}</span>
              <span className={styles.stepIcon} aria-hidden="true">
                {r.icon}
              </span>
            </li>
          ))}
        </ol>
        <button ref={done} type="button" className={styles.deepButton} onClick={onClose}>
          {I2('زر')}
        </button>
      </div>
    </div>
  );
}
