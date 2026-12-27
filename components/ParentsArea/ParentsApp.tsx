'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { setActiveChild } from '@/lib/child-session';
import { isTrustedDevice } from '@/lib/device';
import { getSupabase, keepSession } from '@/lib/supabase';
import { uiText } from '@/lib/ui-texts';
import homework from '@/content/ui/homework.json';
import { PasswordWait, WAITING } from '@/components/PasswordWait';
import { usePasswordWait } from '@/lib/password-wait';
import { Together } from './Together';
import { closeGate, gateOpen, loadFamily, openGate, type Family } from './data';
import { Activities, Account, Certificates, ChildSettings, Home, Privacy } from './views';
import styles from './ParentsArea.module.css';

/**
 * The parents' area (boards Parents-1..7, phone M-Parents-1..7). Only reached with accounts open and a signed-in
 * parent. The gate asks for the account password (board Parents-1-Gate) and stays open for 10 minutes.
 */
export type View = 'home' | 'child' | 'certificates' | 'activities' | 'privacy' | 'account' | 'together';
const t = (b: string, w: string, i = 0) => uiText(b, w, i);
const ICONS = {
  home: 'M9 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M17 9a2.8 2.8 0 100-5.6M18.5 14.3c2 .6 3.2 2.3 3.2 4.7',
  activities: 'M4 11l8-7 8 7v9H4z',
  privacy: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z M8.5 12l2.5 2.5 4.5-5',
  account: 'M12 8.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2',
} as const;
export const Icon = ({ d, size = 20 }: { d: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);

export function ParentsApp({ initial = 'home' }: { initial?: View }) {
  const router = useRouter();
  const params = useSearchParams();
  const view = (params.get('view') as View | null) ?? initial;
  const childId = params.get('child');
  const [state, setState] = useState<'loading' | 'gate' | 'open' | 'error'>('loading');
  const [email, setEmail] = useState('');
  const [family, setFamily] = useState<Family | null>(null);

  const go = useCallback((v: View, child?: string) => router.push(`/parents?view=${v}${child ? `&child=${child}` : ''}`), [router]);
  const reload = useCallback(async () => {
    try { setFamily(await loadFamily()); setState('open'); }
    catch { setState('error'); }
  }, []);
  const leave = useCallback(() => { closeGate(); router.push('/who'); }, [router]);

  useEffect(() => {
    setActiveChild(null); // a parent is here: nothing is being played as a child
    let alive = true;
    (async () => {
      try {
        const sb = await getSupabase();
        const { data } = await sb.auth.getSession();
        if (!data.session) { router.replace('/login'); return; }
        const { data: parent } = await sb.from('parents').select('id').maybeSingle();
        if (!parent) { router.replace('/signup'); return; }
        if (!alive) return;
        setEmail(data.session.user.email ?? '');
        if (gateOpen()) await reload(); else setState('gate');
      } catch { if (alive) setState('error'); }
    })();
    return () => { alive = false; };
  }, [router, reload]);

  if (state === 'loading') return <main className={`tasawi-parents ${styles.page}`} aria-busy="true" />;
  if (state === 'gate') return <Gate email={email} onOpen={() => { openGate(); setState('loading'); void reload(); }} onBack={() => router.push('/who')} />;
  if (state === 'error' || !family) {
    return <main className={`tasawi-parents ${styles.page}`}><p role="alert" style={{ padding: 24 }}>TODO(content)</p></main>;
  }

  const child = family.children.find((c) => c.id === childId) ?? family.children[0];
  const tab: View = view === 'child' || view === 'certificates' ? 'home' : view;
  const work = view === 'together' ? homework.find((h) => h.lesson === params.get('lesson')) : undefined;
  const tabs: View[] = ['home', 'activities', 'privacy', 'account'];
  const common = { family, reload, go };
  // Board T6 is a page of its own, without the area's side bar.
  if (work && child) {
    return (
      <main className={`tasawi-parents ${styles.page}`}>
        <Together child={child} lesson={work} onDone={() => go('child', child.id)} onBack={() => go('child', child.id)} />
      </main>
    );
  }
  return (
    <main className={`tasawi-parents ${styles.page}`}>
      <div className={styles.shell}>
        <aside className={styles.side}>
          <div className={styles.brand}>
            <span className={styles.brandIcon}><Icon d={ICONS.privacy} /></span>
            <span><b>{t('Parents-1-Gate', 'عنوان')}</b><small>{t('Parents-2-Home', 'اسم المنصة')}</small></span>
          </div>
          <nav className={styles.nav}>
            {tabs.map((v, i) => (
              <button key={v} type="button" className={styles.tab} aria-current={tab === v ? 'page' : undefined} onClick={() => go(v)}>
                <span className={styles.tabIcon}><Icon d={ICONS[v as keyof typeof ICONS]} /></span>{t('Parents-2-Home', 'تبويب', i)}
              </button>
            ))}
          </nav>
          <button type="button" className={styles.kidsBtn} onClick={leave}>{t('Parents-2-Home', 'زر العودة')}</button>
        </aside>
        {view === 'child' || view === 'certificates' ? (
          <header className={styles.topbar}>
            <button type="button" className={styles.topBack} aria-label={t('Parents-2-Home', 'عنوان')} onClick={() => (view === 'certificates' && child ? go('child', child.id) : go('home'))}>
              <Icon d="M9 5l7 7-7 7" />
            </button>
            <span>{t('Parents-2-Home', 'عنوان')}</span>
            <span aria-hidden="true">‹</span>
            {view === 'certificates' ? <><span>{child?.display_name}</span><span aria-hidden="true">‹</span><b>{t('Parents-5-Certificates', 'عنوان')}</b></> : <b>{child?.display_name}</b>}
          </header>
        ) : (
          <header className={styles.topbar}>
            <span className={styles.brandIcon}><Icon d={ICONS.privacy} /></span>
            <span className={styles.topBrand}><b>{t('Parents-1-Gate', 'عنوان')}</b><small>{t('Parents-2-Home', 'اسم المنصة')}</small></span>
          </header>
        )}
        <div className={styles.main}>
          {view === 'home' && <Home {...common} />}
          {view === 'child' && child && <ChildSettings {...common} child={child} />}
          {view === 'certificates' && child && <Certificates {...common} child={child} />}
          {view === 'activities' && <Activities {...common} />}
          {view === 'privacy' && <Privacy {...common} />}
          {view === 'account' && <Account {...common} />}
        </div>
      </div>
    </main>
  );
}

/** Board Parents-1-Gate: the account password, with the address masked. */
function Gate({ email, onOpen, onBack }: { email: string; onOpen: () => void; onBack: () => void }) {
  const [pw, setPw] = useState('');
  const [wrong, setWrong] = useState(false);
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [other, setOther] = useState<string | null>(null); // another address, typed after tapping «الحساب»
  const wait = usePasswordWait();
  const G = 'Parents-1-Gate';
  const address = other === null ? email : other.trim();
  const [user, domain] = email.split('@');
  const masked = `${user?.[0] ?? ''}•••••@${domain ?? ''}`;

  async function enter(e: React.FormEvent) {
    e.preventDefault();
    if (busy || !pw || !address || wait.left) return;
    setBusy(true); setWrong(false);
    try {
      const sb = await getSupabase();
      const { error } = await sb.auth.signInWithPassword({ email: address, password: pw });
      if (error) { setWrong(true); wait.failed(error.status); return; }
      wait.passed();
      // Another account: the one open here is left, and this one's own page loads from the start.
      if (address.toLowerCase() !== email.toLowerCase()) {
        keepSession(await isTrustedDevice(sb));
        openGate(); setActiveChild(null); window.location.assign('/parents'); return;
      }
      onOpen();
    } catch { setWrong(true); } finally { setBusy(false); }
  }
  async function forgot() {
    if (!address) return;
    try { const sb = await getSupabase(); await sb.auth.resetPasswordForEmail(address, { redirectTo: `${window.location.origin}/login/reset` }); } catch { /* same answer */ }
    setSent(true);
  }

  return (
    <main className={`tasawi-parents ${styles.page} ${styles.gate}`}>
      <button type="button" className={`${styles.outline} ${styles.gateBack}`} onClick={onBack}><Icon d="M9 5l7 7-7 7" size={16} />{t(G, 'رجوع')}</button>
      <form className={styles.gateCard} onSubmit={enter}>
        <span className={styles.lockIcon}><Icon d="M6 11V8a6 6 0 0112 0v3M5 11h14v9H5z" size={32} /></span>
        <h1>{t(G, 'عنوان')}</h1>
        <p className={styles.muted} style={{ fontSize: 17 }}>{t(G, 'سطر')}<br />{t(G, 'سطر ثان')}</p>
        {other === null ? (
          <p className={styles.muted}><button type="button" className={styles.accountChip} onClick={() => { setOther(''); setWrong(false); setSent(false); }}><span>{t(G, 'الحساب')}</span> <bdi dir="ltr">{masked}</bdi></button></p>
        ) : (
          <label className={styles.field} style={{ textAlign: 'start' }}>
            <span>{uiText('A-Signin', 'حقل', 0)}</span>
            <input type="email" dir="ltr" autoComplete="email" inputMode="email" value={other} onChange={(e) => setOther(e.target.value)} autoFocus />
          </label>
        )}
        <label className={styles.field} style={{ textAlign: 'start' }}>
          <span style={{ position: 'absolute', inlineSize: 1, blockSize: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>{uiText('A-Signin', 'حقل', 1)}</span>
          <span className={styles.locked_}>
            <input type="password" dir="ltr" autoComplete="current-password" value={pw} onChange={(e) => setPw(e.target.value)} aria-invalid={wrong} />
            <Icon d="M5 11h14v10H5zM8 11V8a4 4 0 018 0v3" size={18} />
          </span>
        </label>
        {wrong && <p role="alert" className={styles.error}>{uiText('A-Signin-Error', 'رسالة خطأ')}</p>}
        <PasswordWait left={wait.left} className={styles.error} />
        <button type="submit" className={styles.primary} aria-disabled={busy || wait.left > 0} style={wait.left ? WAITING : undefined}>{t(G, 'زر')}</button>
        {sent
          ? <p className={styles.muted} role="status">{uiText('A-Forgot-Sent', 'سطر')}</p>
          : <button type="button" className={styles.crumbs} style={{ border: 0, background: 'transparent', justifyContent: 'center', cursor: 'pointer', fontFamily: 'inherit', minBlockSize: 44 }} onClick={forgot}>{t(G, 'نسيت')}</button>}
      </form>
    </main>
  );
}
