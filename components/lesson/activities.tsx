'use client';

import { useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import type { Bits, Line, Order, Quiz, Sort } from '@/lib/lesson-types';
import { toArabicDigits } from '@/lib/arabic';
import { propSrc } from '@/lib/characters';
import { playChime, playTap } from '@/engine/sound';
import { CheckIcon, RetryIcon } from './parts';
import { usePropStyle } from './prop-sizes';
import styles from './lesson.module.css';

/** What an activity reports to the slide: feedback to read in the character column. */
export interface ActivityResult {
  tone: 'ok' | 'retry' | 'ack';
  title: string | null;
  line: Line | null;
  /** Confetti origin in stage px (correct answers only). */
  burst?: { x: number; y: number };
}

interface ActivityProps {
  /** Items shown so far by the reveal sequence. */
  shown: number;
  /** Input is accepted (after the last item has appeared). */
  open: boolean;
  /** The slide was completed earlier: show it solved. */
  solved: boolean;
  onResult: (r: ActivityResult) => void;
  onComplete: () => void;
}

const LETTERS = ['١', '٢', '٣', '٤', '٥'];
const OK_TITLE = 'إجابة صحيحة!';
const RETRY_TITLE = 'جرّب مرة أخرى';

/** Centre of an element in stage design px (the stage is scaled with transform). */
function stagePoint(el: Element): { x: number; y: number } {
  const stage = el.closest('[data-testid="stage"]');
  const r = el.getBoundingClientRect();
  if (!stage) return { x: 0, y: 0 };
  const s = stage.getBoundingClientRect();
  const scale = s.width / 1280;
  return { x: (r.left + r.width / 2 - s.left) / scale, y: (r.top + r.height / 2 - s.top) / scale };
}

/* ================= quiz ================= */

type OptionState = 'idle' | 'ok' | 'no' | 'dim' | 'picked';

export function QuizActivity({ quiz, shown, open, solved, onResult, onComplete }: ActivityProps & { quiz: Quiz }) {
  const [states, setStates] = useState<Record<string, OptionState>>(() =>
    solved && !quiz.explore ? Object.fromEntries(quiz.options.map((o) => [o.id, o.correct ? 'ok' : 'idle'])) : {},
  );
  const [shake, setShake] = useState<{ id: string; n: number } | null>(null);
  const done = Object.values(states).some((s) => s === 'ok' || s === 'picked');
  const pictures = quiz.options.some((o) => o.grid);

  function pick(id: string, el: HTMLElement) {
    if (!open || done) return;
    const option = quiz.options.find((o) => o.id === id)!;
    if (states[id] === 'no') return;
    if (quiz.explore) {
      playTap();
      setStates({ [id]: 'picked' });
      onResult({ tone: 'ack', title: null, line: quiz.ack ?? null });
      onComplete();
      return;
    }
    if (option.correct) {
      playChime();
      setStates((prev) => {
        const next: Record<string, OptionState> = { [id]: 'ok' };
        for (const [k, v] of Object.entries(prev)) if (v === 'no') next[k] = 'dim';
        return next;
      });
      onResult({ tone: 'ok', title: option.feedback?.title ?? OK_TITLE, line: option.feedback ?? null, burst: stagePoint(el) });
      onComplete();
    } else {
      playTap(); // never an error sound
      setStates((prev) => ({ ...prev, [id]: 'no' }));
      setShake((s) => ({ id, n: (s?.n ?? 0) + 1 }));
      onResult({ tone: 'retry', title: RETRY_TITLE, line: option.feedback ?? null });
    }
  }

  return (
    <div className={styles.quiz}>
      {quiz.prompt && <h2 className={styles.panelTitle}>{quiz.prompt}</h2>}
      {quiz.grid && <NumberGrid grid={quiz.grid} />}
      <div className={pictures ? styles.pictureOptions : styles.options} role="group" aria-label={quiz.prompt ?? undefined}>
        {quiz.options.map((o, i) => {
          const st = states[o.id] ?? 'idle';
          return (
            <button
              key={o.id}
              type="button"
              className={styles.option}
              data-state={st}
              data-shown={i < shown}
              data-shake={shake?.id === o.id ? shake.n % 2 : undefined}
              aria-disabled={!open || done || st === 'no' || undefined}
              aria-pressed={st === 'ok' || st === 'picked' ? true : undefined}
              onClick={(e) => pick(o.id, e.currentTarget)}
            >
              <span className={styles.optionBadge} aria-hidden="true">
                {st === 'ok' || st === 'picked' ? <CheckIcon /> : st === 'no' ? <RetryIcon /> : LETTERS[i]}
              </span>
              {o.grid && <PixelGrid grid={o.grid} size={18} />}
              <span>{o.text}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function NumberGrid({ grid }: { grid: number[][] }) {
  return (
    <div className={styles.numberGrid} role="img" aria-label={`رمز من أصفار وآحاد: ${grid.map((r) => r.join(' ')).join('، ')}`}>
      {grid.flat().map((v, i) => (
        <span key={i} data-on={v === 1}>
          {v}
        </span>
      ))}
    </div>
  );
}

export function PixelGrid({ grid, size }: { grid: number[][]; size: number }) {
  return (
    <span className={styles.pixelGrid} style={{ gridTemplateColumns: `repeat(${grid[0]!.length}, ${size}px)` }} aria-hidden="true">
      {grid.flat().map((v, i) => (
        <span key={i} data-on={v === 1} style={{ width: size, height: size }} />
      ))}
    </span>
  );
}

/* ================= sort ================= */

export function SortActivity({ sort, shown, open, solved, onResult, onComplete }: ActivityProps & { sort: Sort }) {
  const [placed, setPlaced] = useState<Record<string, string>>(() =>
    solved ? Object.fromEntries(sort.cards.map((c) => [c.id, c.bucket])) : {},
  );
  const [selected, setSelected] = useState<string | null>(null);
  const [shake, setShake] = useState<{ id: string; n: number } | null>(null);
  const [drag, setDrag] = useState<{ id: string; dx: number; dy: number } | null>(null);
  const dragStart = useRef<{ x: number; y: number; scale: number; moved: boolean } | null>(null);
  const tray = sort.cards.filter((c) => !placed[c.id]);

  function drop(cardId: string, bucketId: string, el: Element | null) {
    if (!open) return;
    const card = sort.cards.find((c) => c.id === cardId)!;
    setSelected(null);
    if (card.bucket === bucketId) {
      playTap();
      const next = { ...placed, [cardId]: bucketId };
      setPlaced(next);
      if (Object.keys(next).length === sort.cards.length) {
        playChime();
        onResult({ tone: 'ok', title: OK_TITLE, line: sort.success, burst: el ? stagePoint(el) : undefined });
        onComplete();
      }
    } else {
      playTap(); // the card shakes and returns to the tray; never an error sound
      setShake((s) => ({ id: cardId, n: (s?.n ?? 0) + 1 }));
      onResult({ tone: 'retry', title: RETRY_TITLE, line: sort.retry });
    }
  }

  // Drag with mouse, pen or finger; tap-then-tap works everywhere (keyboard and screen readers too).
  function onPointerDown(e: ReactPointerEvent<HTMLButtonElement>, id: string) {
    if (!open || e.button !== 0) return;
    const stage = e.currentTarget.closest('[data-testid="stage"]');
    const scale = stage ? stage.getBoundingClientRect().width / 1280 : 1;
    dragStart.current = { x: e.clientX, y: e.clientY, scale, moved: false };
    e.currentTarget.setPointerCapture(e.pointerId);
    setDrag({ id, dx: 0, dy: 0 });
  }
  function onPointerMove(e: ReactPointerEvent<HTMLButtonElement>) {
    const st = dragStart.current;
    if (!st || !drag) return;
    const dx = (e.clientX - st.x) / st.scale;
    const dy = (e.clientY - st.y) / st.scale;
    if (Math.hypot(dx, dy) > 6) st.moved = true;
    setDrag({ ...drag, dx, dy });
  }
  function onPointerUp(e: ReactPointerEvent<HTMLButtonElement>, id: string) {
    const st = dragStart.current;
    dragStart.current = null;
    setDrag(null);
    if (!st?.moved) {
      setSelected((s) => (s === id ? null : id));
      return;
    }
    const target = document.elementsFromPoint(e.clientX, e.clientY).find((el) => el instanceof HTMLElement && el.dataset.bucket);
    if (target instanceof HTMLElement) drop(id, target.dataset.bucket!, target);
  }

  return (
    <div className={styles.sort} data-layout={sort.layout}>
      {sort.prompt && <h2 className={styles.panelTitle}>{sort.prompt}</h2>}
      <div className={styles.buckets}>
        {sort.buckets.map((b, i) => (
          <button
            key={b.id}
            type="button"
            className={styles.bucket}
            data-bucket={b.id}
            data-layout={sort.layout}
            data-filled={sort.cards.some((c) => placed[c.id] === b.id) || undefined}
            data-tone={i === 0 ? 'mint' : i === 1 ? 'muted' : 'gold'}
            data-ready={(open && selected !== null) || undefined}
            aria-label={selected ? `ضع البطاقة في: ${b.title}` : b.title}
            onClick={(e) => selected && drop(selected, b.id, e.currentTarget)}
          >
            {sort.layout === 'shapes' ? (
              // a shadow: the shape in grey; the coloured shape covers it when placed
              <ShapeIcon shape={b.shape!} shadow={!sort.cards.some((c) => placed[c.id] === b.id)} />
            ) : sort.layout === 'pairs' ? (
              <>
                <span className={styles.keycap}>
                  <b>{b.title}</b>
                  {b.keycap && <small>{b.keycap}</small>}
                </span>
                <span className={styles.pairSlot}>
                  {sort.cards
                    .filter((c) => placed[c.id] === b.id)
                    .map((c) => (
                      <SortCard key={c.id} text={c.text} state="placed" />
                    ))}
                </span>
              </>
            ) : (
              <>
                <span className={styles.bucketTitle}>{b.title}</span>
                <span className={styles.bucketCards}>
                  {sort.cards
                    .filter((c) => placed[c.id] === b.id)
                    .map((c) => (
                      <SortCard key={c.id} text={c.text} image={c.image} state="placed" />
                    ))}
                </span>
              </>
            )}
          </button>
        ))}
      </div>
      <div className={styles.tray} role="group" aria-label="البطاقات">
        {tray.map((c) => {
          const i = sort.cards.indexOf(c);
          const dragging = drag?.id === c.id;
          return (
            <button
              key={c.id}
              type="button"
              className={styles.cardButton}
              data-shown={i < shown}
              data-shake={shake?.id === c.id ? shake.n % 2 : undefined}
              data-dragging={dragging || undefined}
              aria-pressed={selected === c.id}
              aria-disabled={!open || undefined}
              style={dragging ? { transform: `translate(${drag.dx}px, ${drag.dy}px)` } : undefined}
              onDragStart={(e) => e.preventDefault()}
              onPointerDown={(e) => onPointerDown(e, c.id)}
              onPointerMove={onPointerMove}
              onPointerUp={(e) => onPointerUp(e, c.id)}
              onPointerCancel={() => {
                dragStart.current = null;
                setDrag(null);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  if (open) setSelected((s) => (s === c.id ? null : c.id));
                }
              }}
            >
              {c.shape ? (
                <span className={styles.shapeCard} data-state={selected === c.id ? 'selected' : 'idle'} aria-label={c.text}>
                  <ShapeIcon shape={c.shape} />
                </span>
              ) : (
                <SortCard text={c.text} image={c.image} state={selected === c.id ? 'selected' : 'idle'} />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

const SHAPE_COLORS = { circle: '#FFBE21', square: '#2BB3A3', triangle: '#FE7101' } as const;

export function ShapeIcon({ shape, shadow = false }: { shape: 'circle' | 'square' | 'triangle'; shadow?: boolean }) {
  const fill = shadow ? '#E6E1EE' : SHAPE_COLORS[shape];
  const stroke = shadow ? '#C9C1D8' : 'none';
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">
      {shape === 'circle' && <circle cx="32" cy="32" r="24" fill={fill} stroke={stroke} strokeWidth="3" strokeDasharray={shadow ? '4 4' : undefined} />}
      {shape === 'square' && <rect x="10" y="10" width="44" height="44" rx="6" fill={fill} stroke={stroke} strokeWidth="3" strokeDasharray={shadow ? '4 4' : undefined} />}
      {shape === 'triangle' && <path d="M32 8l26 46H6z" fill={fill} stroke={stroke} strokeWidth="3" strokeLinejoin="round" strokeDasharray={shadow ? '4 4' : undefined} />}
    </svg>
  );
}

function SortCard({ text, image, state }: { text: string; image?: string; state: 'idle' | 'selected' | 'placed' }) {
  const sized = usePropStyle(image);
  return (
    <span className={styles.sortCard} data-state={state} data-image={Boolean(image) || undefined}>
      {image && <img src={propSrc(image)} alt="" draggable={false} style={sized} />}
      <span>{text}</span>
      {state === 'placed' && (
        <span className={styles.placedTick} aria-hidden="true">
          <CheckIcon size={12} />
        </span>
      )}
    </span>
  );
}

/* ================= order ================= */

/** Deterministic shuffle, so server and browser render the same tray. */
function shuffled<T>(items: T[], seed: string): T[] {
  let h = 0;
  for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i--) {
    h = (h * 1103515245 + 12345) >>> 0;
    const j = h % (i + 1);
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  // never start already in order
  if (out.every((x, i) => x === items[i]) && out.length > 1) out.push(out.shift()!);
  return out;
}

export function OrderActivity({ order, shown, open, solved, onResult, onComplete }: ActivityProps & { order: Order }) {
  const trayOrder = useMemo(() => shuffled(order.steps, order.steps.map((s) => s.id).join()), [order.steps]);
  const [slots, setSlots] = useState<(string | null)[]>(() => (solved ? order.steps.map((s) => s.id) : order.steps.map(() => null)));
  const [wrong, setWrong] = useState<number | null>(null);
  const [done, setDone] = useState(solved);
  const placedIds = new Set(slots.filter(Boolean));

  function place(stepId: string) {
    if (!open || done) return;
    const free = slots.indexOf(null);
    if (free === -1) return;
    playTap();
    const next = slots.slice();
    next[free] = stepId;
    setWrong(null);
    setSlots(next);
    if (!next.includes(null)) check(next);
  }

  function remove(i: number) {
    if (!open || done || !slots[i]) return;
    playTap();
    const next = slots.slice();
    next[i] = null;
    setWrong(null);
    setSlots(next);
  }

  function check(next: (string | null)[]) {
    const firstWrong = next.findIndex((id, i) => id !== order.steps[i]!.id);
    if (firstWrong === -1) {
      playChime();
      setDone(true);
      onResult({ tone: 'ok', title: OK_TITLE, line: order.success });
      onComplete();
      return;
    }
    // The run stops at the first wrong step; that card is highlighted, then it and later cards go back.
    setWrong(firstWrong);
    onResult({ tone: 'retry', title: RETRY_TITLE, line: order.retry });
    window.setTimeout(() => {
      setSlots((s) => s.map((id, i) => (i >= firstWrong ? null : id)));
      setWrong(null);
    }, 1200);
  }

  const stepText = (id: string) => order.steps.find((s) => s.id === id)!.text;

  return (
    <div className={styles.order}>
      {order.prompt && <h2 className={styles.panelTitle}>{order.prompt}</h2>}
      <ol className={styles.slots}>
        {slots.map((id, i) => (
          <li key={i}>
            <button
              type="button"
              className={styles.slot}
              data-state={id ? (wrong === i ? 'wrong' : done || (wrong !== null && i < wrong) ? 'ok' : 'filled') : 'empty'}
              aria-label={id ? `${toArabicDigits(i + 1)}: ${stepText(id)}` : `الخطوة ${toArabicDigits(i + 1)}: فارغة`}
              aria-disabled={!id || !open || done || undefined}
              onClick={() => remove(i)}
            >
              <span className={styles.slotNumber} aria-hidden="true">
                {toArabicDigits(i + 1)}
              </span>
              {id && <span>{stepText(id)}</span>}
            </button>
          </li>
        ))}
      </ol>
      <div className={styles.tray} role="group" aria-label="البطاقات">
        {trayOrder.map((s, i) =>
          placedIds.has(s.id) ? null : (
            <button
              key={s.id}
              type="button"
              className={styles.orderCard}
              data-shown={i < shown}
              aria-disabled={!open || done || undefined}
              onClick={() => place(s.id)}
            >
              {s.text}
            </button>
          ),
        )}
      </div>
    </div>
  );
}

/* ================= bits ================= */

/**
 * Founder rules (4 Dec 2026): an attempt is a drawing with as many lit cells as the target that is
 * not the target. After 2 attempts the target shows faintly behind the grid. Next enables on
 * success, or after 3 attempts so a child is never stuck.
 */
export function BitsActivity({ bits, open, solved, onResult, onComplete }: ActivityProps & { bits: Bits }) {
  const n = bits.size;
  const target = bits.solution?.flat() ?? null;
  const targetCount = target?.filter(Boolean).length ?? 0;
  const [cells, setCells] = useState<number[]>(() => (solved && target ? target.slice() : Array(n * n).fill(0)));
  const [attempts, setAttempts] = useState(0);
  const [success, setSuccess] = useState(solved);

  function toggle(i: number) {
    if (!open || success) return;
    playTap();
    const prevLit = cells.filter(Boolean).length;
    const next = cells.slice();
    next[i] = next[i] ? 0 : 1;
    setCells(next);
    if (!target) {
      if (next.some(Boolean)) onComplete();
      return;
    }
    if (next.every((v, k) => v === target[k])) {
      playChime();
      setSuccess(true);
      onResult({ tone: 'ok', title: OK_TITLE, line: bits.success });
      onComplete();
      return;
    }
    const lit = next.filter(Boolean).length;
    if (lit === targetCount && prevLit !== targetCount) {
      const a = attempts + 1;
      setAttempts(a);
      onResult({ tone: 'retry', title: RETRY_TITLE, line: bits.retry });
      if (bits.nextAfterAttempts && a >= bits.nextAfterAttempts) onComplete();
    }
  }

  const showHint = !success && target && attempts >= bits.hintAfterAttempts;

  return (
    <div className={styles.bits}>
      <div className={styles.bitsText}>
        {bits.prompt && <h2 className={styles.panelTitle}>{bits.prompt}</h2>}
        <div className={styles.legend}>
          <span className={styles.legendCell} data-on="true" aria-hidden="true" />
          <span>= 1</span>
          <span className={styles.legendCell} data-on="false" aria-hidden="true" />
          <span>= 0</span>
        </div>
      </div>
      <div className={styles.bitsGridWrap}>
        <div className={styles.bitsGrid} role="group" aria-label="شبكة خمسة في خمسة">
          {cells.map((v, i) => (
            <button
              key={i}
              type="button"
              className={styles.bitCell}
              data-on={v === 1}
              data-hint={(showHint && target![i] === 1 && v === 0) || undefined}
              aria-pressed={v === 1}
              aria-label={`الصف ${toArabicDigits(Math.floor(i / n) + 1)}، العمود ${toArabicDigits((i % n) + 1)}: ${toArabicDigits(v)}`}
              aria-disabled={!open || success || undefined}
              onClick={() => toggle(i)}
            >
              {v}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
