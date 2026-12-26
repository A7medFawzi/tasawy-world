import { uiText } from '@/lib/ui-texts';

/** The sign-in button while the wait runs: grey, as CLAUDE.md §8 draws a button that cannot be used yet. */
export const WAITING = { background: '#D9D3E4', color: 'var(--tasawi-muted)', boxShadow: 'none', cursor: 'not-allowed' } as const;

/** The waiting line under a password field. The words are the child waiting screen's (board Login-4-Wait). */
export function PasswordWait({ left, className }: { left: number; className?: string }) {
  if (!left) return null;
  const W = 'Login-4-Wait';
  return (
    <p role="status" className={className}>
      {uiText(W, 'عنوان')}: {left.toLocaleString('ar-EG')} {uiText(W, 'وحدة العدّ')}. {uiText(W, 'سطر')}
    </p>
  );
}
