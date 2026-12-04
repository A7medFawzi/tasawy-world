'use client';

import { useCallback, useEffect, useMemo, useState, type CSSProperties } from 'react';
import { useRouter } from 'next/navigation';
import type { CharacterImage, Lesson, Line, Slide } from '@/lib/lesson-types';
import type { Unit } from '@/lib/content-types';
import { Stage } from '@/components/Stage/Stage';
import { isMuted, onMutedChange, playMelody, setMuted } from '@/engine/sound';
import {
  completeLesson,
  loadProgress,
  markSlideDone,
  resumeSlideId,
  saveProgress,
  setLastSlide,
} from '@/engine/progress';
import { splitWords } from '@/engine/speech';
import { useNarration, useReadAlong, useReducedMotion, type PanelMode } from './useNarration';
import { Bubble, CharacterFigure, ConfettiBurst, ConfettiRain, FeedbackCard, NextButton, TopBar } from './parts';
import { BitsActivity, OrderActivity, QuizActivity, SortActivity, type ActivityResult } from './activities';
import { ClosingCard, ExplainPanel, OffscreenPanel, ReflectionCard, SceneCards, UnitClosingCard } from './panels';
import styles from './lesson.module.css';

interface PlayerProps {
  lesson: Lesson;
  unit: Unit;
  mapHref: string;
  /** Next lesson that exists as content, if any. No autoplay: the child taps it (CLAUDE.md §3 rule 12). */
  nextLessonHref: string | null;
  nextUnitHref: string | null;
}

export function LessonPlayer({ lesson, unit, mapHref, nextLessonHref, nextUnitHref }: PlayerProps) {
  const router = useRouter();
  const slideIds = useMemo(() => lesson.slides.map((s) => s.id), [lesson]);
  const [index, setIndex] = useState<number | null>(null);
  const [done, setDone] = useState<Set<string>>(new Set());
  const [muted, setMutedState] = useState(false);

  // Resume from saved guest progress (by slide id, so content edits are safe).
  useEffect(() => {
    const p = loadProgress();
    const id = resumeSlideId(p, lesson.id, slideIds);
    const saved = p.lessons[lesson.id];
    setDone(new Set(saved?.status === 'started' ? saved.doneSlides : []));
    setIndex(Math.max(0, slideIds.indexOf(id)));
    setMutedState(isMuted());
    return onMutedChange(setMutedState);
  }, [lesson.id, slideIds]);

  const slide = index === null ? null : lesson.slides[index]!;

  useEffect(() => {
    if (!slide) return;
    saveProgress(setLastSlide(loadProgress(), lesson.id, lesson.version, slide.id));
    if (slide.template === 'closing' || slide.template === 'unit-closing') {
      saveProgress(completeLesson(loadProgress(), lesson.id, lesson.version, slide.id));
    }
  }, [slide, lesson.id, lesson.version]);

  const complete = useCallback(
    (slideId: string) => {
      setDone((d) => (d.has(slideId) ? d : new Set(d).add(slideId)));
      saveProgress(markSlideDone(loadProgress(), lesson.id, lesson.version, slideId));
    },
    [lesson.id, lesson.version],
  );

  if (!slide || index === null) {
    return (
      <main className="tasawi-kids">
        <Stage label={lesson.title}>{null}</Stage>
      </main>
    );
  }

  const isClosing = slide.template === 'closing' || slide.template === 'unit-closing';
  const slideDone = done.has(slide.id) || isClosing;

  return (
    <main className="tasawi-kids">
      <Stage label={`الدرس ${lesson.number}: ${lesson.title}`}>
        <SlideView
          key={slide.id}
          slide={slide}
          lesson={lesson}
          unit={unit}
          instant={done.has(slide.id)}
          onComplete={() => complete(slide.id)}
        />
        <TopBar
          number={lesson.number}
          title={lesson.title}
          index={index}
          total={lesson.slides.length}
          onExit={() => router.push(mapHref)}
          muted={muted}
          onToggleSound={() => setMuted(!muted)}
        />
        {isClosing ? (
          <div className={styles.closingButtons}>
            <button type="button" className={styles.secondaryButton} onClick={() => router.push(mapHref)}>
              العودة إلى الخريطة
            </button>
            {slide.template === 'closing' && nextLessonHref && (
              <button type="button" className={styles.primaryButton} onClick={() => router.push(nextLessonHref)}>
                الدرس التالي
              </button>
            )}
            {slide.template === 'unit-closing' && nextUnitHref && (
              <button type="button" className={styles.primaryButton} onClick={() => router.push(nextUnitHref)}>
                الوحدة التالية
              </button>
            )}
          </div>
        ) : (
          <NextButton
            enabled={slideDone}
            pulse={slide.template === 'question' || slide.template === 'activity'}
            onNext={() => setIndex(Math.min(index + 1, lesson.slides.length - 1))}
          />
        )}
      </Stage>
    </main>
  );
}

/* ====================================================================== */

