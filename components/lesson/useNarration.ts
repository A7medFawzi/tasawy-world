'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { Line } from '@/lib/lesson-types';
import { segmentsOf, sentenceAt, splitWords, type Segment } from '@/engine/speech';
import { scaled, TIMING } from '@/engine/timing';
import { playVoice, stopVoice } from '@/engine/audio';

/**
 * Reveal sequence of one slide (CLAUDE.md §8, boards Seq-Quiz and L11-Motion):
 *   phase 0 background + top bar · 1 character enters · 2 bubble reads the line with the
 *   word highlight · 3 panel slides in, items appear one by one · 4 input is open.
 * Time 0 is when the background is ready and the child has tapped (start).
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
  seg: number;
  /** Highlighted word in the current sentence; words.length = all read; -1 = not started. */
  word: number;
  /** Furthest sentence reached (stable `base` index; drives synced panel parts). */
  reached: number;
  lineDone: boolean;
  items: number;
  /** Sentence of the current line being read (poses can change mid-line). */
  sentence: number;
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
  /** Background ready and the child has tapped: the sequence may start. */
  start: boolean;
  /** Audio URL for a line, or null (text only). */
  audioFor: (lineIndex: number) => string | null;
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

const wait = (ms: number, token: { cancelled: boolean }) =>
  new Promise<boolean>((resolve) => window.setTimeout(() => resolve(!token.cancelled), scaled(ms)));

