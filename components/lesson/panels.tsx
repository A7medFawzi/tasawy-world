'use client';

import type { CSSProperties, ReactNode } from 'react';
import type { Panel, PanelItem, SceneCard, Tone } from '@/lib/lesson-types';
import { lessonNumber, toArabicDigits } from '@/lib/arabic';
import { characterSrc, propSrc } from '@/lib/characters';
import { CheckIcon } from './parts';
import { PixelGrid } from './activities';
import styles from './lesson.module.css';

/** Explain panels: parts appear one per narrated sentence (item.at ≤ reached). */
export function ExplainPanel({ panel, reached, all }: { panel: Panel; reached: number; all: boolean }) {
  const on = (at: number) => all || at <= reached;
  const items = panel.items ?? [];
  switch (panel.layout) {
    case 'flow':
      return (
        <div className={styles.explain}>
          {panel.title && <h2 className={styles.panelTitle}>{panel.title}</h2>}
          <div className={styles.flow}>
            {items.map((it, i) => (
              <FlowItem key={i} item={it} index={i} last={i === items.length - 1} on={on(it.at)} numbered={panel.numbered} />
            ))}
          </div>
          {panel.footer && (
            <Appear on={on(panel.footer.at)} className={styles.flowFooter}>
              {panel.footer.image && <img src={propSrc(panel.footer.image)} alt="" />}
              <b>{panel.footer.text}</b>
            </Appear>
          )}
        </div>
      );
    case 'cards':
      return (
        <div className={styles.explain}>
          {panel.title && <h2 className={styles.panelTitle}>{panel.title}</h2>}
          <div className={styles.cards} data-big={panel.big || undefined}>
            {items.map((it, i) => (
              <Frag key={i}>
                {panel.equals && i > 0 && (
                  <span className={styles.equals} aria-hidden="true">
                    =
                  </span>
                )}
                <Appear on={on(it.at)} className={styles.card} tone={it.tone}>
                  {panel.numbered && <span className={styles.cardNumber}>{toArabicDigits(i + 1)}</span>}
                  <ItemImage image={it.image} big={panel.big} />
                  <b className={styles.cardLabel}>{it.label}</b>
                  {it.sub && <span className={styles.cardSub}>{it.sub}</span>}
                  {it.button && <span className={styles.saveChip}>{it.button}</span>}
                </Appear>
              </Frag>
            ))}
          </div>
          {panel.note && (
            <Appear on={on(panel.note.at)} className={panel.note.plain ? styles.notePlain : styles.note}>
              {!panel.note.plain && <CheckIcon size={16} color="var(--feedback-correct-text)" />}
              {panel.note.text}
            </Appear>
          )}
        </div>
      );
    case 'body': {
      // Board L12-05: the body in the middle, inputs on the right (eyes, ears), outputs on the left.
      const [inputs, outputs] = panel.groups ?? [];
      return (
        <div className={styles.explain}>
          {panel.title && <h2 className={styles.panelTitle}>{panel.title}</h2>}
          <div className={styles.body}>
            {panel.image && <img className={styles.bodyImage} src={characterSrc(panel.image)} alt="" draggable={false} />}
            <svg className={styles.bodyLines} width="756" height="380" viewBox="0 0 756 380" aria-hidden="true">
              <g data-on={inputs ? on(inputs.at) : true}>
                <path d="M520 52 Q450 50 390 58" stroke="#E09A00" />
                <circle cx="390" cy="58" r="7" fill="#E09A00" />
                <path d="M520 150 Q470 110 424 78" stroke="#E09A00" />
                <circle cx="424" cy="78" r="7" fill="#E09A00" />
              </g>
              <g data-on={outputs ? on(outputs.at) : true}>
                <path d="M236 70 Q310 90 378 96" stroke="#2E9E6A" />
                <circle cx="378" cy="96" r="7" fill="#2E9E6A" />
                <path d="M236 200 Q295 202 330 214" stroke="#2E9E6A" />
                <circle cx="330" cy="214" r="7" fill="#2E9E6A" />
              </g>
            </svg>
            {[inputs, outputs].map((g, gi) =>
              g ? (
                <Appear key={g.label} on={on(g.at)} className={styles.bodySide} tone={g.tone}>
                  {g.items.map((it, k) => (
                    <span key={it.label} className={styles.bodyItem} data-side={gi === 0 ? 'in' : 'out'} data-row={k} data-tone={g.tone}>
                      <b>{it.label}</b>
                      {it.sub && <span>{it.sub}</span>}
                    </span>
                  ))}
                  <span className={styles.bodyGroupLabel} data-side={gi === 0 ? 'in' : 'out'}>
                    {g.label}
                  </span>
                </Appear>
              ) : null,
            )}
          </div>
        </div>
      );
    }
    case 'feature':
      return (
        <div className={styles.explain}>
          {panel.title && <h2 className={styles.panelTitle}>{panel.title}</h2>}
          <div className={styles.feature}>
            <ul className={styles.featureList}>
              {items.map((it, i) => (
                <Appear key={i} as="li" on={on(it.at)}>
                  {it.label}
                </Appear>
              ))}
            </ul>
            {panel.image && (
              <span className={styles.featureImage}>
                <img src={propSrc(panel.image)} alt="" />
              </span>
            )}
          </div>
        </div>
      );
    case 'boxes':
      return (
        <div className={styles.explain}>
          {panel.title && <h2 className={styles.panelTitle}>{panel.title}</h2>}
          <div className={styles.boxes}>
            {items.map((it, i) => (
              <Appear key={i} on={on(it.at)} className={styles.box} tone={it.tone}>
                <span className={styles.boxText}>
                  <b>{it.label}</b>
                  <ul>
                    {it.list?.map((x) => <li key={x}>{x}</li>)}
                  </ul>
                </span>
                <ItemImage image={it.image} />
              </Appear>
            ))}
          </div>
        </div>
      );
    case 'statement':
      return (
        <div className={styles.statement}>
          <span className={styles.statementIcon} data-icon={panel.icon} aria-hidden="true">
            {panel.icon === 'heart' ? '♥' : '?'}
          </span>
          <p>
            {panel.lines?.map((l, i) => (
              <span key={i}>{l}</span>
            ))}
          </p>
        </div>
      );
    case 'checks':
      return (
        <div className={styles.explain}>
          {panel.title && <h2 className={styles.panelTitle}>{panel.title}</h2>}
          <div className={styles.checks}>
            {items.map((it, i) => (
              <Appear key={i} on={on(it.at)} className={styles.check}>
                <CheckIcon size={18} />
                {it.label}
              </Appear>
            ))}
          </div>
          {panel.example && (
            <Appear on={on(panel.example.at)} className={styles.example}>
              <span>{panel.example.intro}</span>
              <b>{panel.example.text}</b>
              {panel.warning && <span className={styles.warning}>{panel.warning}</span>}
            </Appear>
          )}
        </div>
      );
    case 'rules':
      return (
        <div className={styles.explain}>
          {panel.title && <h2 className={styles.panelTitle}>{panel.title}</h2>}
          <div className={styles.rules}>
            {panel.card && <b className={styles.rulesTitle}>{panel.card}</b>}
            <ul>
              {items.map((it, i) => (
                <Appear key={i} as="li" on={on(it.at)}>
                  {it.label}
                </Appear>
              ))}
            </ul>
          </div>
        </div>
      );
    case 'donut':
      return (
        <div className={styles.explain}>
          {panel.title && <h2 className={styles.panelTitle}>{panel.title}</h2>}
          <div className={styles.donutWrap}>
            <Donut items={items} />
            <ul className={styles.donutLegend}>
              {items.map((it) => (
                <li key={it.label}>
                  <span data-tone={it.tone} aria-hidden="true" />
                  {it.label}
                </li>
              ))}
            </ul>
          </div>
          {panel.note && (
            <Appear on={on(panel.note.at)} className={styles.notePlain}>
              {panel.note.text}
            </Appear>
          )}
        </div>
      );
    case 'network':
      return (
        <div className={styles.explain}>
          {panel.title && <h2 className={styles.panelTitle}>{panel.title}</h2>}
          <Network mode={panel.mode ?? 'network'} origin={panel.origin} glow={all || reached >= 1} />
        </div>
      );
    default:
      return null;
  }
}

