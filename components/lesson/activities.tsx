'use client';

import { useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from 'react';
import type { Bits, Line, OptionIcon, Order, Quiz, Sort } from '@/lib/lesson-types';
import { toArabicDigits } from '@/lib/arabic';
import { mixed, quizOrder } from '@/lib/mix';
import { characterSrc, propSrc } from '@/lib/characters';
import { playChime, playTap } from '@/engine/sound';
import { TIMING, scaled } from '@/engine/timing';
import { CheckIcon, LampGrid, RetryIcon, TapCue } from './parts';
export { LampGrid };
import { usePropStyle } from './prop-sizes';
import styles from './lesson.module.css';
import { ltr } from './ltr';

/** What an activity reports to the slide: feedback to read in the character column. */
export interface ActivityResult {
  tone: 'ok' | 'retry' | 'ack' | 'hint';
  title: string | null;
  line: Line | null;
  /** Confetti origin in stage px (correct answers only). */
  burst?: { x: number; y: number };
  /** The column character says the line in its own bubble (no verdict card), e.g. 1.3 s3 after the lamp. */
  talk?: boolean;
  /** With `talk`: the character asset shown in the column while the line is said (4.5: sawi_coat / sawi_light). */
  figure?: string;
  /** Said right after this result's line has been read (4.5: «الآن غيّر الطقس…»). */
  then?: ActivityResult;
  /** 1.3 s5: the grid the child drew, shown on Sawi's face screen before his line. */
  drawing?: number[][];
}

export interface ActivityProgress {
  /** Steps done (cards placed, cards in order, tasks finished). */
  done: number;
  remaining: number;
  /** Titles of the places still empty (sort buckets). */
  pending: string[];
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
  /** Progress inside the activity, for a mid-activity line (scripts doc). */
  onProgress?: (p: ActivityProgress) => void;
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
  const pictures = quiz.options.some((o) => o.grid || o.image || o.icon);
  // the scripts list the right answer first; the child sees a mixed order (lib/mix.ts)
  const options = useMemo(() => quizOrder(quiz.options, quiz.explore), [quiz.options, quiz.explore]);
  // 1.3 s6: the child lights the code row by row; the options appear once every row is lit.
  const rows = quiz.rowReveal && quiz.grid ? quiz.grid.length : 0;
  const [lit, setLit] = useState<boolean[]>(() => Array(rows).fill(solved));
  const allLit = !rows || lit.every(Boolean);
  function light(r: number) {
    if (!open || lit[r]) return;
    playTap();
    setLit((prev) => prev.map((v, k) => v || k === r));
  }

  function pick(id: string, el: HTMLElement) {
    if (!open || done || !allLit) return;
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
      {quiz.card && 'intro' in quiz.card ? (
        // Board L33-08: where it was written, the message itself, then the question.
        <div className={styles.quizHead} data-chat="">
          <p className={styles.chatIntro}>{quiz.card.intro}</p>
          <div className={styles.chatLine}>
            <span className={styles.promptAvatar} aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8A809C" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="9" r="4" />
                <path d="M5 20c1-4 4-6 7-6s6 2 7 6" />
              </svg>
            </span>
            <span className={styles.chatBubble}>{quiz.card.message}</span>
          </div>
          <h2 className={styles.panelTitle}>{ltr(quiz.card.question)}</h2>
        </div>
      ) : quiz.card ? (
        <div className={styles.quizHead}>
          <PromptCard card={quiz.card} />
          {quiz.prompt && <h2 className={styles.panelTitle}>{ltr(quiz.prompt)}</h2>}
        </div>
      ) : quiz.promptImage ? (
        // Boards L12-07, L12-08: the thing the question is about, beside the prompt
        <div className={styles.quizHead}>
          <img src={quiz.promptImage.src} alt="" draggable={false} style={{ height: quiz.promptImage.height }} />
          {quiz.prompt && <h2 className={styles.panelTitle}>{ltr(quiz.prompt)}</h2>}
        </div>
      ) : (
        quiz.prompt && <h2 className={styles.panelTitle}>{ltr(quiz.prompt)}</h2>
      )}
      {quiz.hint && (quiz.hint.text || quiz.hint.swatches?.length) && (
        <p className={styles.quizHint}>
          {quiz.hint.swatches?.map((c) => <span key={c} className={styles.hintSwatch} style={{ background: c }} aria-hidden="true" />)}
          {quiz.hint.text}
        </p>
      )}
      {/* Board L13-06: the code grid beside the picture options, in one row. */}
      <div className={quiz.grid && pictures ? styles.quizRow : styles.quizStack} data-rows={rows ? '' : undefined}>
      {quiz.grid && rows > 0 ? (
        <RowLights grid={quiz.grid} lit={lit} shown={shown} open={open} onLight={light} />
      ) : (
        quiz.grid && <NumberGrid grid={quiz.grid} />
      )}
      <div
        className={pictures ? styles.pictureOptions : styles.options}
        data-row={quiz.optionsRow || undefined}
        data-waiting={!allLit || undefined}
        role="group"
        aria-label={quiz.prompt ?? undefined}
        aria-hidden={!allLit || undefined}
      >
        {options.map((o, i) => {
          const st = states[o.id] ?? 'idle';
          return (
            <button
              key={o.id}
              type="button"
              className={styles.option}
              data-state={st}
              data-shown={rows ? allLit : i < shown}
              style={rows ? ({ transitionDelay: `${i * 160}ms` } as CSSProperties) : undefined}
              tabIndex={allLit ? undefined : -1}
              data-shake={shake?.id === o.id ? shake.n % 2 : undefined}
              aria-disabled={!open || done || st === 'no' || !allLit || undefined}
              aria-pressed={st === 'ok' || st === 'picked' ? true : undefined}
              // Icon-only options: the name is the accessible name, not shown (scripts «طريقة العرض»).
              aria-label={o.icon ? o.text : undefined}
              data-icon={o.icon ? '' : undefined}
              onClick={(e) => pick(o.id, e.currentTarget)}
            >
              <span className={styles.optionBadge} aria-hidden="true">
                {st === 'ok' || st === 'picked' ? <CheckIcon /> : st === 'no' ? <RetryIcon /> : LETTERS[i]}
              </span>
              {o.grid &&
                (rows ? (
                  <LampGrid grid={o.grid} dot={13} gap={5} pad={10} radius={14} glow={6} />
                ) : o.grid.length === 1 ? (
                  // 1.3 s10: a row of lamps
                  <LampGrid grid={o.grid} dot={24} gap={9} pad={12} radius={18} glow={8} />
                ) : (
                  <PixelGrid grid={o.grid} size={16} />
                ))}
              {o.image && <img className={styles.optionImage} src={o.image} alt="" draggable={false} />}
              {o.icon ? <OptionIconView icon={o.icon} /> : <span>{ltr(o.text)}</span>}
            </button>
          );
        })}
      </div>
      </div>
    </div>
  );
}

/** Icon-only options: keyboard keys (2.1 s7) and drawing tools (2.4 s7). */
function OptionIconView({ icon }: { icon: OptionIcon }) {
  if (icon.startsWith('key-')) {
    const glyph = icon === 'key-backspace' ? '⌫' : icon === 'key-enter' ? '↵' : '';
    return (
      <span className={styles.optionKey} data-wide={icon === 'key-space' || undefined} aria-hidden="true">
        {glyph}
      </span>
    );
  }
  const d: Record<string, string> = {
    'tool-undo': 'M9 7L4 12l5 5M4 12h11a5 5 0 010 10h-3',
    'tool-eraser': 'M7 20h10M5 15l8-8 5 5-6 6H8z',
    'tool-bucket': 'M5 11l7-7 7 7-7 7zM19 15s2 2 2 3a2 2 0 01-4 0c0-1 2-3 2-3',
  };
  return (
    <span className={styles.optionTool} aria-hidden="true">
      <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d={d[icon]} />
      </svg>
    </span>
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

/** 1.3 s6 (board L13-06): the code grid with a round button beside each row; a tap lights the row's 1s. */
function RowLights({ grid, lit, shown, open, onLight }: { grid: number[][]; lit: boolean[]; shown: number; open: boolean; onLight: (r: number) => void }) {
  // the next row to light pulses, with a hand tapping on it
  const cue = open ? lit.findIndex((v) => !v) : -1;
  return (
    <div className={styles.rowLights}>
      <div className={styles.rowButtons}>
        {grid.map((_, r) => (
          <button
            key={r}
            type="button"
            className={styles.rowButton}
            data-shown={r < shown}
            data-lit={lit[r] || undefined}
            data-cue={r === cue || undefined}
            aria-pressed={lit[r]}
            aria-label={`أضئ الصف ${toArabicDigits(r + 1)}`}
            aria-disabled={!open || lit[r] || undefined}
            onClick={() => onLight(r)}
          >
            {lit[r] ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12l5 5 9-10" />
              </svg>
            ) : (
              // a small lamp: tap to light this row
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0012 3z" />
              </svg>
            )}
            {r === cue && <TapCue />}
          </button>
        ))}
      </div>
      <div className={styles.numberGrid} data-rows="" role="img" aria-label={`رمز من أصفار وآحاد: ${grid.map((r) => r.join(' ')).join('، ')}`}>
        {grid.map((row, r) =>
          row.map((v, c) => (
            <span key={`${r}-${c}`} data-shown={r < shown} data-lit={(lit[r] && v === 1) || undefined}>
              {v}
            </span>
          )),
        )}
      </div>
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

/** Board L21-06 key colours, in bucket order (Space, Enter, Backspace, language). */
const PAIR_KEY_TONES = ['#FFBE21', '#7CC3EA', '#FF8A65', '#9EE0D6'];

export function SortActivity({ sort, shown, open, solved, onResult, onComplete, onProgress }: ActivityProps & { sort: Sort }) {
  const [placed, setPlaced] = useState<Record<string, string>>(() =>
    solved ? Object.fromEntries(sort.cards.map((c) => [c.id, c.bucket])) : {},
  );
  const [selected, setSelected] = useState<string | null>(null);
  const [shake, setShake] = useState<{ id: string; n: number } | null>(null);
  const [drag, setDrag] = useState<{ id: string; dx: number; dy: number } | null>(null);
  const dragStart = useRef<{ x: number; y: number; scale: number; moved: boolean } | null>(null);
  // the scripts group the cards by bucket; the tray shows them mixed (lib/mix.ts)
  const cards = useMemo(() => mixed(sort.cards, sort.cards.map((c) => c.text).join('|'), (c) => c.bucket), [sort.cards]);
  const tray = cards.filter((c) => !placed[c.id]);

  function drop(cardId: string, bucketId: string, el: Element | null) {
    if (!open) return;
    const card = sort.cards.find((c) => c.id === cardId)!;
    setSelected(null);
    if (card.bucket === bucketId) {
      playTap();
      const next = { ...placed, [cardId]: bucketId };
      setPlaced(next);
      const filled = new Set(Object.values(next));
      onProgress?.({
        done: Object.keys(next).length,
        remaining: sort.cards.length - Object.keys(next).length,
        pending: sort.buckets.filter((b) => !filled.has(b.id)).map((b) => b.title),
      });
      if (Object.keys(next).length === sort.cards.length) {
        playChime();
        onResult({
          tone: 'ok',
          title: OK_TITLE,
          line: sort.success,
          burst: el ? stagePoint(el) : undefined,
          ...(sort.after ? { then: { tone: 'ok' as const, title: null, line: sort.after, talk: true } } : {}),
        });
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
    <div className={styles.sort} data-layout={sort.layout} data-look={sort.look}>
      {sort.solo ? (
        <div className={styles.kindRow}>
          <span className={styles.kindChip} data-kind="solo">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 3l2.7 5.5 6 .9-4.3 4.2 1 6L12 16.8 6.6 19.6l1-6L3.3 9.4l6-.9z" />
            </svg>
            {sort.solo.badge}
          </span>
          {sort.prompt && <h2 className={styles.panelTitle}>{ltr(sort.prompt)}</h2>}
        </div>
      ) : (
        sort.prompt && <h2 className={styles.panelTitle}>{ltr(sort.prompt)}</h2>
      )}
      <div className={styles.buckets}>
        {sort.buckets.map((b, i) => (
          <button
            key={b.id}
            type="button"
            className={styles.bucket}
            data-bucket={b.id}
            data-layout={sort.layout}
            data-filled={sort.cards.some((c) => placed[c.id] === b.id) || undefined}
            data-tone={b.border ? undefined : i === 0 ? 'mint' : i === 1 ? 'muted' : 'gold'}
            style={b.border ? { borderColor: b.border } : undefined}
            data-ready={(open && selected !== null) || undefined}
            aria-label={selected ? `ضع البطاقة في: ${b.title}` : b.title}
            onClick={(e) => selected && drop(selected, b.id, e.currentTarget)}
          >
            {sort.layout === 'shapes' ? (
              // a shadow: the shape in grey; the coloured shape covers it when placed
              <>
                <ShapeIcon shape={b.shape!} shadow={!sort.cards.some((c) => placed[c.id] === b.id)} size={76} />
                {sort.cards.some((c) => placed[c.id] === b.id) && (
                  <span className={styles.shapeTick} aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                )}
              </>
            ) : sort.layout === 'pairs' ? (
              <>
                {/* Founder (Dec 2026): each key looks like the real one, with what is printed on it
                    (Space, ↵ Enter, ⌫ Backspace, ع / E) and its Arabic name under it; widths follow a
                    real keyboard. Each key keeps its colour from the keyboard explained on s5. */}
                <span className={styles.keyColumn}>
                  <span className={styles.keycap} data-key={b.keycap ?? undefined} style={{ '--key-tone': PAIR_KEY_TONES[i % PAIR_KEY_TONES.length] } as CSSProperties}>
                    {b.keycap && (
                      // Latin labels read left to right (↵ before Enter); «ع / E» reads as on the s5 keyboard
                      <bdi className={styles.keycapPrint} dir={/^[^\u0600-\u06FF]*[A-Za-z]/.test(b.keycap) ? 'ltr' : 'rtl'} aria-hidden="true">
                        {b.keycap}
                      </bdi>
                    )}
                    <b>{ltr(b.title)}</b>
                  </span>
                </span>
                <svg className={styles.pairArrow} width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#B9AFCB" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M19 12H5" />
                  <path d="M11 6l-6 6 6 6" />
                </svg>
                <span className={styles.pairSlot}>
                  {sort.cards
                    .filter((c) => placed[c.id] === b.id)
                    .map((c) => (
                      // placed: the whole slot turns into a green bar with a tick
                      <span key={c.id} className={styles.pairPlaced}>
                        <span className={styles.pairTick}>
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M5 12.5l4.5 4.5L19 7.5" />
                          </svg>
                        </span>
                        {ltr(c.text)}
                      </span>
                    ))}
                </span>
              </>
            ) : (
              <>
                <span className={styles.bucketHead}>
                  <BucketIcon icon={b.icon} />
                  <span className={styles.bucketTitle}>{ltr(b.title)}</span>
                </span>
                <span className={styles.bucketCards}>
                  {sort.cards
                    .filter((c) => placed[c.id] === b.id)
                    .map((c) =>
                      c.image || c.icon ? (
                        <SortCard key={c.id} text={c.text} image={c.image} icon={c.icon} state="placed" />
                      ) : (
                        // a text card shrinks to a small pill with a tick once it is in its bin
                        <span key={c.id} className={styles.placedPill}>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M5 12.5l4.5 4.5L19 7.5" />
                          </svg>
                          {ltr(c.text)}
                        </span>
                      ),
                    )}
                </span>
              </>
            )}
          </button>
        ))}
      </div>
      {sort.layout === 'shapes' && (
        // Board L21-04: a dotted path from the shapes to their shadows
        <svg className={styles.shapePath} width="300" height="200" viewBox="0 0 300 200" aria-hidden="true">
          <path d="M260 30 C 180 40, 120 120, 40 150" fill="none" stroke="#B9AFCB" strokeWidth="4" strokeDasharray="2 12" strokeLinecap="round" />
        </svg>
      )}
      <div className={styles.tray} role="group" aria-label="البطاقات">
        {sort.layout === 'shapes' &&
          // a placed shape leaves its empty box behind, so the column keeps its shape
          sort.cards
            .filter((c) => placed[c.id])
            .map((c) => <span key={c.id} className={styles.shapeSlot} style={{ order: cards.indexOf(c) }} aria-hidden="true" />)}
        {tray.map((c) => {
          const i = cards.indexOf(c);
          const dragging = drag?.id === c.id;
          return (
            <button
              key={c.id}
              type="button"
              className={styles.cardButton}
              data-shown={i < shown}
              data-shake={shake?.id === c.id ? shake.n % 2 : undefined}
              data-dragging={dragging || undefined}
              style={{ ...(sort.layout === 'shapes' ? { order: i } : {}), ...(dragging ? { transform: `translate(${drag.dx}px, ${drag.dy}px)` } : {}) }}
              aria-pressed={selected === c.id}
              aria-disabled={!open || undefined}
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
                  <ShapeIcon shape={c.shape} size={76} />
                </span>
              ) : (
                <SortCard text={c.text} image={c.image} icon={c.icon} state={selected === c.id ? 'selected' : 'idle'} />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/**
 * The message or link a question is about (boards L34-04, L34-05). A picture only: the prompt says
 * the same in words, so it is hidden from screen readers, and the fake button does nothing.
 */
function PromptCard({ card }: { card: Exclude<NonNullable<Quiz['card']>, { intro: string }> }) {
  if (card.kind === 'link')
    return (
      <div className={styles.promptCard} data-kind="link" aria-hidden="true">
        <span className={styles.promptLinkText}>{ltr(card.text)}</span>
        <span className={styles.promptLinkButton}>{card.button}</span>
      </div>
    );
  return (
    <div className={styles.promptCard} data-kind="message" aria-hidden="true">
      <div className={styles.promptFrom}>
        <span className={styles.promptAvatar}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#B9AFCB" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="9" r="4" />
            <path d="M5 20c1-4 4-6 7-6s6 2 7 6" />
          </svg>
        </span>
        <b>{card.from}</b>
      </div>
      <div className={styles.promptBody}>
        {card.message ? (
          <span className={styles.promptBubble}>{card.message}</span>
        ) : (
          // no message text in the doc: the request for a photo, as a picture
          <span className={styles.promptBubble}>
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="var(--tasawi-purple)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="5" width="18" height="14" rx="2.5" />
              <circle cx="9" cy="10" r="1.8" />
              <path d="M21 16l-5-5-8 8" />
            </svg>
            <b>?</b>
          </span>
        )}
      </div>
    </div>
  );
}

/** A bin's icon as drawn on its board: a prop picture, or a line icon on a coloured tile. */
function BucketIcon({ icon }: { icon: Sort['buckets'][number]['icon'] }) {
  if (!icon) return null;
  if ('prop' in icon) return <img src={propSrc(icon.prop)} alt="" draggable={false} style={{ height: icon.height }} />;
  const t = icon.tile;
  return (
    <span className={styles.bucketTile} style={{ width: t.size, height: t.size, borderRadius: t.radius, background: t.bg }} aria-hidden="true">
      {/* the path data comes from the design source in the repo, never from user input */}
      <svg width={t.icon} height={t.icon} viewBox="0 0 24 24" fill="none" stroke={t.stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: t.svg }} />
    </span>
  );
}

const SHAPE_COLORS = { circle: '#FFBE21', square: '#2BB3A3', triangle: '#FF8A65' } as const; // board L21-04

export function ShapeIcon({ shape, shadow = false, size = 64 }: { shape: 'circle' | 'square' | 'triangle'; shadow?: boolean; size?: number }) {
  const fill = shadow ? '#EEEAF3' : SHAPE_COLORS[shape];
  const stroke = shadow ? '#B9AFCB' : 'rgba(36,15,96,.15)';
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      {shape === 'circle' && <circle cx="32" cy="32" r="24" fill={fill} stroke={stroke} strokeWidth="3" strokeDasharray={shadow ? '6 5' : undefined} />}
      {shape === 'square' && <rect x="10" y="10" width="44" height="44" rx="6" fill={fill} stroke={stroke} strokeWidth="3" strokeDasharray={shadow ? '6 5' : undefined} />}
      {shape === 'triangle' && <path d="M32 8l26 46H6z" fill={fill} stroke={stroke} strokeWidth="3" strokeLinejoin="round" strokeDasharray={shadow ? '6 5' : undefined} />}
    </svg>
  );
}

function SortCard({ text, image, icon, state }: { text: string; image?: string; icon?: string; state: 'idle' | 'selected' | 'placed' }) {
  const sized = usePropStyle(image);
  return (
    <span className={styles.sortCard} data-state={state} data-image={Boolean(image) || undefined} data-icon={Boolean(icon) || undefined}>
      {image && <img src={propSrc(image)} alt="" draggable={false} style={sized} />}
      {icon && (
        // Board L14-07: a line icon on a lilac tile (the SVG comes from the board, never from user input)
        <span className={styles.sortIconTile} aria-hidden="true">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#6D2EC1" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: icon }} />
        </span>
      )}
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
export function OrderActivity({ order, shown, open, solved, onResult, onComplete, onProgress }: ActivityProps & { order: Order }) {
  const trayOrder = useMemo(() => mixed(order.steps, order.steps.map((s) => s.text).join('|')), [order.steps]);
  const [slots, setSlots] = useState<(string | null)[]>(() => (solved ? order.steps.map((s) => s.id) : order.steps.map(() => null)));
  const [wrong, setWrong] = useState<number | null>(null);
  const [done, setDone] = useState(solved);
  const [drag, setDrag] = useState<{ id: string; dx: number; dy: number } | null>(null);
  const dragStart = useRef<{ x: number; y: number; scale: number; moved: boolean } | null>(null);
  const placedIds = new Set(slots.filter(Boolean));

  /** A tap puts the card in the first empty slot; a drag drops it in the empty slot under the finger. */
  function place(stepId: string, at?: number) {
    if (!open || done) return;
    const free = at ?? slots.indexOf(null);
    if (free === -1 || slots[free]) return;
    playTap();
    const next = slots.slice();
    next[free] = stepId;
    setWrong(null);
    setSlots(next);
    // Cards in the right place so far, from the first slot.
    const right = next.findIndex((sid, i) => sid !== order.steps[i]!.id);
    const inOrder = right === -1 ? next.length : right;
    onProgress?.({ done: inOrder, remaining: next.length - inOrder, pending: [] });
    // 4.1 s3: with «شغّل», the order is checked only when the child runs it
    if (!next.includes(null) && !order.run) check(next);
  }

  // «شغّل» (4.1 s3): Sawi carries out the cards one by one, in the child's order, and stops at the
  // first card that is out of place (scripts: «ينفذ ساوي البطاقات بالترتيب الذي وضعه الطفل»).
  const [running, setRunning] = useState<number | null>(null);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);
  const full = !slots.includes(null);
  function run() {
    if (!open || done || !full || running !== null) return;
    playTap();
    const firstWrong = slots.findIndex((id, i) => id !== order.steps[i]!.id);
    const last = firstWrong === -1 ? slots.length - 1 : firstWrong;
    const step = scaled(TIMING.orderRunStep);
    for (let i = 0; i <= last; i++) timers.current.push(window.setTimeout(() => setRunning(i), i * step));
    timers.current.push(
      window.setTimeout(() => {
        setRunning(null);
        check(slots);
      }, (last + 1) * step),
    );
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

  // Drag with mouse, pen or finger (founder, Unit 3 review); tap and keyboard still work.
  function onPointerDown(e: ReactPointerEvent<HTMLButtonElement>, id: string) {
    if (!open || done || e.button !== 0) return;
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
      place(id);
      return;
    }
    const target = document.elementsFromPoint(e.clientX, e.clientY).find((el) => el instanceof HTMLElement && el.dataset.slot !== undefined);
    if (target instanceof HTMLElement) place(id, Number(target.dataset.slot));
  }

  const stepText = (id: string) => order.steps.find((s) => s.id === id)!.text;
  const firstOff = slots.findIndex((sid, i) => sid !== order.steps[i]!.id);
  const inOrder = firstOff === -1 ? slots.length : firstOff;

  return (
    <div className={styles.order} data-run={order.run || undefined} data-compact={(!order.run && order.steps.length >= 5) || undefined}>
      {order.run ? (
        <div className={styles.orderHead}>
          {order.prompt && <h2 className={styles.panelTitle}>{ltr(order.prompt)}</h2>}
          <button type="button" className={styles.runButton} aria-disabled={!open || done || !full || running !== null || undefined} onClick={run}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M7 4.5v15l12-7.5z" />
            </svg>
            شغّل
          </button>
        </div>
      ) : (
        order.prompt && <h2 className={styles.panelTitle}>{ltr(order.prompt)}</h2>
      )}
      <ol className={styles.slots}>
        {slots.map((id, i) => (
          <li key={i}>
            <button
              type="button"
              className={styles.slot}
              data-slot={i}
              data-ready={(drag && !id) || undefined}
              // a step turns green as soon as it sits in its right place after other right steps (board L31-04)
              data-state={id ? (wrong === i ? 'wrong' : done || i < inOrder ? 'ok' : 'filled') : 'empty'}
              data-running={running === i || undefined}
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
              data-dragging={drag?.id === s.id || undefined}
              style={drag?.id === s.id ? { transform: `translate(${drag.dx}px, ${drag.dy}px)` } : undefined}
              aria-disabled={!open || done || undefined}
              onDragStart={(e) => e.preventDefault()}
              onPointerDown={(e) => onPointerDown(e, s.id)}
              onPointerMove={onPointerMove}
              onPointerUp={(e) => onPointerUp(e, s.id)}
              onPointerCancel={() => {
                dragStart.current = null;
                setDrag(null);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  place(s.id);
                }
              }}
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
export function BitsActivity(props: ActivityProps & { bits: Bits; hintsUsed?: number }) {
  if (props.bits.mode === 'lamp') return <LampActivity {...props} />;
  if (props.bits.mode === 'row') return <RowBulbs {...props} />;
  return <GridBits {...props} />;
}

/** 1.3 s4: five lamps in a row. Sawi's line and «التالي» come after the second tap. */
function RowBulbs({ bits, shown, open, solved, onResult, onComplete }: ActivityProps & { bits: Bits }) {
  const [on, setOn] = useState<boolean[]>(() => Array(bits.size).fill(false));
  const [taps, setTaps] = useState(solved ? (bits.nextAfterTaps ?? 2) : 0);
  function toggle(i: number) {
    if (!open) return;
    playTap();
    setOn((prev) => prev.map((v, k) => (k === i ? !v : v)));
    setTaps(taps + 1);
    if (taps + 1 === (bits.nextAfterTaps ?? 2)) {
      onResult({ tone: 'ok', title: null, line: bits.success, talk: true });
      onComplete();
    }
  }
  return (
    <div className={styles.lamp}>
      {bits.prompt && <h2 className={styles.panelTitle}>{ltr(bits.prompt)}</h2>}
      <div className={styles.lampRow} data-shown={shown > 0} dir="ltr">
        {on.map((v, i) => (
          <button
            key={i}
            type="button"
            className={styles.lampCard}
            data-on={v}
            data-small=""
            aria-pressed={v}
            aria-label={`مصباح ${toArabicDigits(i + 1)}: ${toArabicDigits(v ? 1 : 0)}`}
            aria-disabled={!open || undefined}
            onClick={() => toggle(i)}
          >
            <img src={propSrc(v ? 'prop_bulb_on' : 'prop_bulb_off')} alt="" draggable={false} />
            <b>{v ? 1 : 0}</b>
            {open && taps === 0 && i === 0 && <TapCue />}
          </button>
        ))}
      </div>
    </div>
  );
}

/**
 * 1.3 s3 (board L13-03): one big lamp the child switches on (1) and off (0). The first tap enables
 * «التالي» and Sawi says his line in his own bubble; later taps only switch the lamp.
 */
function LampActivity({ bits, shown, open, solved, onResult, onComplete }: ActivityProps & { bits: Bits }) {
  const [on, setOn] = useState(solved);
  const [tapped, setTapped] = useState(solved);
  function toggle() {
    if (!open) return;
    playTap();
    setOn((v) => !v);
    if (!tapped) {
      setTapped(true);
      onResult({ tone: 'ok', title: null, line: bits.success, talk: true });
      onComplete();
    }
  }
  const label = on ? bits.onLabel : bits.offLabel;
  return (
    <div className={styles.lamp}>
      {bits.prompt && <h2 className={styles.panelTitle}>{ltr(bits.prompt)}</h2>}
      <div className={styles.lampRow} data-shown={shown > 0}>
        {bits.switchLabel ? (
          <>
            {/* TODO(art): a picture of a room light switch; drawn here until there is one */}
            <button type="button" className={styles.lampCard} data-cue={(open && !tapped) || undefined} data-switch="" aria-label={bits.switchLabel} aria-pressed={on} aria-disabled={!open || undefined} onClick={toggle}>
              <span className={styles.switchPlate} data-on={on} aria-hidden="true">
                <span />
              </span>
              {open && !tapped && <TapCue />}
            </button>
            <div className={styles.lampCard} data-on={on} data-shows="" data-testid="lamp">
              <img src={propSrc(on ? 'prop_bulb_on' : 'prop_bulb_off')} alt="مصباح" draggable={false} />
              <b>{on ? 1 : 0}</b>
              {label && <span>{label}</span>}
            </div>
          </>
        ) : (
        <button type="button" className={styles.lampCard} data-on={on} data-cue={(open && !tapped) || undefined} aria-pressed={on} aria-disabled={!open || undefined} onClick={toggle}>
          <img src={propSrc(on ? 'prop_bulb_on' : 'prop_bulb_off')} alt="مصباح" draggable={false} />
          <b>{on ? 1 : 0}</b>
          {label && <span>{label}</span>}
          {on && <span className={styles.lampRing} aria-hidden="true" />}
          {open && !tapped && <TapCue />}
        </button>
        )}
        {bits.zoom && (
          <div className={styles.lampZoom} role="img" aria-label={bits.zoom.alt}>
            <span className={styles.lampFace}>
              <img src={characterSrc('sawi_happy')} alt="" draggable={false} />
            </span>
            <svg className={styles.lampLines} width="407" height="294" viewBox="0 0 407 294" aria-hidden="true">
              <path d="M232 122L95 60M232 174L95 230" stroke="var(--tasawi-purple)" strokeWidth="3" strokeDasharray="7 6" strokeLinecap="round" fill="none" />
              <circle cx="232" cy="148" r="26" fill="none" stroke="var(--tasawi-purple)" strokeWidth="4" />
            </svg>
            <span className={styles.lampEye}>
              <LampGrid grid={bits.zoom.eye} dot={14} gap={6} pad={0} radius={0} glow={8} />
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

function GridBits({ bits, open, solved, onResult, onComplete, hintsUsed = 0 }: ActivityProps & { bits: Bits; hintsUsed?: number }) {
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
      // 1.3 s7: the drawing also shows in the character column.
      const drawing = bits.drawingOnSuccess ? Array.from({ length: n }, (_, r) => next.slice(r * n, r * n + n)) : undefined;
      onResult({ tone: 'ok', title: OK_TITLE, line: bits.success, ...(drawing ? { drawing } : {}) });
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

  // after enough tries, or once the child has asked for the hint that is the picture itself (1.3 s7)
  const ghostAsked = bits.hints?.lines.slice(0, hintsUsed).includes(null) ?? false;
  const showHint = !success && target && (ghostAsked || attempts >= (bits.hintAfterAttempts ?? Infinity));

  return (
    <div className={styles.bits}>
      <div className={styles.bitsText}>
        {bits.solo && (
          <span className={styles.kindChip} data-kind="solo">
            {bits.solo.badge}
          </span>
        )}
        {bits.prompt && <h2 className={styles.panelTitle}>{ltr(bits.prompt)}</h2>}
        {bits.targetAlt && bits.solution && (
          // 1.3 s12: the picture to copy, beside the grid
          <span className={styles.bitsTarget} role="img" aria-label={`${bits.targetAlt}: ${bits.solution.map((r) => r.join(' ')).join('، ')}`}>
            <PixelGrid grid={bits.solution} size={28} />
          </span>
        )}
        {bits.hint?.some(Boolean) && (
          <p className={styles.bitsHint}>
            {bits.hint.filter((l): l is string => Boolean(l)).map((l, i) => (
              <span key={i}>
                {/* «0» muted and «1» gold-brown, as on board L13-05 */}
                {l.split(/([01])/).map((part, k) => (part === '0' ? <b key={k} data-bit="0">0</b> : part === '1' ? <b key={k} data-bit="1">1</b> : part))}
              </span>
            ))}
          </p>
        )}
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
              data-wrong={(showHint && target![i] === 0 && v === 1) || undefined}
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
