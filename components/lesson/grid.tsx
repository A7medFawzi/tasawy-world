'use client';

import { useEffect, useRef, useState } from 'react';
import type { Arrow, Cell, Grid, GridMap, Line } from '@/lib/lesson-types';
import { toArabicDigits } from '@/lib/arabic';
import { TIMING, scaled } from '@/engine/timing';
import type { ActivityResult } from './activities';
import styles from './lesson.module.css';

/** Boards L42-03 / L42-04: 58 px cells, 5 px gaps, 8 px padding; drawn left to right. */
const CELL = 58;
const GAP = 5;
const PAD = 8;
const SIZE = 5;

const STEP: Record<Arrow, Cell> = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
/** Arrow names from the scripts (4.2 s3: «أعلى، أسفل، يمين، يسار»). */
const ARROW_NAME: Record<Arrow, string> = { up: 'أعلى', down: 'أسفل', right: 'يمين', left: 'يسار' };
const ARROW_PATH: Record<Arrow, string> = {
  up: 'M12 19V5M6 11l6-6 6 6',
  down: 'M12 5v14M6 13l6 6 6-6',
  left: 'M19 12H5M11 6l-6 6 6 6',
  right: 'M5 12h14M13 6l6 6-6 6',
};
const OK_TITLE = 'إجابة صحيحة!';
const RETRY_TITLE = 'جرّب مرة أخرى';

const same = (a: Cell | undefined, b: Cell | undefined) => Boolean(a && b && a[0] === b[0] && a[1] === b[1]);
const isTree = (map: GridMap, c: Cell) => Boolean(map.trees?.some((t) => same(t, c)));

export interface Walk {
  /** Cells Sawi stands on after each arrow that he could take (not counting the start). */
  cells: Cell[];
  /** Where he stopped: on the star after the last arrow, hit something, or finished somewhere else. */
  end: 'star' | 'blocked' | 'short';
  /** The cell he could not enter (a tree, a locked door, off the grid: his own cell). */
  bad?: Cell;
  /** The arrow index he stopped at. */
  at: number;
  /** Index after which he holds the key (-1: never). */
  keyAt: number;
  /** He walked over the star at some point, whether or not he finished on it. */
  passed: boolean;
}

/**
 * Sawi follows ALL the arrows, in order (founder, 21 Dec: the program is a list of exact instructions, so
 * extra arrows after the star take him away from it). Only the last cell counts: the plan succeeds when he
 * finishes on the star. Passing over the star on the way does not stop him.
 */
export function walk(map: GridMap, program: Arrow[]): Walk {
  let pos: Cell = map.sawi;
  let hasKey = false;
  let keyAt = -1;
  let passed = false;
  const cells: Cell[] = [];
  for (let i = 0; i < program.length; i++) {
    const [dx, dy] = STEP[program[i]!];
    const next: Cell = [pos[0] + dx, pos[1] + dy];
    const off = next[0] < 1 || next[0] > SIZE || next[1] < 1 || next[1] > SIZE;
    if (off) return { cells, end: 'blocked', bad: pos, at: i, keyAt, passed };
    if (isTree(map, next) || (same(map.door, next) && !hasKey)) return { cells, end: 'blocked', bad: next, at: i, keyAt, passed };
    pos = next;
    cells.push(pos);
    if (same(map.key, pos) && !hasKey) {
      hasKey = true;
      keyAt = i;
    }
    if (same(map.star, pos)) passed = true;
  }
  return { cells, end: same(pos, map.star) ? 'star' : 'short', at: program.length, keyAt, passed };
}

export function ArrowIcon({ arrow, size = 22 }: { arrow: Arrow; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={ARROW_PATH[arrow]} />
    </svg>
  );
}

function TreeIcon() {
  return (
    <svg width="44" height="44" viewBox="0 0 64 64" aria-hidden="true">
      <rect x="28" y="38" width="8" height="18" rx="2" fill="#A0673A" />
      <circle cx="32" cy="26" r="17" fill="#4CB36B" />
    </svg>
  );
}

export function StarIcon({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <path d="M32 8l7 15 16 2-12 11 3 16-14-8-14 8 3-16L9 25l16-2z" fill="#FFBE21" stroke="#E09A00" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  );
}

