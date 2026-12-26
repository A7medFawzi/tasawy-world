'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ALL_AVATARS } from '@/components/Signup/data';
import { InstallCard } from '@/components/Parents/InstallCard';
import { TransferSheet } from '@/components/Sync/TransferSheet';
import { setActiveChild } from '@/lib/child-session';
import { ensureTrustedDevice } from '@/lib/device';
import { guestHasProgress, syncChild } from '@/lib/sync';
import { getDeviceId, getSupabase, keepSession } from '@/lib/supabase';
import { uiText } from '@/lib/ui-texts';
import { Dialog, PasswordConfirm } from './Dialog';
import { PinDialog } from './PinDialog';
import { HomeworkList } from './Together';
import { IssuedCertificatePreview, PrintIssuedButtons, type IssuedCertificate } from '@/components/lesson/awards';
import { certificateDate } from '@/lib/certificate-date';
import { ar, arDate, arDigits, badgesOf, closeGate, currentUnit, daysAgo, LEVEL_LESSONS, UNITS, type Child, type Family } from './data';
import type { View } from './ParentsApp';
import sheet from '@/components/Sync/Sync.module.css';
import styles from './ParentsArea.module.css';

interface Props { family: Family; reload: () => Promise<void>; go: (v: View, child?: string) => void }
const t = (b: string, w: string, i = 0) => uiText(b, w, i);
const H = 'Parents-2-Home', C = 'Parents-3-Child', P = 'Parents-4-Privacy', K = 'Parents-5-Certificates', O = 'Parents-6-Offline', A = 'Parents-7-Account';

/** Runs a change on the server; a failure shows TODO(content) (no error boards yet). */
function useAction(reload: () => Promise<void>) {
  const [failed, setFailed] = useState(false);
  const act = async (fn: (sb: Awaited<ReturnType<typeof getSupabase>>) => PromiseLike<{ error: unknown } | void>) => {
    setFailed(false);
    try { const r = await fn(await getSupabase()); if (r && r.error) throw r.error; await reload(); }
    catch { setFailed(true); }
  };
  const alert = failed ? <p role="alert" className={styles.error}>TODO(content)</p> : null;
  return { act, alert };
}

/** A checkbox that shows the new value at once; a failed save brings the saved value back after the reload. */
function Toggle({ value, onChange }: { value: boolean; onChange: (v: boolean) => unknown }) {
  const [on, setOn] = useState(value);
  useEffect(() => setOn(value), [value]);
  return <input type="checkbox" className={styles.toggle} checked={on} onChange={async (e) => { setOn(e.target.checked); await onChange(e.target.checked); }} />;
}

/** The break-reminder choice: the tap shows at once; the save and the reload follow. */
function BreakChoice({ value, onChange }: { value: Family['settings']['break_reminder']; onChange: (v: Family['settings']['break_reminder']) => unknown }) {
  const [on, setOn] = useState(value);
  useEffect(() => setOn(value), [value]);
  return (
    <span className={styles.segment}>
      {(['20', '30', 'off'] as const).map((v, i) => (
        <button key={v} type="button" aria-pressed={on === v} onClick={async () => { setOn(v); await onChange(v); }}>{t(A, 'خيار', i)}</button>
      ))}
    </span>
  );
}

