'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { uiText } from '@/lib/ui-texts';
import { TransferSheet, type TransferKid } from '@/components/Sync/TransferSheet';
import { guestHasProgress } from '@/lib/sync';
import { getSupabase, keepSession, sessionIsTemporary } from '@/lib/supabase';
import { ensureTrustedDevice } from '@/lib/device';
import { AGES, ALL_AVATARS, AVATARS, GRADES, PIN_PICTURES, POLICY_VERSION, TODO_CONTENT, type PinPictureId } from './data';
import styles from './Signup.module.css';

/**
 * Sign-up in 4 steps (boards Signup-1..4, phone M-Signup-1..4). The account is created with Supabase Auth; every
 * other write goes through the database functions of supabase/migrations (consents, child with a hashed PIN).
 * Nothing is logged and nothing the parent types is kept anywhere but in memory until it is saved.
 * Error and e-mail-sent texts are not written yet (the founder will send those boards): they show TODO(content).
 */
const B1 = 'Signup-1-Account';
const B2 = 'Signup-2-Consent';
const B3 = 'Signup-3-Child';
const B4 = 'Signup-4-PIN';
const BE = 'M-Signup-1-Errors';
const BA = 'A-Signin';
const AR_DIGITS = ['١', '٢', '٣', '٤'];
const t = (b: string, w: string, i = 0) => uiText(b, w, i);

type Step = 1 | 2 | 3 | 4;
type School = { id: string; name: string; city: string | null };

