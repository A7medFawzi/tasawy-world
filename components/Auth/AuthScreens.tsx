'use client';

import { PasswordWait, WAITING } from '@/components/PasswordWait';
import { usePasswordWait } from '@/lib/password-wait';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { uiText } from '@/lib/ui-texts';
import { SIGNUP_ENABLED } from '@/lib/features';
import { getSupabase, keepSession } from '@/lib/supabase';
import { ensureTrustedDevice, isTrustedDevice } from '@/lib/device';
import { openGate } from '@/components/ParentsArea/data';
import styles from '@/components/Signup/Signup.module.css';
import { TransferSheet, type TransferKid } from '@/components/Sync/TransferSheet';
import { guestHasProgress } from '@/lib/sync';

/**
 * Parent sign-in, forgot / reset password and the «closed» page (boards A-Signin, A-Signin-Error, A-Forgot,
 * A-Forgot-Sent, A-Reset, A-Reset-Error, A-Closed). The sign-in error never says which part was wrong, and
 * «forgot password» always answers the same, so nobody can find out which e-mails have an account.
 * Nothing the parent types is logged.
 */
const tx = (board: string, where: string, i = 0) => uiText(board, where, i);
const ALERT = 'M12 8v5M12 16.5v.01';

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <main className={`tasawi-parents ${styles.authPage}`}>
      <header className={styles.authHeader}>
        <span className={styles.brand}>
          <span className={styles.brandMark}><Image src="/art/characters/sawi_avatar.webp" alt="" width={40} height={40} /></span>
          عالم تساوي
        </span>
      </header>
      <div className={styles.authBody}><div className={styles.authCard}>{children}</div></div>
    </main>
  );
}

const Lock = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M5 11h14v10H5zM8 11V8a4 4 0 018 0v3" /></svg>
);

function Input({ label, ...rest }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={styles.field}>
      <span className={styles.label}>{label}</span>
      {rest.type === 'password' ? <span className={styles.withIcon}><input className={styles.input} {...rest} /><Lock /></span> : <input className={styles.input} {...rest} />}
    </label>
  );
}

export function Closed() {
  return (
    <Shell>
      <h1 data-testid="signup-closed">{tx('A-Closed', 'عنوان')}</h1>
      <p className={styles.lead} style={{ margin: 0 }}>{tx('A-Closed', 'سطر')}</p>
      <Link href="/map/1" className={styles.back} style={{ alignSelf: 'flex-start' }}>{tx('A-Closed', 'زر')}</Link>
    </Shell>
  );
}

export function AuthEntry({ mode }: { mode: 'signin' | 'reset' }) {
  if (!SIGNUP_ENABLED) return <Closed />;
  return mode === 'signin' ? <SignIn /> : <Reset />;
}

