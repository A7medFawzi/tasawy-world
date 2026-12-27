'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import type { Level, Unit } from '@/lib/content-types';
import { getLevel, getUnitsForLevel } from '@/lib/content';
import { toArabicDigits } from '@/lib/arabic';
import { completedLessonIds, loadProgress } from '@/engine/progress';
import { uiText } from '@/lib/ui-texts';
import { certificateDate } from '@/lib/certificate-date';
import styles from './awards.module.css';

/*
 * Unit badge sheets (boards Badge-U1…U4, A4 portrait) and the level certificate (board Cert-B,
 * A4 landscape): activities.md §3. Both print with the browser's own dialog, from this device only;
 * nothing is sent. Guest mode has no name and no server record, so the name line stays empty (to be
 * written by hand), and the certificate has no ID or QR code. A verified certificate (parents' area and
 * verification page) is passed in as `issued`: the server's record, with the printed name, id and QR code.
 */

const LEVEL_NAMES: Record<number, string> = { 1: 'المستوى الأول' };

function today(): string {
  return new Intl.DateTimeFormat('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date());
}

function levelOf(unit: Unit): { level: Level; units: Unit[] } {
  const level = getLevel(unit.level)!;
  return { level, units: getUnitsForLevel(level) };
}

/** Units whose lessons are all complete on this device, plus `also` (the unit being closed now). */
function earnedUnits(units: Unit[], also?: string): Set<string> {
  const done = completedLessonIds(loadProgress());
  return new Set(units.filter((u) => u.id === also || u.lessons.every((l) => done.has(l.id))).map((u) => u.id));
}

/**
 * Prints one sheet. The sheet is put in the page on the first tap and stays there (it only shows in
 * print: body[data-print] hides everything else inside @media print). It is NOT removed on
 * «afterprint»: iPhone Safari fires that event, or never fires it, before the preview is made, which
 * made the second tap print the slide itself instead of the sheet. It goes away when the slide does.
 */
export function usePrint(kind: 'badge' | 'certificate') {
  const [mounted, setMounted] = useState(false);
  const [taps, setTaps] = useState(0);
  useEffect(() => {
    if (!taps) return;
    document.body.dataset.print = kind;
    // the sheet's images are in the page now; let them load before the dialog opens
    const t = window.setTimeout(() => window.print(), 300);
    return () => window.clearTimeout(t);
  }, [taps, kind]);
  useEffect(
    () => () => {
      if (document.body.dataset.print === kind) delete document.body.dataset.print;
    },
    [kind],
  );
  return [
    mounted,
    () => {
      setMounted(true);
      setTaps((n) => n + 1);
    },
  ] as const;
}

function PrintIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
      <path d="M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z" />
    </svg>
  );
}

/* ---------- badge sheet ---------- */

const SPARKS: { left: number; top: number; size: number; color: string }[] = [
  { left: 120, top: 330, size: 32, color: '#FFBE21' },
  { left: 790, top: 300, size: 40, color: '#FFBE21' },
  { left: 150, top: 600, size: 24, color: 'var(--unit)' },
  { left: 760, top: 620, size: 28, color: 'var(--unit)' },
  { left: 95, top: 470, size: 18, color: '#FE7101' },
  { left: 820, top: 470, size: 20, color: '#FE7101' },
];

function Rays() {
  // 24 rays around the badge, alternately lighter and darker (board Badge-U4)
  return (
    <svg className={styles.rays} viewBox="-300 -300 600 600" aria-hidden="true">
      {Array.from({ length: 24 }, (_, i) => {
        const a = (i * 15 * Math.PI) / 180;
        const w = (3.3 * Math.PI) / 180;
        const p = (t: number) => `${(232 * Math.cos(t)).toFixed(1)},${(232 * Math.sin(t)).toFixed(1)}`;
        return <polygon key={i} points={`0,0 ${p(a - w)} ${p(a + w)}`} fill="var(--unit)" opacity={i % 2 ? 0.16 : 0.08} />;
      })}
    </svg>
  );
}

