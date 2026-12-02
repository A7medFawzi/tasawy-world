'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { Line } from '@/lib/lesson-types';
import { segmentsOf, splitWords, type Segment } from '@/engine/speech';
import { TIMING } from '@/engine/timing';

/**
 * Reveal sequence of one slide (CLAUDE.md §8, boards Seq-Quiz and L11-Motion):
 *   phase 0 background + top bar · 1 character enters · 2 bubble reads the line with the
 *   word highlight · 3 panel slides in, items appear one by one · 4 input is open.
 *
 * `panelMode`:
 *   - "after"  (question, activity, reflection, closing): the panel comes 300 ms after the line ends.
 *   - "synced" (explain, off-screen): the panel is there while the line is read; its parts appear
 *              one per narrated sentence (item.at ≤ current sentence).
 *   - "none"   (scene).
 */
export type PanelMode = 'after' | 'synced' | 'none';

export interface Narration {
  phase: 0 | 1 | 2 | 3 | 4;
  segments: Segment[];
  /** Current sentence. */
  seg: number;
  /** Highlighted word in the current sentence; words.length = all read; -1 = not started. */
  word: number;
  /** Furthest sentence reached (drives synced panel parts). */
  reached: number;
  /** The whole line has been read once. */
  lineDone: boolean;
  /** Panel items shown so far ("after" mode). */
  items: number;
  /** Words are being read right now (the speaker "talks"). */
  talking: boolean;
  replay: () => void;
}

interface Options {
  lines: Line[];
  panelMode: PanelMode;
  itemCount: number;
  /** Show the final state at once (slide already completed earlier). */
  instant: boolean;
  reducedMotion: boolean;
}

export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return reduced;
}

export function useNarration({ lines, panelMode, itemCount, instant, reducedMotion }: Options): Narration {
  const segmentsRef = useRef<Segment[]>(segmentsOf(lines));
  const segments = segmentsRef.current;
  const last = Math.max(0, segments.length - 1);

  const finalState = {
    phase: 4 as const,
    seg: last,
    word: segments[last]?.words.length ?? 0,
    reached: last,
    lineDone: true,
    items: itemCount,
  };
  const [s, setS] = useState(() =>
    instant ? finalState : { phase: 0 as Narration['phase'], seg: 0, word: -1, reached: 0, lineDone: false, items: 0 },
  );
  const timers = useRef<number[]>([]);
  const clear = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };
  const at = (ms: number, fn: () => void) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  /** Reads sentences from `from` onwards; calls `done` after the last one. */
  const read = useCallback(
    (from: number, done: () => void) => {
      let t = 0;
      for (let k = from; k < segments.length; k++) {
        const words = segments[k]!.words;
        at(t, () => setS((p) => ({ ...p, seg: k, word: 0, reached: Math.max(p.reached, k) })));
        for (let w = 1; w <= words.length; w++) {
          at(t + w * TIMING.msPerWord, () => setS((p) => ({ ...p, word: w })));
        }
        t += words.length * TIMING.msPerWord + (k < segments.length - 1 ? TIMING.betweenSentences : 0);
      }
      at(t, done);
    },
    // segments never change for a mounted slide
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const revealPanel = useCallback(() => {
    if (panelMode !== 'after') {
      setS((p) => ({ ...p, phase: 4, items: itemCount }));
      return;
    }
    if (reducedMotion) {
      setS((p) => ({ ...p, phase: 4, items: itemCount }));
      return;
    }
    at(TIMING.panelAfterLine, () => setS((p) => ({ ...p, phase: 3 })));
    for (let i = 1; i <= itemCount; i++) {
      at(TIMING.panelAfterLine + TIMING.firstItem + (i - 1) * TIMING.itemStagger, () => setS((p) => ({ ...p, items: i })));
    }
    const end = TIMING.panelAfterLine + TIMING.firstItem + Math.max(0, itemCount - 1) * TIMING.itemStagger + TIMING.inputAfterLastItem;
    at(end, () => setS((p) => ({ ...p, phase: 4, items: itemCount })));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [panelMode, itemCount, reducedMotion]);

  useEffect(() => {
    if (instant) return;
    clear();
    const onLineDone = () => {
      setS((p) => ({ ...p, lineDone: true }));
      revealPanel();
    };
    if (reducedMotion) {
      // Every step appears at once, in the same order, without movement; the line is still read.
      setS((p) => ({ ...p, phase: panelMode === 'after' ? 2 : 3 }));
      if (segments.length) read(0, onLineDone);
      else onLineDone();
      return clear;
    }
    at(TIMING.characterIn, () => setS((p) => ({ ...p, phase: 1 })));
    at(TIMING.bubbleIn, () => {
      setS((p) => ({ ...p, phase: panelMode === 'synced' ? 3 : 2 }));
      if (segments.length) read(0, onLineDone);
      else onLineDone();
    });
    return clear;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const stateRef = useRef(s);
  stateRef.current = s;

  /** «اسمع مرة أخرى»: reads the line again; content already shown stays shown. */
  const replay = useCallback(() => {
    const panelWasIn = stateRef.current.phase >= 3;
    clear();
    setS((p) => ({ ...p, seg: 0, word: -1, phase: p.phase < 2 ? 2 : p.phase }));
    read(0, () => {
      setS((p) => ({ ...p, lineDone: true }));
      if (!panelWasIn || panelMode !== 'after') revealPanel();
    });
  }, [read, revealPanel, panelMode]);

  const current = segments[s.seg];
  const talking = s.phase >= 2 && !!current && s.word >= 0 && s.word < current.words.length;

  return { ...s, segments, talking, replay };
}

/** Read-along for a single text (feedback cards), at the feedback speed. */
export function useReadAlong(text: string | null, key: string | number | null) {
  const words = text ? splitWords(text) : [];
  const [word, setWord] = useState(-1);
  useEffect(() => {
    if (!text) return;
    setWord(0);
    const ids: number[] = [];
    for (let w = 1; w <= words.length; w++) ids.push(window.setTimeout(() => setWord(w), w * TIMING.msPerFeedbackWord));
    return () => ids.forEach((t) => window.clearTimeout(t));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, key]);
  return { words, word, done: word >= words.length };
}