function SignIn() {
  const router = useRouter();
  const [view, setView] = useState<'signin' | 'forgot' | 'sent'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [trust, setTrust] = useState(false); // «هذا جهاز العائلة»: off by default, never on a public device
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [transfer, setTransfer] = useState<TransferKid[] | null>(null);
  const wait = usePasswordWait();

  async function signIn(e: React.FormEvent) {
    e.preventDefault();
    if (busy || wait.left) return;
    setBusy(true); setFailed(false);
    try {
      const sb = await getSupabase();
      const { data, error } = await sb.auth.signInWithPassword({ email: email.trim(), password });
      if (error || !data.session) { setFailed(true); wait.failed(error?.status); return; }
      wait.passed();
      const { data: parent } = await sb.from('parents').select('id').maybeSingle();
      if (trust && parent) await ensureTrustedDevice(sb).catch(() => {});
      keepSession(!parent || trust || (await isTrustedDevice(sb))); // a half-finished sign-up stays, to be completed
      if (parent) openGate(); // the password was just typed: the parents' area does not ask for it again
      if (parent && guestHasProgress()) {
        // Progress saved on this device as a guest: offer to move it to one of the children.
        const { data: kids } = await sb.from('child_profiles').select('id, display_name, avatar_id').order('created_at');
        if (kids?.length) { setTransfer(kids.map((k) => ({ id: k.id as string, name: k.display_name as string, avatar: k.avatar_id as string }))); return; }
      }
      router.replace(parent ? '/parents' : '/signup'); // an account that stopped half way continues its sign-up
    } catch { setFailed(true); } finally { setBusy(false); }
  }

  async function sendLink(e: React.FormEvent) {
    e.preventDefault();
    if (busy || !email.trim()) return;
    setBusy(true);
    try {
      const sb = await getSupabase();
      await sb.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${window.location.origin}/login/reset` });
    } catch { /* same answer either way */ } finally { setBusy(false); setView('sent'); }
  }

  if (view === 'sent') {
    return (
      <Shell>
        <div className={styles.sentCard}>
        <span className={styles.sentIcon} aria-hidden="true">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="3" /><path d="M3.5 7l8.5 6 8.5-6" /></svg>
        </span>
        <h1 style={{ textAlign: 'center' }}>{tx('A-Forgot-Sent', 'عنوان')}</h1>
        <p className={styles.lead} style={{ margin: 0, textAlign: 'center' }}>{tx('A-Forgot-Sent', 'سطر')}</p>
        <button type="button" className={styles.primary} onClick={() => { setView('signin'); setPassword(''); }}>{tx('A-Forgot-Sent', 'زر')}</button>
        </div>
      </Shell>
    );
  }

  if (view === 'forgot') {
    return (
      <Shell>
        <form onSubmit={sendLink} style={{ display: 'contents' }}>
          <h1>{tx('A-Forgot', 'عنوان')}</h1>
          <p className={styles.lead} style={{ margin: 0 }}>{tx('A-Forgot', 'سطر')}</p>
          <Input label={tx('A-Signin', 'حقل', 0)} type="email" dir="ltr" autoComplete="email" inputMode="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <button type="submit" className={styles.primary} aria-disabled={busy}>{tx('A-Forgot', 'زر')}</button>
          <button type="button" className={styles.authLink} onClick={() => setView('signin')} style={{ background: 'none', border: 0, cursor: 'pointer' }}>{tx('A-Forgot', 'رابط')}</button>
        </form>
      </Shell>
    );
  }

  return (
    <Shell>
      {transfer && <TransferSheet kids={transfer} onClose={() => router.replace('/parents')} />}
      <form onSubmit={signIn} style={{ display: 'contents' }}>
        <h1>{tx('A-Signin', 'عنوان')}</h1>
        <p className={styles.lead} style={{ margin: 0 }}>{tx('A-Signin', 'سطر')}</p>
        {failed && (
          <p className={styles.authError} role="alert">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d={ALERT} /></svg>
            {tx('A-Signin-Error', 'رسالة خطأ')}
          </p>
        )}
        <PasswordWait left={wait.left} className={styles.authError} />
        <Input label={tx('A-Signin', 'حقل', 0)} type="email" dir="ltr" autoComplete="email" inputMode="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={failed} required />
        <Input label={tx('A-Signin', 'حقل', 1)} type="password" dir="ltr" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} aria-invalid={failed} required />
        <button type="button" className={`${styles.authLink} ${styles.authLinkStart}`} style={{ background: 'none', border: 0, cursor: 'pointer', padding: 0 }} onClick={() => setView('forgot')}>
          {tx('A-Signin', 'رابط', 0)}
        </button>
        <label className={styles.authNote}>
          <input type="checkbox" checked={trust} onChange={(e) => setTrust(e.target.checked)} />
          <span><b>{tx('A-Signin', 'مربع اختيار')}</b><small>{tx('A-Signin', 'ملاحظة المربع')}</small></span>
        </label>
        <button type="submit" className={styles.primary} aria-disabled={busy || wait.left > 0} style={wait.left ? WAITING : undefined}>{tx('A-Signin', 'زر')}</button>
        <Link href="/signup" className={styles.authLink}>{tx('A-Signin', 'رابط', 1)}</Link>
      </form>
    </Shell>
  );
}

function Reset() {
  const [pw, setPw] = useState('');
  const [pw2, setPw2] = useState('');
  const [mismatch, setMismatch] = useState(false);
  const [weak, setWeak] = useState(false);
  const [done, setDone] = useState(false);
  const [problem, setProblem] = useState(false);
  const [busy, setBusy] = useState(false);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    setProblem(false);
    const okPw = pw.length >= 8 && /[0-9٠-٩]/.test(pw);
    setWeak(!okPw); setMismatch(okPw && pw !== pw2);
    if (!okPw || pw !== pw2) return;
    setBusy(true);
    try {
      const sb = await getSupabase();
      const { error } = await sb.auth.updateUser({ password: pw });
      if (error) throw error;
      await sb.auth.signOut(); // the recovery session ends; the parent signs in with the new password
      setDone(true);
    } catch { setProblem(true); } finally { setBusy(false); }
  }

  if (done) {
    return (
      <Shell>
        <p className={styles.authOk} role="status">{tx('A-Reset', 'رسالة بعد الحفظ (لم تُرسم)')}</p>
        <Link href="/login" className={styles.authLink}>{tx('A-Forgot', 'رابط')}</Link>
      </Shell>
    );
  }
  return (
    <Shell>
      <form onSubmit={save} style={{ display: 'contents' }}>
        <h1>{tx('A-Reset', 'عنوان')}</h1>
        <p className={styles.lead} style={{ margin: 0 }}>{tx('A-Reset', 'سطر')}</p>
        <label className={styles.field}>
          <span className={styles.label}>{tx('A-Reset', 'حقل', 0)}</span>
          <span className={styles.withIcon}><input className={styles.input} type="password" dir="ltr" autoComplete="new-password" value={pw} onChange={(e) => setPw(e.target.value)} aria-invalid={weak} required /><Lock /></span>
          <span className={styles.hint}>{tx('A-Reset', 'تلميح')}</span>
        </label>
        <label className={styles.field}>
          <span className={styles.label}>{tx('A-Reset', 'حقل', 1)}</span>
          <span className={styles.withIcon}><input className={styles.input} type="password" dir="ltr" autoComplete="new-password" value={pw2} onChange={(e) => setPw2(e.target.value)} aria-invalid={mismatch} required /><Lock /></span>
          {mismatch && (
            <span className={styles.fieldError} role="alert">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true"><path d={ALERT} /></svg>
              {tx('A-Reset-Error', 'رسالة خطأ')}
            </span>
          )}
        </label>
        {weak && <p className={styles.fieldError} role="alert">{tx('M-Signup-1-Errors', 'خطأ كلمة المرور')}</p>}
        {problem && <p className={styles.authError} role="alert">TODO(content)</p>}
        <button type="submit" className={styles.primary} aria-disabled={busy}>{tx('A-Reset', 'زر')}</button>
      </form>
    </Shell>
  );
}