/** A wooden door drawn in code (grid-stages.md): closed with a lock until Sawi holds the key. */
function DoorIcon({ open }: { open: boolean }) {
  return (
    <svg width="44" height="48" viewBox="0 0 44 48" aria-hidden="true">
      <rect x="4" y="2" width="36" height="44" rx="6" fill="#7A4A26" />
      {open ? (
        <>
          <rect x="8" y="6" width="28" height="40" rx="3" fill="#3A2412" />
          <path d="M8 6l12 4v36l-12-0z" fill="#B87A45" />
        </>
      ) : (
        <>
          <rect x="8" y="6" width="28" height="40" rx="3" fill="#B87A45" />
          <path d="M14 12h16M14 20h16M14 28h16" stroke="#8E5A30" strokeWidth="2" strokeLinecap="round" />
          <rect x="16" y="30" width="12" height="10" rx="2" fill="#FFBE21" stroke="#240F60" strokeWidth="1.6" />
          <path d="M18.5 30v-3a3.5 3.5 0 017 0v3" fill="none" stroke="#240F60" strokeWidth="1.8" />
        </>
      )}
    </svg>
  );
}

const at = (c: Cell) => ({ left: PAD + (c[0] - 1) * (CELL + GAP), top: PAD + (c[1] - 1) * (CELL + GAP) });

/** The 5×5 board: tiles, the planned path, and Sawi on his cell. */
export function GridBoard({
  map,
  program,
  sawi,
  hasKey,
  bad,
  label,
}: {
  map: GridMap;
  program: Arrow[];
  /** Sawi's cell now (moves while the plan runs). */
  sawi: Cell;
  hasKey: boolean;
  bad?: Cell | null;
  label: string;
}) {
  const path = walk(map, program).cells;
  const cells: Cell[] = [];
  for (let r = 1; r <= SIZE; r++) for (let c = 1; c <= SIZE; c++) cells.push([c, r]);
  return (
    <div className={styles.gridBoard} role="img" aria-label={label}>
      {cells.map((c) => {
        const k = `${c[0]}-${c[1]}`;
        const onPath = path.some((p) => same(p, c)) && !same(c, map.star);
        return (
          <span key={k} className={styles.gridCell} data-shade={(c[0] + c[1]) % 2 ? '' : undefined} data-path={onPath || undefined} data-bad={same(bad ?? undefined, c) || undefined}>
            {isTree(map, c) && <TreeIcon />}
            {same(map.star, c) && <StarIcon />}
            {same(map.door, c) && <DoorIcon open={hasKey} />}
            {same(map.key, c) && !hasKey && <img src="/art/props/prop_key.webp" alt="" className={styles.gridKey} draggable={false} />}
          </span>
        );
      })}
      <img src="/art/characters/sawi_avatar.webp" alt="" className={styles.gridSawi} style={at(sawi)} draggable={false} />
    </div>
  );
}

/** The arrows chosen so far, left to right as on the boards. */
function ProgramBar({ program, ghost, running }: { program: Arrow[]; ghost?: Arrow | null; running?: number | null }) {
  return (
    <ol className={styles.gridProgram}>
      {program.map((a, i) => (
        <li key={i} className={styles.gridChip} data-running={running === i || undefined} aria-label={ARROW_NAME[a]}>
          <ArrowIcon arrow={a} />
        </li>
      ))}
      {ghost && !program.length && (
        <li className={styles.gridChip} data-ghost="" aria-hidden="true">
          <ArrowIcon arrow={ghost} />
        </li>
      )}
    </ol>
  );
}

/** A one-line tip under the arrows: what the child can do next. */
export function Tip({ text }: { text: string | null | undefined }) {
  if (!text) return null;
  return (
    <p className={styles.debugHint} data-testid="grid-tip">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 18h6M10 21h4M12 3a6 6 0 00-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0012 3z" />
      </svg>
      {text}
    </p>
  );
}

function PlayIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

const PAD_ORDER: (Arrow | null)[] = [null, 'up', null, 'left', 'down', 'right'];

/**
 * L42-03: the direction explainer, now a small task. The board starts with one arrow; the child adds
 * the second one and presses «شغّل»; when Sawi finishes on the star `onSolved` fires and Next opens
 * (founder, 20 Dec). Every arrow is carried out, so extra arrows after the star take him away from it
 * (21 Dec). After a mistake everything goes back to zero (Sawi at the start, the board's one arrow).
 */
