'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Stage } from '@/components/Stage/Stage';
import { PIN_PICTURES, ALL_AVATARS, type PinPictureId } from '@/components/Signup/data';
import { SIGNUP_ENABLED } from '@/lib/features';
import { chooseGuest, setActiveChild } from '@/lib/child-session';
import { getDeviceId, getSupabase } from '@/lib/supabase';
import { uiText } from '@/lib/ui-texts';
import styles from './ChildLogin.module.css';

/**
 * Child login on a trusted device (boards Login-1..5). The PIN is checked by the database function
 * `verify_child_pin`, which also counts wrong tries and sets the waiting time (30 s, 1 min, 5 min): nothing here can
 * be used to skip it. A wrong PIN just clears the choice (no red, no sound). Nothing the child chooses is stored.
 * TODO(content): the board has no text for a wrong PIN, for 0 or 1 chosen pictures, or for the waiting screen with a
 * number PIN: those places show no text.
 */
interface Kid { id: string; display_name: string; avatar_id: string; pin_type: 'pictures' | 'digits' | null; pin_locked_until: string | null }
type View = 'loading' | 'noparent' | 'who' | 'pin' | 'wait';
const L1 = 'Login-1-Who', L2 = 'Login-2-PicPIN', L3 = 'Login-3-NumPIN', L4 = 'Login-4-Wait', L5 = 'Login-5-NoParent';
const t = (b: string, w: string, i = 0) => uiText(b, w, i);
const ar = (n: number) => n.toLocaleString('ar-EG');