function Frag({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

function Appear({
  on,
  className,
  tone,
  children,
  as = 'div',
}: {
  on: boolean;
  className?: string;
  tone?: Tone;
  children: ReactNode;
  as?: 'div' | 'li';
}) {
  const Tag = as;
  return (
    <Tag className={`${styles.appear} ${className ?? ''}`} data-on={on} data-tone={tone}>
      {children}
    </Tag>
  );
}

function FlowItem({ item, index, last, on, numbered }: { item: PanelItem; index: number; last: boolean; on: boolean; numbered?: boolean }) {
  return (
    <>
      <Appear on={on} className={styles.flowItem} tone={item.tone}>
        {numbered && <span className={styles.cardNumber}>{toArabicDigits(index + 1)}</span>}
        <ItemImage image={item.image} />
        <b className={styles.flowLabel} data-small={numbered || undefined}>
          {item.label}
        </b>
        {item.sub && <span className={styles.cardSub}>{item.sub}</span>}
      </Appear>
      {!last && (
        <span className={styles.flowArrow} aria-hidden="true">
          ←
        </span>
      )}
    </>
  );
}

const ICONS: Record<string, string> = {
  lock: 'M6 11h12v10H6zM9 11V8a3 3 0 016 0v3',
  hand: 'M8 13V6.5a1.5 1.5 0 013 0V12M11 11V5a1.5 1.5 0 013 0v6M14 11V6.5a1.5 1.5 0 013 0V14c0 4-2.5 7-6 7s-5-2-6.5-5L3.5 13a1.5 1.5 0 012.5-1.5L8 14',
  block: 'M12 3a9 9 0 100 18 9 9 0 000-18zM5.6 5.6l12.8 12.8',
  talk: 'M4 5h16v11H9l-5 4zM8 9h8M8 12h5',
  code: 'M9 8l-4 4 4 4M15 8l4 4-4 4',
  pencil: 'M4 20l4-1 11-11-3-3L5 16zM14 6l3 3',
  video: 'M3 7h12v10H3zM15 10l6-3v10l-6-3',
};

function ItemImage({ image, big }: { image?: string; big?: boolean }) {
  if (!image) return null;
  if (image.startsWith('icon:')) {
    const d = ICONS[image.slice(5)];
    return (
      <span className={styles.itemIcon} aria-hidden="true">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d={d} />
        </svg>
      </span>
    );
  }
  if (image.startsWith('bulbs:')) {
    const n = Number(image.slice(6));
    const pattern = n === 1 ? [1] : [1, 0, 1, 1, 0];
    return (
      <span className={styles.bulbs} aria-hidden="true">
        {pattern.map((on, i) => (
          <img key={i} src={propSrc(on ? 'prop_bulb_on' : 'prop_bulb_off')} alt="" style={{ height: n === 1 ? 96 : 46 }} />
        ))}
      </span>
    );
  }
  if (image === 'pixels') {
    return <PixelGrid grid={[[0, 1, 0, 1, 0], [1, 1, 1, 1, 1], [1, 1, 1, 1, 1], [0, 1, 1, 1, 0], [0, 0, 1, 0, 0]]} size={14} />;
  }
  return (
    <span className={styles.itemImage} data-big={big || undefined}>
      <img src={propSrc(image)} alt="" />
    </span>
  );
}

const TONE_COLORS: Record<Tone, string> = { sky: '#7CC3EA', gold: '#FFBE21', mint: '#5DC28E', rose: '#F27BA8', lilac: '#B9A3E3' };

function Donut({ items }: { items: PanelItem[] }) {
  const total = items.reduce((a, b) => a + (b.value ?? 1), 0);
  const r = 70;
  const c = 2 * Math.PI * r;
  let offset = 0;
  return (
    <svg className={styles.donut} width="190" height="190" viewBox="0 0 190 190" role="img" aria-label={items.map((i) => i.label).join('، ')}>
      {items.map((it) => {
        const len = ((it.value ?? 1) / total) * c;
        const el = (
          <circle
            key={it.label}
            cx="95"
            cy="95"
            r={r}
            fill="none"
            stroke={TONE_COLORS[it.tone ?? 'lilac']}
            strokeWidth="34"
            strokeDasharray={`${len - 3} ${c - len + 3}`}
            strokeDashoffset={-offset}
            transform="rotate(-90 95 95)"
          />
        );
        offset += len;
        return el;
      })}
    </svg>
  );
}

/** 3.1: devices joined by glowing lines ("network"), or one message copied to many devices ("spread"). */
function Network({ mode, origin, glow }: { mode: 'network' | 'spread'; origin?: string; glow: boolean }) {
  if (mode === 'spread') {
    const columns = [[150], [90, 210], [50, 110, 170, 230]];
    return (
      <svg className={styles.network} data-glow={glow || undefined} viewBox="0 0 760 270" role="img" aria-label="رسالة تخرج من جهاز، ثم تُنسخ وتصل إلى أجهزة كثيرة">
        {columns.slice(1).map((col, ci) =>
          col.map((y, k) => {
            const prev = columns[ci]![Math.floor(k / 2)]!;
            const x1 = 560 - ci * 200;
            return <line key={`${ci}-${k}`} x1={x1} y1={prev} x2={x1 - 200} y2={y} />;
          }),
        )}
        <line x1="680" y1="150" x2="560" y2="150" />
        {columns.map((col, ci) => col.map((y, k) => <Envelope key={`${ci}-${k}`} x={560 - ci * 200} y={y} />))}
        <g transform="translate(680 150)">
          <rect x="-20" y="-30" width="40" height="60" rx="8" className={styles.netDevice} />
          <text y="52" textAnchor="middle" className={styles.netLabel}>
            {origin}
          </text>
        </g>
      </svg>
    );
  }
  const devices = [
    [120, 60],
    [250, 40],
    [640, 60],
    [120, 210],
    [450, 230],
    [640, 210],
  ];
  return (
    <svg className={styles.network} data-glow={glow || undefined} viewBox="0 0 760 270" role="img" aria-label="أجهزة كثيرة متصلة بالإنترنت بخطوط مضيئة">
      {devices.map(([x, y], i) => (
        <line key={i} x1={380} y1={135} x2={x} y2={y} />
      ))}
      <circle cx="380" cy="135" r="34" className={styles.netHub} />
      <path d="M380 113a22 22 0 100 44 22 22 0 000-44zM358 135h44M380 113c-8 8-8 36 0 44M380 113c8 8 8 36 0 44" className={styles.netGlobe} />
      {devices.map(([x, y], i) => (
        <rect key={i} x={x! - 18} y={y! - 18} width="36" height="36" rx="9" className={styles.netDevice} />
      ))}
    </svg>
  );
}

function Envelope({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-15" y="-11" width="30" height="22" rx="4" className={styles.netEnvelope} />
      <path d="M-15 -9l15 10 15-10" className={styles.netEnvelopeFlap} />
    </g>
  );
}

/* ================= other templates ================= */

export function OffscreenPanel({ title, steps, note, reached, all }: { title: string | null; steps: string[]; note: string | null; reached: number; all: boolean }) {
  return (
    <div className={styles.offscreen}>
      <h2 className={styles.panelTitle}>
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--tasawi-orange)" strokeWidth="2.6" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 11l8-7 8 7v9H4z" />
        </svg>
        {title}
      </h2>
      <ol className={styles.steps}>
        {steps.map((s, i) => (
          <Appear key={i} as="li" on={all || reached >= i + 1}>
            <span className={styles.stepNumber} aria-hidden="true">
              {toArabicDigits(i + 1)}
            </span>
            {s}
          </Appear>
        ))}
      </ol>
      {note && (
        // The parent note comes last, after the last step has been read.
        <Appear on={all} className={styles.parentNote}>
          <b>ملاحظة للأهل:</b> {note}
        </Appear>
      )}
    </div>
  );
}

export function ReflectionCard({ label, question, hint }: { label?: string; question: string | null; hint?: string }) {
  return (
    <div className={styles.reflection}>
      {label && <span className={styles.reflectionLabel}>{label}</span>}
      <h2>{question}</h2>
      {hint && <p>{hint}</p>}
    </div>
  );
}

export function ClosingCard({ summary, number }: { summary: string | null; number: string }) {
  return (
    <div className={styles.closingCard}>
      <span className={styles.bigStar} aria-hidden="true">
        <svg width="64" height="64" viewBox="0 0 24 24">
          <path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z" fill="var(--tasawi-gold)" stroke="#E09A00" strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
      </span>
      <h2>أحسنت يا مستكشف!</h2>
      {summary && <p>{summary}</p>}
      <span className={styles.starChip}>{`حصلت على نجمة الدرس ${lessonNumber(number)}`}</span>
    </div>
  );
}

export function UnitClosingCard({ name, summary, image }: { name: string; summary: string | null; image: { src: string; alt: string } }) {
  return (
    <div className={styles.unitCard}>
      <div className={styles.unitText}>
        <span>حصلت على شارة</span>
        <h2>{name}</h2>
        {summary && <p>{summary}</p>}
        <button type="button" className={styles.printChip} onClick={() => window.print()}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
            <path d="M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z" />
          </svg>
          اطبع شارتك
        </button>
      </div>
      <img src={image.src} alt={image.alt} className={styles.badgeImage} />
    </div>
  );
}

export function SceneCards({ cards }: { cards: SceneCard[] }) {
  return (
    <>
      {cards.map((c, i) => {
        const pos: CSSProperties = { width: c.width, height: c.height, left: c.left, top: c.top, right: c.right, bottom: c.bottom };
        if (c.kind === 'sign')
          return (
            <div key={i} className={styles.placeSign} style={pos}>
              {c.text}
            </div>
          );
        if (c.kind === 'board')
          return (
            <div key={i} className={styles.sceneBoard} style={pos}>
              {c.text}
            </div>
          );
        if (c.kind === 'password')
          return (
            <div key={i} className={styles.sceneCard} style={pos}>
              <span className={styles.sceneCardHead}>{c.title}</span>
              <span className={styles.passwordField}>{c.text}</span>
            </div>
          );
        if (c.kind === 'notice')
          return (
            <div key={i} className={styles.sceneNotice} style={pos}>
              <span className={styles.avatarDot} aria-hidden="true" />
              <span>
                <b>{c.title}</b>
                <span>{c.text}</span>
              </span>
            </div>
          );
        return (
          <div key={i} className={styles.sceneMessage} style={pos}>
            <div className={styles.sceneMessageHead}>
              <span className={styles.avatarDot} aria-hidden="true" />
              <b>{c.title}</b>
            </div>
            <div className={styles.sceneMessageBody}>
              <span className={styles.messageBubble}>{c.text}</span>
              {c.status && (
                <span className={styles.messageStatus}>
                  <CheckIcon size={14} color="var(--feedback-correct-text)" />
                  {c.status}
                </span>
              )}
            </div>
          </div>
        );
      })}
    </>
  );
}
