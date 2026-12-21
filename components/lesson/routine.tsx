'use client';

import { useEffect, useRef, useState } from 'react';
import type { Routine, RoutineCard } from '@/lib/lesson-types';
import { toArabicDigits } from '@/lib/arabic';
import { TIMING, scaled } from '@/engine/timing';
import type { ActivityResult } from './activities';
import { Tip } from './grid';
import styles from './lesson.module.css';

const OK_TITLE = 'إجابة صحيحة!';
const RETRY_TITLE = 'جرّب مرة أخرى';
type Weather = 'cold' | 'sunny';

/* ---------- icons drawn on boards L45-02 and L45-04 ---------- */

export function CloudIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <path d="M18 46h30a10 10 0 000-20 14 14 0 00-27-2 10 10 0 00-3 22z" fill="#B9D7FF" stroke="#7CA7E0" strokeWidth="3" />
      <path d="M24 54l-3 6M34 54l-3 6M44 54l-3 6" stroke="#7CC3EA" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function SunIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="12" fill="#FFBE21" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((r) => (
        <rect key={r} x="30" y="4" width="4" height="10" rx="2" fill="#FFBE21" transform={`rotate(${r} 32 32)`} />
      ))}
    </svg>
  );
}

export function AskIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 9a2.5 2.5 0 015 0c0 2-2.5 2-2.5 4M12 17h.01" />
    </svg>
  );
}

export function RepeatIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M17 2l4 4-4 4" />
      <path d="M3 11v-1a4 4 0 014-4h14M7 22l-4-4 4-4" />
      <path d="M21 13v1a4 4 0 01-4 4H3" />
    </svg>
  );
}

function FlowArrow({ size = 16 }: { size?: number }) {
  return (
    <svg className={styles.routineArrow} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#B9AFCB" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M19 12H5" />
      <path d="M11 6l-6 6 6 6" />
    </svg>
  );
}

/**
 * The condition and repeat words in a card's text, coloured as on boards L45-02 / L45-03:
 * «إذا … فإني …» for a condition, the step after «:» for a repeat.
 */
export function KeyWords({ text, kind }: { text: string; kind: 'condition' | 'repeat' }) {
  const shown = toArabicDigits(text);
  if (kind === 'repeat') {
    const at = shown.indexOf(':');
    if (at < 0) return <>{shown}</>;
    return (
      <>
        {shown.slice(0, at + 1)} <span className={styles.keyRepeat}>{shown.slice(at + 1).trim()}</span>
      </>
    );
  }
  const bare = (w: string) => w.replace(/[ً-ْ]/g, '');
  return (
    <>
      {shown.split(/(\s+)/).map((w, i) =>
        /^(إذا|فإن)/.test(bare(w)) ? (
          <span key={i} className={styles.keyCondition}>
            {w.replace(/[،,]$/, '')}
            {/[،,]$/.test(w) ? w.at(-1) : ''}
          </span>
        ) : (
          w
        ),
      )}
    </>
  );
}

/* ---------- the activity (board L45-04) ---------- */

interface Props {
  routine: Routine;
  shown: number;
  open: boolean;
  solved: boolean;
  onResult: (r: ActivityResult) => void;
  onComplete: () => void;
}

/** A fixed mix for the tray (every second card first), so waking up is never already first. */
function trayOrder(cards: RoutineCard[]): string[] {
  const ids = cards.map((c) => c.id);
  return [...ids.filter((_, i) => i % 2 === 1), ...ids.filter((_, i) => i % 2 === 0)];
}

/** The order a child might build when the scripts' rule is met: the cards as listed, with the condition before going out. */
function goodOrder(cards: RoutineCard[]): string[] {
  const first = cards.find((c) => c.role === 'first')!;
  const last = cards.find((c) => c.role === 'last')!;
  return [first, ...cards.filter((c) => c !== first && c !== last), last].map((c) => c.id);
}

/**
 * The child taps a card in the tray to add it to the routine, and taps a card in the routine to take
 * it back. «شغّل» runs the cards one at a time: the condition card wears the coat only when the
 * weather is cold, the repeat card counts its times. Any order is accepted when waking up comes first
 * and going out comes last (so the condition is before going out): scripts 4.5 s4.
 */
