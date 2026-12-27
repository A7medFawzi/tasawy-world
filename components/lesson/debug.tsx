'use client';

import { useEffect, useRef, useState } from 'react';
import type { Arrow, Cell, Debug } from '@/lib/lesson-types';
import { toArabicDigits } from '@/lib/arabic';
import { TIMING, scaled } from '@/engine/timing';
import type { ActivityResult } from './activities';
import { ArrowIcon, GridBoard, Tip, walk } from './grid';
import styles from './lesson.module.css';
import { ltr } from './ltr';

const OK_TITLE = 'إجابة صحيحة!';
const RETRY_TITLE = 'جرّب مرة أخرى';
const ARROW_NAME: Record<Arrow, string> = { up: 'أعلى', down: 'أسفل', right: 'يمين', left: 'يسار' };
const PAD_ORDER: (Arrow | null)[] = [null, 'up', null, 'left', 'down', 'right'];

interface Props {
  debug: Debug;
  shown: number;
  open: boolean;
  solved: boolean;
  onResult: (r: ActivityResult) => void;
  onComplete: () => void;
}

export function DebugActivity(props: Props) {
  return props.debug.plans ? <DebugPlans {...props} /> : <DebugSteps {...props} />;
}

function PlayIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

/**
 * 4.3 s3 (board L43-03): «شغّل خطوة» carries out Salma's steps one at a time; the wrong one turns red.
 * The child taps that step, then picks the step to put in its place.
 */
