'use client';

import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import type { Panel, PanelItem, SceneCard, Tone } from '@/lib/lesson-types';
import { lessonNumber, toArabicDigits } from '@/lib/arabic';
import { characterSrc, propSrc } from '@/lib/characters';
import { CheckIcon, ReplayIcon } from './parts';
import { PixelGrid } from './activities';
import { savedCard } from './activities2';
import { usePropStyle } from './prop-sizes';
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
            <Appear on={on(panel.footer.at)} className={styles.flowFooter} >
              {panel.footer.image && <img src={propSrc(panel.footer.image)} alt="" />}
              {panel.footer.spaces ? (
                // 2.2: the spaces between words and the full stop are marked
                <span className={styles.spacedSentence}>
                  <b>
                    {panel.footer.text.split(' ').map((w, k, all) => (
                      <span key={k}>
                        {w.replace(/\.$/, '')}
                        {w.endsWith('.') && <mark className={styles.stopMark}>.</mark>}
                        {k < all.length - 1 && <mark className={styles.spaceMark} />}
                      </span>
                    ))}
                  </b>
                  {panel.footer.legend && (
                    <small>
                      <mark className={styles.spaceMark} /> {panel.footer.legend[0]}　<mark className={styles.stopMark}>.</mark> {panel.footer.legend[1]}
                    </small>
                  )}
                </span>
              ) : (
                <b>{panel.footer.text}</b>
              )}
            </Appear>
          )}
        </div>
      );
    case 'cards':
      return (
        <div className={styles.explain}>
          {panel.title && <h2 className={styles.panelTitle}>{panel.title}</h2>}
          <div className={styles.cards} data-big={panel.big || undefined}>
            {panel.lead && (
              <span className={styles.leadImage}>
                <img src={propSrc(panel.lead)} alt="" draggable={false} />
              </span>
            )}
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
                  {it.button && (
                    <span className={styles.saveChip}>
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 3h11l3 3v15H5z" />
                        <path d="M8 3v6h8V3M8 21v-7h8v7" />
                      </svg>
                      {it.button}
                    </span>
                  )}
                </Appear>
              </Frag>
            ))}
          </div>
          {panel.names && (
            <Appear on={on(panel.names.at)} className={styles.namesExample}>
              <span>{panel.names.intro}</span>
              <span className={styles.goodName}>
                <CheckIcon size={14} color="var(--feedback-correct-text)" />
                {panel.names.good}
              </span>
              <span className={styles.badName}>✕ {panel.names.bad}</span>
            </Appear>
          )}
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
    case 'keyboard':
      // 2.1 s5: each key lights up as it is named (one per sentence).
      return (
        <div className={styles.explain}>
          <MiniKeyboard lit={items.filter((it) => on(it.at)).map((it) => it.key!)} />
          <div className={styles.keyLegend}>
            {items.map((it) => (
              <Appear key={it.label} on={on(it.at)} className={styles.keyCard} tone={it.tone}>
                <span className={styles.keyName}>
                  <b>{it.label}</b>
                  <small>{it.key}</small>
                </span>
                <span>{it.sub}</span>
              </Appear>
            ))}
          </div>
        </div>
      );
    case 'bin':
      // 2.3 s3: a file goes to the recycle bin, and comes back.
      return (
        <div className={styles.explain}>
          {panel.title && <h2 className={styles.panelTitle}>{panel.title}</h2>}
          <div className={styles.binDemo}>
            <span className={styles.binDemoFile}>
              <ItemImage image="icon:file" />
              <b>{panel.file}</b>
            </span>
            <span className={styles.binArrows} aria-hidden="true">
              <span>← {panel.deleteLabel}</span>
              <Appear on={on(1)}>
                <span>{panel.restoreLabel} →</span>
              </Appear>
            </span>
            <span className={styles.binDemoFile}>
              <ItemImage image="icon:bin" />
              <b>{panel.binLabel}</b>
            </span>
          </div>
          {panel.note && (
            <Appear on={on(panel.note.at)} className={styles.notePlain}>
              {panel.note.text}
            </Appear>
          )}
        </div>
      );
    default:
      return null;
  }
}

