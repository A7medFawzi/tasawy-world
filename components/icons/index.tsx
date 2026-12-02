// Small inline icons used across the kids area. Decorative: always aria-hidden.

const STAR_PATH = 'M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z';

export function StarIcon({ size = 24, fill = '#fff', stroke = '#fff' }: { size?: number; fill?: string; stroke?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={STAR_PATH} fill={fill} stroke={stroke} strokeWidth={1.4} strokeLinejoin="round" />
    </svg>
  );
}

export function LockIcon({ size = 18, color = 'var(--tasawi-muted)' }: { size?: number; color?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={2.6}
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="5" y="11" width="14" height="10" rx="2.5" />
      <path d="M8 11V8a4 4 0 018 0v3" />
    </svg>
  );
}

export function ShieldIcon({ earned }: { earned: boolean }) {
  return (
    <svg width="40" height="46" viewBox="0 0 40 46" aria-hidden="true" focusable="false">
      <path
        d="M20 2l16 8v12c0 11-7 18-16 22C11 40 4 33 4 22V10z"
        fill={earned ? 'var(--tasawi-gold)' : 'var(--map-badge-locked-bg)'}
        stroke={earned ? 'var(--map-gold-shadow)' : 'var(--tasawi-border)'}
        strokeWidth={3}
        strokeLinejoin="round"
      />
      <path
        d="M20 12l3.1 6.3 6.9 1-5 4.9 1.2 6.9L20 27.8l-6.2 3.3 1.2-6.9-5-4.9 6.9-1z"
        fill={earned ? '#fff' : 'var(--map-badge-locked-star)'}
      />
    </svg>
  );
}