export function useNarration({ lines, panelMode, itemCount, instant, reducedMotion, start, audioFor }: Options): Narration {
  const segments = useRef<Segment[]>(segmentsOf(lines)).current;
  const lastSentence = (g: Segment | undefined) => (g ? g.base + g.starts.length - 1 : 0);
  const last = Math.max(0, segments.length - 1);
  const [s, setS] = useState(() =>
    instant
      ? { phase: 4 as Narration['phase'], seg: last, word: segments[last]?.words.length ?? 0, reached: lastSentence(segments[last]), lineDone: true, items: itemCount }
      : { phase: 0 as Narration['phase'], seg: 0, word: -1, reached: 0, lineDone: false, items: 0 },
  );
  const token = useRef({ cancelled: false });
  const panelIn = useRef(instant);

  const cancel = () => {
    token.current.cancelled = true;
    token.current = { cancelled: false };
    stopVoice();
  };

  /** Reads every sentence; returns false if cancelled. */
  const read = useCallback(async (t: { cancelled: boolean }) => {
    for (let k = 0; k < segments.length; k++) {
      const seg = segments[k]!;
      setS((p) => ({ ...p, seg: k, word: 0, reached: Math.max(p.reached, seg.base) }));
      let perWord: number = TIMING.msPerWord;
      const url = audioFor(seg.lineIndex);
      const firstOfLine = k === 0 || segments[k - 1]!.lineIndex !== seg.lineIndex;
      if (url && firstOfLine) {
        const lineWords = segments.filter((x) => x.lineIndex === seg.lineIndex).reduce((n, x) => n + x.words.length, 0);
        const ms = await playVoice(url);
        if (ms) perWord = ms / Math.max(1, lineWords);
      }
      for (let w = 1; w <= seg.words.length; w++) {
        if (!(await wait(perWord, t))) return false;
        // Panel parts follow the sentence being read inside the bubble.
        const reached = seg.base + sentenceAt(seg, Math.min(w, seg.words.length - 1));
        setS((p) => ({ ...p, word: w, reached: Math.max(p.reached, reached) }));
      }
      if (k < segments.length - 1 && !(await wait(TIMING.betweenSentences, t))) return false;
    }
    return true;
    // segments never change for a mounted slide
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const revealPanel = useCallback(
    async (t: { cancelled: boolean }) => {
      if (panelMode !== 'after' || reducedMotion || panelIn.current) {
        panelIn.current = true;
        setS((p) => ({ ...p, phase: 4, items: itemCount }));
        return;
      }
      if (!(await wait(TIMING.panelAfterLine, t))) return;
      panelIn.current = true;
      setS((p) => ({ ...p, phase: 3 }));
      if (!(await wait(TIMING.firstItem, t))) return;
      for (let i = 1; i <= itemCount; i++) {
        setS((p) => ({ ...p, items: i }));
        if (i < itemCount && !(await wait(TIMING.itemStagger, t))) return;
      }
      if (!(await wait(TIMING.inputAfterLastItem, t))) return;
      setS((p) => ({ ...p, phase: 4, items: itemCount }));
    },
    [panelMode, itemCount, reducedMotion],
  );

  useEffect(() => {
    if (instant || !start) return;
    const t = token.current;
    void (async () => {
      if (reducedMotion) {
        // Every step appears at once, in the same order, without movement; the line is still read.
        setS((p) => ({ ...p, phase: panelMode === 'after' ? 2 : 3 }));
      } else {
        if (!(await wait(TIMING.characterIn, t))) return;
        setS((p) => ({ ...p, phase: 1 }));
        if (!(await wait(TIMING.bubbleIn - TIMING.characterIn, t))) return;
        if (panelMode === 'synced') panelIn.current = true;
        setS((p) => ({ ...p, phase: panelMode === 'synced' ? 3 : 2 }));
      }
      if (!(await read(t))) return;
      setS((p) => ({ ...p, lineDone: true }));
      await revealPanel(t);
    })();
    return cancel;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [start]);

  /** «اسمع مرة أخرى»: reads the line again; content already shown stays shown. */
  const replay = useCallback(() => {
    cancel();
    const t = token.current;
    setS((p) => ({ ...p, seg: 0, word: -1, phase: p.phase < 2 ? 2 : p.phase }));
    void (async () => {
      if (!(await read(t))) return;
      setS((p) => ({ ...p, lineDone: true }));
      await revealPanel(t);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [read, revealPanel]);

  // Board comparison hook (scripts/compare-boards.mjs): once the slide is in its final state,
  // show the sentence a design board shows. Never set in the product.
  const held = useRef(false);
  useEffect(() => {
    if (held.current || s.phase < 4 || !s.lineDone) return;
    const pick = (window as unknown as { __TASAWY_PICK_SEGMENT__?: (segs: Segment[]) => number }).__TASAWY_PICK_SEGMENT__;
    if (typeof pick !== 'function') return;
    held.current = true;
    const k = pick(segments);
    if (k >= 0 && k < segments.length) setS((p) => ({ ...p, seg: k, word: segments[k]!.words.length, reached: Math.max(p.reached, lastSentence(segments.at(-1))) }));
  }, [s.phase, s.lineDone, segments]);

  const current = segments[s.seg];
  const sentence = current ? sentenceAt(current, Math.max(0, Math.min(s.word, current.words.length - 1))) : 0;
  const talking = s.phase >= 2 && !!current && s.word >= 0 && s.word < current.words.length;
  return { ...s, segments, sentence, talking, replay };
}

/** Read-along for a single text (feedback cards), at the feedback speed; plays its audio if any. */
export function useReadAlong(text: string | null, key: string | number | null, url: string | null = null, delayMs = 0) {
  const words = text ? splitWords(text) : [];
  const [word, setWord] = useState(-1);
  useEffect(() => {
    if (!text) return;
    const t = { cancelled: false };
    setWord(delayMs ? -1 : 0);
    void (async () => {
      if (delayMs) {
        if (!(await wait(scaled(delayMs), t))) return;
        setWord(0);
      }
      let per: number = TIMING.msPerFeedbackWord;
      if (url) {
        const ms = await playVoice(url);
        if (ms) per = ms / Math.max(1, words.length);
      }
      for (let w = 1; w <= words.length; w++) {
        if (!(await wait(per, t))) return;
        setWord(w);
      }
    })();
    return () => {
      t.cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, key]);
  return { words, word, done: word >= words.length };
}