export function GridExample({
  title,
  map,
  program: start,
  solution,
  on,
  solved,
  onSolved,
  retry,
  retryOver,
  success,
  onResult,
}: {
  title?: string;
  map: GridMap;
  program: Arrow[];
  solution?: Arrow[];
  on: boolean;
  solved: boolean;
  onSolved: () => void;
  /** Sawi finished short of the star, or somewhere else. */
  retry?: Line | null;
  /** Sawi walked over the star but the extra arrows took him away from it. */
  retryOver?: Line | null;
  success?: Line | null;
  onResult?: (r: ActivityResult) => void;
}) {
  const [program, setProgram] = useState<Arrow[]>(solved && solution ? solution : start);
  const [moved, setMoved] = useState(solved ? 99 : 0);
  const [running, setRunning] = useState(false);
  const [bad, setBad] = useState<Cell | null>(null);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(window.clearTimeout), []);

  const plan = walk(map, program);
  const shown = Math.min(moved, plan.cells.length);
  const sawi = shown > 0 ? plan.cells[shown - 1]! : map.sawi;
  const busy = !on || running;

  const add = (a: Arrow) => {
    if (busy) return;
    setBad(null);
    setMoved(0);
    setProgram((p) => (p.length < 12 ? [...p, a] : p));
  };
  const run = () => {
    if (busy || !program.length) return;
    const w = walk(map, program);
    const moves = w.end === 'blocked' ? w.at : w.cells.length;
    setBad(null);
    setMoved(0);
    setRunning(true);
    for (let i = 0; i <= moves; i++) {
      timers.current.push(
        window.setTimeout(() => {
          if (i < moves) {
            setMoved(i + 1);
            return;
          }
          if (w.end === 'star') {
            setRunning(false);
            onResult?.({ tone: 'ok', title: OK_TITLE, line: success ?? null });
            onSolved();
            return;
          }
          // A mistake: Sawi stops where he could not go and says the script's line, then everything goes back to
          // zero (one arrow, Sawi at the start).
          onResult?.({ tone: 'retry', title: RETRY_TITLE, line: (w.passed ? retryOver ?? retry : retry) ?? null });
          if (w.end === 'blocked') setBad(w.bad ?? null);
          timers.current.push(
            window.setTimeout(() => {
              setBad(null);
              setMoved(0);
              setProgram(start);
              setRunning(false);
            }, scaled(TIMING.gridBack)),
          );
        }, scaled(TIMING.gridStep) * (i + 1)),
      );
    }
  };

  return (
    <div className={styles.gridLayout} data-shown={on}>
      <GridBoard map={map} program={program} sawi={sawi} hasKey={false} bad={bad} label={title ?? ''} />
      <div className={styles.gridSide}>
        {title && <h2 className={styles.gridTitle}>{title}</h2>}
        <ProgramBar program={program} />
        <div className={styles.gridPad} role="group" aria-label="الأسهم">
          {PAD_ORDER.map((a, i) =>
            a ? (
              <button key={i} type="button" className={styles.gridPadKey} aria-label={ARROW_NAME[a]} aria-disabled={busy || undefined} onClick={() => add(a)}>
                <ArrowIcon arrow={a} size={26} />
              </button>
            ) : (
              <span key={i} />
            ),
          )}
        </div>
        <button type="button" className={styles.gridRun} aria-disabled={busy || !program.length || undefined} onClick={run}>
          <PlayIcon />
          شغّل
        </button>
      </div>
    </div>
  );
}

