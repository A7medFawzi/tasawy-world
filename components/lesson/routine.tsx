'use client';

import { Fragment, useEffect, useRef, useState } from 'react';
import type { Line, Routine, RoutineCard } from '@/lib/lesson-types';
import { toArabicDigits } from '@/lib/arabic';
import { TIMING, scaled } from '@/engine/timing';
import type { ActivityResult } from './activities';
import { Tip } from './grid';
import styles from './lesson.module.css';
import { ltr } from './ltr';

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

/* ---------- the activity (boards L45-04, 04a, 04b, 04c, 04d) ---------- */

interface Props {
  routine: Routine;
  shown: number;
  open: boolean;
  solved: boolean;
  onResult: (r: ActivityResult) => void;
  onComplete: () => void;
  /** A pose for the column character while it lasts (Sawi stretching during the repeat card), or null. */
  onFigure?: (asset: string | null) => void;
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
 * Three rounds on one screen (founder, 21 Dec): round 1 steps only; round 2 adds the condition and the
 * weather toggle (done after a clean run in both weathers); round 3 adds the repeat. The child taps a
 * card in the tray to add it to the routine, and taps a card in the routine to take it back. «شغّل» runs the
 * cards one at a time: the condition card wears the coat only when the weather is cold, the repeat card
 * counts its times and Sawi stretches once per repetition. Any order is accepted when waking up comes first,
 * going out comes last (so the condition and the repeat are before it): scripts 4.5 s4.
 */
export function RoutineActivity({ routine, open, solved, onResult, onComplete, onFigure }: Props) {
  const { rounds } = routine;
  const byId = new Map(routine.cards.map((c) => [c.id, c]));
  const [round, setRound] = useState(solved ? rounds.length - 1 : 0);
  const [track, setTrack] = useState<string[]>(() => (solved ? goodOrder(routine.cards) : []));
  const [weather, setWeather] = useState<Weather>('cold');
  const [step, setStep] = useState<number | null>(null); // the card running now
  const [ran, setRan] = useState(-1); // the last card carried out in the latest run
  const [count, setCount] = useState(0); // the repeat card's times so far
  const [bad, setBad] = useState<number | null>(null);
  const [done, setDone] = useState(solved);
  // The latest run was clean: Sawi is shown wearing (or not needing) the coat, and the weather toggle updates him.
  const [clean, setClean] = useState(false);
  const [stepsDone, setStepsDone] = useState(false); // round 1 finished
  const [weathersRan, setWeathersRan] = useState<Weather[]>([]); // round 2: clean runs so far, per weather
  // A card of the routine picked up to be moved: the next tap on a gap puts it there; a second tap on it takes it back.
  const [selected, setSelected] = useState<string | null>(null);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(window.clearTimeout), []);

  const available = rounds.slice(0, round + 1).flatMap((r) => r.cards);
  const tray = trayOrder(routine.cards.filter((c) => available.includes(c.id))).filter((id) => !track.includes(id));
  const running = step !== null;
  const busy = !open || running;
  const ready = tray.length === 0;
  const has = (kind: RoutineCard['kind']) => available.some((id) => byId.get(id)?.kind === kind);
  const lastRound = round === rounds.length - 1;
  const roundDone = round === 0 ? stepsDone : round === 1 ? weathersRan.length >= 2 : done;
  const nextVisible = !lastRound && (round === 0 ? stepsDone : weathersRan.length > 0);

