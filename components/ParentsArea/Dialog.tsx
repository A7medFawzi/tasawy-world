'use client';

import { PasswordWait, WAITING } from '@/components/PasswordWait';
import { usePasswordWait } from '@/lib/password-wait';
import { useEffect, useState, type ReactNode } from 'react';
import { getSupabase } from '@/lib/supabase';
import { uiText } from '@/lib/ui-texts';
import sheet from '@/components/Sync/Sync.module.css';
import styles from './ParentsArea.module.css';

/** A bottom sheet on the phone, a centred dialog on desktop; Escape closes it and Tab stays inside. */
export function Dialog({ title, onClose, children, icon }: { title: string; onClose: () => void; children: ReactNode; icon?: 'trash' | 'leave' }) {
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    return () => prev?.focus?.();
  }, []);
  const keydown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') { onClose(); return; }
    if (e.key !== 'Tab') return;
    const n = Array.from(e.currentTarget.querySelectorAll<HTMLElement>('button, input'));
    if (e.shiftKey && document.activeElement === n[0]) { e.preventDefault(); n.at(-1)?.focus(); }
    else if (!e.shiftKey && document.activeElement === n.at(-1)) { e.preventDefault(); n[0]?.focus(); }
  };
  return (
    <div className={sheet.overlay} onKeyDown={keydown}>
      <div className={sheet.sheet} role="dialog" aria-modal="true" aria-label={title}>
        <span className={sheet.grip} aria-hidden="true" />
        {icon && (
          <span className={`${sheet.icon} ${icon === 'trash' ? sheet.iconDanger : ''}`} aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d={icon === 'trash' ? 'M4 7h16M10 7V4h4v3M6 7l1 13h10l1-13M10 11v5M14 11v5' : 'M10 4H5v16h5M14 8l4 4-4 4M18 12H9'} />
            </svg>
          </span>
        )}
        <h2>{title}</h2>
        {children}
      </div>
    </div>
  );
}

/**
 * Confirm with the account password: a fresh sign-in, then `run` (the database checks that the sign-in is recent).
 * Used for deleting a child or the account (boards D-DeleteChild, D-DeleteAccount) and for the data download.
 */
export function PasswordConfirm({ title, line, submit, danger = false, email, run, onClose }: { title: string; line: string; submit: string; danger?: boolean; email: string; run: () => Promise<void>; onClose: () => void }) {
  const [pw, setPw] = useState('');
  const [wrong, setWrong] = useState(false);
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(false);
  const wait = usePasswordWait();
  async function confirm(e: React.FormEvent) {
    e.preventDefault();
    if (busy || !pw || wait.left) return;
    setBusy(true); setWrong(false); setFailed(false);
    try {
      const sb = await getSupabase();
      const { error } = await sb.auth.signInWithPassword({ email, password: pw });
      if (error) { setWrong(true); wait.failed(error.status); return; }
      wait.passed();
      await run();
    } catch { setFailed(true); } finally { setBusy(false); }
  }
  return (
    <Dialog title={title} onClose={onClose} icon={danger ? 'trash' : undefined}>
      <p>{line}</p>
      <form onSubmit={confirm} style={{ display: 'contents' }}>
        <label className={styles.field}>
          <span>{uiText('D-DeleteChild', 'حقل')}</span>
          <span className={styles.locked_}>
            <input type="password" dir="ltr" autoComplete="current-password" value={pw} onChange={(e) => setPw(e.target.value)} autoFocus aria-invalid={wrong} />
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M5 11h14v10H5zM8 11V8a4 4 0 018 0v3" /></svg>
          </span>
        </label>
        {wrong && <p role="alert" className={styles.error}>{uiText('D-DeleteChild', 'خطأ كلمة المرور (لم يُرسم)')}</p>}
        <PasswordWait left={wait.left} className={styles.error} />
        {failed && <p role="alert" className={styles.error}>TODO(content)</p>}
        <button type="submit" className={danger ? styles.dangerFill : sheet.primary} aria-disabled={busy || !pw || wait.left > 0} style={wait.left ? WAITING : undefined}>{submit}</button>
        <button type="button" className={sheet.secondary} onClick={onClose}>{uiText('D-DeleteChild', 'زر ثانوي')}</button>
      </form>
    </Dialog>
  );
}