const COLUMN_TEMPLATES = new Set(['explain', 'question', 'activity', 'offscreen']);

function panelModeOf(slide: Slide): PanelMode {
  if (slide.template === 'scene') return 'none';
  if (slide.template === 'explain' || slide.template === 'offscreen') return 'synced';
  return 'after';
}

function itemCountOf(slide: Slide): number {
  if (slide.quiz) return slide.quiz.options.length;
  if (slide.sort) return slide.sort.cards.length;
  if (slide.order) return slide.order.steps.length;
  if (slide.bits) return 1;
  return 1;
}

const DEFAULT_EXPRESSIONS = {
  rest: { asset: 'sawi_curious', alt: 'ساوي فضولي', height: 238, plate: true },
  ok: { asset: 'sawi_celebrate', alt: 'ساوي يحتفل', height: 320, right: 81 },
  retry: { asset: 'sawi_encourage', alt: 'ساوي يشجّع', height: 238, plate: true },
} satisfies Record<string, CharacterImage>;

function SlideView({
  slide,
  lesson,
  unit,
  instant,
  onComplete,
}: {
  slide: Slide;
  lesson: Lesson;
  unit: Unit;
  instant: boolean;
  onComplete: () => void;
}) {
  const reducedMotion = useReducedMotion();
  const panelMode = panelModeOf(slide);
  const n = useNarration({ lines: slide.lines, panelMode, itemCount: itemCountOf(slide), instant, reducedMotion });
  const [result, setResult] = useState<ActivityResult | null>(null);
  const [resultKey, setResultKey] = useState(0);
  const [burst, setBurst] = useState<{ x: number; y: number; k: number } | null>(null);
  const fb = useReadAlong(result?.line?.text ?? null, resultKey);

  const hasActivity = Boolean(slide.activity);
  // Slides without an activity are done when the line has been read once.
  useEffect(() => {
    if (!hasActivity && n.lineDone) onComplete();
  }, [hasActivity, n.lineDone, onComplete]);

  // Lesson-end celebration plays by itself on the closing slide (decisions log).
  const isClosing = slide.template === 'closing' || slide.template === 'unit-closing';
  const [rain, setRain] = useState(false);
  useEffect(() => {
    if (!isClosing || !n.lineDone || instant) return;
    playMelody();
    if (!reducedMotion) {
      setRain(true);
      const t = window.setTimeout(() => setRain(false), 3200);
      return () => window.clearTimeout(t);
    }
  }, [isClosing, n.lineDone, instant, reducedMotion]);

  const onResult = (r: ActivityResult) => {
    setResult(r);
    setResultKey((k) => k + 1);
    if (r.burst && !reducedMotion) setBurst({ ...r.burst, k: Date.now() });
  };

  const seg = n.segments[n.seg];
  const lineIndex = seg?.lineIndex ?? 0;
  const speaker = seg?.speaker ?? slide.lines[0]?.speaker ?? 'sawi';
  const bubbleVisible = n.phase >= 2 && slide.lines.length > 0;

  const background = (
    <>
      <img
        className={styles.background}
        src={slide.background.src}
        alt={slide.background.alt ?? ''}
        style={{ filter: `blur(${slide.background.blurPx}px)` }}
      />
      {slide.background.blurPx >= 5 && <div className={styles.veil} aria-hidden="true" />}
    </>
  );

  const bubble = (style: CSSProperties, tail: number | null, large = false) =>
    seg ? (
      <Bubble
        speaker={speaker}
        words={seg.words}
        word={n.word}
        count={n.seg + 1}
        total={n.segments.length}
        onReplay={n.replay}
        style={style}
        tail={tail}
        visible={bubbleVisible}
        large={large}
      />
    ) : null;

  /* ---------- scene ---------- */
  if (slide.template === 'scene' || slide.template === 'reflection') {
    const cast = castAt(slide, lineIndex);
    const speakerFigure = cast.find((c) => speakerOf(c.asset) === speaker || speaker.includes(speakerOf(c.asset)));
    const place = slide.template === 'reflection' ? reflectionBubble() : sceneBubble(speakerFigure, speaker);
    return (
      <div className={styles.slide} data-template={slide.template}>
        {background}
        {cast.map((c) => (
          <CharacterFigure
            key={c.asset}
            image={c}
            visible={n.phase >= 1 || cast.length > 1}
            talking={n.talking && (speakerOf(c.asset) === speaker || speaker.includes(speakerOf(c.asset)))}
            style={{ right: c.right, bottom: c.bottom }}
          />
        ))}
        {slide.sceneCards && <SceneCards cards={slide.sceneCards} />}
        {slide.reflection && (
          <div className={styles.reflectionSlot} data-visible={n.phase >= 3 || n.lineDone}>
            <ReflectionCard {...slide.reflection} />
          </div>
        )}
        {bubble(place.style, place.tail, true)}
      </div>
    );
  }

  /* ---------- panel + character column ---------- */
  const column = columnCharacter(slide, result);
  const columnTalking = n.talking || (result !== null && !fb.done);
  const panelIn = panelMode === 'synced' ? n.phase >= 3 : n.phase >= 3;

  let panel: React.ReactNode = null;
  const activityProps = {
    shown: n.items,
    open: n.phase >= 4,
    solved: instant,
    onResult,
    onComplete,
  };
  if (slide.quiz) panel = <QuizActivity quiz={slide.quiz} {...activityProps} />;
  else if (slide.sort) panel = <SortActivity sort={slide.sort} {...activityProps} />;
  else if (slide.order) panel = <OrderActivity order={slide.order} {...activityProps} />;
  else if (slide.bits) panel = <BitsActivity bits={slide.bits} hint={null} {...activityProps} />;
  else if (slide.panel) panel = <ExplainPanel panel={slide.panel} reached={n.reached} all={n.lineDone} />;
  else if (slide.offscreen)
    panel = (
      <OffscreenPanel
        title={slide.offscreen.title}
        steps={slide.offscreen.steps}
        note={slide.offscreen.parentNote}
        reached={n.reached}
        all={n.lineDone}
      />
    );
  else if (slide.closing) panel = <ClosingCard summary={slide.closing.summary} number={lesson.number} />;
  else if (slide.unitClosing)
    panel = <UnitClosingCard name={unit.badge.name} summary={slide.unitClosing.summary} image={unit.badge.image} />;

  const card = isClosing;

  return (
    <div className={styles.slide} data-template={slide.template}>
      {background}
      <section
        className={card ? styles.closingPanel : styles.panel}
        data-visible={panelIn || (isClosing && n.lineDone)}
        data-input-open={n.phase >= 4}
        aria-label={slide.name}
      >
        {panel}
      </section>
      {COLUMN_TEMPLATES.has(slide.template) || isClosing ? (
        <CharacterFigure
          image={column}
          visible={n.phase >= 1}
          talking={columnTalking}
          style={column.plate ? { right: 72, bottom: 30 } : { right: column.right ?? 85, bottom: 30 }}
        />
      ) : null}
      {result && result.line ? (
        <div className={styles.columnTop}>
          <FeedbackCard
            tone={result.tone}
            title={result.title}
            words={splitWords(result.line.text)}
            word={fb.word}
            onReplay={() => setResultKey((k) => k + 1)}
          />
        </div>
      ) : result && !result.line ? (
        <div className={styles.columnTop}>
          <FeedbackCard tone={result.tone} title={result.title} words={[]} word={0} onReplay={() => setResultKey((k) => k + 1)} />
        </div>
      ) : (
        bubble({ top: 110, right: 24, width: 356 }, 178)
      )}
      {burst && <ConfettiBurst key={burst.k} x={burst.x} y={burst.y} />}
      {rain && <ConfettiRain />}
    </div>
  );
}