  const reset = () => {
    setRan(-1);
    setBad(null);
    setCount(0);
    setClean(false);
  };
  /** Success line and full-body Sawi for the weather (boards L45-04a/b cold, L45-04c sunny). */
  const successFor = (w: Weather): Line | null => {
    const r = rounds[round]!;
    return w === 'sunny' && r.successSunny ? r.successSunny : r.success;
  };
  const shownSuccess = (w: Weather, then?: ActivityResult) =>
    onResult({
      tone: 'ok',
      title: OK_TITLE,
      line: successFor(w),
      talk: true,
      // round 1 has no condition yet, so Sawi keeps his portrait
      ...(round >= 1 ? { figure: w === 'cold' ? 'sawi_coat' : 'sawi_light' } : {}),
      ...(then ? { then } : {}),
    });
  const add = (id: string) => {
    if (busy) return;
    reset();
    setSelected(null);
    setTrack((t) => [...t, id]);
  };
  // Tapping a card of the routine picks it up (founder, 22 Dec: moving one card used to mean taking down every
  // card after it); tapping it again returns it to the tray.
  const tapTrackCard = (id: string) => {
    if (busy) return;
    if (selected === id) {
      reset();
      setSelected(null);
      setTrack((t) => t.filter((x) => x !== id));
    } else setSelected(id);
  };
  const moveTo = (gap: number) => {
    if (busy || selected === null) return;
    reset();
    setTrack((t) => {
      const from = t.indexOf(selected);
      const rest = t.filter((x) => x !== selected);
      rest.splice(gap > from ? gap - 1 : gap, 0, selected);
      return rest;
    });
    setSelected(null);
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
  const nextRound = () => {
    if (busy || !roundDone || lastRound) return;
    const next = round + 1;
    setRound(next);
    reset();
    onFigure?.(null);
    const intro = rounds[next]!.intro;
    if (intro) onResult({ tone: 'ok', title: null, line: intro, talk: true });
  };

  const run = () => {
    if (busy || !ready) return;
    reset();
    setSelected(null);
    const cards = track.map((id) => byId.get(id)!);
    // Where the run goes wrong. Waking up must come first: if not, nothing runs and the first card is marked.
    // Going out must come last: the routine ends at «أخرج», and the first card after it, which never ran, is
    // marked with the line that fits it (a step, the condition or the repeat).
    const wakeError = cards[0]!.role !== 'first';
    const exitAt = cards.findIndex((c) => c.role === 'last');
    const lateAt = !wakeError && exitAt >= 0 && exitAt < cards.length - 1 ? exitAt + 1 : -1;
    const lastRun = wakeError ? -1 : lateAt >= 0 ? exitAt : cards.length - 1;
    const badAt = wakeError ? 0 : lateAt;
    const ticks: { i: number; n?: number }[] = [];
    cards.forEach((c, i) => {
      if (i > lastRun) return;
      if (c.kind === 'repeat') for (let n = 1; n <= (c.times ?? 1); n++) ticks.push({ i, n });
      else ticks.push({ i });
    });
    const tick = scaled(TIMING.orderRunStep);
    ticks.forEach((t, k) =>
      timers.current.push(
        window.setTimeout(() => {
          setStep(t.i);
          setRan(t.i - 1);
          if (t.n) {
            setCount(t.n);
            // Sawi stretches once per repetition (board L45-04d), then goes back to his own pose
            onFigure?.('sawi_stretch');
            timers.current.push(window.setTimeout(() => onFigure?.(null), Math.round(tick * 0.7)));
          }
        }, tick * k),
      ),
    );
    timers.current.push(
      window.setTimeout(() => {
        setStep(null);
        onFigure?.(null);
        if (badAt >= 0) {
          setRan(lastRun);
          setBad(badAt);
          const late = cards[lateAt]?.kind;
          const line = wakeError
            ? rounds[0]!.retry
            : late === 'condition'
              ? rounds[1]!.retry
              : late === 'repeat'
                ? (rounds[2]!.retryRepeat ?? rounds[2]!.retry)
                : (rounds[0]!.retryEarly ?? rounds[0]!.retry);
          onResult({ tone: 'retry', title: RETRY_TITLE, line: line ?? null });
          return;
        }
        setRan(cards.length - 1);
        setClean(true);
        if (round === 0) {
          setStepsDone(true);
          shownSuccess(weather);
        } else if (round === 1) {
          const first = weathersRan.length === 0;
          if (!weathersRan.includes(weather)) setWeathersRan((w) => [...w, weather]);
          // after the first run Sawi asks the child to change the weather (scripts: «بعد أول تشغيل»)
          const after = rounds[1]!.after;
          shownSuccess(weather, first && after ? { tone: 'ok', title: null, line: after, talk: true, figure: weather === 'cold' ? 'sawi_coat' : 'sawi_light' } : undefined);
        } else {
          shownSuccess(weather);
          if (!done) {
            setDone(true);
            onComplete();
          }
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
            {routine.counter ? routine.counter.replace('{n}', toArabicDigits(count)).replace('{times}', toArabicDigits(c.times ?? 1)) : toArabicDigits(count)}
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
    <div className={styles.routine}>
      <div className={styles.routineHead}>
        {routine.prompt && <h2 className={styles.panelTitle}>{ltr(routine.prompt)}</h2>}
        {round >= 1 && (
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
        )}
      </div>
      <ol className={styles.routineRounds} aria-label="الجولات">
        {rounds.map((r, k) => {
          const state = k < round ? 'done' : k === round ? 'current' : 'next';
          return (
            <li key={k} data-state={state} aria-current={state === 'current' ? 'step' : undefined}>
              {state === 'done' ? (
                <>
                  {r.name}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </>
              ) : (
                (r.label ?? r.name)
              )}
            </li>
          );
        })}
      </ol>
      {open && !running && (
        <Tip
          text={
            selected !== null
              ? routine.tips?.move
              : bad !== null
              ? routine.tips?.again
              : clean
                ? round === 1 && weathersRan.length === 1
                  ? routine.tips?.weather
                  : null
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
          const from = selected === null ? -1 : track.indexOf(selected);
          // a gap is offered at every place except the two that leave the picked card where it is
          const gap = (k: number) =>
            selected !== null && k !== from && k !== from + 1 ? (
              <li key={`gap${k}`} className={styles.routineGapItem}>
                <button type="button" className={styles.routineGap} aria-label="مكان جديد" onClick={() => moveTo(k)}>
                  <span aria-hidden="true">+</span>
                </button>
              </li>
            ) : null;
          return (
            <Fragment key={id}>
              {i === 0 && gap(0)}
              <li>
                <button
                  type="button"
                  className={styles.routineCard}
                  data-kind={c.kind}
                  data-state={stateOf(i)}
                  data-selected={selected === id || undefined}
                  data-skip={(c.kind === 'condition' && weather === 'sunny' && (stateOf(i) === 'ran' || stateOf(i) === 'running')) || undefined}
                  data-weather={c.kind === 'condition' ? weather : undefined}
                  aria-disabled={busy || undefined}
                  aria-pressed={selected === id}
                  onClick={() => tapTrackCard(id)}
                >
                  {cardBody(c, i)}
                </button>
                {(i < track.length - 1 || !ready) && <FlowArrow />}
              </li>
              {gap(i + 1)}
            </Fragment>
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
        {nextVisible && routine.nextRound && (
          <button type="button" className={styles.routineNextRound} aria-disabled={busy || !roundDone || undefined} onClick={nextRound}>
            {routine.nextRound}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M15 6l-6 6 6 6" />
            </svg>
          </button>
        )}
      </div>
      <ul className={styles.routineLegend} aria-hidden="true">
        <li data-kind="step">خطوة</li>
        {has('condition') && <li data-kind="condition">شرط: هل؟</li>}
        {has('repeat') && <li data-kind="repeat">تكرار: كم مرة؟</li>}
      </ul>
    </div>
  );
}
