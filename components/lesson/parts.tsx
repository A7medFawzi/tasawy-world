'use client';

import { useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode, type Ref } from 'react';
import { StageScale } from '@/components/Stage/Stage';
import type { CharacterImage, Line } from '@/lib/lesson-types';
import { characterSrc, isImageLoaded, loadImage } from '@/lib/characters';
import { lessonNumber, toArabicDigits } from '@/lib/arabic';
import { SPEAKER_NAMES } from '@/engine/speech';
import styles from './lesson.module.css';

/* ---------- Top bar: exit, lesson pill, progress dots (y 22–78) ---------- */

/** Width of one dot's button when the dots open slides directly (design px). */
const DOT_BUTTON = 28;

export function TopBar({
  number,
  title,
  index,
  total,
  done,
  onGo,
  onExit,
}: {
  number: string;
  title: string;
  index: number;
  total: number;
  /** Slides finished, by position: their dots are purple. */
  done: boolean[];
  /** Open slide `i`. Only finished slides and the first unfinished one can be opened, never one ahead of it. */
  onGo: (i: number) => void;
  onExit: () => void;
}) {
  // the furthest slide the child may open: the first one not finished yet
  const reach = done.findIndex((d) => !d);
  const canGo = (i: number) => i !== index && (reach < 0 || i <= reach);
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  // Big enough on screen (each dot's button ≥ 24 px, WCAG 2.5.8): the dots themselves open the slides.
  // Smaller (phones): tapping the dots opens the row of big numbered circles below.
  const direct = useContext(StageScale) * DOT_BUTTON >= 24;
  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setOpen(false);
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', away, true);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('pointerdown', away, true);
      document.removeEventListener('keydown', esc);
    };
  }, [open]);
  useEffect(() => setOpen(false), [index]);
  return (
    <header className={styles.topBar}>
      <button type="button" className={styles.roundButton} aria-label="خروج من الدرس" onClick={onExit}>
        <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M6 6l12 12M18 6L6 18" stroke="var(--tasawi-deep)" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </button>
      <div className={styles.lessonPill}>
        <span className={styles.lessonChip}>{`الدرس ${lessonNumber(number)}`}</span>
        <h1 className={styles.lessonTitle}>{title}</h1>
      </div>
      {/* The dots as on the boards. Tapping them opens one big numbered circle per slide below:
          a finished slide opens again (founder, 6 Dec 2026). */}
      <div className={styles.dotsBox} ref={box}>
        {direct ? (
          <nav className={styles.dots} data-direct="" aria-label="شرائح الدرس">
            {Array.from({ length: total }, (_, i) => (
              <button
                key={i}
                type="button"
                className={styles.dotButton}
                aria-label={`الشريحة ${toArabicDigits(i + 1)} من ${toArabicDigits(total)}`}
                aria-current={i === index ? 'step' : undefined}
                aria-disabled={!canGo(i) || undefined}
                onClick={() => canGo(i) && onGo(i)}
              >
                <span className={styles.dot} data-state={i === index ? 'current' : done[i] ? 'done' : 'todo'} />
              </button>
            ))}
          </nav>
        ) : (
          <button
            type="button"
            className={styles.dots}
            aria-label={`شرائح الدرس: الشريحة ${toArabicDigits(index + 1)} من ${toArabicDigits(total)}`}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {Array.from({ length: total }, (_, i) => (
              <span key={i} className={styles.dot} data-state={i === index ? 'current' : done[i] ? 'done' : 'todo'} />
            ))}
          </button>
        )}
        {!direct && open && (
          <nav className={styles.slidePicker} aria-label="شرائح الدرس">
            {Array.from({ length: total }, (_, i) => (
              <button
                key={i}
                type="button"
                className={styles.slidePick}
                data-state={i === index ? 'current' : done[i] ? 'done' : 'todo'}
                aria-label={`الشريحة ${toArabicDigits(i + 1)} من ${toArabicDigits(total)}`}
                aria-current={i === index ? 'step' : undefined}
                aria-disabled={!canGo(i) || undefined}
                onClick={() => canGo(i) && onGo(i)}
              >
                {toArabicDigits(i + 1)}
              </button>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}

/* ---------- Bubble text sizes (inline, so the bubble can be measured right after a change) ---------- */

// Never below the approved boards' sizes (column bubble 22 px in L11-03; feedback 21 px).
const BUBBLE_SIZES = [
  { fontSize: 24, lineHeight: 1.85 },
  { fontSize: 22, lineHeight: 1.85 },
];
const LARGE_BUBBLE_SIZES = [
  { fontSize: 26, lineHeight: 1.85 },
  { fontSize: 24, lineHeight: 1.85 },
];
const FEEDBACK_SIZES: CSSProperties[] = [{}, {}];

function bubbleTextStyle(size: number, large: boolean): CSSProperties {
  return (large ? LARGE_BUBBLE_SIZES : BUBBLE_SIZES)[size] ?? BUBBLE_SIZES[0]!;
}

/* ---------- Words with the gold read-along highlight ---------- */

export function ReadAlong({ words, current, className }: { words: string[]; current: number; className?: string }) {
  return (
    <span className={className}>
      {words.map((w, k) => (
        <span key={k} className={styles.word} data-state={k === current ? 'now' : k < current ? 'read' : current < 0 ? 'read' : 'next'}>
          {w}
          {k < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </span>
  );
}

/* ---------- Speech bubble ---------- */

export function Bubble({
  speaker,
  words,
  word,
  count,
  total,
  onReplay,
  style,
  tail,
  visible,
  large,
  size = 0,
  fontSize,
  tight,
  ref,
}: {
  speaker: Line['speaker'];
  words: string[];
  word: number;
  count: number;
  total: number;
  onReplay: () => void;
  style: CSSProperties;
  /** Tail position in px from the bubble's left edge; null = no tail (narrator). */
  tail: number | null;
  visible: boolean;
  large?: boolean;
  /** 0 = normal text; 1, 2 = smaller text, used when a long sentence would come too close to a head. */
  size?: number;
  /** Text size from the board (overrides `size`). */
  fontSize?: number | null;
  /** Tighter line spacing: a long column bubble over a tall character. */
  tight?: boolean;
  ref?: Ref<HTMLDivElement>;
}) {
  const textStyle = fontSize ? { fontSize, lineHeight: tight ? 1.65 : 1.85 } : bubbleTextStyle(size, Boolean(large));
  return (
    <div ref={ref} className={styles.bubble} data-visible={visible} data-large={large || undefined} data-size={size} data-testid="bubble" style={style}>
      <div className={styles.bubbleHeader}>
        <span className={styles.speakerDot} aria-hidden="true" />
        <b className={styles.speakerName}>{SPEAKER_NAMES[speaker]}</b>
        {total > 1 && <span className={styles.counter}>{`${toArabicDigits(count)} من ${toArabicDigits(total)}`}</span>}
      </div>
      <p className={styles.bubbleText} aria-live="polite" style={textStyle}>
        <ReadAlong words={words} current={word} />
      </p>
      {tail !== null && (
        // The boards' tail: one triangle, 40×24, its tip 14 px from its left edge.
        <svg className={styles.bubbleTail} width="40" height="24" viewBox="0 0 40 24" style={{ left: tail - 14 }} aria-hidden="true" focusable="false">
          <path d="M0 0H40L14 24Z" fill="#fff" />
        </svg>
      )}
      <button type="button" className={styles.replay} onClick={onReplay}>
        <ReplayIcon />
        اسمع مرة أخرى
      </button>
    </div>
  );
}

/** Speaker with one sound wave, as on every board's «اسمع مرة أخرى». */
export function ReplayIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#240F60" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M4 9v6h4l5 4V5L8 9H4z" fill="#240F60" stroke="none" />
      <path d="M16 8.5a5 5 0 010 7" />
    </svg>
  );
}

/* ---------- Characters ---------- */

/**
 * Sawi's face screen: small round lamps on a dark tile (boards L13-03, L13-04, L13-06). A picture
 * only (aria-hidden): the slide says in words what it shows.
 */
export function LampGrid({ grid, dot, gap, pad, radius, glow }: { grid: number[][]; dot: number; gap: number; pad: number; radius: number; glow: number }) {
  return (
    <span
      className={styles.lampGrid}
      style={{ gridTemplateColumns: `repeat(${grid[0]!.length}, ${dot}px)`, gap, padding: pad, borderRadius: radius, '--lamp-glow': `${glow}px` } as CSSProperties}
      aria-hidden="true"
    >
      {grid.flat().map((v, i) => (
        <span key={i} data-on={v === 1 || undefined} style={{ width: dot, height: dot }} />
      ))}
    </span>
  );
}

/**
 * Where Sawi's face screen sits in a pose's picture (image px, measured on the art files), so a
 * lamp grid can be drawn on it (1.3 s5: his face shows the smile the child drew).
 */
const FACE_SCREENS: Record<string, { w: number; h: number; box: [number, number, number, number] }> = {
  sawi_celebrate: { w: 373, h: 495, box: [128, 78, 144, 90] },
  sawi_point: { w: 362, h: 496, box: [124, 100, 144, 90] },
};

export function CharacterFigure({
  image,
  talking,
  visible,
  style,
  face,
  swapped,
}: {
  image: CharacterImage;
  talking: boolean;
  visible: boolean;
  style: CSSProperties;
  /** A 5×5 grid shown on Sawi's face screen. */
  face?: number[][];
  /** The speaker changed: the new picture fades in. */
  swapped?: boolean;
}) {
  const src = characterSrc(image.asset);
  // A character appears only once its picture has loaded (never a half-drawn or missing figure).
  const [ready, setReady] = useState(() => isImageLoaded(src));
  useEffect(() => {
    let alive = true;
    if (!isImageLoaded(src)) void loadImage(src).then((ok) => alive && ok && setReady(true));
    else setReady(true);
    return () => {
      alive = false;
    };
  }, [src]);
  const shown = visible && ready;
  const screen = face && !image.plate ? FACE_SCREENS[image.asset] : undefined;
  const writing = image.plate ? undefined : image.writing;
  const k = screen ? image.height / screen.h : 1;
  if (image.plate) {
    return (
      <div className={styles.plate} data-visible={shown} data-swapped={swapped || undefined} data-talking={talking || undefined} data-testid="figure" style={style}>
        <img src={src} alt={image.alt} style={{ height: image.height }} draggable={false} />
      </div>
    );
  }
  return (
    <div className={styles.figure} data-visible={shown} data-swapped={swapped || undefined} data-talking={talking || undefined} data-testid="figure" style={style}>
      <span className={styles.contactShadow} aria-hidden="true" />
      {screen || writing ? (
        // drawn on the picture, so it enters and moves with the body (idle and talking motion are on this wrapper)
        <span className={styles.faceHost}>
          <img src={src} alt={image.alt} style={{ height: image.height }} draggable={false} />
          {screen && (
            <span
              className={styles.faceScreen}
              data-testid="face-screen"
              style={{
                left: `${(screen.box[0] / screen.w) * 100}%`,
                top: `${(screen.box[1] / screen.h) * 100}%`,
                width: `${(screen.box[2] / screen.w) * 100}%`,
                height: `${(screen.box[3] / screen.h) * 100}%`,
                borderRadius: 26 * k,
              }}
            >
              <LampGrid grid={face!} dot={13 * k} gap={4 * k} pad={0} radius={0} glow={6 * k} />
            </span>
          )}
          {writing && (
            <span
              className={styles.writing}
              data-testid="writing"
              aria-hidden="true"
              style={{
                left: `${writing.box[0] * 100}%`,
                top: `${writing.box[1] * 100}%`,
                width: `${writing.box[2] * 100}%`,
                height: `${writing.box[3] * 100}%`,
                fontSize: writing.box[3] * image.height * 0.95,
              }}
            >
              {writing.text}
            </span>
          )}
        </span>
      ) : (
        <img src={src} alt={image.alt} style={{ height: image.height }} draggable={false} />
      )}
    </div>
  );
}

/* ---------- Feedback card (replaces the bubble in the character column) ---------- */

export function FeedbackCard({
  tone,
  title,
  words,
  word,
  size = 0,
  ref,
  announce,
}: {
  tone: 'ok' | 'retry' | 'ack';
  title: string | null;
  words: string[];
  word: number;
  size?: number;
  /** The whole line, for screen readers, when the card shows it one bubble page at a time. */
  announce?: string;
  ref?: Ref<HTMLDivElement>;
}) {
  return (
    <div ref={ref} className={styles.feedback} data-tone={tone} data-size={size} data-testid="bubble" role="status">
      {title && (
        <div className={styles.feedbackHeader}>
          <span className={styles.feedbackIcon} aria-hidden="true">
            {tone === 'retry' ? <RetryIcon /> : <CheckIcon />}
          </span>
          <b>{title}</b>
        </div>
      )}
      {announce && <span className={styles.srOnly}>{announce}</span>}
      <p className={styles.feedbackText} style={FEEDBACK_SIZES[size]} aria-hidden={announce ? true : undefined}>
        <ReadAlong words={words} current={word} />
      </p>
    </div>
  );
}

export function CheckIcon({ size = 20, color = '#fff' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke={color} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function RetryIcon({ size = 20, color = '#fff' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M19 12a7 7 0 11-2.05-4.95M19 4v4h-4" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ---------- Next button ---------- */

export function NextButton({ enabled, pulse, onNext }: { enabled: boolean; pulse: boolean; onNext: () => void }) {
  return (
    <button
      type="button"
      className={styles.next}
      aria-disabled={!enabled}
      data-pulse={(enabled && pulse) || undefined}
      onClick={() => enabled && onNext()}
    >
      التالي
      <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

/* ---------- Confetti (14-dot burst; brand colours) ---------- */

const CONFETTI = ['#FFBE21', '#FE7101', '#16A36F', '#6D2EC1'];

export function ConfettiBurst({ x, y }: { x: number; y: number }) {
  return (
    <div className={styles.confetti} style={{ left: x, top: y }} aria-hidden="true">
      {Array.from({ length: 14 }, (_, i) => {
        const a = (i / 14) * Math.PI * 2;
        const d = 90 + (i % 3) * 30;
        return (
          <span
            key={i}
            style={
              {
                background: CONFETTI[i % CONFETTI.length],
                '--dx': `${Math.round(Math.cos(a) * d)}px`,
                '--dy': `${Math.round(Math.sin(a) * d)}px`,
                animationDelay: `${(i % 4) * 40}ms`,
              } as CSSProperties
            }
          />
        );
      })}
    </div>
  );
}

/** Lesson-end confetti rain. */
export function ConfettiRain() {
  return (
    <div className={styles.rain} aria-hidden="true">
      {Array.from({ length: 60 }, (_, i) => (
        <span
          key={i}
          style={{
            left: `${(i * 37) % 100}%`,
            background: CONFETTI[i % CONFETTI.length],
            animationDelay: `${((i * 53) % 600) / 1000}s`,
            animationDuration: `${1.6 + ((i * 29) % 120) / 100}s`,
          }}
        />
      ))}
    </div>
  );
}

export function Visible({ on, children, className }: { on: boolean; children: ReactNode; className?: string }) {
  return (
    <div className={`${styles.reveal} ${className ?? ''}`} data-visible={on}>
      {children}
    </div>
  );
}

/* ---------- Start button: the first slide waits for a tap, so voice never plays on page load ---------- */

export function StartButton({ onStart, ready }: { onStart: () => void; ready: boolean }) {
  return (
    <div className={styles.startLayer}>
      <button
        type="button"
        className={styles.startButton}
        aria-disabled={!ready}
        aria-busy={!ready}
        data-ready={ready}
        onClick={() => ready && onStart()}
        autoFocus
      >
        {ready ? (
          <svg width="56" height="56" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
          </svg>
        ) : (
          <span className={styles.spinner} aria-hidden="true" />
        )}
        <span>ابدأ</span>
      </button>
    </div>
  );
}

/* ---------- Loading indicator (only if a slide takes longer than 0.6 s to load) ---------- */

export function LoadingIndicator() {
  return (
    <div className={styles.loading} role="status">
      <span className={styles.spinner} aria-hidden="true" />
      <span className="visually-hidden">جارٍ التحميل</span>
    </div>
  );
}

/** A pointing hand that taps on the next thing to press: guidance without words. */
export function TapCue({ drag }: { drag?: boolean } = {}) {
  return (
    <span className={styles.tapCue} data-testid="tap-cue" data-drag={drag || undefined} aria-hidden="true">
      <svg width="44" height="44" viewBox="0 0 24 24" fill="#fff" stroke="var(--tasawi-deep)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 11V5.5a1.5 1.5 0 013 0V11M12 10V4a1.5 1.5 0 013 0v7M15 10.5V7a1.5 1.5 0 013 0v7.5c0 4-2.5 6.5-6 6.5s-5-1.5-7-5l-1.5-2.5a1.5 1.5 0 012.5-1.5L9 14z" />
      </svg>
    </span>
  );
}

/* ---------- Drawing-tool icons (2.4): coloured, shaped like the real tools ---------- */

export type PaintTool = 'brush' | 'eraser' | 'bucket' | 'shapes' | 'undo' | 'circle' | 'square' | 'triangle' | 'star';
export const PAINT_TOOLS = new Set<string>(['brush', 'eraser', 'bucket', 'shapes', 'undo', 'circle', 'square', 'triangle', 'star']);

/**
 * Our own drawings of the familiar paint-program tools (a pencil, an eraser, a paint bucket, shapes,
 * an undo arrow), in brand colours. Used the same in the explanation slide and in the toolbar, so
 * the child finds in the tools the picture they learnt.
 */
export function PaintIcon({ tool, size = 28 }: { tool: PaintTool; size?: number }) {
  const deep = '#240F60';
  const body: Record<PaintTool, ReactNode> = {
    // a yellow pencil, pink eraser end, silver band, wooden tip and graphite point
    brush: (
      <g transform="rotate(45 16 16)">
        <rect x="12" y="1.5" width="8" height="5" rx="1.6" fill="#F27BA8" stroke={deep} strokeWidth="1.4" />
        <rect x="12" y="6.5" width="8" height="3" fill="#CFC8DC" stroke={deep} strokeWidth="1.4" />
        <rect x="12" y="9.5" width="8" height="13" fill="#FFBE21" stroke={deep} strokeWidth="1.4" />
        <path d="M12 22.5h8L16 30z" fill="#FFE2B8" stroke={deep} strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M14.6 27.2L16 30l1.4-2.8z" fill={deep} />
      </g>
    ),
    // a two-colour block eraser, tilted, with a little rubbed line
    eraser: (
      <>
        <g transform="rotate(-35 16 15)">
          <rect x="5" y="9" width="22" height="11" rx="2.5" fill="#F27BA8" stroke={deep} strokeWidth="1.4" />
          <rect x="5" y="9" width="9" height="11" rx="2.5" fill="#7CC3EA" stroke={deep} strokeWidth="1.4" />
        </g>
        <path d="M5 28.5h13" stroke="#B9AFCB" strokeWidth="2" strokeLinecap="round" />
      </>
    ),
    // a tipped paint bucket pouring a purple drop
    bucket: (
      <>
        <g transform="rotate(-30 14 17)">
          <path d="M6 10h16l-2 16a2 2 0 01-2 1.8H10A2 2 0 018 26z" fill="#EDE6F9" stroke={deep} strokeWidth="1.4" strokeLinejoin="round" />
          <ellipse cx="14" cy="10" rx="8" ry="2.6" fill="#6D2EC1" stroke={deep} strokeWidth="1.4" />
          <path d="M8 10c0-5 12-5 12 0" fill="none" stroke={deep} strokeWidth="1.4" />
        </g>
        <path d="M27 17c1.8 2.8 2.6 4.4 2.6 5.6a2.6 2.6 0 01-5.2 0c0-1.2.8-2.8 2.6-5.6z" fill="#6D2EC1" stroke={deep} strokeWidth="1.2" />
      </>
    ),
    // a circle, a square and a triangle, in three colours
    shapes: (
      <>
        <circle cx="21.5" cy="9.5" r="6" fill="#FFBE21" stroke={deep} strokeWidth="1.4" />
        <rect x="3.5" y="16" width="11" height="11" rx="1.5" fill="#7CC3EA" stroke={deep} strokeWidth="1.4" />
        <path d="M22 16.5l7 11.5H15z" fill="#4CB36B" stroke={deep} strokeWidth="1.4" strokeLinejoin="round" />
      </>
    ),
    undo: (
      <>
        <path d="M11 8L5 14l6 6" fill="none" stroke="#6D2EC1" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M6 14h12a7 7 0 010 14h-4" fill="none" stroke="#6D2EC1" strokeWidth="3" strokeLinecap="round" />
      </>
    ),
    circle: <circle cx="16" cy="16" r="10" fill="#FFF3CF" stroke={deep} strokeWidth="2" />,
    square: <rect x="6" y="6" width="20" height="20" rx="2" fill="#DDF0FB" stroke={deep} strokeWidth="2" />,
    triangle: <path d="M16 5l11.5 21h-23z" fill="#DDF3E3" stroke={deep} strokeWidth="2" strokeLinejoin="round" />,
    star: <path d="M16 3.5l3.5 7.6 8.2.9-6.1 5.6 1.7 8.1L16 21.6l-7.3 4.1 1.7-8.1-6.1-5.6 8.2-.9z" fill="#FFE8A3" stroke={deep} strokeWidth="2" strokeLinejoin="round" />,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      {body[tool]}
    </svg>
  );
}
