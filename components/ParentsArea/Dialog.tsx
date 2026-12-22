'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { getSupabase } from '@/lib/supabase';
import { uiText } from '@/lib/ui-texts';
import sheet from '@/components/Sync/Sync.module.css';
import styles from './ParentsArea.module.css';

/** A bottom sheet on the phone, a centred dialog on desktop; Escape closes it and Tab stays inside. */
export function Dialog({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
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
        <h2>{title}</h2>
        {children}
      </div>
    </div>
  );
}

/** Confirm with the account password (boards D-DeleteChild and D-DeleteAccount): a fresh sign-in, then `run`. */
export function PasswordConfirm({ board, title, email, run, onClose }: { board: 'D-DeleteChild' | 'D-DeleteAccount'; title: string; email: string; run: () => Promise<void>; onClose: () => void }) {
  const [pw, setPw] = useState('');
  const [wrong, setWrong] = useState(false);
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(false);
  async function confirm(e: React.FormEvent) {
    e.preventDefault();
    if (busy || !pw) return;
    setBusy(true); setWrong(false); setFailed(false);
    try {
      const sb = await getSupabase();
      const { error } = await sb.auth.signInWithPassword({ email, password: pw });
      if (error) { setWrong(true); return; }
      await run();
    } catch { setFailed(true); } finally { setBusy(false); }
  }
  return (
    <Dialog title={title} onClose={onClose}>
      <p>{uiText(board, 'سطر')}</p>
      <form onSubmit={confirm} style={{ display: 'contents' }}>
        <label className={styles.field}>
          <span>{uiText(board, 'حقل')}</span>
          <input type="password" dir="ltr" autoComplete="current-password" value={pw} onChange={(e) => setPw(e.target.value)} autoFocus aria-invalid={wrong} />
        </label>
        {wrong && <p role="alert" className={styles.error}>{uiText('D-DeleteChild', 'خطأ كلمة المرور (لم يُرسم)')}</p>}
        {failed && <p role="alert" className={styles.error}>TODO(content)</p>}
        <button type="submit" className={styles.dangerFill} aria-disabled={busy || !pw}>{uiText(board, 'زر')}</button>
        <button type="button" className={sheet.secondary} onClick={onClose}>{uiText(board, 'زر ثانوي')}</button>
      </form>
    </Dialog>
  );
}