const MINI_KEYS = [
  ['١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩', '٠', 'Backspace'],
  ['ض', 'ص', 'ث', 'ق', 'ف', 'غ', 'ع', 'ه', 'خ', 'ح', 'ج'],
  ['ش', 'س', 'ي', 'ب', 'ل', 'ا', 'ت', 'ن', 'م', 'ك', 'ط', 'Enter'],
  ['ء', 'ؤ', 'ر', 'ى', 'ة', 'و', 'ز', 'ظ'],
  ['ع / E', 'Space'],
];

function MiniKeyboard({ lit }: { lit: string[] }) {
  return (
    <div className={styles.miniKeyboard} aria-hidden="true">
      {MINI_KEYS.map((row, r) => (
        <div key={r}>
          {row.map((k) => (
            <span key={k} data-wide={k === 'Space' || undefined} data-lit={lit.includes(k) || undefined}>
              {k === 'Backspace' ? '⌫' : k === 'Enter' ? '↵' : k}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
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
        <b className={styles.flowLabel} data-small={(numbered && !item.big) || undefined}>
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
  click1: 'M9 3v4M5 5l2 2M3 9h4M10 9l9 4-4 1-1 4z',
  click2: 'M8 3v3M4 5l2 2M2 9h3M9 9l9 4-4 1-1 4zM16 4l1 1M19 7l1 1',
  drag: 'M8 13V6a1.5 1.5 0 013 0v6M11 11V5a1.5 1.5 0 013 0v6M14 11V7a1.5 1.5 0 013 0v7c0 4-2 7-6 7-3 0-4-2-6-5l-2-3a1.5 1.5 0 012.5-1.5L8 13',
  file: 'M7 3h7l5 5v13H7zM14 3v5h5',
  folder: 'M3 7a2 2 0 012-2h5l2 2h7a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2z',
  bin: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6',
  brush: 'M4 20c2 0 4-1 4-3a2 2 0 10-4 0M8 17L19 6a2 2 0 00-3-3L5 14',
  eraser: 'M7 20h10M5 15l8-8 5 5-6 6H8z',
  bucket: 'M5 11l7-7 7 7-7 7zM19 15s2 2 2 3a2 2 0 01-4 0c0-1 2-3 2-3',
  shapes: 'M4 13h7v7H4zM17 4a3.5 3.5 0 100 7 3.5 3.5 0 000-7zM17 14l4 6h-8z',
  undo: 'M9 7L4 12l5 5M4 12h11a5 5 0 010 10h-3',
};

function ItemImage({ image, big }: { image?: string; big?: boolean }) {
  const sized = usePropStyle(image);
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
    <span className={styles.itemImage} data-big={big || undefined} style={sized ? { height: 'auto' } : undefined}>
      <img src={propSrc(image)} alt="" style={sized} />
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

/** Salma's drawing in 2.4: a sun with a black line across it. */
function SunScribble() {
  return (
    <svg width="260" height="190" viewBox="0 0 320 250" role="img" aria-label="شمس، وفوقها خط أسود">
      <circle cx="150" cy="110" r="46" fill="#FFBE21" />
      {Array.from({ length: 8 }, (_, k) => (
        <rect key={k} x="147" y="30" width="6" height="22" rx="3" fill="#FFBE21" transform={`rotate(${k * 45} 150 110)`} />
      ))}
      <path d="M40 150c40-60 80 30 120-10s80-60 120-20" fill="none" stroke="#262039" strokeWidth="12" strokeLinecap="round" />
    </svg>
  );
}

/* ================= other templates ================= */

/** Where the voice is in the panel: sentence of the slide, and the word in that sentence. */
export interface PanelRead {
  sentence: number;
  word: number;
  length: number;
}

/** Words of a text with the read-along states: all upcoming, the k-th now, or all read. */
function PanelWords({ text, current }: { text: string; current: number | 'next' | 'read' }) {
  const words = text.split(/\s+/).filter(Boolean);
  return (
    <>
      {words.map((w, k) => (
        <span
          key={k}
          className={styles.word}
          data-state={current === 'read' ? 'read' : current === 'next' ? 'next' : k === current ? 'now' : k < current ? 'read' : 'next'}
        >
          {w}
          {k < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </>
  );
}

/**
 * Off-screen activity (CLAUDE.md §8): the spoken steps are read along in the panel; the gold
 * highlight runs on the step text. A sentence said for two steps (2.2) is shared between them by
 * word count; a sentence that is no step (the opening call, e.g. «حان وقت المغامرة!») lights the title.
 */
export function OffscreenPanel({
  title,
  steps,
  stepAt,
  note,
  reached,
  all,
  read,
  onReplay,
}: {
  title: string | null;
  steps: string[];
  /** Sentence of the slide at which each step appears (the step is shown as its sentence is read). */
  stepAt: number[];
  note: string | null;
  reached: number;
  all: boolean;
  /** The voice in the panel, or null when no panel line is being read. */
  read: PanelRead | null;
  onReplay: () => void;
}) {
  const count = (t: string) => t.split(/\s+/).filter(Boolean).length;
  // highlight position for each step (and the title) for the sentence being read
  const stepState = (i: number): number | 'next' | 'read' => {
    if (!read) return 'read';
    if (stepAt[i]! < read.sentence) return 'read';
    if (stepAt[i]! > read.sentence) return 'next';
    const group = steps.map((_, k) => k).filter((k) => stepAt[k] === read.sentence);
    const total = group.reduce((a, k) => a + count(steps[k]!), 0);
    const pos = read.word < 0 ? -1 : Math.floor((Math.min(read.word, read.length) / Math.max(1, read.length)) * total);
    let from = 0;
    for (const k of group) {
      const n = count(steps[k]!);
      if (k === i) return pos < from ? 'next' : pos >= from + n ? 'read' : pos - from;
      from += n;
    }
    return 'read';
  };
  const titleState: number | 'read' =
    read && title && !stepAt.includes(read.sentence) && read.word >= 0 && read.word < read.length
      ? Math.floor((read.word / Math.max(1, read.length)) * count(title))
      : 'read';
  return (
    <div className={styles.offscreen}>
      <h2 className={styles.panelTitle} data-offscreen="" data-missing={title ? undefined : 'TODO(content)'}>
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#FE7101" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 11l8-7 8 7" />
          <path d="M6 10v10h12V10" />
        </svg>
        {title && <PanelWords text={title} current={titleState} />}
        {/* the steps have no bubble, so «اسمع مرة أخرى» sits in the panel */}
        {all && (
          <button type="button" className={styles.panelReplay} onClick={onReplay}>
            <ReplayIcon />
            اسمع مرة أخرى
          </button>
        )}
      </h2>
      <ol className={styles.steps} aria-live="polite">
        {steps.map((s, i) => (
          <Appear key={i} as="li" on={all || reached >= (stepAt[i] ?? i + 1)}>
            <span className={styles.stepNumber} aria-hidden="true">
              {toArabicDigits(i + 1)}
            </span>
            <span>
              <PanelWords text={s} current={stepState(i)} />
            </span>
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

export function ReflectionCard({ label, question, hint, titleSize }: { label?: string; question: string | null; hint?: string; titleSize?: number }) {
  return (
    <div className={styles.reflection} data-labelled={Boolean(label) || undefined}>
      {label && <span className={styles.reflectionLabel}>{label}</span>}
      <h2 style={titleSize ? { fontSize: titleSize } : undefined}>{question}</h2>
      {hint &&
        (label ? (
          // «لا تكتب»: a quiet row with a thinking face (board L31-07)
          <div className={styles.reflectionHint}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--tasawi-purple)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 3a9 9 0 100 18 9 9 0 000-18z" />
              <path d="M9 10h.01M15 10h.01M8.5 14.5c2 2 5 2 7 0" />
            </svg>
            <p>{hint}</p>
          </div>
        ) : (
          <p>{hint}</p>
        ))}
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

export function UnitClosingCard({
  name,
  summary,
  image,
  layout = 'wide',
}: {
  name: string;
  summary: string | null;
  image: { src: string; alt: string };
  layout?: 'wide' | 'tall';
}) {
  // Boards L14-11 and L35-09: badge first (on the right), text beside it. L24-10: one column, centred.
  return (
    <div className={styles.unitCard} data-layout={layout}>
      <img src={image.src} alt={image.alt} className={styles.badgeImage} />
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
    </div>
  );
}

/**
 * The child's welcome card hung on the library door (board L24-10): the card saved in lesson 2.4
 * on this device, or its printed line with an empty signature in guest mode without a saved card.
 */
export function DoorCard({ box, text }: { box: { left: number; top: number; width: number; height: number }; text: string | null }) {
  const [image, setImage] = useState<string | null>(null);
  useEffect(() => setImage(savedCard()?.image ?? null), []);
  return (
    <div className={styles.doorCard} style={box} aria-label="بطاقة الترحيب على باب المكتبة" role="img">
      {image ? (
        <img src={image} alt="" />
      ) : (
        <>
          {text && <span className={styles.doorCardText}>{text}</span>}
          <span className={styles.doorCardFrom}>من:</span>
        </>
      )}
      <i data-pin="tl" />
      <i data-pin="tr" />
      <i data-pin="bl" />
      <i data-pin="br" />
    </div>
  );
}

export function SceneCards({ cards }: { cards: SceneCard[] }) {
  return (
    <>
      {cards.map((c, i) => {
        const pos: CSSProperties = { width: c.width, height: c.height, left: c.left, top: c.top, right: c.right, bottom: c.bottom };
        if (c.kind === 'window')
          return (
            <div key={i} className={styles.sceneWindow} style={pos} data-obstacle="" data-scene-card={c.kind}>
              <div className={styles.windowBar} aria-hidden="true">
                <span />
                <span />
                <span />
                <b>{c.title}</b>
              </div>
              <div className={styles.sceneWindowBody}>
                {c.text && <p className={c.wavy ? styles.wavyText : undefined}>{c.text}</p>}
                {c.desktop && (
                  <div className={styles.messyDesktop}>
                    {c.desktop.map((n) => (
                      <span key={n}>
                        <ItemImage image="icon:file" />
                        {n}
                      </span>
                    ))}
                  </div>
                )}
                {c.drawing === 'sunScribble' && <SunScribble />}
              </div>
            </div>
          );
        if (c.kind === 'sign')
          return (
            <div key={i} className={styles.placeSign} style={pos} data-obstacle="" data-scene-card={c.kind}>
              {c.text}
            </div>
          );
        if (c.kind === 'board')
          return (
            <div key={i} className={styles.sceneBoard} style={pos} data-obstacle="" data-scene-card={c.kind}>
              {c.text}
            </div>
          );
        if (c.kind === 'password')
          return (
            <div key={i} className={styles.sceneCard} style={pos} data-obstacle="" data-scene-card={c.kind}>
              <span className={styles.sceneCardHead}>{c.title}</span>
              <span className={styles.passwordField}>{c.text}</span>
            </div>
          );
        if (c.kind === 'notice')
          return (
            <div key={i} className={styles.sceneNotice} style={pos} data-obstacle="" data-scene-card={c.kind}>
              <span className={styles.avatarDot} aria-hidden="true" />
              <span>
                <b>{c.title}</b>
                <span>{c.text}</span>
              </span>
            </div>
          );
        return (
          <div key={i} className={styles.sceneMessage} style={pos} data-obstacle="" data-scene-card={c.kind}>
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