export function RoutineActivity({ routine, shown, open, solved, onResult, onComplete }: Props) {
  const byId = new Map(routine.cards.map((c) => [c.id, c]));
  const [track, setTrack] = useState<string[]>(() => (solved ? goodOrder(routine.cards) : []));
  const [weather, setWeather] = useState<Weather>('cold');
  const [step, setStep] = useState<number | null>(null); // the card running now
  const [ran, setRan] = useState(-1); // the last card carried out in the latest run
  const [count, setCount] = useState(0); // the repeat card's times so far
  const [bad, setBad] = useState<number | null>(null);
  const [done, setDone] = useState(solved);
  // The latest run was clean: Sawi is shown wearing (or not needing) the coat, and the weather toggle updates him.
  const [clean, setClean] = useState(false);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(window.clearTimeout), []);

  const tray = trayOrder(routine.cards).filter((id) => !track.includes(id));
  const running = step !== null;
  const busy = !open || running;
  const ready = tray.length === 0;

  const reset = () => {
    setRan(-1);
    setBad(null);
    setCount(0);
    setClean(false);
  };
  /** Success line and full-body Sawi for the weather (boards L45-04b cold, L45-04c sunny). */
  const shownSuccess = (w: Weather) =>
    onResult({
      tone: 'ok',
      title: OK_TITLE,
      line: w === 'cold' ? routine.success : (routine.successSunny ?? null),
      talk: true,
      figure: w === 'cold' ? 'sawi_coat' : 'sawi_light',
    });
  const add = (id: string) => {
    if (busy) return;
    reset();
    setTrack((t) => [...t, id]);
  };
  const remove = (id: string) => {
    if (busy) return;
    reset();
    setTrack((t) => t.filter((x) => x !== id));
  };
  const pickWeather = (w: Weather) => {
    if (busy || w === weather) return;
    setWeather(w);
    if (clean) {
      // After a clean run the cards stay as they ran; Sawi, the condition card and the line follow the weather.
      shownSuccess(w);
      return;
    }
    reset();
  };

  const run = () => {
    if (busy || !ready) return;
    reset();
    const cards = track.map((id) => byId.get(id)!);
    // Where the run goes wrong: Sawi cannot do anything before waking up, and once he goes out the
    // routine is over (a card after it, e.g. the condition, never runs).
    const stopAt = cards[0]!.role !== 'first' ? 0 : cards.findIndex((c, i) => c.role === 'last' && i < cards.length - 1);
    const ticks: { i: number; n?: number }[] = [];
    cards.forEach((c, i) => {
      if (stopAt >= 0 && i > stopAt) return;
      if (c.kind === 'repeat') for (let n = 1; n <= (c.times ?? 1); n++) ticks.push({ i, n });
      else ticks.push({ i });
    });
    const tick = scaled(TIMING.orderRunStep);
    ticks.forEach((t, k) =>
      timers.current.push(
        window.setTimeout(() => {
          setStep(t.i);
          setRan(t.i - 1);
          if (t.n) setCount(t.n);
        }, tick * k),
      ),
    );
    timers.current.push(
      window.setTimeout(() => {
        setStep(null);
        if (stopAt >= 0) {
          setRan(stopAt - 1);
          setBad(stopAt);
          onResult({ tone: 'retry', title: RETRY_TITLE, line: routine.retry });
          return;
        }
        setRan(cards.length - 1);
        // Two lines in the scripts: the coat was put on (cold) or not needed (sunny).
        setClean(true);
        shownSuccess(weather);
        if (!done) {
          setDone(true);
          onComplete();
        }
      }, tick * ticks.length),
    );
  };

  const stateOf = (i: number) => {
    if (bad === i) return 'wrong';
    if (step === i) return 'running';
    if (i <= ran) return 'ran';
    return undefined;
  };

  const cardBody = (c: RoutineCard, i: number | null) => {
    const state = i === null ? undefined : stateOf(i);
    const went = state === 'running' || state === 'ran';
    return (
      <>
        {c.kind === 'step' ? toArabicDigits(c.text) : <KeyWords text={c.text} kind={c.kind} />}
        {c.kind === 'repeat' && went && count > 0 && (
          <span className={styles.routineCount} aria-label={`المرة ${toArabicDigits(count)}`}>
            {toArabicDigits(count)}
          </span>
        )}
        {c.kind === 'condition' && went && weather === 'cold' && (
          // cold: the answer is «نعم» and Sawi puts the coat on (green check); sunny: the card is struck through
          <span className={styles.routineCheck} aria-label="نعم">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </span>
        )}
      </>
    );
  };

  return (
    <div className={styles.routine} data-shown={shown > 0}>
      <div className={styles.routineHead}>
        {routine.prompt && <h2 className={styles.panelTitle}>{routine.prompt}</h2>}
        <div className={styles.weather} role="group" aria-label="الطقس">
          <button type="button" aria-pressed={weather === 'cold'} aria-disabled={busy || undefined} onClick={() => pickWeather('cold')}>
            <CloudIcon />
            بارد
          </button>
          <button type="button" aria-pressed={weather === 'sunny'} aria-disabled={busy || undefined} onClick={() => pickWeather('sunny')}>
            <SunIcon />
            مشمس
          </button>
        </div>
      </div>
      {open && !running && (
        <Tip
          text={
            bad !== null
              ? routine.tips?.again
              : done && ran === track.length - 1 && ran >= 0
                ? routine.tips?.weather
                : !track.length
                  ? routine.tips?.start
                  : !ready
                    ? routine.tips?.more
                    : routine.tips?.order
          }
        />
      )}
      <ol className={styles.routineTrack} aria-label={routine.prompt ?? undefined}>
        {track.map((id, i) => {
          const c = byId.get(id)!;
          return (
            <li key={id}>
              <button
                type="button"
                className={styles.routineCard}
                data-kind={c.kind}
                data-state={stateOf(i)}
                data-skip={(c.kind === 'condition' && weather === 'sunny' && (stateOf(i) === 'ran' || stateOf(i) === 'running')) || undefined}
                data-weather={c.kind === 'condition' ? weather : undefined}
                aria-disabled={busy || undefined}
                onClick={() => remove(id)}
              >
                {cardBody(c, i)}
              </button>
              {(i < track.length - 1 || !ready) && <FlowArrow />}
            </li>
          );
        })}
        {!ready && <li className={styles.routineSlot} aria-hidden="true" />}
      </ol>
      <div className={styles.routineTrayRow}>
        <div className={styles.routineTray} role="group" aria-label="البطاقات">
          {tray.map((id) => {
            const c = byId.get(id)!;
            return (
              <button key={id} type="button" className={styles.routineCard} data-kind={c.kind} aria-disabled={busy || undefined} onClick={() => add(id)}>
                {cardBody(c, null)}
              </button>
            );
          })}
        </div>
        <button type="button" className={styles.routineRun} aria-disabled={busy || !ready || undefined} onClick={run}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M8 5v14l11-7z" />
          </svg>
          شغّل
        </button>
      </div>
      <ul className={styles.routineLegend} aria-hidden="true">
        <li data-kind="step">خطوة</li>
        <li data-kind="condition">شرط: هل؟</li>
        <li data-kind="repeat">تكرار: كم مرة؟</li>
      </ul>
    </div>
  );
}