/** «خريطة ساوي» (4.2 s4): stages solved one after another with arrow programs. */
export function GridActivity({
  grid,
  open,
  solved,
  onResult,
  onComplete,
}: {
  grid: Grid;
  open: boolean;
  solved: boolean;
  onResult: (r: ActivityResult) => void;
  onComplete: () => void;
}) {
  const last = grid.stages.length - 1;
  const [stage, setStage] = useState(solved ? last : 0);
  const [done, setDone] = useState(solved);
  const [program, setProgram] = useState<Arrow[]>([]);
  const [fails, setFails] = useState(0);
  const [step, setStep] = useState<number | null>(null); // arrow being carried out
  const [bad, setBad] = useState<Cell | null>(null);
  // Cells Sawi has walked in the last run; he stays where he stopped until the plan changes.
  const [moved, setMoved] = useState(0);
  const [cleared, setCleared] = useState(false); // the stage is solved; the next one comes
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(window.clearTimeout), []);

  const map = grid.stages[stage]!;
  const running = step !== null;
  const busy = !open || done || running || cleared;
  const plan = walk(map, program);
  const shownSteps = done ? plan.cells.length : Math.min(moved, plan.cells.length);
  const sawi = shownSteps > 0 ? plan.cells[shownSteps - 1]! : map.sawi;
  const hasKey = plan.keyAt >= 0 && shownSteps > plan.keyAt;

  const add = (a: Arrow) => {
    if (busy) return;
    edited();
    setProgram((p) => (p.length < 12 ? [...p, a] : p));
  };
  const edited = () => {
    setBad(null);
    setMoved(0);
  };
  const undo = () => !busy && (edited(), setProgram((p) => p.slice(0, -1)));
  const clear = () => !busy && (edited(), setProgram([]));

  const run = () => {
    if (busy || !program.length) return;
    const w = walk(map, program);
    const moves = w.end === 'blocked' ? w.at : w.cells.length;
    edited();
    for (let i = 0; i <= moves; i++) {
      timers.current.push(
        window.setTimeout(() => {
          if (i < moves) {
            setStep(i);
            setMoved(i + 1);
            return;
          }
          // Finished: the star, a bad cell, or out of arrows.
          setStep(null);
          if (w.end === 'star') {
            setCleared(true);
            if (stage === last) {
              setDone(true);
              onResult({ tone: 'ok', title: OK_TITLE, line: grid.success });
              onComplete();
            } else {
              onResult({ tone: 'ok', title: OK_TITLE, line: grid.success });
              timers.current.push(
                window.setTimeout(() => {
                  setStage((s) => s + 1);
                  setProgram([]);
                  setFails(0);
                  setMoved(0);
                  setCleared(false);
                }, scaled(TIMING.gridNextStage)),
              );
            }
          } else {
            setBad(w.end === 'blocked' ? w.bad! : w.cells.at(-1) ?? map.sawi);
            setFails((f) => f + 1);
            onResult({ tone: 'retry', title: RETRY_TITLE, line: grid.retry });
            // Founder (21 Dec): after a mistake Sawi goes back to the start; the arrows stay so the child can change them.
            timers.current.push(
              window.setTimeout(() => {
                setBad(null);
                setMoved(0);
              }, scaled(TIMING.gridBack)),
            );
          }
        }, scaled(TIMING.gridStep) * (i + 1)),
      );
    }
  };

  const title = `المرحلة ${toArabicDigits(stage + 1)}: ${map.name}`;
  return (
    <div className={styles.gridLayout}>
      <GridBoard map={map} program={program} sawi={sawi} hasKey={hasKey || (done && Boolean(map.key))} bad={bad} label={title} />
      <div className={styles.gridSide}>
        <div className={styles.gridStages}>
          <span>المرحلة</span>
          <ol aria-label="المراحل">
            {grid.stages.map((_, i) => {
              const state = done || i < stage || (i === stage && cleared) ? 'done' : i === stage ? 'current' : 'next';
              return (
                <li key={i} data-state={state} aria-current={state === 'current' ? 'step' : undefined}>
                  {toArabicDigits(i + 1)}
                </li>
              );
            })}
          </ol>
        </div>
        <h2 className={styles.gridTitle}>{title}</h2>
        <ProgramBar program={program} ghost={fails >= grid.hintAfter ? map.hint : null} running={step} />
        {!busy && (
          <Tip
            text={
              !program.length ? grid.tips?.build : program.length >= 12 ? grid.tips?.full : fails > 0 ? grid.tips?.again : grid.tips?.run
            }
          />
        )}
        <div className={styles.gridControls}>
          <div className={styles.gridPad} role="group" aria-label="الأسهم">
            {PAD_ORDER.map((a, i) =>
              a ? (
                <button key={i} type="button" className={styles.gridPadKey} aria-label={ARROW_NAME[a]} aria-disabled={busy || undefined} onClick={() => add(a)}>
                  <ArrowIcon arrow={a} size={26} />
                </button>
              ) : (
                <span key={i} />
              ),
            )}
          </div>
          <div className={styles.gridButtons}>
            <button type="button" className={styles.gridRun} aria-disabled={busy || !program.length || undefined} onClick={run}>
              <PlayIcon />
              شغّل
            </button>
            <div className={styles.gridEdit}>
              <button type="button" className={styles.gridSmall} aria-label="احذف آخر سهم" aria-disabled={busy || !program.length || undefined} onClick={undo}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9 6h11v12H9l-6-6z" />
                  <path d="M12 10l4 4M16 10l-4 4" />
                </svg>
              </button>
              <button type="button" className={styles.gridSmall} aria-label="امسح الكل" aria-disabled={busy || !program.length || undefined} onClick={clear}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />
                </svg>
              </button>
            </div>
            {map.key && (
              <span className={styles.gridKeySlot} data-full={hasKey || undefined} role="img" aria-label={hasKey ? 'معي المفتاح' : ''} aria-hidden={!hasKey || undefined}>
                {hasKey && <img src="/art/props/prop_key.webp" alt="" draggable={false} />}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