function Avatar({ id, size }: { id: string; size: number }) {
  const bg = ALL_AVATARS.find((a) => a.id === id)?.bg ?? '#EDE6F9';
  return <span className={styles.disc} style={{ inlineSize: size, blockSize: size, background: bg }}><img src={`/art/avatars/${id}.webp`} alt="" /></span>;
}
const Icon = ({ d, size = 24, stroke = 2.6 }: { d: string; size?: number; stroke?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);
const PEOPLE = 'M9 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M17 9a2.8 2.8 0 100-5.6M18.5 14.3c2 .6 3.2 2.3 3.2 4.7';

/** Sawi's bubble with its tail and, where the board has it, «اسمع مرة أخرى» (silent until the audio exists). */
function Bubble({ line, replay = true }: { line?: string; replay?: boolean }) {
  if (!line) return null;
  return (
    <div className={styles.bubble}>
      <span className={styles.who}>ساوي</span>
      <p className={styles.line}>{line}</p>
      <svg className={styles.tail} width="40" height="24" viewBox="0 0 40 24" aria-hidden="true"><path d="M0 0H40L14 24Z" fill="#fff" /></svg>
      {replay && (
        <button type="button" className={styles.replay}>
          <Icon d="M11 5L6 9H3v6h3l5 4zM15.5 9a4 4 0 010 6" size={20} stroke={2.4} />
          اسمع مرة أخرى
        </button>
      )}
    </div>
  );
}

export function ChildLogin() {
  const router = useRouter();
  const [view, setView] = useState<View>('loading');
  const [kids, setKids] = useState<Kid[]>([]);
  const [kid, setKid] = useState<Kid | null>(null);
  const [pics, setPics] = useState<PinPictureId[]>([]);
  const [digits, setDigits] = useState('');
  const [shake, setShake] = useState(false);
  const [busy, setBusy] = useState(false);
  const [until, setUntil] = useState(0); // epoch ms when the waiting time ends
  const [total, setTotal] = useState(30);
  const [now, setNow] = useState(() => Date.now());
  const busyRef = useRef(false);

  useEffect(() => {
    if (!SIGNUP_ENABLED) { router.replace('/map/1'); return; }
    let alive = true;
    (async () => {
      try {
        const sb = await getSupabase();
        const { data: sess } = await sb.auth.getSession();
        const device = getDeviceId();
        if (!sess.session || !device) { if (alive) setView('noparent'); return; }
        // a device removed in the parents' area shows no children
        const { data: trusted } = await sb.from('trusted_devices').select('id').eq('id', device).is('revoked_at', null).maybeSingle();
        if (!trusted) { if (alive) setView('noparent'); return; }
        const { data, error } = await sb.from('child_profiles').select('id, display_name, avatar_id, pin_type, pin_locked_until').order('created_at');
        if (error) throw error;
        if (!alive) return;
        setKids((data as Kid[]) ?? []);
        setView('who');
      } catch { if (alive) setView('noparent'); }
    })();
    return () => { alive = false; };
  }, [router]);

  // the waiting screen: tick each second, leave when the time is over
  useEffect(() => {
    if (view !== 'wait') return;
    const id = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(id);
  }, [view]);
  useEffect(() => { if (view === 'wait' && now >= until) { setPics([]); setDigits(''); setView('pin'); } }, [view, now, until]);

  const startWait = useCallback((secs: number) => { setTotal(secs); setNow(Date.now()); setUntil(Date.now() + secs * 1000); setView('wait'); }, []);

  function choose(k: Kid) {
    setKid(k); setPics([]); setDigits('');
    const left = k.pin_locked_until ? Math.ceil((new Date(k.pin_locked_until).getTime() - Date.now()) / 1000) : 0;
    if (left > 0) startWait(left); else setView('pin');
  }

  async function submit(pin: string) {
    if (!kid || busyRef.current) return;
    busyRef.current = true; setBusy(true);
    try {
      const sb = await getSupabase();
      const { data, error } = await sb.rpc('verify_child_pin', { p_child: kid.id, p_pin: pin, p_device: getDeviceId() });
      if (error) { setView('noparent'); return; } // device no longer trusted, or the session ended
      const r = data as { ok: boolean; wait_seconds: number };
      if (r.ok) {
        setActiveChild({ id: kid.id, name: kid.display_name, avatar: kid.avatar_id });
        // Bring the child's progress from the server before the map opens (but never wait long: offline still plays).
        const { syncChild } = await import('@/lib/sync');
        await Promise.race([syncChild(kid.id), new Promise((res) => setTimeout(res, 4000))]);
        router.push('/map/1');
        return;
      }
      setPics([]); setDigits('');
      if (r.wait_seconds > 0) startWait(r.wait_seconds);
      else { setShake(true); setTimeout(() => setShake(false), 500); }
    } catch { setView('noparent'); } finally { busyRef.current = false; setBusy(false); }
  }

  const pickPic = (id: PinPictureId) => {
    if (busy) return;
    const next = pics.includes(id) ? pics.filter((x) => x !== id) : pics.length < 3 ? [...pics, id] : pics;
    setPics(next);
    if (next.length === 3 && next.length > pics.length) submit(next.join('|'));
  };
  const pickDigit = (d: string) => {
    if (busy || digits.length >= 4) return;
    const next = digits + d;
    setDigits(next);
    if (next.length === 4) submit(next);
  };

  if (!SIGNUP_ENABLED || view === 'loading') return <main aria-busy="true" />;

  const secs = Math.max(0, Math.ceil((until - now) / 1000));
  const pictures = kid?.pin_type !== 'digits';

  return (
    <Stage label="الدخول">
      <img src={view === 'noparent' ? '/art/backgrounds/bg_park.webp' : '/art/backgrounds/bg_map_l1_v2.webp'} alt="" className={`${styles.bg} ${view === 'noparent' ? styles.bgPark : ''}`} />
      <div className={styles.veil} />

      {view === 'who' && (
        <>
          <h1 className={styles.title}>{t(L1, 'عنوان')}</h1>
          <div className={styles.cards}>
            {kids.map((k) => (
              <button key={k.id} type="button" className={styles.card} onClick={() => choose(k)}>
                <Avatar id={k.avatar_id} size={140} />
                {k.display_name}
              </button>
            ))}
            <Link href="/map/1" onClick={chooseGuest} className={`${styles.card} ${styles.guest}`}>
              <span className={styles.guestDisc}><Icon d="M12 12a4 4 0 100-8 4 4 0 000 8zM4.5 20.5c0-4 3.4-6.5 7.5-6.5s7.5 2.5 7.5 6.5" size={64} stroke={2.4} /></span>
              {t(L1, 'بطاقة الضيف')}
            </Link>
          </div>
          <Bubble line={t(L1, 'فقاعة ساوي')} />
          <img src="/art/characters/sawi_idle.webp" alt="" className={styles.sawiFull} />
          <div className={styles.cardsNote}>
            <Link href="/parents" className={styles.pill}>
              <Icon d="M6 11V8a6 6 0 0112 0v3M5 11h14v9H5z" size={20} />
              {t(L1, 'زر ركن الأهل')}
            </Link>
          </div>
        </>
      )}

      {(view === 'pin' || view === 'wait') && kid && (
        <>
          <div className={styles.topCorner}>
            <button type="button" className={styles.round} aria-label={t(L2, 'زر الرجوع')} onClick={() => { setView('who'); setKid(null); }}>
              <Icon d="M9 5l7 7-7 7" size={26} stroke={2.4} />
            </button>
            <span className={styles.backName}>{t(L2, 'زر الرجوع')}</span>
          </div>
          <section className={styles.panel} aria-label={kid.display_name}>
            {view === 'pin' && (
              <>
                <div className={styles.me}>
                  <Avatar id={kid.avatar_id} size={150} />
                  <b className={styles.meName}>{kid.display_name}</b>
                  <p className={styles.meHint}>
                    {pictures
                      ? <>{t(L2, 'سطر تحت الاسم').split(' الثلاث')[0]}<br />الثلاث{t(L2, 'سطر تحت الاسم').split(' الثلاث')[1]}</>
                      : <>{t(L3, 'عنوان الأرقام')}<br />{t(L3, 'سطر تحت العنوان')}</>}
                  </p>
                </div>
                <div className={`${styles.work} ${pictures ? '' : styles.digitsWork} ${shake ? styles.shake : ''}`}>
                  {pictures ? (
                    <>
                      <div className={styles.slots} aria-hidden="true">
                        {[0, 1, 2].map((i) => {
                          const p = PIN_PICTURES.find((x) => x.id === pics[i]);
                          return <span key={i} className={styles.slot} data-filled={!!p}>{p ? <svg width="48" height="48" viewBox="0 0 64 64" dangerouslySetInnerHTML={{ __html: p.svg }} /> : ar(i + 1)}</span>;
                        })}
                      </div>
                      <div className={styles.pics}>
                        {PIN_PICTURES.map((p, i) => (
                          <button key={p.id} type="button" className={styles.pic} aria-pressed={pics.includes(p.id)} aria-label={uiText('Signup-4-PIN', 'أسماء الصور', i)} onClick={() => pickPic(p.id)}>
                            <svg width="58" height="58" viewBox="0 0 64 64" aria-hidden="true" dangerouslySetInnerHTML={{ __html: p.svg }} />
                          </button>
                        ))}
                      </div>
                    </>
                  ) : (
                    <>
                      <div className={styles.dots} aria-hidden="true">{[0, 1, 2, 3].map((i) => <span key={i} className={styles.dot} data-filled={i < digits.length} />)}</div>
                      <div className={styles.pad}>
                        {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d, i) => <button key={d} type="button" className={styles.key} onClick={() => pickDigit(d)}>{ar(i + 1)}</button>)}
                        <span />
                        <button type="button" className={styles.key} onClick={() => pickDigit('0')}>{ar(0)}</button>
                        <button type="button" className={`${styles.key} ${styles.erase}`} aria-label={t(L3, 'وصف زر المسح (صوتي)')} onClick={() => setDigits((c) => c.slice(0, -1))}><Icon d="M21 5H9l-6 7 6 7h12zM16 9.5l-5 5M11 9.5l5 5" size={34} stroke={2.4} /></button>
                      </div>
                    </>
                  )}
                </div>
              </>
            )}
            {view === 'wait' && (
              <>
                <div className={styles.me}>
                  <Avatar id={kid.avatar_id} size={150} />
                  <b className={styles.meName}>{kid.display_name}</b>
                </div>
                <div className={styles.waitWrap}>
                  <h1 className={styles.waitTitle}>{t(L4, 'عنوان')}</h1>
                  <div className={styles.ring} role="timer" aria-label={`${ar(secs)} ${t(L4, 'وحدة العدّ')}`}>
                    <svg width="220" height="220" viewBox="0 0 220 220" aria-hidden="true" style={{ transform: 'rotate(-90deg)' }}>
                      <circle cx="110" cy="110" r="92" fill="#FFF8E6" stroke="#F3EDF9" strokeWidth="18" />
                      <circle cx="110" cy="110" r="92" fill="none" stroke="#FFBE21" strokeWidth="18" strokeLinecap="round" strokeDasharray={`${(2 * Math.PI * 92 * secs) / total} ${2 * Math.PI * 92}`} />
                    </svg>
                    <span className={styles.ringNum}>{ar(secs)}<small>{t(L4, 'وحدة العدّ')}</small></span>
                  </div>
                  <p className={styles.waitLine}>{t(L4, 'سطر')}</p>
                  {pictures && (
                    <p className={styles.help}><span className={styles.helpIcon}><Icon d={PEOPLE} size={26} /></span>{t(L4, 'تنبيه (صور)')}</p>
                  )}
                </div>
              </>
            )}
          </section>
          {view === 'wait' ? <Bubble line={t(L4, 'فقاعة ساوي')} /> : pictures ? <Bubble line={pics.length === 2 ? t(L2, 'فقاعة ساوي (بعد صورتين)') : undefined} /> : <Bubble line={t(L3, 'فقاعة ساوي')} />}
          <div className={styles.plate}><img src={view === 'wait' ? '/art/characters/sawi_encourage.webp' : '/art/characters/sawi_curious.webp'} alt="" /></div>
        </>
      )}

      {view === 'noparent' && (
        <>
          <div className={styles.topCorner}><Link href="/map/1" onClick={chooseGuest} className={styles.round} aria-label={uiText('Off-2', 'زر (وصف صوتي)')}><Icon d="M6 6l12 12M18 6L6 18" size={26} /></Link></div>
          <section className={styles.noParent}>
            <span className={styles.bigIcon}><Icon d={PEOPLE} size={84} stroke={2.2} /></span>
            <h1>{t(L5, 'عنوان اللوحة')}</h1>
            <p>{t(L5, 'سطر')}</p>
            <Link href="/map/1" onClick={chooseGuest} className={styles.big}>{t(L5, 'زر')}</Link>
          </section>
          <Bubble line={t(L5, 'فقاعة ساوي')} replay={false} />
          <div className={styles.plate}><img src="/art/characters/sawi_thinking.webp" alt="" /></div>
        </>
      )}
    </Stage>
  );
}