function DebugSteps({ debug, shown, open, solved, onResult, onComplete }: Props) {
  const steps = debug.steps ?? [];
  const fixes = debug.fixes ?? [];
  const wrongAt = steps.findIndex((s) => s.wrong);
  const [ran, setRan] = useState(solved ? steps.length : 0); // steps carried out
  const [picked, setPicked] = useState(solved);
  const [fixed, setFixed] = useState(solved);
  const [shake, setShake] = useState<{ key: string; n: number } | null>(null);
  const [tried, setTried] = useState<string[]>([]);
  const found = ran > wrongAt;
  const correct = fixes.find((f) => f.correct);

  const stepOnce = () => {
    if (!open || found || fixed) return;
    setRan((r) => r + 1);
  };
  const tapStep = (i: number) => {
    if (!open || !found || fixed || picked) return;
    if (i === wrongAt) setPicked(true);
    else setShake({ key: `s${i}`, n: (shake?.n ?? 0) + 1 });
  };
  const choose = (id: string) => {
    if (!open || fixed || tried.includes(id)) return;
    const f = fixes.find((x) => x.id === id)!;
    if (f.correct) {
      setFixed(true);
      setRan(steps.length);
      onResult({ tone: 'ok', title: OK_TITLE, line: debug.success });
      onComplete();
    } else {
      setTried((t) => [...t, id]);
      setShake({ key: id, n: (shake?.n ?? 0) + 1 });
    }
  };

  const stateOf = (i: number) => {
    if (fixed) return 'ok';
    if (i < ran && i !== wrongAt) return 'ok';
    if (i === wrongAt && found) return 'wrong';
    if (found && i > wrongAt) return 'muted';
    return 'idle';
  };

  return (
    <div className={styles.debug}>
      <div className={styles.orderHead}>
        {debug.title && <h2 className={styles.panelTitle}>{ltr(debug.title)}</h2>}
        <button type="button" className={styles.runButton} aria-disabled={!open || found || fixed || undefined} onClick={stepOnce}>
          <PlayIcon />
          شغّل خطوة
        </button>
      </div>
      <ol className={styles.debugSteps}>
        {steps.map((s, i) => {
          const state = stateOf(i);
          return (
            <li key={i} data-shown={i < shown}>
              <button
                type="button"
                className={styles.debugStep}
                data-state={state}
                data-picked={(picked && !fixed && i === wrongAt) || undefined}
                data-shake={shake?.key === `s${i}` ? shake.n % 2 : undefined}
                aria-disabled={!open || !found || picked || fixed || undefined}
                onClick={() => tapStep(i)}
              >
                <span className={styles.slotNumber} aria-hidden="true">
                  {toArabicDigits(i + 1)}
                </span>
                <span className={styles.debugText}>{fixed && i === wrongAt && correct ? correct.text : s.text}</span>
                {(state === 'ok' || state === 'wrong') && (
                  <span className={styles.debugMark} aria-label={state === 'ok' ? 'صحيحة' : 'خطأ'}>
                    {state === 'ok' ? (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                    ) : (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
                        <path d="M6 6l12 12M18 6L6 18" />
                      </svg>
                    )}
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ol>
      {picked && !fixed && (
        <div className={styles.debugFixes} role="group" aria-label={steps[wrongAt]?.text}>
          {fixes.map((f) => (
            <button
              key={f.id}
              type="button"
              className={styles.debugFix}
              data-tried={tried.includes(f.id) || undefined}
              data-shake={shake?.key === f.id ? shake.n % 2 : undefined}
              aria-disabled={!open || tried.includes(f.id) || undefined}
              onClick={() => choose(f.id)}
            >
              {f.text}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * 4.3 s4 (board L43-04): each plan has one wrong arrow. The child runs it, taps the wrong arrow and
 * changes only that one (docs/handoff/grid-stages.md). Hints come one per failed run.
 */
function DebugPlans({ debug, open, solved, onResult, onComplete }: Props) {
  const plans = debug.plans!;
  const hints = debug.hints ?? [];
  const last = plans.length - 1;
  const [index, setIndex] = useState(solved ? last : 0);
  const plan = plans[index]!;
  const [program, setProgram] = useState<Arrow[]>(() => (solved ? fixedProgram(plans[last]!) : [...plans[0]!.program]));
  const [selected, setSelected] = useState<number | null>(null);
  const [fails, setFails] = useState(0);
  const [moved, setMoved] = useState(solved ? 99 : 0);
  const [step, setStep] = useState<number | null>(null);
  const [bad, setBad] = useState<Cell | null>(null);
  const [cleared, setCleared] = useState(false);
  const [done, setDone] = useState(solved);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(window.clearTimeout), []);

  const running = step !== null;
  const busy = !open || done || running || cleared;
  const path = walk(plan.map, program);
  const shownSteps = Math.min(moved, path.cells.length);
  const sawi = shownSteps > 0 ? path.cells[shownSteps - 1]! : plan.map.sawi;
  const hasKey = path.keyAt >= 0 && shownSteps > path.keyAt;

  const edited = () => {
    setBad(null);
    setMoved(0);
  };
  const tapArrow = (i: number) => {
    if (busy) return;
    edited();
    setSelected((s) => (s === i ? null : i));
  };
  const change = (a: Arrow) => {
    if (busy || selected === null) return;
    const i = selected;
    setSelected(null);
    if (i !== plan.wrong) {
      // «غيّر خطوة واحدة فقط»: another arrow is refused gently, and stays as it was.
      onResult({ tone: 'retry', title: RETRY_TITLE, line: hints[0] ?? null });
      return;
    }
    setProgram((p) => p.map((x, k) => (k === i ? a : x)));
  };

  const run = () => {
    if (busy) return;
    const w = walk(plan.map, program);
    const moves = w.end === 'blocked' ? w.at : w.cells.length;
    setSelected(null);
    edited();
    for (let i = 0; i <= moves; i++) {
      timers.current.push(
        window.setTimeout(() => {
          if (i < moves) {
            setStep(i);
            setMoved(i + 1);
            return;
          }
          setStep(null);
          if (w.end === 'star') {
            setCleared(true);
            onResult({ tone: 'ok', title: OK_TITLE, line: debug.success });
            if (index === last) {
              setDone(true);
              onComplete();
            } else {
              timers.current.push(
                window.setTimeout(() => {
                  setIndex(index + 1);
                  setProgram([...plans[index + 1]!.program]);
                  setFails(0);
                  setMoved(0);
                  setCleared(false);
                }, scaled(TIMING.gridNextStage)),
              );
            }
          } else {
            setBad(w.end === 'blocked' ? w.bad! : w.cells.at(-1) ?? plan.map.sawi);
            const k = fails;
            setFails(k + 1);
            onResult({ tone: 'retry', title: RETRY_TITLE, line: hints[k] ?? null });
          }
        }, scaled(TIMING.gridStep) * (i + 1)),
      );
    }
  };

  const showWrong = fails > hints.length;
  const title = debug.title ?? '';
  return (
    <div className={styles.gridLayout}>
      <GridBoard map={plan.map} program={program} sawi={sawi} hasKey={hasKey} bad={bad} label={title} />
      <div className={styles.gridSide}>
        <div className={styles.gridStages}>
          <ol aria-label="الخطط">
            {plans.map((_, i) => {
              const state = done || i < index || (i === index && cleared) ? 'done' : i === index ? 'current' : 'next';
              return (
                <li key={i} data-state={state} aria-current={state === 'current' ? 'step' : undefined}>
                  {toArabicDigits(i + 1)}
                </li>
              );
            })}
          </ol>
        </div>
        {title && <h2 className={styles.gridTitle}>{title}</h2>}
        <ol className={styles.gridProgram}>
          {program.map((a, i) => (
            <li key={i}>
              <button
                type="button"
                className={styles.gridChip}
                data-running={step === i || undefined}
                data-selected={selected === i || undefined}
                data-wrong={(showWrong && i === plan.wrong && !cleared && !done) || undefined}
                aria-label={`${toArabicDigits(i + 1)}: ${ARROW_NAME[a]}`}
                aria-pressed={selected === i}
                aria-disabled={busy || undefined}
                onClick={() => tapArrow(i)}
              >
                <ArrowIcon arrow={a} />
              </button>
            </li>
          ))}
        </ol>
        {fails >= 2 && hints[1] && !cleared && !done && (
          <p className={styles.debugHint}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 18h6M10 21h4M12 3a6 6 0 00-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0012 3z" />
            </svg>
            {hints[1].text}
          </p>
        )}
        {!busy && !(fails >= 2 && hints[1]) && (
          <Tip
            text={
              selected !== null
                ? debug.tips?.replace
                : program.some((x, k) => x !== plan.program[k])
                  ? debug.tips?.run
                  : debug.tips?.pick
            }
          />
        )}
        <div className={styles.gridControls}>
          <div className={styles.gridPad} role="group" aria-label="الأسهم">
            {PAD_ORDER.map((a, i) =>
              a ? (
                <button key={i} type="button" className={styles.gridPadKey} aria-label={ARROW_NAME[a]} aria-disabled={busy || selected === null || undefined} onClick={() => change(a)}>
                  <ArrowIcon arrow={a} size={26} />
                </button>
              ) : (
                <span key={i} />
              ),
            )}
          </div>
          <button type="button" className={styles.gridRun} aria-disabled={busy || undefined} onClick={run}>
            <PlayIcon />
            شغّل
          </button>
        </div>
      </div>
    </div>
  );
}

function fixedProgram(p: { program: Arrow[]; wrong: number; fix: Arrow }): Arrow[] {
  return p.program.map((a, i) => (i === p.wrong ? p.fix : a));
}
