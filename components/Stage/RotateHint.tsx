import styles from './RotateHint.module.css';

/**
 * Shown instead of the stage on a phone held upright, where the 16:9 stage would shrink to
 * about 30% and every target would be too small for a child's finger.
 * Pure CSS (see the media query in Stage.module.css), so it switches the moment the phone turns.
 * Visual only (Sawi + a turning phone), because young readers may not read yet.
 */
export function RotateHint() {
  return (
    // TODO(content): the screen-reader label is a proposal awaiting the founder's approval.
    <div className={styles.hint} role="img" aria-label="أدِر الجهاز لترى الخريطة">
      <img className={styles.sawi} src="/art/characters/sawi_idle.webp" alt="" width={269} height={495} />
      <svg className={styles.phone} width="120" height="120" viewBox="0 0 120 120" aria-hidden="true" focusable="false">
        <g className={styles.device}>
          <rect x="40" y="18" width="40" height="72" rx="9" fill="var(--tasawi-white)" stroke="var(--tasawi-purple)" strokeWidth="5" />
          <circle cx="60" cy="80" r="3.5" fill="var(--tasawi-purple)" />
        </g>
        <path
          d="M98 70a38 38 0 0 1-38 38"
          fill="none"
          stroke="var(--tasawi-orange)"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path d="M66 99l-8 9 10 6" fill="none" stroke="var(--tasawi-orange)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