function speakerOf(asset: string): string {
  return asset.split('_')[0]!;
}

function castAt(slide: Slide, lineIndex: number): CharacterImage[] {
  let cast = slide.cast ?? [];
  for (const [from, c] of Object.entries(slide.castFromLine ?? {})) if (lineIndex >= Number(from)) cast = c;
  return cast;
}

const SCENE_BUBBLE_WIDTH = 460;

/** The bubble sits in the sky above the speaker, its tail pointing at them (CLAUDE.md §8). */
function sceneBubble(figure: CharacterImage | undefined, speaker: Line['speaker']): { style: CSSProperties; tail: number | null } {
  if (!figure || speaker === 'narrator') return { style: { top: 96, right: 24, width: SCENE_BUBBLE_WIDTH }, tail: null };
  const w = figure.height * 0.55; // approximate figure width; the art is roughly 1:1.8
  const centerFromLeft = 1280 - (figure.right ?? 0) - w / 2;
  const left = Math.min(Math.max(centerFromLeft - SCENE_BUBBLE_WIDTH / 2, 24), 1280 - 24 - SCENE_BUBBLE_WIDTH);
  const tail = Math.min(Math.max(centerFromLeft - left, 48), SCENE_BUBBLE_WIDTH - 48);
  return { style: { top: 96, left, width: SCENE_BUBBLE_WIDTH }, tail };
}

function reflectionBubble(): { style: CSSProperties; tail: number | null } {
  return { style: { top: 110, right: 60, width: 430 }, tail: 300 };
}

function columnCharacter(slide: Slide, result: ActivityResult | null): CharacterImage {
  if (slide.activity) {
    if (result?.tone === 'ok') return DEFAULT_EXPRESSIONS.ok;
    if (result?.tone === 'retry') return DEFAULT_EXPRESSIONS.retry;
    if (slide.template === 'question') return DEFAULT_EXPRESSIONS.rest;
    return slide.column ?? DEFAULT_EXPRESSIONS.rest;
  }
  return slide.column ?? DEFAULT_EXPRESSIONS.rest;
}