function Icon({ d, size = 16, stroke = 3 }: { d: string; size?: number; stroke?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}
const CHECK = 'M5 12.5l4.5 4.5L19 7.5';
const CROSS = 'M6 6l12 12M18 6L6 18';
const SHIELD = 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-5';
const LOCK = 'M5 11h14v10H5zM8 11V8a4 4 0 018 0v3';

/** «أمان أطفالك أولًا» (board Signup-2): beside the form on desktop, under the lead line on the phone. */
function SafetyCard({ className, items, phone }: { className: string; items: string[]; phone?: boolean }) {
  return (
    <aside className={className} data-step="2">
      <span className={phone ? styles.shieldSmall : styles.shield} aria-hidden="true"><Icon d={SHIELD} size={phone ? 24 : 52} stroke={2.2} /></span>
      <h2>{t(B2, 'عنوان اللوحة الجانبية')}</h2>
      <ul className={styles.safeList}>
        {items.map((x) => <li key={x}><span className={styles.tick}><Icon d={CHECK} size={14} /></span>{x}</li>)}
      </ul>
    </aside>
  );
}

function Field({ label, optional, hint, error, children }: { label: string; optional?: boolean; hint?: string; error?: string; children: React.ReactNode }) {
  return (
    <label className={styles.field}>
      <span className={styles.label}>
        {label} {optional && <span className={styles.optional}>{t(B1, 'كلمة اختياري')}</span>}
      </span>
      {children}
      {error ? (
        <span className={styles.fieldError} role="alert">
          <Icon d="M12 8v5M12 16.5v.01" size={16} stroke={2.6} />
          {error}
        </span>
      ) : (
        hint && <span className={styles.hint}>{hint}</span>
      )}
    </label>
  );
}

function Stepper({ step }: { step: Step }) {
  return (
    <ol className={styles.stepper} aria-label={t(B1, 'اسم الخطوة', step - 1)}>
      {[0, 1, 2, 3].map((i) => (
        <li key={i} style={{ display: 'contents' }}>
          {i > 0 && <span className={styles.stepLine} aria-hidden="true" />}
          <span className={styles.stepItem} aria-current={step === i + 1 ? 'step' : undefined} data-done={step > i + 1}>
            <span className={styles.stepDot}>{step > i + 1 ? <Icon d={CHECK} size={16} /> : AR_DIGITS[i]}</span>
            <span className={styles.stepLabel}>{t(B1, 'اسم الخطوة', i)}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}

function Avatar({ id, size }: { id: string; size: number }) {
  const bg = ALL_AVATARS.find((a) => a.id === id)?.bg ?? '#EDE6F9';
  return (
    <span className={styles.avatarDisc} style={{ inlineSize: size, blockSize: size, background: bg }}>
      <img src={`/art/avatars/${id}.webp`} alt="" />
    </span>
  );
}

export function SignupFlow() {
  const router = useRouter();
  const [step, setStep] = useState<Step>(1);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState(false); // an error happened; its text is TODO(content)
  const [awaitingEmail, setAwaitingEmail] = useState(false);
  const [ready, setReady] = useState(false);

  // step 1
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [password2, setPassword2] = useState('');
  const [country, setCountry] = useState('');
  const [attempted, setAttempted] = useState(false);
  const [emailTaken, setEmailTaken] = useState(false);
  const [city, setCity] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [dialPick, setDialPick] = useState<string | null>(null); // null: follows the chosen country
  const [waOptIn, setWaOptIn] = useState(false);
  // step 2
  const [c18, setC18] = useState(false);
  const [cPrivacy, setCPrivacy] = useState(false);
  const [cCert, setCCert] = useState(false);
  // step 3
  const [childName, setChildName] = useState('');
  const [age, setAge] = useState<number | null>(null);
  const [grade, setGrade] = useState<number | null>(null);
  const [schoolQuery, setSchoolQuery] = useState('');
  const [school, setSchool] = useState<School | null>(null);
  const [schoolOptions, setSchoolOptions] = useState<School[]>([]);
  const [schoolOpen, setSchoolOpen] = useState(false);
  const [diffCert, setDiffCert] = useState(false);
  const [certName, setCertName] = useState('');
  const [avatarSet, setAvatarSet] = useState<'young' | 'older'>('young');
  const [avatar, setAvatar] = useState<string>(AVATARS.young[0].id);
  // step 4
  const [pinType, setPinType] = useState<'pictures' | 'digits'>('pictures');
  const [pics, setPics] = useState<PinPictureId[]>([]);
  const [digits, setDigits] = useState('');
  const accountCountry = useRef('');
  const addingRef = useRef(false);
  const [transfer, setTransfer] = useState<TransferKid[] | null>(null); // guest progress found on this device

  /* ---- resume: a parent who confirmed the e-mail (or reloaded) continues where the account stopped ---- */
  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const sb = await getSupabase();
        const { data: sess } = await sb.auth.getSession();
        if (!sess.session) return;
        const user = sess.session.user;
        let { data: parent } = await sb.from('parents').select('id, country').eq('id', user.id).maybeSingle();
        if (!parent) {
          const m = (user.user_metadata ?? {}) as Record<string, string>;
          if (!m.full_name || !m.country) return;
          const { error } = await sb.rpc('create_family_account', { p_full_name: m.full_name, p_country: m.country, p_city: m.city ?? null, p_whatsapp: null, p_whatsapp_opt_in: false });
          if (error) return;
          parent = { id: user.id, country: m.country };
        }
        accountCountry.current = parent.country;
        const { data: fam } = await sb.from('families').select('consent_at').maybeSingle();
        const { count } = await sb.from('child_profiles').select('id', { count: 'exact', head: true });
        if (!alive) return;
        // «إضافة طفل» from the parents' area (/signup?add=1) goes straight to step 3
        const adding = new URLSearchParams(window.location.search).get('add') === '1';
        addingRef.current = adding;
        if ((count ?? 0) > 0 && !adding) router.replace('/parents');
        else setStep(fam?.consent_at ? 3 : 2);
      } catch {
        /* not configured or offline: the form simply starts at step 1 */
      } finally {
        if (alive) setReady(true);
      }
    })();
    return () => { alive = false; };
  }, [router]);

  /* ---- school suggestions: approved schools of the parent's country, matched as the parent types ---- */
  useEffect(() => {
    const q = schoolQuery.trim();
    if (!schoolOpen || q.length < 2) { setSchoolOptions([]); return; }
    let alive = true;
    const timer = setTimeout(async () => {
      try {
        const sb = await getSupabase();
        const like = q.replace(/[\\%_]/g, (c) => `\\${c}`);
        const { data } = await sb.from('schools').select('id, name, city').eq('country', accountCountry.current).ilike('name', `%${like}%`).limit(6);
        if (alive) setSchoolOptions((data as School[]) ?? []);
      } catch { if (alive) setSchoolOptions([]); }
    }, 250);
    return () => { alive = false; clearTimeout(timer); };
  }, [schoolQuery, schoolOpen]);

  const next = useCallback((s: Step) => { setProblem(false); setStep(s); if (typeof window !== 'undefined') window.scrollTo({ top: 0 }); }, []);

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const pwOk = password.length >= 8 && /[0-9٠-٩]/.test(password);
  const countries = texts_options(B1, 'خيار البلد');
  const dialCodes = texts_options(B1, 'كود البلد'); // same order as the countries
  const dial = dialPick ?? dialCodes[Math.max(0, countries.indexOf(country))]!;
  // the number as saved: country code + local number (Arabic digits accepted, the leading zero dropped)
  const localNumber = whatsapp.replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x660)).replace(/[\s()-]/g, '').replace(/^0+/, '');
  const fullWhatsapp = `${dial} ${localNumber}`;
  const waOk = !waOptIn || /^[0-9]{6,14}$/.test(localNumber);
  const pw2Ok = password2 === password;
  const errName = attempted && fullName.trim().length < 2 ? t(BE, 'خطأ الاسم') : undefined;
  const errEmail = emailTaken ? t(BE, 'خطأ البريد (مسجّل من قبل)') : attempted && !emailOk ? t(BE, 'خطأ البريد (غير صحيح، لم يُرسم)') : undefined;
  const errPw = attempted && !pwOk ? t(BE, 'خطأ كلمة المرور') : undefined;
  const errPw2 = attempted && pwOk && !pw2Ok ? t('A-Reset-Error', 'رسالة خطأ') : undefined;
  const errCountry = attempted && !country ? t(BE, 'خطأ البلد') : undefined;
  const errWa = attempted && !waOk ? t(BE, 'خطأ واتساب') : undefined;
  const step1Ok = fullName.trim().length >= 2 && emailOk && pwOk && pw2Ok && !!country && waOk;
  const step2Ok = c18 && cPrivacy && cCert;
  const step3Ok = childName.trim().length >= 1 && age !== null && grade !== null && (!diffCert || certName.trim().length >= 2);
  const pinOk = pinType === 'pictures' ? pics.length === 3 : digits.length === 4;

  async function submitStep1() {
    if (busy) return;
    setAttempted(true); setEmailTaken(false);
    if (!step1Ok) {
      requestAnimationFrame(() => (document.querySelector('[aria-invalid="true"]') as HTMLElement | null)?.focus());
      return;
    }
    setBusy(true); setProblem(false);
    try {
      const sb = await getSupabase();
      keepSession(true); // a new family signs up on its own device (step 4 registers it)
      const { data, error } = await sb.auth.signUp({
        email: email.trim(), password,
        options: { data: { full_name: fullName.trim(), country, city: city.trim() }, emailRedirectTo: `${window.location.origin}/signup` },
      });
      if (error) {
        if (/already|registered|exists/i.test(error.message)) { setEmailTaken(true); return; }
        throw error;
      }
      // E-mail confirmation on + address already used: Supabase answers with a user that has no identities.
      if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) { setEmailTaken(true); return; }
      if (!data.session) { setAwaitingEmail(true); return; } // e-mail confirmation is on: the link brings the parent back here
      const { error: e2 } = await sb.rpc('create_family_account', {
        p_full_name: fullName.trim(), p_country: country, p_city: city.trim() || null,
        p_whatsapp: waOptIn ? fullWhatsapp : null, p_whatsapp_opt_in: waOptIn,
      });
      if (e2) throw e2;
      accountCountry.current = country;
      next(2);
    } catch { setProblem(true); } finally { setBusy(false); }
  }

  async function submitStep2() {
    if (!step2Ok || busy) return;
    setBusy(true); setProblem(false);
    try {
      const sb = await getSupabase();
      const { error } = await sb.rpc('record_consents', { p_policy_version: POLICY_VERSION, p_guardian_18: c18, p_privacy: cPrivacy, p_certificate_name: cCert });
      if (error) throw error;
      next(3);
    } catch { setProblem(true); } finally { setBusy(false); }
  }

  async function pickNewSchool() {
    const name = schoolQuery.trim();
    setBusy(true); setProblem(false);
    try {
      const sb = await getSupabase();
      const { data, error } = await sb.rpc('suggest_school', { p_name: name, p_city: null, p_country: accountCountry.current });
      if (error) throw error;
      setSchool({ id: data as string, name, city: null });
      setSchoolQuery(name); setSchoolOpen(false);
    } catch { setProblem(true); } finally { setBusy(false); }
  }

  async function finish() {
    if (!pinOk || busy) return;
    setBusy(true); setProblem(false);
    try {
      const sb = await getSupabase();
      const { data: newId, error } = await sb.rpc('create_child', {
        p_display_name: childName.trim(), p_avatar_id: avatar, p_age_years: age, p_grade: grade, p_school_id: school?.id ?? null,
        p_cert_name: diffCert ? certName.trim() : null, p_pin_type: pinType, p_pin: pinType === 'pictures' ? pics.join('|') : digits,
      });
      if (error) throw error;
      // «إضافة طفل» from a device that is not the family's must not turn it into one.
      if (!sessionIsTemporary()) await ensureTrustedDevice(sb);
      // Progress saved on this device as a guest: offer to move it to the new child (the parent decides).
      if (guestHasProgress() && typeof newId === 'string') { setTransfer([{ id: newId, name: childName.trim(), avatar }]); setBusy(false); return; }
      router.push(addingRef.current ? '/parents' : '/who');
    } catch { setProblem(true); setBusy(false); }
  }

  const ageLabel = age === null ? '' : t(B3, 'خيارات العمر (على نمط اللوحة، تحتاج تأكيدًا)', AGES.indexOf(age as (typeof AGES)[number]));
  const gradeShort = grade === null ? '' : t(B3, 'خيارات الصف (على نمط اللوحة، تحتاج تأكيدًا)', grade - 1).split(' ')[0] ?? '';
  const name = childName.trim();
  const fill = (s: string) => s.replace('{name}', () => name).replace('{grade}', () => gradeShort).replace('{age}', () => ageLabel);
  const alert = problem && <p className={styles.alert} role="alert">{TODO_CONTENT}</p>;

  const pinNote = (className: string) => (
    <aside className={className} data-step="4">
      <Image className={styles.hero} src="/art/characters/sawi_celebrate.webp" alt="" width={250} height={250} />
      <div>
        <h2>{t(B4, 'عنوان اللوحة الجانبية')}</h2>
        <p>{fill(t(B4, 'سطر اللوحة الجانبية', pinType === 'pictures' ? 0 : 1))}</p>
      </div>
    </aside>
  );
  const avatarCard = (className: string) => (
    <aside className={className} data-step="3">
      <span className={styles.avatarBig}><Avatar id={avatar} size={128} /></span>
      <b className={styles.sideName}>{name}</b>
      {age !== null && grade !== null && <span className={styles.chip}>{fill(t(B3, 'ملخص الطفل'))}</span>}
      <div className={styles.pickerBox}>
        <span className={styles.pickerHead}>
          {t(B3, 'عنوان اختيار الأفاتار')}
          <span className={styles.segment}>
            {(['young', 'older'] as const).map((k, i) => (
              <button key={k} type="button" aria-pressed={avatarSet === k} onClick={() => { setAvatarSet(k); setAvatar(AVATARS[k][Math.max(0, AVATARS[avatarSet].findIndex((a) => a.id === avatar))]!.id); }}>
                {t(B3, 'تبويب الأفاتار', i)}
              </button>
            ))}
          </span>
        </span>
        <div className={styles.avatarGrid}>
          {AVATARS[avatarSet].map((a) => (
            <button key={a.id} type="button" className={styles.avatarBtn} aria-pressed={avatar === a.id} aria-label={a.id.replace('av_', '').replace('_cool', '')} onClick={() => setAvatar(a.id)}>
              <Avatar id={a.id} size={58} />
            </button>
          ))}
        </div>
      </div>
    </aside>
  );

  if (!ready) return <main className={`tasawi-parents ${styles.page}`} aria-busy="true" />;

  if (awaitingEmail) {
    return (
      <main className={`tasawi-parents ${styles.page}`}>
        <div className={styles.body} style={{ gridTemplateColumns: 'minmax(0, 780px)' }}>
          <section className={styles.card} data-testid="signup-email-sent">
            <h1>{TODO_CONTENT}</h1>
          </section>
        </div>
      </main>
    );
  }

  const primary = (label: string, ok: boolean, onClick: () => void) => (
    <button type="submit" className={styles.primary} aria-disabled={!ok || busy} onClick={(e) => { e.preventDefault(); if (ok && !busy) onClick(); }}>
      {label}
      <Icon d="M15 5l-7 7 7 7" size={18} stroke={2.6} />
    </button>
  );
  const backBtn = (to: Step) => <button type="button" className={styles.ghost} onClick={() => next(to)}>{t(B2, 'زر ثانوي')}</button>;

  return (
    <main className={`tasawi-parents ${styles.page}`}>
      {transfer && <TransferSheet kids={transfer} onClose={() => router.push(addingRef.current ? '/parents' : '/who')} />}
      <header className={styles.header}>
        <span className={styles.brand}>
          <span className={styles.brandMark}><Image src="/art/characters/sawi_avatar.webp" alt="" width={40} height={40} /></span>
          عالم تساوي
        </span>
        <Stepper step={step} />
      </header>

      <div className={styles.body}>
        {step === 1 && (
          <>
            <form className={styles.card} onSubmit={(e) => e.preventDefault()} noValidate>
              <h1>{t(B1, 'عنوان الصفحة')}</h1>
              <p className={styles.lead}>{t(B1, 'سطر تحت العنوان')}</p>
              <div className={styles.grid2}>
                <Field label={t(B1, 'عنوان حقل الاسم')} error={errName}>
                  <input className={styles.input} aria-invalid={!!errName} value={fullName} onChange={(e) => setFullName(e.target.value)} autoComplete="name" maxLength={120} required />
                </Field>
                <Field label={t(B1, 'عنوان حقل البريد')} error={errEmail}>
                  <input className={styles.input} aria-invalid={!!errEmail} type="email" dir="ltr" value={email} onChange={(e) => { setEmail(e.target.value); setEmailTaken(false); }} autoComplete="email" inputMode="email" required />
                </Field>
                <Field label={t(B1, 'عنوان حقل كلمة المرور')} hint={t(B1, 'تلميح كلمة المرور')} error={errPw}>
                  <span className={styles.withIcon}>
                    <input className={styles.input} aria-invalid={!!errPw} type="password" dir="ltr" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" required />
                    <Icon d={LOCK} size={18} stroke={2.2} />
                  </span>
                </Field>
                <Field label={t('A-Reset', 'حقل', 1)} error={errPw2}>
                  <input className={styles.input} aria-invalid={!!errPw2} type="password" dir="ltr" value={password2} onChange={(e) => setPassword2(e.target.value)} autoComplete="new-password" required />
                </Field>
                <Field label={t(B1, 'عنوان حقل البلد')} error={errCountry}>
                  <select className={styles.input} aria-invalid={!!errCountry} value={country} onChange={(e) => setCountry(e.target.value)} required>
                    <option value="">{t(BE, 'نص حقل البلد قبل الاختيار')}</option>
                    {texts_options(B1, 'خيار البلد').map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </Field>
                <Field label={t(B1, 'عنوان حقل المدينة')} optional>
                  <input className={styles.input} value={city} onChange={(e) => setCity(e.target.value)} autoComplete="address-level1" maxLength={80} />
                </Field>
                <Field label={t(B1, 'عنوان حقل واتساب')} optional error={errWa}>
                  <span className={styles.phone}>
                    <select className={styles.input} aria-label={t(B1, 'وصف خانة كود الدولة (صوتي)')} value={dial} onChange={(e) => setDialPick(e.target.value)}>
                      {countries.map((c, i) => <option key={c} value={dialCodes[i]}>{`${dialCodes[i]} ${c}`}</option>)}
                    </select>
                    <input className={styles.input} aria-label={t(B1, 'عنوان حقل واتساب')} aria-invalid={!!errWa} type="tel" dir="ltr" value={whatsapp} onChange={(e) => { setWhatsapp(e.target.value); if (!e.target.value.trim()) setWaOptIn(false); }} autoComplete="tel-national" inputMode="tel" />
                  </span>
                </Field>
              </div>
              <label className={styles.checkRow}>
                <input type="checkbox" checked={waOptIn} disabled={whatsapp.trim() === ''} onChange={(e) => setWaOptIn(e.target.checked)} />
                <span>{t(B1, 'موافقة واتساب')} <span className={styles.muted}>{t(B1, 'توضيح موافقة واتساب')}</span></span>
              </label>
              {alert}
              <div className={styles.footer}>
                <Link href="/login" className={styles.link}>{t(B1, 'رابط')}</Link>
                {primary(t(B1, 'زر'), true, submitStep1)}
              </div>
            </form>
            <aside className={styles.side} data-step="1">
              <Image className={styles.hero} src="/art/characters/sawi_idle.webp" alt="" width={250} height={250} />
              <div>
                <h2>{t(B1, 'عنوان اللوحة الجانبية')}</h2>
                <p>{t(B1, 'سطر اللوحة الجانبية')}</p>
              </div>
            </aside>
          </>
        )}

        {step === 2 && (
          <>
            <form className={styles.card} onSubmit={(e) => e.preventDefault()}>
              <h1>{t(B2, 'عنوان الصفحة')}</h1>
              <p className={styles.lead}>{t(B2, 'سطر تحت العنوان')}</p>
              <SafetyCard phone className={`${styles.side} ${styles.phoneOnly}`} items={texts_options(B2, 'بنود اللوحة الجانبية')} />
              <div className={styles.twoCols}>
                <section className={styles.panel}>
                  <h3>{t(B2, 'عنوان بطاقة', 0)}</h3>
                  <ul>{texts_options(B2, 'ما نحفظه').map((x) => <li key={x}><span className={styles.yes}><Icon d={CHECK} size={16} /></span>{x}</li>)}</ul>
                </section>
                <section className={styles.panel}>
                  <h3>{t(B2, 'عنوان بطاقة', 1)}</h3>
                  <ul>{texts_options(B2, 'ما لا نجمعه').map((x) => <li key={x}><span className={styles.no}><Icon d={CROSS} size={15} /></span>{x}</li>)}</ul>
                </section>
              </div>
              <label className={styles.checkRow} style={{ marginBlockStart: 0 }}><input type="checkbox" checked={c18} onChange={(e) => setC18(e.target.checked)} /><span>{t(B2, 'موافقة ١')}</span></label>
              <label className={styles.checkRow}>
                <input type="checkbox" checked={cPrivacy} onChange={(e) => setCPrivacy(e.target.checked)} />
                {/* TODO(content): the privacy policy page does not exist yet, so its name is plain text for now */}
                <span>{t(B2, 'موافقة ٢ (قبل الرابط)')} <b>{t(B2, 'موافقة ٢ (الرابط)')}</b> {t(B2, 'موافقة ٢ (بعد الرابط)')}</span>
              </label>
              <label className={styles.checkRow}><input type="checkbox" checked={cCert} onChange={(e) => setCCert(e.target.checked)} /><span>{t(B2, 'موافقة ٣')}</span></label>
              <p className={styles.small}>{t(B2, 'سطر سجل الموافقة')}</p>
              {alert}
              <div className={styles.footer}>{backBtn(1)}{primary(t(B2, 'زر'), step2Ok, submitStep2)}</div>
            </form>
            <SafetyCard className={`${styles.side} ${styles.deskOnly}`} items={texts_options(B2, 'بنود اللوحة الجانبية')} />
          </>
        )}

        {step === 3 && (
          <>
            <form className={styles.card} onSubmit={(e) => e.preventDefault()} noValidate>
              <h1>{t(B3, 'عنوان الصفحة')}</h1>
              <p className={styles.lead}>{t(B3, 'سطر تحت العنوان')}</p>
              {avatarCard(`${styles.side} ${styles.phoneOnly} ${styles.picker}`)}
              <div className={styles.grid2}>
                <Field label={t(B3, 'عنوان حقل الاسم')} hint={t(B3, 'تلميح الاسم')}>
                  <input className={styles.input} value={childName} onChange={(e) => setChildName(e.target.value)} maxLength={40} autoComplete="off" required />
                </Field>
                <Field label={t(B3, 'عنوان حقل العمر')} hint={t(B3, 'تلميح العمر')}>
                  <select className={styles.input} value={age ?? ''} onChange={(e) => setAge(e.target.value ? Number(e.target.value) : null)} required>
                    <option value="" />
                    {AGES.map((a, i) => <option key={a} value={a}>{t(B3, 'خيارات العمر (على نمط اللوحة، تحتاج تأكيدًا)', i)}</option>)}
                  </select>
                </Field>
                <Field label={t(B3, 'عنوان حقل الصف')} hint={t(B3, 'تلميح الصف')}>
                  <select className={styles.input} value={grade ?? ''} onChange={(e) => setGrade(e.target.value ? Number(e.target.value) : null)} required>
                    <option value="" />
                    {GRADES.map((g, i) => <option key={g} value={g}>{t(B3, 'خيارات الصف (على نمط اللوحة، تحتاج تأكيدًا)', i)}</option>)}
                  </select>
                </Field>
                <Field label={t(B3, 'عنوان حقل المدرسة')} optional hint={t(B3, 'تلميح المدرسة')}>
                  <span className={`${styles.typeahead} ${styles.withIcon}`}>
                    <Icon d="M11 4a7 7 0 100 14 7 7 0 000-14zM20 20l-4-4" size={18} stroke={2.2} />
                    <input className={styles.input} role="combobox" aria-expanded={schoolOpen} aria-autocomplete="list" autoComplete="off" value={schoolQuery} maxLength={120}
                      onChange={(e) => { setSchoolQuery(e.target.value); setSchool(null); setSchoolOpen(true); }}
                      onBlur={() => setTimeout(() => setSchoolOpen(false), 150)} />
                    {schoolOpen && schoolQuery.trim().length >= 2 && (
                      <ul className={styles.options} role="listbox">
                        {schoolOptions.map((s) => (
                          <li key={s.id} role="option" aria-selected={school?.id === s.id}>
                            <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => { setSchool(s); setSchoolQuery(s.city ? `${s.name} · ${s.city}` : s.name); setSchoolOpen(false); }}>
                              {s.city ? `${s.name} · ${s.city}` : s.name}
                            </button>
                          </li>
                        ))}
                        <li role="option" aria-selected="false">
                          <button type="button" className={styles.add} onMouseDown={(e) => e.preventDefault()} onClick={pickNewSchool}>
                            {t(B3, 'آخر سطر في قائمة المدارس').replace('{name}', () => schoolQuery.trim())}
                          </button>
                        </li>
                      </ul>
                    )}
                  </span>
                </Field>
              </div>
              <div className={styles.certBox} data-open={diffCert}>
                <label className={styles.checkRow}><input type="checkbox" checked={diffCert} onChange={(e) => setDiffCert(e.target.checked)} /><span><b>{t(B3, 'خانة الاسم على الشهادة')}</b></span></label>
                {diffCert && (
                  <div>
                    <Field label={t(B3, 'عنوان حقل الاسم على الشهادة')} hint={t(B3, 'تلميح الاسم على الشهادة')}>
                      <span className={styles.withIcon}>
                        <input className={styles.input} value={certName} onChange={(e) => setCertName(e.target.value)} maxLength={120} autoComplete="off" />
                        <Icon d={LOCK} size={18} stroke={2.2} />
                      </span>
                    </Field>
                  </div>
                )}
              </div>
              {alert}
              <div className={styles.footer}>{backBtn(2)}{primary(t(B3, 'زر'), step3Ok, () => { setPinType(age !== null && age <= 8 ? 'pictures' : 'digits'); next(4); })}</div>
            </form>
            {avatarCard(`${styles.side} ${styles.deskOnly}`)}
          </>
        )}

        {step === 4 && (
          <>
            <form className={styles.card} onSubmit={(e) => e.preventDefault()}>
              <h1>{fill(t(B4, 'عنوان الصفحة'))}</h1>
              <p className={styles.lead}>{pinType === 'pictures' ? t(B4, 'سطر تحت العنوان') : TODO_CONTENT}</p>
              <div className={styles.pinRow}>
                <span className={styles.label} style={{ margin: 0 }}>{t(B4, 'عنوان نوع الرمز')}</span>
                <span className={styles.segment}>
                  {(['pictures', 'digits'] as const).map((k, i) => (
                    <button key={k} type="button" aria-pressed={pinType === k} onClick={() => { setPinType(k); setPics([]); setDigits(''); }}>{t(B4, 'نوع الرمز', i)}</button>
                  ))}
                </span>
                <span className={styles.hint} style={{ margin: 0 }}>{fill(t(B4, 'اقتراح'))}</span>
              </div>
              <div className={styles.pinWork}>
                {pinType === 'pictures' ? (
                  <>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
                      <div className={styles.slots}>
                        {[0, 1, 2].map((i) => (
                          <span key={i} className={styles.slot} data-filled={!!pics[i]}>
                            {pics[i] && <svg width="44" height="44" viewBox="0 0 64 64" aria-hidden="true" dangerouslySetInnerHTML={{ __html: PIN_PICTURES.find((p) => p.id === pics[i])!.svg }} />}
                          </span>
                        ))}
                      </div>
                      {pics.length === 3 && <span className={styles.okLine} role="status"><Icon d={CHECK} size={16} />{t(B4, 'تأكيد الاختيار')}</span>}
                    </div>
                    <div className={styles.pics}>
                      {PIN_PICTURES.map((p, i) => (
                        <button key={p.id} type="button" className={styles.pic} aria-pressed={pics.includes(p.id)} aria-label={t(B4, 'أسماء الصور', i)}
                          onClick={() => setPics((cur) => (cur.includes(p.id) ? cur.filter((x) => x !== p.id) : cur.length < 3 ? [...cur, p.id] : cur))}>
                          <svg width="48" height="48" viewBox="0 0 64 64" aria-hidden="true" dangerouslySetInnerHTML={{ __html: p.svg }} />
                        </button>
                      ))}
                    </div>
                  </>
                ) : (
                  <div>
                    <div className={styles.dots} role="status" aria-label={t('Login-3-NumPIN', 'سطر تحت العنوان')}>
                      {[0, 1, 2, 3].map((i) => <span key={i} className={styles.dot} data-filled={i < digits.length} />)}
                    </div>
                    <div className={styles.pad}>
                      {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d, i) => (
                        <button key={d} type="button" onClick={() => setDigits((c) => (c.length < 4 ? c + d : c))}>{['١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'][i]}</button>
                      ))}
                      <button type="button" aria-label={t('Login-3-NumPIN', 'وصف زر المسح (صوتي)')} onClick={() => setDigits((c) => c.slice(0, -1))}><Icon d="M18 6L6 18M6 6l12 12" size={22} stroke={2.6} /></button>
                      <button type="button" onClick={() => setDigits((c) => (c.length < 4 ? c + '0' : c))}>٠</button>
                    </div>
                  </div>
                )}
              </div>
              {pinNote(`${styles.side} ${styles.phoneOnly}`)}
              {alert}
              <div className={styles.footer}>{backBtn(3)}{primary(fill(t(B4, 'زر')), pinOk, finish)}</div>
            </form>
            {pinNote(`${styles.side} ${styles.deskOnly}`)}
          </>
        )}
      </div>
    </main>
  );
}

/** All rows of one «المكان» group, in order (the screen-texts table keeps them as arrays). */
function texts_options(board: string, where: string): string[] {
  const out: string[] = [];
  for (let i = 0; ; i++) {
    try { out.push(uiText(board, where, i)); } catch { return out; }
  }
}