const ICON = {
  star: 'M12 3l2.7 5.8 6.3.7-4.7 4.3 1.3 6.2-5.6-3.2L6.4 20l1.3-6.2L3 9.5l6.3-.7z',
  clock: 'M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2',
  eyeOff: 'M3 3l18 18M10.6 5.1A10 10 0 0112 5c6 0 9.5 7 9.5 7a17 17 0 01-3 3.9M6.6 6.6A16.5 16.5 0 002.500 12S6 19 12 19a9 9 0 004-1M9.9 9.9a3 3 0 004.2 4.2',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  cross: 'M6 6l12 12M18 6L6 18',
  lock: 'M5 11h14v10H5zM8 11V8a4 4 0 018 0v3',
  user: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4.5 20.5c0-4 3.400-6.500 7.500-6.500s7.500 2.500 7.500 6.500',
  mail: 'M3 6h18v12H3zM3.500 7l8.500 6 8.500-6',
  install: 'M12 4v11M7.500 11l4.500 4.500 4.500-4.500M5 20h14',
  print: 'M7 9V3h10v6M7 18H4v-7h16v7h-3M7 15h10v6H7z',
  file: 'M6 3h8l4 4v14H6zM14 3v4h4M12 11v6M9.500 14.500L12 17l2.500-2.500',
  share: 'M18 7a2.500 2.500 0 100-5 2.500 2.500 0 000 5zM6 14.500a2.500 2.500 0 100-5 2.500 2.500 0 000 5zM18 22a2.500 2.500 0 100-5 2.500 2.500 0 000 5zM8.200 10.800l7.600-4.600M8.200 13.200l7.600 4.600',
  link: 'M10 14a4 4 0 005.700 0l3-3a4 4 0 00-5.700-5.700l-1 1M14 10a4 4 0 00-5.700 0l-3 3a4 4 0 005.700 5.700l1-1',
} as const;
const Svg = ({ d, size = 18, stroke = 2.2 }: { d: string; size?: number; stroke?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);
const Title = ({ icon, children }: { icon: keyof typeof ICON; children: React.ReactNode }) => (
  <div className={styles.titleRow}><span className={styles.titleIcon}><Svg d={ICON[icon]} /></span><h2>{children}</h2></div>
);
const KeyValue = ({ rows }: { rows: [string, React.ReactNode][] }) => (
  <dl className={styles.kv}>{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
);

function Avatar({ id }: { id: string }) {
  return <span className={styles.avatar} style={{ background: ALL_AVATARS.find((a) => a.id === id)?.bg }}><img src={`/art/avatars/${id}.webp`} alt="" /></span>;
}
const Head = ({ title, line, children }: { title: string; line?: string; children?: React.ReactNode }) => (
  <div className={styles.head}><div><h1>{title}</h1>{line && <p>{line}</p>}</div>{children}</div>
);
const bandLabel = (c: Child) => t(H, 'فئة', c.age_band === '6-8' ? 0 : 1);

function lastSeen(c: Child) {
  if (!c.lastAt) return null;
  const d = daysAgo(c.lastAt);
  return d < 2 ? t(H, 'آخر نشاط', d) : t(H, 'آخر نشاط', 2).replace('{n}', ar(d));
}
const badgeCount = (n: number) => (n < 3 ? t(H, 'الشارات', n) : t(H, 'الشارات (على النمط)').replace('{n}', ar(n)));

function Progress({ child }: { child: Child }) {
  const done = LEVEL_LESSONS.filter((id) => child.completed.has(id)).length;
  return (
    <>
      <div className={styles.row}>
        <b>{t(H, 'مستوى')}</b>
        <span>{t(H, 'عدد الدروس').replace('{n}', ar(done)).replace('{total}', ar(LEVEL_LESSONS.length))}</span>
      </div>
      <div className={styles.bar} role="progressbar" aria-valuemin={0} aria-valuemax={LEVEL_LESSONS.length} aria-valuenow={done} aria-label={t(H, 'مستوى')}>
        <span style={{ inlineSize: `${(done / LEVEL_LESSONS.length) * 100}%` }} />
      </div>
    </>
  );
}

export function Home({ family, go }: Props) {
  const router = useRouter();
  return (
    <>
      <Head title={t(H, 'عنوان')} line={t(H, 'سطر')}>
        <button type="button" className={styles.primary} onClick={() => router.push('/signup?add=1')}><Svg d="M12 5v14M5 12h14" />{t(H, 'إضافة')}</button>
      </Head>
      <div className={styles.cards}>
        {family.children.map((c) => {
          const unit = currentUnit(c);
          return (
            <article key={c.id} className={styles.card}>
              <div className={styles.kidHead}>
                <Avatar id={c.avatar_id} />
                <div>
                  <h2>{c.display_name}</h2>
                  <span className={styles.chip}>{bandLabel(c)}</span>{' '}
                  {c.pin_type && <span className={`${styles.chip} ${styles.chipGray}`}>{t(H, 'رمز', c.pin_type === 'pictures' ? 0 : 1)}</span>}
                </div>
              </div>
              <Progress child={c} />
              <p className={styles.muted}>{t(H, 'الوحدة الحالية').replace('{u}', ar(unit.unit)).replace('{name}', unit.sign)}</p>
              <div className={styles.stats}>
                <span className={styles.statGold}><Svg d={ICON.star} />{badgeCount(badgesOf(c).length)}</span>
                {lastSeen(c) && <span className={styles.statGray}><Svg d={ICON.clock} />{lastSeen(c)}</span>}
              </div>
              <button type="button" className={styles.outline} onClick={() => go('child', c.id)}>{t(H, 'زر البطاقة')}</button>
            </article>
          );
        })}
      </div>
      {/* TODO(content): the weekly off-screen activity is not in the scripts doc yet */}
      <article className={styles.card}><p className={styles.muted}>TODO(content)</p></article>
    </>
  );
}

function Crumbs({ child, go, last }: { child: Child; go: Props['go']; last?: string }) {
  return (
    <nav className={styles.crumbs} aria-label={t(H, 'عنوان')}>
      <button type="button" onClick={() => go('home')}>{t(H, 'عنوان')}</button>
      <span aria-hidden="true">/</span>
      {last ? <><button type="button" onClick={() => go('child', child.id)}>{child.display_name}</button><span aria-hidden="true">/</span><span>{last}</span></> : <span>{child.display_name}</span>}
    </nav>
  );
}

export function ChildSettings({ family, reload, go, child }: Props & { child: Child }) {
  const router = useRouter();
  const { act, alert } = useAction(reload);
  const [certName, setCertName] = useState<string | null>(null);
  const [pinType, setPinType] = useState<'pictures' | 'digits'>(child.pin_type ?? 'pictures');
  const [dialog, setDialog] = useState<'pin' | 'delete' | 'transfer' | null>(null);
  const locked = child.pin_locked_until && new Date(child.pin_locked_until).getTime() > Date.now();

  useEffect(() => {
    let alive = true;
    setCertName(null); setPinType(child.pin_type ?? 'pictures');
    void getSupabase().then((sb) => sb.rpc('get_certificate_name', { p_child: child.id })).then(({ data }) => { if (alive && typeof data === 'string') setCertName(data); });
    return () => { alive = false; };
  }, [child.id, child.pin_type]);

  return (
    <>
      <Crumbs child={child} go={go} />
      {locked && (
        <div className={`${styles.card} ${styles.locked}`}>
          <div className={styles.row}>
            <b>{t('M-Parents-3-Locked', 'تنبيه (الاسم يتغيّر)').replace('لولو', () => child.display_name)}</b>
            <button type="button" className={styles.primary} onClick={() => act((sb) => sb.rpc('reset_child_pin', { p_child: child.id, p_pin_type: null, p_pin: null }))}>{t('M-Parents-3-Locked', 'زر')}</button>
          </div>
        </div>
      )}
      <div className={styles.split}>
        <section className={`${styles.card} ${styles.profile}`}>
          <Avatar id={child.avatar_id} />
          <h2>{child.display_name}</h2>
          <span className={styles.chip}>{bandLabel(child)}</span>
          <KeyValue rows={[
            ...(certName ? [[t(C, 'على الشهادة'), certName] as [string, string]] : []),
            [t(C, 'العمر'), uiText('Signup-3-Child', 'خيارات العمر (على نمط اللوحة، تحتاج تأكيدًا)', child.age_years - 6)],
            [t(C, 'الصف'), child.grade <= 6 ? uiText('Signup-3-Child', 'خيارات الصف (على نمط اللوحة، تحتاج تأكيدًا)', child.grade - 1) : ar(child.grade)],
            ...(child.school ? [[t(C, 'المدرسة'), child.school] as [string, string]] : []),
          ]} />
          <button type="button" className={`${styles.outline} ${styles.certLink}`} onClick={() => go('certificates', child.id)}>{t(K, 'عنوان')}</button>
          {guestHasProgress() && <button type="button" className={styles.outline} onClick={() => setDialog('transfer')}>{t('D-Transfer', 'زر يفتح النافذة (من إعدادات الطفل، لم يُرسم)')}</button>}
          <p className={styles.noteBox}><span><Svg d={ICON.eyeOff} size={20} /></span>{t(C, 'ملاحظة')}</p>
        </section>
        <section className={`${styles.card} ${styles.settings}`}>
          <h2>{t(C, 'عنوان القسم')}</h2>
          <div className={styles.switch}>
            <span><b>{t(C, 'طريقة الرمز')}</b><small>{t(C, 'طريقة الرمز سطر')}</small></span>
            <span className={styles.segment}>
              {(['pictures', 'digits'] as const).map((k, i) => <button key={k} type="button" aria-pressed={pinType === k} onClick={() => setPinType(k)}>{t(C, 'نوع الرمز', i)}</button>)}
            </span>
          </div>
          <div className={styles.switch}>
            <span><b>{t(C, 'تغيير الرمز')}</b><small>{t(C, 'تغيير الرمز سطر')}</small></span>
            <button type="button" className={styles.outline} onClick={() => setDialog('pin')}>{t(C, 'زر الرمز')}</button>
          </div>
          <label className={styles.switch}>
            <span><b>{t(C, 'التحقق')}</b><small>{t(C, 'التحقق سطر')}</small></span>
            <Toggle value={child.cert_name_on_verify} onChange={(v) => act((sb) => sb.from('child_profiles').update({ cert_name_on_verify: v }).eq('id', child.id))} />
          </label>
          <div className={`${styles.switch} ${styles.dangerRow}`}>
            <span><b>{t(C, 'حذف')}</b><small>{t(C, 'حذف سطر')}</small></span>
            <button type="button" className={styles.danger} onClick={() => setDialog('delete')}>{t(C, 'حذف زر')}</button>
          </div>
          {alert}
        </section>
      </div>
      <HomeworkList child={child} onOpen={(lesson) => router.push(`/parents?view=together&child=${child.id}&lesson=${lesson}`)} />
      {dialog === 'pin' && <PinDialog child={{ id: child.id, name: child.display_name }} type={pinType} onClose={() => setDialog(null)} onSaved={() => { setDialog(null); void reload(); }} />}
      {dialog === 'transfer' && <TransferSheet kids={family.children.map((k) => ({ id: k.id, name: k.display_name, avatar: k.avatar_id }))} defaultId={child.id} onClose={() => { setDialog(null); void reload(); }} />}
      {dialog === 'delete' && (
        <PasswordConfirm danger line={t('D-DeleteChild', 'سطر')} submit={t('D-DeleteChild', 'زر')} email={family.email} title={t('D-DeleteChild', 'عنوان (الاسم يتغيّر)').replace('لولو', () => child.display_name)}
          onClose={() => setDialog(null)}
          run={async () => {
            const sb = await getSupabase();
            const { error } = await sb.rpc('delete_child', { p_child: child.id });
            if (error) throw error;
            try { localStorage.removeItem(`tasawy.child.${child.id}.progress`); } catch { /* ignore */ }
            setDialog(null); go('home'); await reload();
          }} />
      )}
    </>
  );
}

export function Certificates({ go, reload, child }: Props & { child: Child }) {
  const { act, alert } = useAction(reload);
  const [certName, setCertName] = useState('');
  useEffect(() => {
    let alive = true;
    setCertName('');
    void getSupabase().then((sb) => sb.rpc('get_certificate_name', { p_child: child.id })).then(({ data }) => { if (alive && typeof data === 'string') setCertName(data); });
    return () => { alive = false; };
  }, [child.id]);
  const earned = new Set(badgesOf(child).map((u) => u.id));
  // every lesson done: ask the server for the certificate (it checks again and issues it once)
  const complete = LEVEL_LESSONS.every((id) => child.completed.has(id));
  const [cert, setCert] = useState<IssuedCertificate | 'failed' | null>(null);
  useEffect(() => {
    let alive = true;
    setCert(null);
    if (!complete) return;
    void (async () => {
      try {
        const sb = await getSupabase();
        const { data, error } = await sb.rpc('issue_certificate', { p_child: child.id, p_level: 1 });
        if (error) throw error;
        const d = data as { id: string; name: string; issued_at: string };
        if (alive) setCert({ id: d.id, name: d.name, issuedAt: d.issued_at });
      } catch { if (alive) setCert('failed'); }
    })();
    return () => { alive = false; };
  }, [child.id, complete]);
  return (
    <>
      <Crumbs child={child} go={go} last={t(K, 'عنوان')} />
      <h1 className={styles.srOnly}>{t(K, 'عنوان')}</h1>
      {cert && cert !== 'failed' ? (
        <CertificateCard cert={cert} child={child} name={certName} onShowName={(v) => act((sb) => sb.from('child_profiles').update({ cert_name_on_verify: v }).eq('id', child.id))} />
      ) : (
        <section className={styles.card}>
          <Progress child={child} />
          <h2>{t(K, 'الشارات')}</h2>
          <div className={styles.badges}>
            {UNITS.map((u) => (
              <figure key={u.id} data-earned={earned.has(u.id)}>
                <img src={u.badge.image.src} alt={u.badge.image.alt} style={earned.has(u.id) ? undefined : { filter: 'grayscale(1)', opacity: 0.45 }} />
                <figcaption>{u.badge.name}</figcaption>
              </figure>
            ))}
          </div>
          <p className={styles.muted}>{t(K, 'المستوى الثاني')}</p>
        </section>
      )}
      {cert === 'failed' && <p role="alert" className={styles.error}>TODO(content)</p>}
      {alert}
      <div className={styles.how}>
        <span><Svg d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-5" size={22} /></span>
        <p><b>{t(K, 'كيف')}</b> {t(K, 'كيف سطر')}</p>
      </div>
    </>
  );
}

/** The issued certificate with the parent's own print, save and share actions (board Parents-5). Kids get none. */
function CertificateCard({ cert, child, name, onShowName }: { cert: IssuedCertificate; child: Child; name: string; onShowName: (v: boolean) => unknown }) {
  const [copied, setCopied] = useState(false);
  const link = () => `${window.location.origin}/verify/${cert.id}`;
  const copy = async () => { try { await navigator.clipboard.writeText(link()); setCopied(true); } catch { setCopied(false); } };
  const share = async () => {
    // the device's own share sheet; without one, the link is copied
    if (typeof navigator.share === 'function') await navigator.share({ url: link() }).catch(() => {});
    else await copy();
  };
  return (
    <div className={styles.split}>
      <section className={`${styles.card} ${styles.certMain}`}>
        <div className={styles.levels}>
          <span className={styles.levelOn}><Svg d={ICON.check} size={16} stroke={2.4} />{t(K, 'مستوى')}</span>
          <span><Svg d={ICON.lock} size={16} stroke={2.4} />{t(K, 'المستوى الثاني')}</span>
        </div>
        <IssuedCertificatePreview level={1} issued={cert} />
        <p className={styles.certMeta}>
          <span>{uiText('Cert-B', 'رقم')} <bdi dir="ltr">{cert.id}</bdi></span>
          <span>{t(K, 'صدرت')} <b>{certificateDate(cert.issuedAt)}</b></span>
        </p>
      </section>
      <section className={`${styles.card} ${styles.certSide}`}>
        <span className={styles.goldRing}><Avatar id={child.avatar_id} /></span>
        <h2>{t(K, 'فرحة')}</h2>
        <p className={styles.muted}>{t(K, 'فرحة سطر')}</p>
        <div className={styles.certButtons}>
          <PrintIssuedButtons level={1} issued={cert} buttons={[{ label: t(K, 'طباعة'), className: `${styles.primary} ${styles.wide}` }, { label: t(K, 'PDF'), className: styles.outline }]} />
          <button type="button" className={styles.outline} onClick={share}><Svg d={ICON.share} />{t(K, 'مشاركة')}</button>
          <button type="button" className={`${styles.outline} ${styles.wide}`} onClick={copy}><Svg d={ICON.link} />{copied ? `✓ ${t(K, 'رابط')}` : t(K, 'رابط')}</button>
        </div>
        <p className={styles.muted}>{t(K, 'مشاركة سطر')}</p>
        <div className={styles.certName}><small>{t(K, 'الاسم')}</small><b>{name}</b></div>
        <label className={styles.switch}>
          <span><b>{t(K, 'إظهار')}</b></span>
          <Toggle value={child.cert_name_on_verify} onChange={onShowName} />
        </label>
      </section>
    </div>
  );
}

/** «سجلّ الموافقة» as on board Parents-4: what was agreed, which version, when, and the WhatsApp opt-in. */
function consentRows(family: Family): [string, React.ReactNode][] {
  const main = family.consents.find((c) => c.type === 'guardian_18') ?? family.consents[0];
  const rows: [string, React.ReactNode][] = [];
  if (main) {
    rows.push([t(P, 'عمود', 0), t(P, 'نوع', 0)]);
    rows.push([t(P, 'عمود', 1), `${t(P, 'نوع', 1)} ${arDigits(main.version)}`]);
    rows.push([t(P, 'عمود', 2), arDate(main.at)]);
  }
  if (family.settings.whatsapp_opt_in) rows.push([t(P, 'نوع', 2), t(P, 'قيمة')]);
  return rows;
}

export function Privacy({ family }: Props) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const list = (where: string) => {
    const out: string[] = [];
    for (let i = 0; ; i++) { try { out.push(t(P, where, i)); } catch { return out; } }
  };
  const [exporting, setExporting] = useState(false);
  // the database gives the file only after a password sign-in in the last 5 minutes
  const download = async () => {
    const sb = await getSupabase();
    const { data, error } = await sb.rpc('export_family');
    if (error) throw error;
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url; a.download = 'tasawy-family.json'; document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setExporting(false);
  };
  return (
    <>
      <Head title={t(P, 'عنوان')} line={t(P, 'سطر')} />
      <div className={styles.three}>
        <section className={styles.card}><h2>{t(P, 'عنك')}</h2><ul className={styles.list}>{list('عنك بند').map((x) => <li key={x}><span className={styles.yes}><Svg d={ICON.check} size={15} stroke={3} /></span>{x}</li>)}</ul><p className={styles.muted}>{t(P, 'عنك ملاحظة')}</p></section>
        <section className={styles.card}><h2>{t(P, 'طفل')}</h2><ul className={styles.list}>{list('طفل بند').map((x) => <li key={x}><span className={styles.yes}><Svg d={ICON.check} size={15} stroke={3} /></span>{x}</li>)}</ul></section>
        <section className={styles.card}><h2>{t(P, 'لا نجمع')}</h2><ul className={styles.list}>{list('لا نجمع بند').map((x) => <li key={x}><span className={styles.no}><Svg d={ICON.cross} size={14} stroke={3} /></span>{x}</li>)}</ul></section>
      </div>
      <div className={styles.two}>
        <section className={styles.card}>
          <h2>{t(P, 'سجل')}</h2>
          <p className={styles.muted}>{t(P, 'سجل سطر')}</p>
          <KeyValue rows={consentRows(family)} />
        </section>
        <section className={`${styles.card} ${styles.divided}`}>
          <h2>{t(P, 'تحكم')}</h2>
          <div className={styles.switch}><span><b>{t(P, 'تنزيل')}</b><small>{t(P, 'تنزيل سطر')}</small></span><button type="button" className={styles.outline} onClick={() => setExporting(true)}>{t(P, 'تنزيل زر')}</button></div>
          <div className={`${styles.switch} ${styles.dangerRow}`}><span><b>{t(P, 'حذف')}</b><small>{t(P, 'حذف سطر')}</small></span><button type="button" className={styles.danger} onClick={() => setConfirming(true)}>{t(P, 'حذف زر')}</button></div>
        </section>
      </div>
      {exporting && <PasswordConfirm title={t(P, 'تنزيل')} line={t(P, 'تنزيل سطر')} submit={t(P, 'تنزيل زر')} email={family.email} run={download} onClose={() => setExporting(false)} />}
      {confirming && (
        <PasswordConfirm danger line={t('D-DeleteAccount', 'سطر')} submit={t('D-DeleteAccount', 'زر')} email={family.email} title={t('D-DeleteAccount', 'عنوان')} onClose={() => setConfirming(false)}
          run={async () => {
            const sb = await getSupabase();
            const { error } = await sb.rpc('delete_my_account');
            if (error) throw error;
            await forgetDevice(family);
            router.replace('/map/1');
          }} />
      )}
    </>
  );
}

/** After leaving the account: no session, no trusted-device id, no child copies on this device. */
async function forgetDevice(family: Family, sent: (string | null)[] = family.children.map((c) => c.id)) {
  setActiveChild(null); closeGate();
  const sb = await getSupabase();
  await sb.auth.signOut({ scope: 'local' }).catch(() => {});
  try {
    localStorage.removeItem('tasawy.device');
    for (const c of family.children) if (sent.includes(c.id)) localStorage.removeItem(`tasawy.child.${c.id}.progress`);
    keepSession(true);
  } catch { /* storage blocked */ }
}

export function Activities({ family, reload }: Props) {
  const { act, alert } = useAction(reload);
  const [filter, setFilter] = useState(0);
  const toggle = (unit: string) => act((sb) => (family.tried.has(unit)
    ? sb.from('offscreen_tries').delete().eq('unit_id', unit).in('profile_id', family.children.map((c) => c.id))
    : sb.from('offscreen_tries').upsert(family.children.map((c) => ({ profile_id: c.id, unit_id: unit })), { onConflict: 'profile_id,unit_id', ignoreDuplicates: true })));
  return (
    <>
      <Head title={t(O, 'عنوان')} line={t(O, 'سطر')}>
        <span className={styles.filter} role="group" aria-label={t(O, 'فلتر')}>
          <span>{t(O, 'فلتر', 0)}</span>
          {[0, 1, 2, 3, 4].map((n) => <button key={n} type="button" aria-pressed={filter === n} onClick={() => setFilter(n)}>{n === 0 ? t(O, 'فلتر', 1) : ar(n)}</button>)}
        </span>
      </Head>
      {/* TODO(content): the activity texts are not in the scripts doc yet (CLAUDE.md §2) */}
      <article className={styles.weekly}>
        <div><span className={styles.weeklyChip}>{t(O, 'مقترح')}</span><p className={styles.muted}>TODO(content)</p></div>
        <div className={styles.weeklySide}><img src={UNITS[UNITS.length - 1]!.badge.image.src} alt="" /></div>
      </article>
      <div className={styles.two}>
        {UNITS.filter((u) => filter === 0 || u.unit === filter).map((u) => (
          <article key={u.id} className={`${styles.card} ${styles.activity}`}>
            <div className={styles.kidHead}>
              <img className={styles.activityBadge} src={u.badge.image.src} alt="" />
              <div>
                <span className={styles.chip} style={{ background: u.badge.tint, color: u.badge.color }}>{t(O, 'بطاقة').replace('{n}', ar(u.unit))}</span>
                <p className={styles.muted}>TODO(content)</p>
              </div>
            </div>
            <div className={styles.activityFoot}>
              <button type="button" className={styles.tried} aria-pressed={family.tried.has(u.id)} onClick={() => toggle(u.id)}>
                {family.tried.has(u.id) ? <><Svg d={ICON.check} size={14} stroke={3} />{t(O, 'زر بعد')}</> : t(O, 'زر')}
              </button>
            </div>
          </article>
        ))}
      </div>
      {alert}
    </>
  );
}

export function Account({ family, reload }: Props) {
  const router = useRouter();
  const { act, alert } = useAction(reload);
  const [sent, setSent] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [removing, setRemoving] = useState<string | null>(null);
  const set = (patch: Partial<Family['settings']>) => act(async (sb) => {
    const { data } = await sb.auth.getUser();
    return sb.from('parent_settings').update(patch).eq('parent_id', data.user?.id ?? '');
  });
  const sendReset = async () => {
    try { const sb = await getSupabase(); await sb.auth.resetPasswordForEmail(family.email, { redirectTo: `${window.location.origin}/login/reset` }); } catch { /* same answer */ }
    setSent(true);
  };
  /** Leaves the account on this device only. A child's copy that could not be sent to the server is kept. */
  const signOutHere = async () => {
    const sent = await Promise.all(family.children.map(async (c) => ((await syncChild(c.id)) ? c.id : null)));
    const id = getDeviceId();
    if (id && family.devices.some((d) => d.id === id)) {
      try { const sb = await getSupabase(); await sb.rpc('revoke_device', { p_device: id }); } catch { /* signing out still happens */ }
    }
    await forgetDevice(family, sent);
    router.replace('/login');
  };
  return (
    <>
      <Head title={t(A, 'عنوان')} line={t(A, 'سطر الصفحة')} />
      <div className={styles.two}>
        <div className={styles.column}>
          <section className={styles.card}>
            <Title icon="user">{t(A, 'قسم بيانات')}</Title>
            <KeyValue rows={[
              [t(A, 'حقل', 0), family.fullName], [t(A, 'حقل', 1), <bdi key="e" dir="ltr">{family.email}</bdi>], [t(A, 'حقل', 2), family.country],
              ...(family.city ? [[t(A, 'حقل', 3), family.city] as [string, string]] : []),
              [t(A, 'حقل', 4), <span key="p" className={styles.pw}><span aria-hidden="true">••••••••</span><button type="button" onClick={sendReset}>{t(A, 'تغيير')}</button></span>],
            ]} />
            {sent && <p className={styles.muted} role="status">{uiText('A-Forgot-Sent', 'سطر')}</p>}
          </section>
          <section className={styles.card}>
            <Title icon="lock">{t(A, 'أمان')}</Title>
            <div className={styles.switch}>
              <span><b>{t(A, 'أجهزة')}</b></span>
              <button type="button" className={styles.danger} onClick={() => setSigningOut(true)}>{t(A, 'خروج')}</button>
            </div>
            {family.devices.map((d) => (
              <div key={d.id} className={styles.switch}>
                <span>
                  <b>{t(A, 'نوع الجهاز', d.label === 'mobile' ? 0 : d.label === 'desktop' ? 1 : 2)}{d.id === getDeviceId() && ` · ${t(A, 'هذا الجهاز')}`}</b>
                  <small>{t(A, 'آخر استخدام')} {arDate(d.last_seen_at)}</small>
                </span>
                <button type="button" className={styles.outline} onClick={() => setRemoving(d.id)}>{t(A, 'إزالة')}</button>
              </div>
            ))}
            {!family.devices.some((d) => d.id === getDeviceId()) && (
              <button type="button" className={styles.outline} onClick={() => void act(async (sb) => {
                await ensureTrustedDevice(sb);
                keepSession(true);
                return { error: null };
              })}>{t(A, 'جهاز العائلة')}</button>
            )}
            <button type="button" className={styles.outline} onClick={signOutHere}>{t(A, 'خروج من هذا الجهاز')}</button>
          </section>
        </div>
        <div className={styles.column}>
          <section className={`${styles.card} ${styles.divided}`}>
            <Title icon="mail">{t(A, 'تواصل')}</Title>
            <label className={styles.switch}><span><b>{t(A, 'أسبوعي')}</b><small>{t(A, 'أسبوعي سطر')}</small></span><Toggle value={family.settings.weekly_email} onChange={(v) => set({ weekly_email: v })} /></label>
            <label className={styles.switch}><span><b>{t(A, 'مستوى')}</b><small>{t(A, 'مستوى سطر')}</small></span><Toggle value={family.settings.level_notice} onChange={(v) => set({ level_notice: v })} /></label>
            {family.settings.whatsapp_opt_in && <div className={styles.switch}><span><b>{t(A, 'واتساب')}</b><small>{t(A, 'واتساب سطر')}</small></span></div>}
          </section>
          <section className={styles.card}>
            <Title icon="clock">{t(A, 'وقت')}</Title>
            <div className={styles.stack}>
              <span><b>{t(A, 'استراحة')}</b><small>{t(A, 'استراحة سطر')}</small></span>
              <BreakChoice value={family.settings.break_reminder} onChange={(v) => set({ break_reminder: v })} />
            </div>
            {alert}
          </section>
          <InstallCard />
          <section className={styles.card}>
            <Title icon="install">{t(A, 'عنوان البطاقة')}</Title>
            <p className={styles.muted}>{t(A, 'سطر البطاقة')}</p>
          </section>
        </div>
      </div>
      {removing && (
        <Dialog title={t(A, 'تأكيد الإزالة')} onClose={() => setRemoving(null)}>
          <p>{t(A, 'تأكيد الإزالة سطر')}</p>
          <button type="button" className={sheet.primary} onClick={() => { const id = removing; setRemoving(null); void act((sb) => sb.rpc('revoke_device', { p_device: id })); }}>{t(A, 'إزالة')}</button>
          <button type="button" className={sheet.secondary} autoFocus onClick={() => setRemoving(null)}>{t('D-SignOutAll', 'زر ثانوي')}</button>
        </Dialog>
      )}
      {signingOut && (
        <Dialog icon="leave" title={t('D-SignOutAll', 'عنوان')} onClose={() => setSigningOut(false)}>
          <p>{t('D-SignOutAll', 'سطر')}</p>
          <button type="button" className={sheet.primary} onClick={async () => {
            try {
              const sb = await getSupabase();
              const { error } = await sb.rpc('revoke_all_devices');
              if (error) throw error;
              await sb.auth.signOut({ scope: 'global' });
              await forgetDevice(family);
              router.replace('/login');
            } catch { setSigningOut(false); }
          }}>{t('D-SignOutAll', 'زر')}</button>
          <button type="button" className={sheet.secondary} autoFocus onClick={() => setSigningOut(false)}>{t('D-SignOutAll', 'زر ثانوي')}</button>
        </Dialog>
      )}
    </>
  );
}