function BadgeSheet({ unit, text }: { unit: Unit; text: string | null }) {
  const { level, units } = levelOf(unit);
  const earned = earnedUnits(units, unit.id);
  const n = units.findIndex((u) => u.id === unit.id) + 1;
  return (
    <div className={styles.badgeSheet} style={{ '--unit': unit.badge.color, '--tint': unit.badge.tint } as CSSProperties} data-testid="print-badge" aria-hidden="true">
      <div className={styles.frameOuter} />
      <div className={styles.frameInner} />
      {SPARKS.map((s, i) => (
        <svg key={i} className={styles.spark} style={{ left: `calc(${s.left} * var(--u))`, top: `calc(${s.top} * var(--u))`, width: `calc(${s.size} * var(--u))` }} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 0l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" fill={s.color} />
        </svg>
      ))}
      <div className={styles.badgeBody}>
        <img src="/art/brand/logo_h.webp" alt="" className={styles.badgeLogo} />
        <span className={styles.unitPill}>{`${LEVEL_NAMES[unit.level] ?? ''} · الوحدة ${toArabicDigits(n)} · ${unit.sign}`}</span>
        <div className={styles.badgeStage}>
          <Rays />
          <img src={unit.badge.image.src} alt="" className={styles.badgeBig} />
        </div>
        <span className={styles.gotLabel}>حصلت على شارة</span>
        <h1 className={styles.badgeName}>{unit.badge.name}</h1>
        <div className={styles.heroLine}>
          <span />
          بطل هذه الشارة
          <span />
        </div>
        {/* Guest mode: no display name (accounts: the display name, never the certificate name). */}
        <b className={styles.heroName} />
        {text && <p className={styles.badgeText}>{text}</p>}
        <div className={styles.badgeFoot}>
          <div className={styles.badgeRow}>
            {units.map((u) => (
              <div key={u.id} data-earned={earned.has(u.id) || undefined}>
                <img src={u.badge.image.src} alt="" />
                <span>{u.badge.name}</span>
              </div>
            ))}
          </div>
          <div className={styles.badgeMeta}>
            <span>{today()}</span>
            <span>{`الشارة ${toArabicDigits(n)} من ${toArabicDigits(units.length)} في رحلة «${level.title}»`}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/** «اطبع شارتك»: prints the unit's badge sheet (never the slide itself). */
export function PrintBadgeButton({ unit, text, className }: { unit: Unit; text: string | null; className?: string }) {
  const [printing, print] = usePrint('badge');
  return (
    <>
      <button type="button" className={className} onClick={print}>
        <PrintIcon />
        اطبع شارتك
      </button>
      {printing && createPortal(<BadgeSheet unit={unit} text={text ?? unit.badge.text ?? null} />, document.body)}
    </>
  );
}

/* ---------- level certificate (board Cert-B, design B approved) ---------- */

const CERT_TEXTS: Record<number, { reason: string; tag: string }> = {
  1: {
    reason:
      'تقديرًا لإتمام رحلة «حيّ المستكشفين» بنجاح، وإتقان ١٨ درسًا في فهم مكوّنات الكمبيوتر وطريقة عمله، وحماية المعلومات الخاصة على الإنترنت، وحلّ المشكلات بالتفكير المنطقي خطوةً بخطوة.',
    tag: 'مستكشف رقمي صغير… وخطوة كبيرة نحو المستقبل',
  },
};

function Seal() {
  const pts = Array.from({ length: 48 }, (_, i) => {
    const r = i % 2 ? 45.3 : 50;
    const a = (i * 7.5 * Math.PI) / 180;
    return `${(55 + r * Math.cos(a)).toFixed(1)},${(55 + r * Math.sin(a)).toFixed(1)}`;
  }).join(' ');
  return (
    <svg className={styles.seal} viewBox="0 0 110 110" aria-hidden="true">
      <polygon points={pts} fill="#FFBE21" />
      <circle cx="55" cy="55" r="39" fill="#6D2EC1" />
      <circle cx="55" cy="55" r="34" fill="none" stroke="#FFE08A" strokeWidth="1.2" strokeDasharray="1.5 2.5" />
      <path d="M55 36l5.6 11.5 12.6 1.8-9.1 8.9 2.2 12.6L55 64.9 43.7 70.8l2.2-12.6-9.1-8.9 12.6-1.8z" fill="#FFBE21" />
    </svg>
  );
}

/** A certificate issued and signed by the server. */
export interface IssuedCertificate { id: string; name: string; issuedAt: string }

/** The certificate face, 1280 × 905 design px; `--u` (one design px) is set by the container. */
export function CertificateFace({ unit, issued }: { unit: Unit; issued?: IssuedCertificate }) {
  const { level, units } = levelOf(unit);
  const texts = CERT_TEXTS[level.level]!;
  return (
    <div className={styles.cert}>
      <div className={styles.certBand}>
        <span className={styles.certRing} />
        <div className={styles.certLogo}>
          <img src="/art/brand/logo_v.webp" alt="عالم تساوي" />
        </div>
        <div className={styles.certBadges}>
          <span className={styles.certBadgesTitle}>
            <i />
            <b>{`الشارات ${units.length === 4 ? 'الأربع' : toArabicDigits(units.length)}`}</b>
            <i />
          </span>
          <div className={styles.certBadgeGrid}>
            {units.map((u) => (
              <div key={u.id}>
                <img src={u.badge.image.src} alt="" />
                <span>{u.badge.name}</span>
              </div>
            ))}
          </div>
        </div>
        <span className={styles.certMotto}>عالم تساوي · تعلّم رقمي آمن للأطفال</span>
      </div>
      <div className={styles.certMain}>
        <img src="/art/brand/logomark.webp" alt="" aria-hidden="true" className={styles.certWatermark} />
        <span className={styles.certPill}>{`${LEVEL_NAMES[level.level] ?? ''} · ${level.title}`}</span>
        <h1 className={styles.certTitle}>شهادة إتمام</h1>
        <span className={styles.certRule} />
        <div className={styles.certMiddle}>
          <span className={styles.certIntro}>تفخر منصّة عالم تساوي بأن تمنح هذه الشهادة إلى</span>
          {issued ? (
            <b className={`${styles.certName} ${styles.certNameIssued}`}>{issued.name}</b>
          ) : (
            <>
              {/* Guest mode (board Cert-Guest): no name is collected; the line is left to be written by hand. */}
              <b className={styles.certName} />
              <small className={styles.certNameHint}>اكتب اسم الطفل هنا</small>
            </>
          )}
          <p className={styles.certReason}>{texts.reason}</p>
          <div className={styles.certTag}>
            <span aria-hidden="true">★</span>
            {texts.tag}
          </div>
        </div>
        <div className={styles.certFoot}>
          {issued ? (
            <div className={styles.certVerify}>
              {/* the QR code is drawn by our own server (/verify/<id>/qr) */}
              <img src={`/verify/${issued.id}/qr`} alt="" />
              <div>
                <span>{uiText('Cert-B', 'رقم')}</span>
                <b dir="ltr">{issued.id}</b>
                <span>{uiText('Cert-B', 'امسح')}<br />{uiText('Cert-B', 'امسح سطر ثان')}</span>
              </div>
            </div>
          ) : (
            <>
          {/* Guest memento (board Cert-Guest): no certificate ID or QR code, only this note. Parent-facing wording, to be reviewed. */}
          <p className={styles.certMemento}>
            <b>شهادة تذكارية</b>
            <br />
            للحصول على شهادة موثّقة برمز تحقّق، أنشئوا حسابًا عائليًا.
          </p>
            </>
          )}
          <div className={styles.certDate}>
            <b>{issued ? certificateDate(issued.issuedAt) : today()}</b>
            <span />
            <small>تاريخ الإتمام</small>
          </div>
          <Seal />
        </div>
      </div>
    </div>
  );
}

const firstUnit = (level: number) => getUnitsForLevel(getLevel(level)!)[0]!;

/** An issued certificate scaled to its container's width (parents' area and verification page). */
export function IssuedCertificatePreview({ level, issued }: { level: number; issued: IssuedCertificate }) {
  return (
    <div className={styles.certScaled} role="img" aria-label={`${uiText('Cert-B', 'رقم')} ${issued.id}`}>
      <CertificateFace unit={firstUnit(level)} issued={issued} />
    </div>
  );
}

/**
 * The parent's «print» and «save as PDF» buttons: both open the browser's print dialog for the issued certificate
 * alone, A4 landscape (one sheet in the page, shared by the two buttons).
 */
export function PrintIssuedButtons({ level, issued, buttons }: { level: number; issued: IssuedCertificate; buttons: { label: string; className?: string }[] }) {
  const [printing, print] = usePrint('certificate');
  return (
    <>
      {buttons.map((b) => (
        <button key={b.label} type="button" className={b.className} onClick={print}>{b.label}</button>
      ))}
      {printing &&
        createPortal(
          <div className={styles.certSheet} data-testid="print-certificate" aria-hidden="true">
            <CertificateFace unit={firstUnit(level)} issued={issued} />
          </div>,
          document.body,
        )}
    </>
  );
}

/** The kid screen's preview (board L45-09): the certificate scaled into the panel. */
export function CertificatePreview({ unit, title }: { unit: Unit; title?: string }) {
  return (
    <>
      {title && <strong className={styles.missionRibbon}>{title}</strong>}
      <div className={styles.certPreview} role="img" aria-label={`شهادة إتمام ${LEVEL_NAMES[unit.level] ?? ''}`}>
        <CertificateFace unit={unit} />
      </div>
    </>
  );
}

/** «اطبع شهادتك»: prints the certificate alone, A4 landscape. There is no share button for kids. */
export function PrintCertificateButton({ unit, className, disabled }: { unit: Unit; className?: string; disabled?: boolean }) {
  const [printing, print] = usePrint('certificate');
  return (
    <>
      <button type="button" className={className} aria-disabled={disabled || undefined} onClick={() => !disabled && print()}>
        <PrintIcon />
        اطبع شهادتك
      </button>
      {printing &&
        createPortal(
          <div className={styles.certSheet} data-testid="print-certificate" aria-hidden="true">
            <CertificateFace unit={unit} />
          </div>,
          document.body,
        )}
    </>
  );
}

/* ---------- level closing without a certificate (board L45-09b) ---------- */

/** All Level 1 lesson ids, and whether every one of them is complete on this device (this lesson counts: the child is on its last slide). */
export function levelProgress(unit: Unit, currentLessonId: string): { all: boolean; earned: Set<string> } {
  const { units } = levelOf(unit);
  const done = completedLessonIds(loadProgress());
  done.add(currentLessonId);
  const earned = new Set(units.filter((u) => u.lessons.every((l) => done.has(l.id))).map((u) => u.id));
  return { all: units.every((u) => earned.has(u.id)), earned };
}

/** «شهادتك تنتظرك»: the four unit badges, the earned ones in colour and the others greyed. No print or share. */
export function LockedClosingPanel({ unit, title, line, currentLessonId }: { unit: Unit; title: string; line: string; currentLessonId: string }) {
  const { units } = levelOf(unit);
  const { earned } = levelProgress(unit, currentLessonId);
  return (
    <div className={styles.locked}>
      <h2>{title}</h2>
      <p>{line}</p>
      <ul className={styles.lockedBadges}>
        {units.map((u) => (
          <li key={u.id} data-earned={earned.has(u.id) || undefined}>
            <img src={u.badge.image.src} alt={earned.has(u.id) ? u.badge.name : `${u.badge.name}، لم تُكتسب بعد`} draggable={false} />
            <span aria-hidden="true">{u.badge.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
