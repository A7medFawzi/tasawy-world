'use client';

import { useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from 'react';
import type { Builder, Canvas as CanvasData, Click, FileItem, Files, Typing } from '@/lib/lesson-types';
import { toArabicDigits } from '@/lib/arabic';
import { mixed } from '@/lib/mix';
import { playChime, playTap } from '@/engine/sound';
import { scaled } from '@/engine/timing';
import { CheckIcon, PaintIcon, TapCue, type PaintTool } from './parts';
import type { ActivityProgress, ActivityResult } from './activities';
import styles from './lesson.module.css';
import { ltr } from './ltr';

interface ActivityProps {
  shown: number;
  open: boolean;
  solved: boolean;
  onResult: (r: ActivityResult) => void;
  onComplete: () => void;
  /** Progress inside the activity, for a mid-activity line (scripts doc). */
  onProgress?: (p: ActivityProgress) => void;
}

const OK_TITLE = 'إجابة صحيحة!';
const RETRY_TITLE = 'جرّب مرة أخرى';

/** Stage scale (the stage is drawn with transform: scale). */
function stageScale(el: Element): { scale: number; rect: DOMRect } {
  const stage = el.closest('[data-testid="stage"]');
  const rect = (stage ?? el).getBoundingClientRect();
  return { scale: rect.width / 1280 || 1, rect };
}

/* ======================= click: bubble popping (2.1) ======================= */

/**
 * Scripts doc (2.1 s3): «فقاعات ملونة تطفو ببطء. في البداية كبيرة، ثم تصغر تدريجياً.»
 * Ten bubbles, no timer, nothing runs away from the cursor (activities.md): they drift slowly
 * and bounce off the edges and each other, so the child moves the mouse to each one.
 */
const BUBBLE_COLORS = ['#FFD36B', '#9EE0D6', '#F7A9C4', '#B9D7FF', '#FFC48C', '#C9B8EC'];
/** First bubble 120 px, last 60 px (kids' targets stay ≥ 56 px). */
const BIG = 120;
const SMALL = 60;
/** A few at once, so each one is a new place to reach. */
const VISIBLE = 3;
/** Drift in px per second, a little faster as the bubbles get smaller (founder: a bit faster than 34–52). */
const SPEED_FIRST = 48;
const SPEED_LAST = 72;
const RING_DOTS = [
  [-38, 0], [38, 0], [0, -38], [0, 38], [-27, -27], [27, -27], [-27, 27], [27, 27],
] as const;

interface Floater { x: number; y: number; vx: number; vy: number; size: number; color: string }

/** Deterministic 0..1 from a bubble number (same game every time, easy to test). */
function rand(id: number, salt: number): number {
  const v = Math.sin((id + 1) * 12.9898 + salt * 78.233) * 43758.5453;
  return v - Math.floor(v);
}

function sizeOf(id: number, count: number): number {
  return Math.round(BIG - ((BIG - SMALL) * id) / Math.max(1, count - 1));
}

/** A free place: inside the field, clear of the other bubbles and away from where one just popped. */
function place(id: number, count: number, w: number, h: number, others: Floater[], avoid: { x: number; y: number } | null): Floater {
  const size = sizeOf(id, count);
  const speed = SPEED_FIRST + ((SPEED_LAST - SPEED_FIRST) * id) / Math.max(1, count - 1);
  const angle = rand(id, 3) * Math.PI * 2;
  let best = { x: 0, y: 0, score: -Infinity };
  for (let t = 0; t < 40; t++) {
    const x = rand(id, 10 + t) * Math.max(0, w - size);
    const y = rand(id, 60 + t) * Math.max(0, h - size);
    const cx = x + size / 2;
    const cy = y + size / 2;
    let gap = Infinity;
    for (const o of others) gap = Math.min(gap, Math.hypot(cx - (o.x + o.size / 2), cy - (o.y + o.size / 2)) - (size + o.size) / 2);
    const away = avoid ? Math.hypot(cx - avoid.x, cy - avoid.y) : 999;
    const score = Math.min(gap, 24) + Math.min(away, 200) / 4;
    if (gap >= 24 && away >= 160) return { x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, size, color: BUBBLE_COLORS[id % BUBBLE_COLORS.length]! };
    if (score > best.score) best = { x, y, score };
  }
  return { x: best.x, y: best.y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, size, color: BUBBLE_COLORS[id % BUBBLE_COLORS.length]! };
}

/** One step of the drift: walls and bubble-to-bubble bounces, so they never overlap. */
function walls(b: Floater, w: number, h: number) {
  if (b.x < 0) { b.x = 0; b.vx = Math.abs(b.vx); }
  if (b.x > w - b.size) { b.x = w - b.size; b.vx = -Math.abs(b.vx); }
  if (b.y < 0) { b.y = 0; b.vy = Math.abs(b.vy); }
  if (b.y > h - b.size) { b.y = h - b.size; b.vy = -Math.abs(b.vy); }
}

function drift(all: Floater[], dt: number, w: number, h: number) {
  for (const b of all) {
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    walls(b, w, h);
  }
  for (let i = 0; i < all.length; i++) {
    for (let j = i + 1; j < all.length; j++) {
      const a = all[i]!;
      const b = all[j]!;
      const dx = b.x + b.size / 2 - (a.x + a.size / 2);
      const dy = b.y + b.size / 2 - (a.y + a.size / 2);
      const d = Math.hypot(dx, dy) || 1;
      const min = (a.size + b.size) / 2 + 8;
      if (d >= min) continue;
      const nx = dx / d;
      const ny = dy / d;
      // push apart, then swap the speed along the line between them
      const push = (min - d) / 2;
      a.x -= nx * push; a.y -= ny * push;
      b.x += nx * push; b.y += ny * push;
      const va = a.vx * nx + a.vy * ny;
      const vb = b.vx * nx + b.vy * ny;
      if (va - vb > 0) {
        a.vx += (vb - va) * nx; a.vy += (vb - va) * ny;
        b.vx += (va - vb) * nx; b.vy += (va - vb) * ny;
      }
    }
  }
  // a push apart never leaves the field
  for (const b of all) walls(b, w, h);
}

export function ClickActivity({ click, open, solved, onResult, onComplete }: ActivityProps & { click: Click }) {
  const [popped, setPopped] = useState(solved ? click.count : 0);
  const count = useRef(solved ? click.count : 0);
  const [live, setLive] = useState<number[]>(() => (solved ? [] : Array.from({ length: Math.min(VISIBLE, click.count) }, (_, i) => i)));
  const nextId = useRef(solved ? click.count : Math.min(VISIBLE, click.count));
  const field = useRef<HTMLDivElement>(null);
  const floaters = useRef(new Map<number, Floater>());
  const els = useRef(new Map<number, HTMLButtonElement>());
  const timers = useRef<number[]>([]);
  const [ring, setRing] = useState<{ x: number; y: number; color: string; k: number } | null>(null);
  const [, setPlaced] = useState(0);

  // clientWidth is rounded to whole pixels: keep 1 px back so a bubble never pokes past the edge
  const dims = () => ({ w: (field.current?.clientWidth || 765) - 1, h: (field.current?.clientHeight || 281) - 1 });
  function ensure(id: number, avoid: { x: number; y: number } | null = null): Floater {
    let f = floaters.current.get(id);
    if (!f) {
      const { w, h } = dims();
      f = place(id, click.count, w, h, [...floaters.current.values()], avoid);
      floaters.current.set(id, f);
    }
    return f;
  }

  // the drift: positions live in a ref and go straight to the DOM, no re-render per frame
  useEffect(() => {
    const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const { w, h } = dims();
      if (!still) drift([...floaters.current.values()], dt, w, h);
      for (const [id, f] of floaters.current) {
        const el = els.current.get(id);
        if (el) el.style.transform = `translate(${f.x}px, ${f.y}px)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    setPlaced((n) => n + 1);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  function pop(id: number) {
    const f = floaters.current.get(id);
    if (!open || !f) return;
    playTap();
    const at = { x: f.x + f.size / 2, y: f.y + f.size / 2 };
    setRing({ ...at, color: f.color, k: Date.now() });
    floaters.current.delete(id);
    els.current.delete(id);
    setLive((l) => l.filter((x) => x !== id));
    if (nextId.current < click.count) {
      const nid = nextId.current++;
      // the next one floats in a moment later, away from where this one popped
      timers.current.push(
        window.setTimeout(() => {
          ensure(nid, at);
          setLive((l) => [...l, nid]);
        }, scaled(600)),
      );
    }
    const n = ++count.current;
    setPopped(n);
    if (n === click.count) {
      playChime();
      onResult({ tone: 'ok', title: OK_TITLE, line: click.success });
      onComplete();
    }
  }

  return (
    <div className={styles.clickGame}>
      <div className={styles.clickHead}>
        {click.prompt && <h2 className={styles.panelTitle}>{ltr(click.prompt)}</h2>}
        <span className={styles.clickDots} role="progressbar" aria-valuemin={0} aria-valuemax={click.count} aria-valuenow={popped} aria-label="الفقاعات">
          {Array.from({ length: click.count }, (_, i) => (
            <span key={i} data-on={i < popped} />
          ))}
        </span>
      </div>
      <div className={styles.clickField} dir="ltr" ref={field}>
        {live.map((id) => {
          const f = ensure(id);
          return (
            <button
              key={id}
              ref={(el) => {
                if (el) {
                  els.current.set(id, el);
                  el.style.transform = `translate(${f.x}px, ${f.y}px)`;
                }
              }}
              type="button"
              className={styles.bubbleTarget}
              aria-label={`فقاعة ${toArabicDigits(id + 1)}`}
              aria-disabled={!open || undefined}
              style={{ width: f.size, height: f.size, '--color': f.color } as CSSProperties}
              onPointerDown={(e) => {
                // a moving target: the press itself pops it (a click can land after it has moved on)
                if (e.button === 0) pop(id);
              }}
              // keyboard and screen readers (and a click that still lands on it)
              onClick={() => pop(id)}
            />
          );
        })}
        {ring && (
          <span key={ring.k} className={styles.clickRing} style={{ left: ring.x, top: ring.y, '--color': ring.color } as CSSProperties} aria-hidden="true">
            <i />
            {RING_DOTS.map(([dx, dy], j) => (
              <b key={j} style={{ left: dx, top: dy }} />
            ))}
          </span>
        )}
      </div>
    </div>
  );
}

/* ======================= on-screen keyboard ======================= */

const AR_ROWS = [
  ['١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩', '٠', 'Backspace'],
  ['ض', 'ص', 'ث', 'ق', 'ف', 'غ', 'ع', 'ه', 'خ', 'ح', 'ج'],
  ['ش', 'س', 'ي', 'ب', 'ل', 'ا', 'ت', 'ن', 'م', 'ك', 'ط', 'Enter'],
  ['ء', 'ؤ', 'ر', 'ى', 'ة', 'و', 'ز', 'ظ', 'أ', '.'],
  ['Lang', ' '],
];
const EN_ROWS = [
  ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', 'Backspace'],
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'Enter'],
  ['z', 'x', 'c', 'v', 'b', 'n', 'm', '.'],
  ['Lang', ' '],
];
/** Name fields (2.3 rename, 2.4 save): letters only, so the keyboard fits the panel at 44 px keys. */
const NAME_ROWS = [
  [...AR_ROWS[1]!, 'Backspace'],
  AR_ROWS[2]!.filter((k) => k !== 'Enter'),
  AR_ROWS[3]!,
  [' '],
];
const KEY_LABEL: Record<string, string> = { Backspace: '⌫', Enter: '↵', Lang: 'ع / E', ' ': 'Space' };
const KEY_NAME: Record<string, string> = { Backspace: 'المسح', Enter: 'الإدخال', Lang: 'تبديل اللغة', ' ': 'المسافة' };

export function OnScreenKeyboard({
  layout,
  glow,
  hint,
  onKey,
  disabled,
}: {
  layout: 'ar' | 'en' | 'name';
  /** The key to press next (gold). */
  glow: string | null;
  /** After a wrong key, the right key lights in another colour. */
  hint: boolean;
  onKey: (key: string) => void;
  disabled?: boolean;
}) {
  const rows = layout === 'name' ? NAME_ROWS : layout === 'ar' ? AR_ROWS : EN_ROWS;
  const norm = (k: string) => (layout === 'en' ? k.toLowerCase() : k);
  return (
    // Keys sit as on a real keyboard (١ and ض on the left, ⌫ on the right) in both languages (board L21-05).
    <div className={styles.keyboard} dir="ltr" role="group" aria-label="لوحة المفاتيح">
      {rows.map((row, r) => (
        <div key={r} className={styles.keyRow}>
          {row.map((k) => (
            <button
              key={k}
              type="button"
              className={styles.key}
              data-wide={k === ' ' || undefined}
              data-special={k.length > 1 || undefined}
              data-glow={glow !== null && norm(glow) === norm(k) ? (hint ? 'hint' : 'next') : undefined}
              aria-label={KEY_NAME[k] ?? k}
              aria-disabled={disabled || undefined}
              onClick={() => !disabled && onKey(k)}
            >
              {KEY_LABEL[k] ?? k}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}

/* ======================= typing (2.2) ======================= */

/** Nothing the child types is stored or sent (CLAUDE.md §3 rule 6). */
export function TypingActivity({ typing, open, solved, onResult, onComplete }: ActivityProps & { typing: Typing }) {
  const chars = useMemo(() => [...typing.target], [typing.target]);
  const [layout, setLayout] = useState<'ar' | 'en'>(typing.switchFirst && !solved ? 'ar' : typing.layout);
  // On a «switch the language first» slide the keyboard must be in the target's language before
  // typing; the language key (on screen, or the real keyboard's switch) changes it at any time.
  const switched = !typing.switchFirst || layout === typing.layout;
  const [pos, setPos] = useState(solved ? chars.length : 0);
  const [hint, setHint] = useState(false);
  const [shake, setShake] = useState(0);
  const done = pos >= chars.length;
  const expected = !switched ? 'Lang' : (chars[pos] ?? null);
  const said = useRef(false);

  function wrong() {
    playTap(); // gentle shake of the slot, never an error sound
    setHint(true);
    setShake((n) => n + 1);
    if (typing.retry && !said.current) {
      said.current = true;
      onResult({ tone: 'retry', title: RETRY_TITLE, line: typing.retry });
    }
  }

  function press(key: string, now: 'ar' | 'en' = layout) {
    if (!open || done) return;
    if (key === 'Lang' && typing.switchFirst) {
      playTap();
      setHint(false);
      setLayout(now === 'ar' ? 'en' : 'ar');
      return;
    }
    const want = typing.switchFirst && now !== typing.layout ? 'Lang' : (chars[pos] ?? null);
    if (want === null) return;
    const same = now === 'en' || want === 'Lang' ? key.toLowerCase() === want.toLowerCase() : key === want;
    if (!same) return wrong();
    playTap();
    setHint(false);
    const next = pos + 1;
    setPos(next);
    if (next === chars.length) {
      playChime();
      onResult({ tone: 'ok', title: OK_TITLE, line: typing.success });
      onComplete();
    }
  }

  // The physical keyboard works too. Its language switch (Alt+Shift, Ctrl+Shift, Win/Ctrl+Space)
  // cannot be read directly, so the letters tell: a Latin letter means the keyboard is in English,
  // an Arabic one that it is in Arabic, and the on-screen keyboard follows.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const shortcut =
        (e.key === 'Shift' && (e.altKey || e.ctrlKey)) || ((e.key === 'Alt' || e.key === 'Control') && e.shiftKey) || (e.key === ' ' && (e.metaKey || e.ctrlKey));
      if (shortcut) {
        if (typing.switchFirst) press('Lang');
        return;
      }
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      // Enter/Space on a focused on-screen button already press that button.
      if (e.target instanceof HTMLElement && e.target.closest('button') && (e.key === 'Enter' || e.key === ' ')) return;
      if (e.key.length === 1 || e.key === 'Backspace' || e.key === 'Enter') {
        e.preventDefault();
        if (typing.switchFirst && open && !done) {
          const lang = /^[a-z]$/i.test(e.key) ? 'en' : /^[\u0600-\u06FF]$/.test(e.key) ? 'ar' : null;
          if (lang && lang !== layout) {
            setLayout(lang);
            setHint(false);
            // An Arabic letter where English is wanted: the language key glows as the hint.
            if (lang !== typing.layout) return wrong();
            return press(e.key, lang);
          }
        }
        press(e.key);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <div className={styles.typing}>
      {typing.switchFirst ? (
        // Board L22-05: beside the task, a chip that turns green once the keyboard is in English
        <div className={styles.typingHead}>
          {typing.prompt && <h2 className={styles.panelTitle}>{ltr(typing.prompt)}</h2>}
          <span className={styles.langChip} data-on={switched || undefined} dir="ltr" aria-hidden="true">
            ع
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
            EN
          </span>
        </div>
      ) : (
        typing.prompt && <h2 className={styles.panelTitle}>{ltr(typing.prompt)}</h2>
      )}
      {typing.showTarget ? (
        // A whole sentence (board L22-04): the sentence to copy, then the field it is typed into;
        // each typed space shows as a gold mark so the child sees the gaps between words.
        <>
          <p className={styles.typingTarget}>{typing.display}</p>
          <div className={styles.typingField} dir={typing.layout === 'ar' ? 'rtl' : 'ltr'} data-shake={shake ? shake % 2 : undefined} aria-live="polite" aria-label={chars.slice(0, pos).join('')}>
            {/* whole words in one text run, so Arabic letters join; each space is a gold mark */}
            {chars
              .slice(0, pos)
              .join('')
              .split(' ')
              .flatMap((w, i) => (i === 0 ? [<span key={i}>{w}</span>] : [<span key={`s${i}`} className={styles.spaceMark} aria-hidden="true" />, <span key={i}>{w}</span>]))}
            {!done && <span className={styles.fieldCaret} aria-hidden="true" />}
          </div>
        </>
      ) : (
        <div className={styles.slots2} dir={typing.layout === 'ar' ? 'rtl' : 'ltr'} data-shake={shake ? shake % 2 : undefined} aria-live="polite">
          {chars.map((c, i) => (
            <span key={i} className={styles.letterSlot} data-state={i < pos ? 'done' : i === pos && switched ? 'next' : 'todo'} data-space={c === ' ' || undefined}>
              {c === ' ' ? '' : c}
            </span>
          ))}
        </div>
      )}
      <OnScreenKeyboard layout={layout} glow={done ? null : expected} hint={hint} onKey={press} disabled={!open || done} />
    </div>
  );
}

/* ======================= files (2.3, 2.4) ======================= */

/** Folder colours of board L23-04, in folder order: gold, sky, orange (fill, outline). */
const FOLDER_TONES: [string, string][] = [
  ['#FFBE21', '#E09A00'],
  ['#7CC3EA', '#4FA3D1'],
  ['#FF8A65', '#E5603A'],
];

function FileIcon({ type, size = 40, tone = 0 }: { type: FileItem['type'] | 'folder'; size?: number; tone?: number }) {
  if (type === 'folder') {
    const [fill, line] = FOLDER_TONES[tone % FOLDER_TONES.length]!;
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
        <path d="M6 16a4 4 0 014-4h14l6 6h24a4 4 0 014 4v28a4 4 0 01-4 4H10a4 4 0 01-4-4z" fill={fill} stroke={line} strokeWidth="3" />
      </svg>
    );
  }
  const color = type === 'drawing' ? '#FF8A65' : type === 'photo' ? '#5DC28E' : '#7CC3EA';
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <path d="M14 6h24l12 12v38a2 2 0 01-2 2H14a2 2 0 01-2-2V8a2 2 0 012-2z" fill="#fff" stroke={color} strokeWidth="3" strokeLinejoin="round" />
      <path d="M38 6v12h12" fill={color} stroke={color} strokeWidth="3" strokeLinejoin="round" />
      {type === 'drawing' && <circle cx="31" cy="38" r="8" fill={color} />}
      {type === 'photo' && <path d="M18 48l9-11 7 8 5-5 8 8z" fill={color} />}
      {type === 'story' && <path d="M20 30h22M20 37h22M20 44h16" stroke={color} strokeWidth="3" strokeLinecap="round" />}
    </svg>
  );
}

/** Board L23-06: the recycle bin, sky blue with dark outline. */
function BinIcon({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <path d="M16 20h32l-3 34a3 3 0 01-3 3H22a3 3 0 01-3-3z" fill="#DDF0FB" stroke="#240F60" strokeWidth="3" strokeLinejoin="round" />
      <path d="M12 20h40M26 14h12" stroke="#240F60" strokeWidth="3" strokeLinecap="round" />
      <path d="M27 28v22M37 28v22" stroke="#7CC3EA" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/** Drag (mouse, pen or finger) or tap-then-tap: shared by sorting files into folders. */
function useDragTap(open: boolean, onDrop: (itemId: string, targetId: string, el: Element) => void) {
  const [selected, setSelected] = useState<string | null>(null);
  const [drag, setDrag] = useState<{ id: string; dx: number; dy: number } | null>(null);
  const start = useRef<{ x: number; y: number; scale: number; moved: boolean } | null>(null);
  const itemProps = (id: string) => ({
    'aria-pressed': selected === id,
    'data-dragging': drag?.id === id || undefined,
    style: drag?.id === id ? ({ transform: `translate(${drag.dx}px, ${drag.dy}px)` } as CSSProperties) : undefined,
    onDragStart: (e: React.DragEvent) => e.preventDefault(),
    onPointerDown: (e: ReactPointerEvent<HTMLButtonElement>) => {
      if (!open || e.button !== 0) return;
      start.current = { x: e.clientX, y: e.clientY, scale: stageScale(e.currentTarget).scale, moved: false };
      e.currentTarget.setPointerCapture(e.pointerId);
      setDrag({ id, dx: 0, dy: 0 });
    },
    onPointerMove: (e: ReactPointerEvent<HTMLButtonElement>) => {
      const st = start.current;
      if (!st) return;
      const dx = (e.clientX - st.x) / st.scale;
      const dy = (e.clientY - st.y) / st.scale;
      if (Math.hypot(dx, dy) > 6) st.moved = true;
      setDrag({ id, dx, dy });
    },
    onPointerUp: (e: ReactPointerEvent<HTMLButtonElement>) => {
      const st = start.current;
      start.current = null;
      setDrag(null);
      if (!st?.moved) {
        setSelected((s) => (s === id ? null : id));
        return;
      }
      const t = document.elementsFromPoint(e.clientX, e.clientY).find((el) => el instanceof HTMLElement && el.dataset.drop);
      if (t instanceof HTMLElement) onDrop(id, t.dataset.drop!, t);
    },
    onPointerCancel: () => {
      start.current = null;
      setDrag(null);
    },
  });
  const targetProps = (id: string) => ({
    'data-drop': id,
    'data-ready': (open && selected !== null) || undefined,
    onClick: (e: React.MouseEvent<HTMLElement>) => {
      if (selected) {
        onDrop(selected, id, e.currentTarget);
        setSelected(null);
      }
    },
  });
  return { selected, setSelected, itemProps, targetProps, dragging: drag !== null || selected !== null };
}

export function FilesActivity({ files, open, solved, onResult, onComplete }: ActivityProps & { files: Files }) {
  switch (files.task) {
    case 'organize':
      return <OrganizeFiles files={files} open={open} solved={solved} onResult={onResult} onComplete={onComplete} />;
    case 'newFolder':
      return <NewFolder files={files} open={open} solved={solved} onResult={onResult} onComplete={onComplete} />;
    case 'restore':
      return <RestoreFile files={files} open={open} solved={solved} onResult={onResult} onComplete={onComplete} />;
    case 'save':
      return <SaveFile files={files} open={open} solved={solved} onResult={onResult} onComplete={onComplete} />;
  }
}

type FilesProps = Omit<ActivityProps, 'shown'> & { files: Files };

function DesktopWindow({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className={styles.window}>
      <div className={styles.windowBar} aria-hidden="true">
        <span />
        <span />
        <span />
        <b>{title}</b>
      </div>
      <div className={styles.windowBody}>{children}</div>
    </div>
  );
}

function OrganizeFiles({ files, open, solved, onResult, onComplete }: FilesProps) {
  const list = files.files ?? [];
  // the scripts list the files folder by folder; the desk shows them mixed (lib/mix.ts)
  const desk = useMemo(() => mixed(list, list.map((f) => f.name).join('|'), (f) => f.folder ?? ''), [list]);
  const [placed, setPlaced] = useState<Record<string, string>>(() =>
    solved ? Object.fromEntries(list.map((f) => [f.name, f.folder!])) : {},
  );
  const [shake, setShake] = useState<{ id: string; n: number } | null>(null);
  const dt = useDragTap(open, (name, folder) => {
    const f = list.find((x) => x.name === name)!;
    if (f.folder === folder) {
      playTap();
      const next = { ...placed, [name]: folder };
      setPlaced(next);
      if (Object.keys(next).length === list.length) {
        playChime();
        onResult({ tone: 'ok', title: OK_TITLE, line: files.success });
        onComplete();
      }
    } else {
      playTap();
      setShake((s) => ({ id: name, n: (s?.n ?? 0) + 1 }));
      onResult({ tone: 'retry', title: RETRY_TITLE, line: files.retry });
    }
  });
  return (
    <div className={styles.filesTask}>
      {files.prompt && <h2 className={styles.panelTitle}>{ltr(files.prompt)}</h2>}
      <div className={styles.folders}>
        {(files.folders ?? []).map((folder, i) => (
          // board L23-04: each folder has its colour; a placed file sits inside it as a small green tile
          <button
            key={folder}
            type="button"
            className={styles.folderDrop}
            style={{ '--folder-tone': FOLDER_TONES[i % FOLDER_TONES.length]![0] } as CSSProperties}
            aria-label={dt.selected ? `انقل إلى: ${folder}` : folder}
            {...dt.targetProps(folder)}
          >
            <FileIcon type="folder" size={44} tone={i} />
            <b className={styles.folderTitle}>{folder}</b>
            <span className={styles.folderFiles}>
              {list
                .filter((f) => placed[f.name] === folder)
                .map((f) => (
                  <span key={f.name} className={styles.fileTile} data-placed="">
                    <FileIcon type={f.type} size={28} />
                    {f.name.split(' ').slice(1).join(' ') || f.name}
                  </span>
                ))}
            </span>
          </button>
        ))}
      </div>
      <div className={styles.desk} role="group" aria-label="الملفات">
        {desk
          .filter((f) => !placed[f.name])
          .map((f) => (
            <button
              key={f.name}
              type="button"
              className={styles.fileIcon}
              data-shake={shake?.id === f.name ? shake.n % 2 : undefined}
              aria-disabled={!open || undefined}
              {...dt.itemProps(f.name)}
            >
              <FileIcon type={f.type} />
              <span>{f.name}</span>
            </button>
          ))}
      </div>
    </div>
  );
}

/** A name typed with the on-screen keyboard (or the suggestion). The name is not stored. */
function NameField({ label, value, onChange, suggestion, suggestionLabel, open, showValue = true }: { label: string; value: string; onChange: (v: string) => void; suggestion?: string; suggestionLabel?: string; open: boolean; showValue?: boolean }) {
  return (
    <div className={styles.nameField}>
      {showValue && (
        <div className={styles.nameRow}>
          <span className={styles.nameLabel}>{label}</span>
          <span className={styles.nameValue} data-testid="name-value" aria-live="polite">
            {value}
            <span className={styles.caret} aria-hidden="true" />
          </span>
        </div>
      )}
      {suggestion && (
        <div className={styles.suggest}>
          {suggestionLabel && <span>{suggestionLabel}</span>}
          <button type="button" className={styles.suggestChip} onClick={() => open && onChange(suggestion)}>
            {suggestion}
          </button>
        </div>
      )}
      <NameKeyboard value={value} onChange={onChange} open={open} />
    </div>
  );
}

/** Typing a name works with the on-screen keys and with a real keyboard (founder, Unit 2 round 3). */
function NameKeyboard({ value, onChange, open, onEnter }: { value: string; onChange: (v: string) => void; open: boolean; onEnter?: () => void }) {
  const type = (k: string) => {
    if (k === 'Backspace') onChange([...value].slice(0, -1).join(''));
    else if (k.length === 1) onChange(value + k);
  };
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const t = e.target;
      if (t instanceof HTMLElement && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
      if (e.key === 'Enter') {
        // Enter on a focused button presses that button; otherwise it confirms the name.
        if (!(t instanceof HTMLElement && t.closest('button')) && onEnter) {
          e.preventDefault();
          onEnter();
        }
        return;
      }
      if (e.key === 'Backspace' || e.key.length === 1) {
        // Space types a space here, even when a button still has the focus.
        e.preventDefault();
        playTap();
        type(e.key);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });
  return (
    <OnScreenKeyboard
      layout="name"
      glow={null}
      hint={false}
      disabled={!open}
      onKey={(k) => {
        playTap();
        type(k);
      }}
    />
  );
}

function NewFolder({ files, open, solved, onResult, onComplete }: FilesProps) {
  const [made, setMade] = useState(solved);
  const [name, setName] = useState(solved ? (files.suggestion ?? '') : '');
  const [named, setNamed] = useState(solved);
  const [moved, setMoved] = useState(solved);
  const file = files.file!;
  const dt = useDragTap(open && named, (_, target) => {
    if (target !== 'new') return;
    playChime();
    setMoved(true);
    onResult({ tone: 'ok', title: OK_TITLE, line: files.success });
    onComplete();
  });
  const naming = made && !named;
  // Wordless guidance (founder, Dec 2026): a hand shows the next thing to do: the new-folder button,
  // then the suggested name (or ✓ once a name is typed), then a file gliding into the new folder.
  const cue = !open || moved ? null : !made ? 'new' : naming ? (name.trim() ? 'confirm' : 'suggest') : 'drag';
  const desk = useRef<HTMLDivElement>(null);
  const fileEl = useRef<HTMLButtonElement>(null);
  const folderEl = useRef<HTMLButtonElement>(null);
  const [glide, setGlide] = useState<{ x: number; y: number; dx: number; dy: number } | null>(null);
  useEffect(() => {
    if (cue !== 'drag') return setGlide(null);
    const f = fileEl.current;
    const d = folderEl.current;
    if (!f || !d) return;
    // layout px inside the desk (the stage is scaled, offsets are not)
    setGlide({ x: f.offsetLeft + f.offsetWidth / 2, y: f.offsetTop + 30, dx: d.offsetLeft - f.offsetLeft, dy: d.offsetTop - f.offsetTop });
  }, [cue]);
  return (
    <div className={styles.filesTask} data-compact="" data-naming={naming || undefined}>
      {files.prompt && <h2 className={styles.panelTitle}>{ltr(files.prompt)}</h2>}
      {/* board L23-05: the toolbar holds the new-folder button and the suggested name */}
      <div className={styles.filesBar}>
        <button type="button" className={styles.newFolderButton} data-cue={cue === 'new' || undefined} aria-disabled={!open || made || undefined} onClick={() => open && !made && (playTap(), setMade(true))}>
          + {files.newFolderLabel}
          {cue === 'new' && <TapCue />}
        </button>
        {files.suggestion && (
          <span className={styles.suggest}>
            {files.suggestionLabel && <span>{files.suggestionLabel}</span>}
            <button type="button" className={styles.suggestChip} data-cue={cue === 'suggest' || undefined} aria-disabled={!naming || undefined} onClick={() => open && naming && (playTap(), setName(files.suggestion!))}>
              {files.suggestion}
              {cue === 'suggest' && <TapCue />}
            </button>
          </span>
        )}
      </div>
      <div className={styles.desk2} ref={desk}>
        {made && (
          <button
            ref={folderEl}
            type="button"
            className={styles.fileIcon}
            data-cue={cue === 'drag' || undefined}
            aria-label={name || files.newFolderLabel}
            {...(named ? dt.targetProps('new') : {})}
          >
            <FileIcon type="folder" size={56} />
            {/* the folder's own label is the name field while it is being named */}
            <span className={styles.folderName} data-editing={naming || undefined} data-testid={naming ? 'name-value' : undefined} aria-live="polite">
              {name}
              {naming && <span className={styles.caret} aria-hidden="true" />}
            </span>
            {moved && (
              <span className={styles.fileChip} data-placed="">
                <FileIcon type={file.type} size={22} />
                {file.name}
              </span>
            )}
          </button>
        )}
        {!moved && (
          <button ref={fileEl} type="button" className={styles.fileIcon} aria-disabled={!open || !named || undefined} {...dt.itemProps(file.name)}>
            <FileIcon type={file.type} />
            <span>{file.name}</span>
          </button>
        )}
        {glide && !dt.dragging && (
          // a faint copy of the file glides into the folder, with the hand on it, again and again
          <span
            className={styles.dragHint}
            data-testid="drag-hint"
            aria-hidden="true"
            style={{ left: glide.x, top: glide.y, '--dx': `${glide.dx}px`, '--dy': `${glide.dy}px` } as CSSProperties}
          >
            <FileIcon type={file.type} size={40} />
            <TapCue drag />
          </span>
        )}
      </div>
      {naming && (
        <div className={styles.nameBox}>
          <NameKeyboard value={name} onChange={setName} open={open} onEnter={() => name.trim() && (playTap(), setNamed(true))} />
          <button type="button" className={styles.confirmName} data-cue={cue === 'confirm' || undefined} aria-label="تمّ" aria-disabled={!name.trim() || undefined} onClick={() => name.trim() && (playTap(), setNamed(true))}>
            <CheckIcon size={22} />
            {cue === 'confirm' && <TapCue />}
          </button>
        </div>
      )}
    </div>
  );
}

function RestoreFile({ files, open, solved, onResult, onComplete }: FilesProps) {
  const [binOpen, setBinOpen] = useState(solved);
  const [picked, setPicked] = useState<string | null>(null);
  const [restored, setRestored] = useState(solved);
  const target = (files.bin ?? []).find((f) => f.target)!;
  const step = restored ? 3 : picked ? 2 : binOpen ? 1 : 0;
  return (
    <div className={styles.filesTask}>
      {files.prompt && <h2 className={styles.panelTitle}>{ltr(files.prompt)}</h2>}
      {/* Board L23-06: the bin is a window across the panel; its title bar opens it */}
      <div className={styles.binWindow} data-open={binOpen || undefined}>
        <button type="button" className={styles.binBar} aria-expanded={binOpen} aria-disabled={!open || undefined} onClick={() => open && !binOpen && (playTap(), setBinOpen(true))}>
          <BinIcon size={34} />
          <b>{files.binLabel}</b>
        </button>
        <div className={styles.binBody}>
          {binOpen ? (
            <div className={styles.binList} role="listbox" aria-label={files.binLabel}>
              {(files.bin ?? [])
                .filter((f) => !(restored && f.target))
                .map((f) => (
                  <button
                    key={f.name}
                    type="button"
                    role="option"
                    aria-selected={picked === f.name}
                    className={styles.binFile}
                    onClick={() => open && !restored && (playTap(), setPicked(f.name))}
                  >
                    <FileIcon type={f.type} size={60} />
                    <span>{f.name}</span>
                  </button>
                ))}
            </div>
          ) : (
            <span className={styles.binClosed} aria-hidden="true">
              <BinIcon size={64} />
            </span>
          )}
          {binOpen && (
            <button
              type="button"
              className={styles.restoreButton}
              aria-disabled={!picked || restored || undefined}
              onClick={() => {
                if (!picked || restored) return;
                if (picked !== target.name) {
                  playTap();
                  onResult({ tone: 'retry', title: RETRY_TITLE, line: files.retry });
                  return;
                }
                playChime();
                setRestored(true);
                onResult({ tone: 'ok', title: OK_TITLE, line: files.success });
                onComplete();
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 12a8 8 0 11-2.3-5.6" />
                <path d="M20 4v5h-5" />
              </svg>
              {files.restoreLabel}
            </button>
          )}
        </div>
      </div>
      {files.steps && (
        <ol className={styles.miniSteps} data-big="">
          {files.steps.map((s, i) => (
            <li key={s} data-done={i < step || undefined}>
              <span aria-hidden="true">{i < step ? <CheckIcon size={22} /> : toArabicDigits(i + 1)}</span>
              {s}
            </li>
          ))}
        </ol>
      )}
      {restored && (
        <span className={styles.restoredFile} data-restored="">
          <FileIcon type={target.type} size={40} />
          <span>{target.name}</span>
        </span>
      )}
    </div>
  );
}

/* ---- the welcome card made in 2.4 s5 is kept for the save step (2.4 s6) ---- */

const CARD_KEY = 'tasawy.guest.card';
let cardImage: string | null = null;
let cardFrom = '';

/** Kept in memory only until the child saves the card in s6 (CLAUDE.md §3 rule 6). */
export function keepCard(dataUrl: string, from: string) {
  cardImage = dataUrl;
  cardFrom = from;
}

/** Saves the child's card on this device only (guest mode; CLAUDE.md §3 rules 9 and 13). */
function saveCardOnDevice(name: string, folder: string) {
  if (!cardImage) return;
  try {
    window.localStorage.setItem(CARD_KEY, JSON.stringify({ name, folder, image: cardImage, from: cardFrom, savedAt: new Date().toISOString() }));
  } catch {
    // storage full or blocked: the card still shows; nothing else is affected
  }
}

export function savedCard(): { name: string; image: string; from?: string } | null {
  try {
    const raw = window.localStorage.getItem(CARD_KEY);
    return raw ? (JSON.parse(raw) as { name: string; image: string; from?: string }) : null;
  } catch {
    return null;
  }
}

function SaveFile({ files, open, solved, onResult, onComplete }: FilesProps) {
  const [name, setName] = useState(solved ? (files.suggestion ?? '') : '');
  const [saved, setSaved] = useState(solved);
  // The keyboard shows only while the name is being typed, so the window fits the panel.
  const [editing, setEditing] = useState(false);
  return (
    <div className={styles.filesTask}>
      {files.prompt && <h2 className={styles.panelTitle}>{ltr(files.prompt)}</h2>}
      <DesktopWindow title={files.windowTitle ?? ''}>
        <div className={styles.saveForm}>
          {editing ? (
            <div className={styles.nameBox}>
              <NameField label={files.nameLabel ?? ''} value={name} onChange={setName} suggestion={files.suggestion} open={open} />
              <button type="button" className={styles.confirmName} aria-label="تمّ" onClick={() => (playTap(), setEditing(false))}>
                <CheckIcon size={22} />
              </button>
            </div>
          ) : (
            <>
              <div className={styles.nameRow}>
                <span className={styles.nameLabel}>{files.nameLabel}</span>
                <button type="button" className={styles.nameValue} aria-label={`${files.nameLabel}: ${name}`} disabled={saved} onClick={() => open && setEditing(true)}>
                  {name}
                  {!saved && <span className={styles.caret} aria-hidden="true" />}
                </button>
              </div>
              {!saved && files.suggestion && (
                <div className={styles.suggest}>
                  <button type="button" className={styles.suggestChip} onClick={() => open && (playTap(), setName(files.suggestion!))}>
                    {files.suggestion}
                  </button>
                </div>
              )}
              <div className={styles.nameRow}>
                <span className={styles.nameLabel}>{files.folderLabel}</span>
                <span className={styles.nameValue}>
                  <FileIcon type="folder" size={24} />
                  {files.folder}
                </span>
              </div>
              <div className={styles.saveRow}>
                <button
                  type="button"
                  className={styles.primaryButton}
                  aria-disabled={!open || !name.trim() || saved || undefined}
                  onClick={() => {
                    if (!open || !name.trim() || saved) return;
                    playChime();
                    saveCardOnDevice(name.trim(), files.folder ?? '');
                    setSaved(true);
                    onResult({ tone: 'ok', title: OK_TITLE, line: files.success });
                    onComplete();
                  }}
                >
                  {files.saveLabel}
                </button>
                {saved && (
                  <span className={styles.savedChip} role="status">
                    <CheckIcon size={14} color="var(--feedback-correct-text)" />
                    {files.savedLabel}
                  </span>
                )}
              </div>
            </>
          )}
        </div>
      </DesktopWindow>
    </div>
  );
}

/* ======================= canvas (2.4) ======================= */

type Shape = 'circle' | 'square' | 'triangle' | 'star';
type Tool = 'brush' | 'eraser' | 'bucket' | Shape;
type Action =
  | { kind: 'stroke'; tool: 'brush' | 'eraser'; color: string; width: number; points: [number, number][] }
  | { kind: 'shape'; shape: Shape; x: number; y: number; r: number; color: string; fill: string | null }
  | { kind: 'fill'; target: number | 'background'; color: string };

const COLORS = ['#240F60', '#6D2EC1', '#FE7101', '#FFBE21', '#16A36F', '#7CC3EA', '#F27BA8'];
const COLOR_NAMES = ['كحلي', 'بنفسجي', 'برتقالي', 'أصفر', 'أخضر', 'أزرق', 'وردي'];
const W = 520;
const H = 300;

const SHAPES: Shape[] = ['circle', 'square', 'triangle', 'star'];
const TOOL_NAMES: Record<Tool, string> = { brush: 'الفرشاة', eraser: 'الممحاة', bucket: 'دلو التلوين', circle: 'دائرة', square: 'مربع', triangle: 'مثلث', star: 'نجمة' };

function presetActions(preset?: string): Action[] {
  if (preset !== 'sunScribble') return [];
  const rays: Action[] = Array.from({ length: 8 }, (_, i) => {
    const a = (i / 8) * Math.PI * 2;
    return { kind: 'stroke', tool: 'brush', color: '#FFBE21', width: 8, points: [[260 + Math.cos(a) * 62, 140 + Math.sin(a) * 62], [260 + Math.cos(a) * 84, 140 + Math.sin(a) * 84]] };
  });
  return [
    { kind: 'shape', shape: 'circle', x: 260, y: 140, r: 46, color: '#FFBE21', fill: '#FFBE21' },
    ...rays,
    {
      kind: 'stroke',
      tool: 'brush',
      color: '#262039',
      width: 12,
      points: Array.from({ length: 30 }, (_, i) => [120 + i * 10, 170 - Math.sin(i / 4) * 40] as [number, number]),
    },
  ];
}

/** The outline of a shape tool, centred on (x, y), r from the centre to the edge. */
function shapePath(a: { shape: Shape; x: number; y: number; r: number }): Path2D {
  const p = new Path2D();
  const { x, y, r } = a;
  if (a.shape === 'circle') p.arc(x, y, r, 0, Math.PI * 2);
  else if (a.shape === 'square') p.rect(x - r, y - r, r * 2, r * 2);
  else {
    // triangle: 3 points; star: 5 points with inner corners at 0.45 r
    const n = a.shape === 'triangle' ? 3 : 10;
    for (let k = 0; k < n; k++) {
      const t = -Math.PI / 2 + (k * 2 * Math.PI) / n;
      const rr = a.shape === 'star' && k % 2 ? r * 0.45 : r;
      if (k) p.lineTo(x + rr * Math.cos(t), y + rr * Math.sin(t));
      else p.moveTo(x + rr * Math.cos(t), y + rr * Math.sin(t));
    }
    p.closePath();
  }
  return p;
}

function draw(ctx: CanvasRenderingContext2D, actions: Action[]) {
  ctx.clearRect(0, 0, W, H);
  const shapes: { idx: number; a: Extract<Action, { kind: 'shape' }> }[] = [];
  let bg: string | null = null;
  const fills = new Map<number, string>();
  actions.forEach((a, i) => {
    if (a.kind === 'shape') shapes.push({ idx: i, a });
    if (a.kind === 'fill') {
      if (a.target === 'background') bg = a.color;
      else fills.set(a.target, a.color);
    }
  });
  if (bg) {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);
  }
  // draw in order; eraser strokes cut through everything drawn before them
  actions.forEach((a, i) => {
    if (a.kind === 'shape') {
      ctx.globalCompositeOperation = 'source-over';
      const path = shapePath(a);
      const fill = fills.get(i) ?? a.fill;
      if (fill) {
        ctx.fillStyle = fill;
        ctx.fill(path);
      }
      ctx.lineWidth = 6;
      ctx.lineJoin = 'round';
      ctx.strokeStyle = a.color;
      ctx.stroke(path);
    }
    if (a.kind === 'stroke') {
      ctx.globalCompositeOperation = a.tool === 'eraser' ? 'destination-out' : 'source-over';
      ctx.beginPath();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineWidth = a.tool === 'eraser' ? 28 : a.width;
      ctx.strokeStyle = a.color;
      a.points.forEach(([x, y], k) => (k ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      if (a.points.length === 1) ctx.lineTo(a.points[0]![0] + 0.1, a.points[0]![1]);
      ctx.stroke();
    }
  });
  ctx.globalCompositeOperation = 'source-over';
}

/** Does an eraser stroke pass over a brush stroke? (task 3 of 2.4 s4) */
function erases(eraser: [number, number][], stroke: [number, number][]): boolean {
  return eraser.some(([x, y]) => stroke.some(([u, v]) => Math.hypot(x - u, y - v) < 20));
}

/** A nickname is short: it must fit the card's signing line and the small card on the door. */
const SIGNATURE_MAX = 16;

export function CanvasActivity({ canvas, open, solved, onResult, onComplete, onProgress }: ActivityProps & { canvas: CanvasData }) {
  const [actions, setActions] = useState<Action[]>(() => presetActions(canvas.preset));
  const [tool, setTool] = useState<Tool>(canvas.task === 'undo' ? 'brush' : 'brush');
  const [color, setColor] = useState(COLORS[1]!);
  const [tasksDone, setTasksDone] = useState<number>(solved ? 3 : 0);
  const [finished, setFinished] = useState(solved);
  const [signature, setSignature] = useState('');
  // once something is drawn, an empty signature line is the next thing to do
  const signHint = canvas.task === 'card' && open && !finished && !signature && actions.length > presetActions(canvas.preset).length;
  const ref = useRef<HTMLCanvasElement>(null);
  const current = useRef<Action | null>(null);

  useEffect(() => {
    const ctx = ref.current?.getContext('2d');
    if (ctx) draw(ctx, current.current ? [...actions, current.current] : actions);
  }, [actions]);

  // task tracking (2.4 s4): circle → fill it → brush line then erase it
  useEffect(() => {
    if (canvas.task !== 'tools' || tasksDone >= 3) return;
    // any circle counts, not only the first one drawn (the eraser does not remove a shape, so a
    // child who erases a circle and draws a new one must be able to colour the new one)
    const isCircle = (i: number | 'background') => {
      const a = typeof i === 'number' ? actions[i] : undefined;
      return a?.kind === 'shape' && a.shape === 'circle';
    };
    let done = 0;
    if (actions.some((_, i) => isCircle(i))) done = 1;
    if (done === 1 && actions.some((a) => a.kind === 'fill' && isCircle(a.target))) done = 2;
    if (done === 2) {
      const brushes = actions.filter((a): a is Extract<Action, { kind: 'stroke' }> => a.kind === 'stroke' && a.tool === 'brush');
      const erasers = actions.filter((a): a is Extract<Action, { kind: 'stroke' }> => a.kind === 'stroke' && a.tool === 'eraser');
      if (brushes.some((b) => erasers.some((e) => erases(e.points, b.points)))) done = 3;
    }
    if (done > tasksDone) {
      playTap();
      setTasksDone(done);
      onProgress?.({ done, remaining: 3 - done, pending: [] });
      if (done === 3) {
        playChime();
        onResult({ tone: 'ok', title: OK_TITLE, line: canvas.success });
        onComplete();
      }
    }
  }, [actions, canvas.task, canvas.success, tasksDone, onResult, onComplete, onProgress]);

  const pointAt = (e: ReactPointerEvent<HTMLCanvasElement>): [number, number] => {
    const r = e.currentTarget.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * W, ((e.clientY - r.top) / r.height) * H];
  };

  function apply(p: [number, number]) {
    if (tool === 'bucket') {
      // the topmost shape under the point, or the background
      let target: number | 'background' = 'background';
      actions.forEach((a, i) => {
        if (a.kind !== 'shape') return;
        const ctx = ref.current?.getContext('2d');
        const inside = ctx ? ctx.isPointInPath(shapePath(a), p[0], p[1]) : Math.hypot(p[0] - a.x, p[1] - a.y) <= a.r;
        if (inside) target = i;
      });
      setActions((as) => [...as, { kind: 'fill', target, color }]);
      playTap();
      return;
    }
    if (SHAPES.includes(tool as Shape)) {
      setActions((as) => [...as, { kind: 'shape', shape: tool as Shape, x: p[0], y: p[1], r: 50, color, fill: null }]);
      playTap();
    }
  }

  function down(e: ReactPointerEvent<HTMLCanvasElement>) {
    if (!open || finished || canvas.task === 'undo') return;
    const p = pointAt(e);
    if (tool === 'brush' || tool === 'eraser') {
      e.currentTarget.setPointerCapture(e.pointerId);
      current.current = { kind: 'stroke', tool, color, width: 10, points: [p] };
      setActions((as) => [...as]);
    } else apply(p);
  }
  function move(e: ReactPointerEvent<HTMLCanvasElement>) {
    const c = current.current;
    if (!c || c.kind !== 'stroke') return;
    c.points.push(pointAt(e));
    const ctx = ref.current?.getContext('2d');
    if (ctx) draw(ctx, [...actions, c]);
  }
  function up() {
    const c = current.current;
    current.current = null;
    if (c) setActions((as) => [...as, c]);
  }

  // Keyboard: Enter on the drawing area uses the tool at the centre (draw, fill, erase).
  function keyDraw(e: React.KeyboardEvent) {
    if (!open || finished || (e.key !== 'Enter' && e.key !== ' ')) return;
    e.preventDefault();
    const c: [number, number] = [W / 2, H / 2];
    if (tool === 'brush' || tool === 'eraser') setActions((as) => [...as, { kind: 'stroke', tool, color, width: 10, points: [[c[0] - 60, c[1]], [c[0] + 60, c[1]]] }]);
    else apply(c);
  }

  function undo() {
    if (!open || finished) return;
    if (canvas.task === 'undo') {
      if (actions.length === presetActions(canvas.preset).length) {
        playChime();
        setActions((as) => as.slice(0, -1)); // the black line was the last step
        setFinished(true);
        onResult({ tone: 'ok', title: OK_TITLE, line: canvas.success });
        onComplete();
      }
      return;
    }
    playTap();
    setActions((as) => as.slice(0, -1));
  }

  // the welcome card (s5) also has a triangle and a star, for more room to create (founder, 6 Dec 2026)
  const tools: Tool[] = canvas.task === 'card' ? ['brush', 'eraser', 'bucket', 'circle', 'square', 'triangle', 'star'] : ['brush', 'eraser', 'bucket', 'circle', 'square'];
  const area = (
    <canvas
      ref={ref}
      width={W}
      height={H}
      className={styles.drawArea}
      tabIndex={0}
      role="img"
      aria-label={canvas.task === 'undo' ? 'رسمة سلمى: شمس، وفوقها خط أسود' : 'لوحة الرسم'}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      onKeyDown={keyDraw}
    />
  );

  const palette = (
    <div className={styles.palette} role="radiogroup" aria-label="الألوان">
      {COLORS.map((c) => (
        <button key={c} type="button" role="radio" aria-checked={color === c} aria-label={COLOR_NAMES[COLORS.indexOf(c)]} className={styles.swatch} style={{ background: c }} onClick={() => setColor(c)} />
      ))}
    </div>
  );

  return (
    <div className={styles.canvasTask} data-task={canvas.task}>
      {canvas.prompt && <h2 className={styles.panelTitle}>{ltr(canvas.prompt)}</h2>}
      <div className={styles.canvasRow}>
        {/* Board L24-04: tools and canvas on one tinted tray at the start, the task list at the end. */}
        <div className={styles.canvasTray} data-task={canvas.task}>
          <div className={styles.toolbar} role="toolbar" aria-label="أدوات الرسم" aria-orientation="vertical">
            {canvas.task === 'undo' &&
              // Board L24-03: the whole toolbar is there; only «التراجع» is lit, the others wait.
              UNDO_TOOLBAR.map(([name, icon]) => (
                <button key={name} type="button" className={styles.toolButton} aria-label={name} aria-disabled="true">
                  <PaintIcon tool={icon} size={30} />
                </button>
              ))}
            {canvas.task !== 'undo' &&
              tools.map((t) => (
                <button key={t} type="button" className={styles.toolButton} aria-pressed={tool === t} aria-label={TOOL_NAMES[t]} onClick={() => setTool(t)}>
                  <ToolIcon tool={t} />
                </button>
              ))}
            <button type="button" className={styles.toolButton} data-glow={(canvas.task === 'undo' && !finished) || undefined} aria-label="التراجع" onClick={undo}>
              <ToolIcon tool="undo" />
            </button>
            {canvas.task === 'card' && palette}
            {canvas.task === 'card' && (
              <button
                type="button"
                className={styles.doneButton}
                aria-disabled={!open || finished || undefined}
                onClick={() => {
                  if (!open || finished) return;
                  const url = ref.current?.toDataURL('image/png');
                  if (url) keepCard(url, signature.trim());
                  playChime();
                  setFinished(true);
                  onComplete();
                }}
              >
                <CheckIcon size={16} />
                {canvas.doneLabel}
              </button>
            )}
          </div>
          {canvas.task === 'card' ? (
            <div className={styles.cardTemplate}>
              {area}
              <p className={styles.cardText}>{canvas.cardText}</p>
              {/* The child signs with a nickname (the script: «ووقّع باسمك المستعار»). It stays in memory
                  and is kept only if the child saves the card in s6, on this device only. */}
              <label className={styles.cardFrom} data-cue={signHint || undefined}>
                <span>{canvas.fromLabel}</span>
                {/* a pencil in the empty line shows where to write; the hand comes if the child waits */}
                {!signature && (
                  <span className={styles.signPencil} aria-hidden="true">
                    <ToolIcon tool="brush" />
                  </span>
                )}
                {signHint && <TapCue />}
                <input
                  type="text"
                  value={signature}
                  maxLength={SIGNATURE_MAX}
                  autoComplete="off"
                  spellCheck={false}
                  dir="auto"
                  readOnly={!open || finished}
                  onChange={(e) => setSignature(e.target.value)}
                />
              </label>
            </div>
          ) : (
            // the colours sit in a row under the canvas, so the tool column stays as short as the board's
            <div className={styles.drawColumn}>
              <div className={styles.drawFrame}>{area}</div>
              {canvas.task === 'tools' && palette}
            </div>
          )}
        </div>
        {canvas.task === 'tools' && (
          <ol className={styles.taskList}>
            {canvas.tasks.map((t, i) => (
              <li key={i} data-state={i < tasksDone ? 'done' : i === tasksDone ? 'now' : 'todo'}>
                <span aria-hidden="true">{i < tasksDone ? <CheckIcon size={14} /> : toArabicDigits(i + 1)}</span>
                {t.text}
              </li>
            ))}
          </ol>
        )}
      </div>
    </div>
  );
}

/** Board L24-03: the whole toolbar is shown on the undo slide; only «التراجع» is lit. */
const UNDO_TOOLBAR: [string, PaintTool][] = [
  ['الفرشاة', 'brush'],
  ['الممحاة', 'eraser'],
  ['دلو التلوين', 'bucket'],
  ['الأشكال', 'shapes'],
];

function ToolIcon({ tool }: { tool: Tool | 'undo' }) {
  return <PaintIcon tool={tool} size={30} />;
}

/**
 * builder (3.3 s5, board L33-05): one pick per row builds a funny pass-sentence; another card in the
 * same row swaps the pick; any order. The lock meter fills one segment per row. Done when every row
 * has a pick; there is no wrong answer. The sentence lives only in this component's state: it is
 * never saved or sent (CLAUDE.md §3 rule 6), so coming back to the slide starts empty.
 */
export function BuilderActivity({ builder, shown, open, onResult, onComplete }: ActivityProps & { builder: Builder }) {
  const [picks, setPicks] = useState<(number | null)[]>(() => builder.rows.map(() => null));
  const done = useRef(false);
  const count = picks.filter((p) => p !== null).length;
  const total = builder.rows.length;
  function pick(row: number, item: number) {
    if (!open) return;
    playTap();
    const next = picks.map((p, r) => (r === row ? item : p));
    setPicks(next);
    if (!done.current && next.every((p) => p !== null)) {
      done.current = true;
      playChime();
      onResult({ tone: 'ok', title: null, line: builder.success, talk: true });
      onComplete();
    }
  }
  // the number or symbol goes at the end of the sentence (rows are in sentence order)
  const words = picks.map((p, r) => (p === null ? null : builder.rows[r]!.items[p]!));
  return (
    <div className={styles.builder}>
      <div className={styles.builderMain}>
        {builder.prompt && <h2 className={styles.panelTitle}>{ltr(builder.prompt)}</h2>}
        <p className={styles.builderStrip} aria-live="polite">
          {words.map((w, r) =>
            w === null ? (
              <span key={r} className={styles.builderGap} aria-hidden="true" />
            ) : (
              <span key={r}>{w}</span>
            ),
          )}
        </p>
        {builder.rows.map((row, r) => (
          <div key={r} className={`${styles.appear} ${styles.builderRow}`} data-on={shown > r} role="group" aria-label={row.label}>
            <span className={styles.builderLabel}>{row.label}</span>
            {row.items.map((it, k) => (
              <button
                key={k}
                type="button"
                className={styles.builderCard}
                data-state={picks[r] === k ? 'picked' : picks[r] !== null ? 'other' : undefined}
                data-small={it.length > 7 || undefined}
                aria-pressed={picks[r] === k}
                aria-disabled={!open || undefined}
                onClick={() => pick(r, k)}
              >
                {it}
              </button>
            ))}
          </div>
        ))}
      </div>
      <div className={styles.builderMeter} role="meter" aria-label="قوة القفل" aria-valuemin={0} aria-valuemax={total} aria-valuenow={count}>
        <span className={styles.builderLock} aria-hidden="true">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="5" y="11" width="14" height="10" rx="2.5" />
            <path d="M8 11V8a4 4 0 018 0v3" />
          </svg>
        </span>
        <span className={styles.builderSegments}>
          {builder.rows.map((_, i) => (
            <i key={i} data-on={i < count || undefined} />
          ))}
        </span>
        <b dir="ltr">{`${toArabicDigits(count)}/${toArabicDigits(total)}`}</b>
      </div>
    </div>
  );
}
