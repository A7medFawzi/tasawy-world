'use client';

import { Stage } from '@/components/Stage/Stage';
import { CharacterFigure } from '@/components/lesson/parts';
import { columnPlacement, figure } from '@/lib/characters';
import { uiText } from '@/lib/ui-texts';
import styles from './Offline.module.css';

const T = (where: string) => uiText('Off-3', where);

function CloudOffIcon() {
  return (
    <svg width="78" height="78" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 3l18 18" />
      <path d="M9 5.2A6 6 0 0117.7 9h.3a4 4 0 012.9 6.8" />
      <path d="M6 19a4.5 4.5 0 01-.5-8.97" />
      <path d="M7.5 19H17" />
    </svg>
  );
}

/**
 * Board Off-3: the calm panel shown in a lesson that was not downloaded when the connection is lost (and by
 * the service worker for a lesson page that is not on the device). Never an error code or a warning colour.
 */
export function OfflinePanel({ mapHref = '/map/1' }: { mapHref?: string }) {
  const sawi = figure('sawi_thinking');
  const toMap = () => {
    // a full page load, so it also works when this page came from the offline fallback
    window.location.assign(mapHref);
  };
  return (
    <Stage label={T('عنوان اللوحة')}>
      <div className={styles.scene} data-testid="offline-panel">
        <img className={styles.background} src="/art/backgrounds/bg_park.webp" alt="" draggable={false} />
        <div className={styles.veil} />
        <button type="button" className={styles.close} aria-label={uiText('Off-2', 'زر (وصف صوتي)')} onClick={toMap}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
        <section className={styles.panel} aria-labelledby="offline-title">
          <span className={styles.icon}>
            <CloudOffIcon />
          </span>
          <h1 id="offline-title" className={styles.title}>
            {T('عنوان اللوحة')}
          </h1>
          <p className={styles.line}>{T('سطر')}</p>
          <button type="button" className={styles.primary} onClick={toMap}>
            {T('زر')}
          </button>
        </section>
        <div className={styles.bubble} role="status">
          <span className={styles.speaker}>ساوي</span>
          <p>{T('فقاعة ساوي')}</p>
        </div>
        <CharacterFigure image={sawi} talking={false} visible style={columnPlacement(sawi)} />
      </div>
    </Stage>
  );
}
