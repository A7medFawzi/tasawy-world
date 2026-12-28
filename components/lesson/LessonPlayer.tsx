'use client';

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import type { BoardBubble, CharacterImage, Lesson, Line, Slide } from '@/lib/lesson-types';
import type { Unit } from '@/lib/content-types';
import { Stage } from '@/components/Stage/Stage';
import { playMelody, setMuted } from '@/engine/sound';
import { completeLesson, loadProgress, markSlideDone, resumeSlideId, saveProgress, setLastSlide } from '@/engine/progress';
import { splitWords, type Segment } from '@/engine/speech';
import { TIMING, scaled } from '@/engine/timing';
import { audioUrl, stopVoice } from '@/engine/audio';
import { bubbleProblems, cardShift, HEAD_CLEARANCE, placeBubble, type BubblePlacement, type Box } from '@/engine/bubble-layout';
import { toArabicDigits } from '@/lib/arabic';
import { getActiveChild } from '@/lib/child-session';
import { columnPlacement, figure, speakerColumn, figureBox, LOAD_INDICATOR_MS, LOAD_LIMIT_MS, loadImage, PLATE, preloadLesson, preloadSlide } from '@/lib/characters';
import { useNarration, useReadAlong, useReducedMotion, type PanelMode } from './useNarration';
import { Bubble, CharacterFigure, ConfettiBurst, ConfettiRain, FeedbackCard, LoadingIndicator, NextButton, StartButton, TopBar, LampGrid } from './parts';
import { BitsActivity, OrderActivity, QuizActivity, SortActivity, type ActivityProgress, type ActivityResult } from './activities';
import { GridActivity } from './grid';
import { DebugActivity } from './debug';
import { RoutineActivity } from './routine';
import { CertificatePreview, levelProgress, LockedClosingPanel, PrintBadgeButton, PrintCertificateButton } from './awards';
import { BuilderActivity, CanvasActivity, ClickActivity, FilesActivity, TypingActivity } from './activities2';
import { ClosingCard, DoorCard, BadgeCard, CelebrateCard, ExplainPanel, MissionCard, NextCard, OffscreenPanel, OldClosing, type LineRead, ReflectionCard, SceneCards, SceneProps, UnitClosingCard, type PanelRead } from './panels';
import { PropSizes } from './prop-sizes';
import { OfflinePanel } from '@/components/Offline/OfflinePanel';
import { useDownloadedUnits, useOnline } from '@/lib/offline';
import styles from './lesson.module.css';

interface PlayerProps {
  lesson: Lesson;
  unit: Unit;
  mapHref: string;
  /** Next lesson that exists as content, if any. No autoplay: the child taps it (CLAUDE.md §3 rule 12). */
  nextLessonHref: string | null;
  nextUnitHref: string | null;
}

/** Fade between slides (founder feedback, 4 Dec 2026). */
const SLIDE_FADE_MS = 300;

export function LessonPlayer({ lesson, unit, mapHref, nextLessonHref, nextUnitHref }: PlayerProps) {
  const router = useRouter();
  const slideIds = useMemo(() => lesson.slides.map((s) => s.id), [lesson]);
  const [index, setIndex] = useState<number | null>(null);
  const [done, setDone] = useState<Set<string>>(new Set());
  /** Voice may only start after a tap: the first slide shown waits for «ابدأ». */
  const [started, setStarted] = useState(false);
  /** The first two slides' images are ready: «ابدأ» can be tapped. */
  const [firstReady, setFirstReady] = useState(false);
  const [leaving, setLeaving] = useState(false);
  /** Board L45-09b: every Level 1 lesson done on this device (null until known); decides certificate or «شهادتك تنتظرك». */
  const [levelDone, setLevelDone] = useState<boolean | null>(null);
  // Board Off-3: connection lost in a lesson that is not on the device. A downloaded unit shows nothing.
  const online = useOnline();
  const downloadedUnits = useDownloadedUnits();

  useEffect(() => {
    const p = loadProgress();
    const id = resumeSlideId(p, lesson.id, slideIds);
    const saved = p.lessons[lesson.id];
    setDone(new Set(saved?.status === 'started' ? saved.doneSlides : []));
    setIndex(Math.max(0, slideIds.indexOf(id)));
    setLevelDone(levelProgress(unit, lesson.id).all);
    // The lesson boards have no sound toggle (it was only a test control on L11-Celebrate), so an
    // earlier mute must not silence the lesson with no way to undo it.
    setMuted(false);
    return () => stopVoice();
  }, [lesson.id, slideIds, unit]);

  // the next slide's images are fetched in the background while the child is on this one
  useEffect(() => {
    if (index !== null) preloadSlide(lesson.slides[index + 1]);
  }, [index, lesson.slides]);

  const planned = index === null ? null : lesson.slides[index]!;
  // Without all 18 lessons done there is no certificate: the level closing shows L45-09b instead (founder, 21 Dec).
  const slide = useMemo<Slide | null>(() => {
    const locked = planned?.levelClosing?.locked;
    if (!planned || !locked || levelDone !== false) return planned;
    // board L45-09b: Noor 350 px tall; the bubble text is 21 px instead of the board's 23 so it keeps 30 px clear of her head (her line is longer than the certificate's first one)
    return {
      ...planned,
      template: 'closing',
      levelClosing: undefined,
      lockedClosing: { title: locked.title, line: locked.line },
      lines: [locked.noor],
      moods: undefined,
      column: planned.column && { ...planned.column, height: 350 },
      boardBubbles: { '0': { board: 'L45-09b', top: 110, right: 24, width: 356, fontSize: 21, tailRight: 160 } },
    };
  }, [planned, levelDone]);

  // Load the whole lesson's images behind the «ابدأ» screen: the first two slides first, then the rest.
  const preloading = useRef(false);
  useEffect(() => {
    if (index === null || preloading.current) return;
    preloading.current = true;
    void preloadLesson(lesson.slides, index, () => setFirstReady(true));
  }, [index, lesson.slides]);

  useEffect(() => {
    if (!slide) return;
    saveProgress(setLastSlide(loadProgress(), lesson.id, lesson.version, slide.id));
    if (CLOSING_TEMPLATES.has(slide.template) || slide.template === 'celebrate') {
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

  // Open slide `to` with the same fade as «التالي». A finished slide opens in its final state.
  const goTo = (to: number) => {
    if (index === null || leaving || to === index) return;
    stopVoice();
    setLeaving(true);
    window.setTimeout(() => {
      setIndex(Math.max(0, Math.min(to, lesson.slides.length - 1)));
      setLeaving(false);
    }, SLIDE_FADE_MS);
  };
  const goNext = () => index !== null && goTo(index + 1);

  if (!online && !downloadedUnits.includes(unit.id)) return <OfflinePanel mapHref={mapHref} />;

  if (!slide || index === null || (planned?.levelClosing && levelDone === null)) {
    return (
      <main className="tasawi-kids">
        <Stage label={lesson.title}>{null}</Stage>
      </main>
    );
  }

  const isClosing = CLOSING_TEMPLATES.has(slide.template);
  const slideDone = done.has(slide.id) || isClosing;
  const closingReady = isClosing && started && done.has(slide.id) && !leaving;
  // 4.5: the mission slide follows the certificate, so its end button leads there
  const more = isClosing && index < lesson.slides.length - 1;
  const onward = (
    <button type="button" className={styles.primaryButton} aria-disabled={!closingReady || undefined} onClick={() => closingReady && goNext()}>
      التالي
    </button>
  );

  return (
    <main className={`tasawi-kids ${styles.lessonRoot}`}>
      <Stage label={`الدرس ${lesson.number}: ${lesson.title}`}>
        <SlideView
          key={slide.id}
          slide={slide}
          lesson={lesson}
          unit={unit}
          instant={done.has(slide.id)}
          started={started}
          leaving={leaving}
          onComplete={() => complete(slide.id)}
        />
        <TopBar
          number={lesson.number}
          title={lesson.title}
          index={index}
          total={lesson.slides.length}
          done={slideIds.map((id) => done.has(id))}
          onGo={goTo}
          onExit={() => {
            stopVoice();
            router.push(mapHref);
          }}
        />
        {!started && <StartButton ready={firstReady} onStart={() => setStarted(true)} />}
        {isClosing ? (
          // Founder (Dec 2026): the end buttons wait, like Next, until the closing line has been said
          // and the «أحسنت» card is up (the slide completes when its line ends).
          slide.template === 'level-closing' ? (
            // Board L45-09: print, the hint to show it to the family, back to the map. No share button
            // for kids (CLAUDE.md §3.5): sharing goes through the parents' area.
            <div className={styles.closingButtons}>
              <PrintCertificateButton unit={unit} className={`${styles.secondaryButton} ${styles.printButton}`} disabled={!closingReady} />
              <span className={styles.showHint}>
                <span aria-hidden="true">★ </span>اعرضها على أسرتك وأصدقائك
              </span>
              {more ? (
                onward
              ) : (
                <button type="button" className={styles.primaryButton} aria-disabled={!closingReady || undefined} onClick={() => closingReady && router.push(mapHref)}>
                  العودة إلى الخريطة
                </button>
              )}
            </div>
          ) : (
          <div className={styles.closingButtons}>
            <button type="button" className={slide.lockedClosing && !more ? styles.primaryButton : styles.secondaryButton} aria-disabled={!closingReady || undefined} onClick={() => closingReady && router.push(mapHref)}>
              العودة إلى الخريطة
            </button>
            {more && onward}
            {slide.template === 'closing' && nextLessonHref && (
              <button type="button" className={styles.primaryButton} aria-disabled={!closingReady || undefined} onClick={() => closingReady && router.push(nextLessonHref)}>
                الدرس التالي
              </button>
            )}
            {slide.template === 'unit-closing' && !more && nextUnitHref && (
              <button type="button" className={styles.primaryButton} aria-disabled={!closingReady || undefined} onClick={() => closingReady && router.push(nextUnitHref)}>
                الوحدة التالية
              </button>
            )}
          </div>
          )
        ) : (
          <NextButton
            enabled={slideDone && !leaving}
            pulse={slide.template === 'question' || slide.template === 'activity'}
            onNext={goNext}
          />
        )}
      </Stage>
    </main>
  );
}

/* ====================================================================== */

const COLUMN_TEMPLATES = new Set(['explain', 'question', 'activity', 'offscreen', 'celebrate', 'closing', 'unit-closing', 'level-closing']);
const CLOSING_TEMPLATES = new Set(['closing', 'unit-closing', 'level-closing']);

function BulbIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 18h6M10 21h4M12 3a6 6 0 00-4 10.5c.8.8 1 1.4 1 2.500h6c0-1.100.2-1.700 1-2.500A6 6 0 0012 3z" />
    </svg>
  );
}

/**
 * Detective pictures (T2-Detective-L11): while the answer is read, one more lights up at each new clause
 * (after each «،»); all are lit when it ends.
 */
function litSteps(slide: Slide, result: ActivityResult | null, fb: { word: number; done: boolean }): number {
  const total = slide.panel?.steps?.length;
  if (!total || result?.tone !== 'ok' || !result.line) return 0;
  if (fb.done) return total;
  if (fb.word < 0) return 0;
  const before = splitWords(result.line.text).slice(0, fb.word);
  return Math.min(total, 1 + before.filter((w) => w.endsWith('،')).length);
}

/** «اطبع بطاقتك» on the take-home slide: its texts and the card's line and «من:» label (2.4 s5). */
function printCardOf(lesson: Lesson, texts: NonNullable<NonNullable<Slide['offscreen']>['printCard']>) {
  const c = lesson.slides.find((x) => x.canvas?.task === 'card')?.canvas;
  return c?.cardText && c.fromLabel ? { texts, cardText: c.cardText, fromLabel: c.fromLabel } : undefined;
}

function panelModeOf(slide: Slide): PanelMode {
  if (slide.template === 'scene') return 'none';
  if (slide.template === 'explain' || slide.template === 'offscreen') return 'synced';
  return 'after';
}

function itemCountOf(slide: Slide): number {
  // 1.3 s6: the grid rows come in one by one; the options appear later, once every row is lit
  if (slide.quiz?.rowReveal && slide.quiz.grid) return slide.quiz.grid.length;
  if (slide.quiz) return slide.quiz.options.length;
  if (slide.sort) return slide.sort.cards.length;
  if (slide.order) return slide.order.steps.length;
  if (slide.builder) return slide.builder.rows.length;
  if (slide.debug?.steps) return slide.debug.steps.length;
  return 1;
}

/**
 * Sawi on answers (decisions log, 5 Dec 2026): while the question is asked, a head-only portrait in
 * the plate; correct → `sawi_celebrate`, full body. Wrong → `sawi_encourage`: the only file is a
 * head-and-thumb portrait, so it stays in the plate until a full-body pose is drawn (art request).
 */
const EXPRESSIONS = {
  rest: () => figure('sawi_curious'),
  ok: () => figure('sawi_celebrate'),
  retry: () => figure('sawi_encourage'),
};

function SlideView({
  slide,
  lesson,
  unit,
  instant,
  started,
  leaving,
  onComplete,
}: {
  slide: Slide;
  lesson: Lesson;
  unit: Unit;
  instant: boolean;
  started: boolean;
  leaving: boolean;
  onComplete: () => void;
}) {
  const reducedMotion = useReducedMotion();

  // The background always shows first: the slide starts only once its background has really loaded
  // (at most 12 s). A small indicator appears if that takes longer than 0.6 s. Each character then
  // appears only when its own picture has loaded (CharacterFigure).
  const [ready, setReady] = useState(false);
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    let alive = true;
    const slowTimer = window.setTimeout(() => alive && setSlow(true), LOAD_INDICATOR_MS);
    const limit = window.setTimeout(() => alive && setReady(true), LOAD_LIMIT_MS);
    void loadImage(slide.background.src).then(() => alive && setReady(true));
    return () => {
      alive = false;
      window.clearTimeout(slowTimer);
      window.clearTimeout(limit);
    };
  }, [slide]);

  const panelMode = panelModeOf(slide);
  const n = useNarration({
    lines: slide.lines,
    panelMode,
    itemCount: itemCountOf(slide),
    instant,
    reducedMotion,
    start: ready && started,
    audioFor: (i) => audioUrl(lesson.id, slide.lines[i]!.audio),
  });
  // Guidance waits: the activity's cues show only after the child has been idle for a while
  // (TIMING.cueAfterIdle). Any tap or key inside the panel hides them and restarts the wait.
  const inputOpen = n.phase >= 4;
  const [stuck, setStuck] = useState(false);
  const [poke, setPoke] = useState(0);
  useEffect(() => {
    setStuck(false);
    if (!inputOpen) return;
    const t = window.setTimeout(() => setStuck(true), scaled(TIMING.cueAfterIdle));
    return () => window.clearTimeout(t);
  }, [inputOpen, poke, slide.id]);
  const nudge = () => setPoke((k) => k + 1);
  const [result, setResult] = useState<ActivityResult | null>(null);
  // 4.5 routine: a pose that replaces the column character while it lasts (Sawi stretching during the repeat card)
  const [figureOverride, setFigureOverride] = useState<string | null>(null);
  const [resultKey, setResultKey] = useState(0);
  const [burst, setBurst] = useState<{ x: number; y: number; k: number } | null>(null);
  // 1.3 s7: the child's drawing is shown first, then Sawi says his line.
  const fb = useReadAlong(
    result?.line?.text ?? null,
    resultKey,
    result?.line ? audioUrl(lesson.id, result.line.audio) : null,
    result?.drawing && !instant ? TIMING.faceBeforeLine : 0,
  );
  // A result can chain a second one that is said once the first line has been read.
  useEffect(() => {
    if (result?.then && fb.done) {
      setProgressOn(false);
      setResult(result.then);
      setResultKey((k) => k + 1);
    }
  }, [result, fb.done]);
  const page = linePage(result?.line ?? null, fb.word);
  // Mid-activity line (scripts doc, e.g. «بقيت مهمة واحدة…»): said once, in the column bubble.
  const [progressSaid, setProgressSaid] = useState(false);
  const [progressOn, setProgressOn] = useState(false);
  const [progressKey, setProgressKey] = useState(0);
  const [plateSeg, setPlateSeg] = useState<number | null>(null);
  const pl = slide.progressLine ?? null;
  const pr = useReadAlong(progressOn && pl ? pl.text : null, progressKey, progressOn && pl ? audioUrl(lesson.id, pl.audio) : null);
  const onProgress = (p: ActivityProgress) => {
    if (!pl || progressSaid || p.remaining <= 0) return;
    const w = pl.when;
    const bare = (t: string) => t.replace(/[\u064B-\u0652]/g, '');
    const hit =
      (w.done === undefined || p.done >= w.done) &&
      (w.remaining === undefined || p.remaining === w.remaining) &&
      (!w.pending || p.pending.some((t) => bare(t) === bare(w.pending!)));
    if (!hit) return;
    setProgressSaid(true);
    setResult(null);
    setProgressOn(true);
    setProgressKey((k) => k + 1);
  };

  // T5: the hints asked for so far on this slide
  const hints = slide.sort?.hints ?? slide.bits?.hints;
  const [hintsUsed, setHintsUsed] = useState(0);
  const askHint = () => {
    if (!hints || hintsUsed >= hints.lines.length) return;
    nudge();
    const hint = hints.lines[hintsUsed];
    // a hint with nothing said is shown by the activity itself (1.3 s7: the faded smile)
    if (hint) onResult({ tone: 'hint', title: (hints.title ?? '').replace('{n}', toArabicDigits(hintsUsed + 1)).replace('{total}', toArabicDigits(hints.lines.length)), line: hint });
    else setResult(null);
    setHintsUsed((k) => k + 1);
  };

  const hasActivity = Boolean(slide.activity);
  // The grid explainer (4.2 s3) is a small task: Next opens when the child gets Sawi to the star, not when the line ends.
  const taskPanel = slide.panel?.layout === 'grid' || Boolean(slide.panel?.button);
  // «فكّرتُ!»: the slide is complete once Sawi's answer has been read
  useEffect(() => {
    if (slide.panel?.button && result?.tone === 'ok' && fb.done) onComplete();
  }, [slide, result, fb.done, onComplete]);
  useEffect(() => {
    if (!hasActivity && !taskPanel && n.lineDone) onComplete();
  }, [hasActivity, taskPanel, n.lineDone, onComplete]);

  // Lesson-end celebration plays by itself on the closing slide (decisions log).
  const isClosing = CLOSING_TEMPLATES.has(slide.template);
  // Level closing (CLAUDE.md §8): the certificate drops in after Noor's line, then the celebration.
  const certShown = slide.template === 'level-closing' && (n.lineDone || (n.segments[n.seg]?.lineIndex ?? 0) >= 1);
  const celebrate = slide.template === 'level-closing' ? certShown : n.lineDone;
  const [rain, setRain] = useState(false);
  useEffect(() => {
    if (!(isClosing || slide.template === 'celebrate') || !celebrate || instant) return;
    playMelody();
    // the celebration slide has its own paper, which falls and stays
    if (!reducedMotion && slide.template !== 'celebrate') {
      setRain(true);
      const t = window.setTimeout(() => setRain(false), 3200);
      return () => window.clearTimeout(t);
    }
  }, [isClosing, slide.template, celebrate, instant, reducedMotion]);

  const onResult = (r: ActivityResult) => {
    setProgressOn(false);
    setResult(r);
    setResultKey((k) => k + 1);
    if (r.burst && !reducedMotion) setBurst({ ...r.burst, k: Date.now() });
  };

  const seg = n.segments[n.seg];
  const speaker = seg?.speaker ?? slide.lines[0]?.speaker ?? 'sawi';
  const bubbleVisible = n.phase >= 2 && slide.lines.length > 0;
  const pose = poseAt(slide, seg?.lineIndex ?? 0, n.sentence);

  const background = (
    <>
      <img
        className={styles.background}
        src={slide.background.src}
        alt={slide.background.alt ?? ''}
        style={{ filter: `blur(${slide.background.blurPx}px)` }}
        draggable={false}
      />
      {slide.background.blurPx >= 5 && <div className={styles.veil} aria-hidden="true" />}
    </>
  );

  const shell = (children: ReactNode) => (
    <>
      <div className={styles.slide} data-template={slide.template} data-ready={ready} data-leaving={leaving || undefined} data-line-done={n.lineDone}>
        {children}
      </div>
      {!ready && slow && <LoadingIndicator />}
    </>
  );

  /* ---------- scene / reflection ---------- */
  if (slide.template === 'scene' || slide.template === 'reflection') {
    const cast = pose.cast;
    const isSpeaker = (c: CharacterImage) => speaker === who(c.asset) || speaker.split('-').includes(who(c.asset));
    const speakerFigures = cast.filter(isSpeaker);
    const speakerBox = speakerFigures.length ? unionBox(speakerFigures.map(figureBox)) : null;
    // Board L43-07: the lesson message is read along in its quote card, with no bubble.
    const quoteCard = slide.reflection?.quote !== undefined;
    // Board L44-06: when the card shows the very question that is spoken, it is read along in the card and
    // there is no bubble (the card and the bubble used to say the same words twice).
    const readInCard =
      quoteCard || (slide.reflection?.question != null && slide.lines.length === 1 && slide.reflection.question === slide.lines[0]?.text);
    const quoteRead = readInCard && seg && n.phase >= 2 && !n.lineDone ? n.word : null;
    return shell(
      <>
        {background}
        {slide.doorCard && <DoorCard box={slide.doorCard} text={slide.doorCard.text ?? null} />}
        {cast.map((c) => (
          <CharacterFigure
            key={who(c.asset)}
            image={c}
            visible={ready && (n.phase >= 1 || !isSpeaker(c) || instant)}
            talking={n.talking && isSpeaker(c)}
            style={{ right: c.right, bottom: c.bottom }}
          />
        ))}
        {slide.sceneProps && <SceneProps props={slide.sceneProps} />}
        {slide.sceneCards && <SceneCards cards={slide.sceneCards} line={seg?.lineIndex ?? -1} all={n.lineDone} />}
        {slide.badgeCard && (
          // Board L45-08: the unit's badge in the scene; the lesson goes on to the level closing.
          <div className={styles.sceneBadge} data-visible={n.phase >= 2 || instant} data-obstacle="" style={{ left: slide.badgeCard.left, top: slide.badgeCard.top, width: slide.badgeCard.width }}>
            <UnitClosingCard unit={unit} summary={null} layout="tall" />
          </div>
        )}
        {slide.reflection && (
          <div className={styles.reflectionSlot} data-visible={n.phase >= (readInCard ? 2 : 3) || n.lineDone} data-obstacle="" style={slide.reflection.width ? { width: slide.reflection.width } : undefined}>
            <ReflectionCard
              {...slide.reflection}
              read={quoteRead}
              along={readInCard && !quoteCard}
              onReplay={readInCard ? n.replay : undefined}
            />
          </div>
        )}
        {seg && !readInCard && (
          <PlacedBubble
            key={n.seg}
            mode="scene"
            figures={cast.map(figureBox)}
            speaker={speaker === 'narrator' ? null : speakerBox}
            board={slide.boardBubbles?.[seg.lineIndex] ?? null}
            render={(ref, style, tail, size, fontSize) => (
              <Bubble
                ref={ref}
                speaker={speaker}
                words={seg.words}
                word={n.word}
                count={n.seg + 1}
                total={n.segments.length}
                onReplay={n.replay}
                style={style}
                tail={tail}
                visible={bubbleVisible}
                large
                size={size}
                fontSize={fontSize}
              />
            )}
          />
        )}
      </>,
    );
  }

  /* ---------- panel + character column ---------- */
  // the column follows the speaker of what is being said: a result, a mid-activity line or the slide's line
  const said = result?.line ?? (progressOn && pl ? pl : null);
  const saidText = said?.text ?? (seg ? seg.words.join(' ') : '');
  const chosen = figureOverride ? figure(figureOverride) : columnCharacter(slide, pose.column, result);
  const baseColumn = figureOverride ? chosen : speakerColumn(slide, chosen, said?.speaker ?? seg?.speaker, saidText, result?.tone === 'ok' && Boolean(said));
  const firstColumn = useRef(baseColumn.asset);
  // Sawi's long line in the column (CLAUDE.md §8): when the bubble body would come within 30 px of
  // his full-body head, he talks from his round plate portrait while that line's bubble is shown.
  const sawiPlate =
    plateSeg === n.seg && !result && !progressOn && seg?.speaker === 'sawi' && baseColumn.asset.startsWith('sawi_') && !baseColumn.plate;
  const column = sawiPlate ? figure('sawi_happy') : baseColumn;
  // A child's or Noor's three-line bubble misses the 30 px above their head by a few px: it gets tighter lines.
  const [tightSeg, setTightSeg] = useState<number | null>(null);
  const fullTop = baseColumn.plate ? null : figureBox({ ...baseColumn, ...columnPlacement(baseColumn) }).top;
  const onColumnHeight = (h: number) => {
    const long = seg?.speaker === 'sawi' && fullTop !== null && COLUMN_TOP + h + HEAD_CLEARANCE > fullTop;
    setPlateSeg((p) => (long ? n.seg : p === n.seg ? null : p));
    if (seg && seg.speaker !== 'sawi' && fullTop !== null && COLUMN_TOP + h + HEAD_CLEARANCE > fullTop) setTightSeg(n.seg);
  };
  const columnTalking = n.talking || (result !== null && !fb.done) || (progressOn && !pr.done);

  // Off-screen slides: the instruction is read along in the panel, without a bubble (CLAUDE.md §8).
  const off = slide.offscreen;
  const inPanel = Boolean(off && seg && seg.lineIndex >= off.panelFrom && seg.lineIndex < off.panelFrom + off.panelLines);
  // The idea said first stays in the bubble while the steps are read in the panel (board L22-09).
  const ideaSeg = off && off.panelFrom > 0 && inPanel ? n.segments[off.panelFrom - 1] : undefined;
  // The bubble's «١ من ٢» counts only what is said in the bubble, never the lines read in the panel
  // (founder, Unit 3 review: a single bubble page said «١ من ٢»).
  const bubbleSegs = off ? n.segments.filter((g) => g.lineIndex < off.panelFrom || g.lineIndex >= off.panelFrom + off.panelLines) : n.segments;
  // …and the panel comes in only once the idea has been said.
  const panelWaits = Boolean(off && off.panelFrom > 0 && !n.lineDone && n.seg < off.panelFrom);
  const panelRead: PanelRead | null =
    inPanel && seg && n.word < seg.words.length
      ? {
          sentence: seg.base + n.sentence,
          word: n.word < 0 ? -1 : n.word - seg.starts[n.sentence]!,
          length: (seg.starts[n.sentence + 1] ?? seg.words.length) - seg.starts[n.sentence]!,
        }
      : null;

  // closing slides: where the reading is, so the teaser and the mission appear with their lines
  const lineRead: LineRead =
    instant || n.lineDone || !seg
      ? null
      : { line: seg.lineIndex, word: n.word < 0 || n.phase < 2 ? -1 : n.segments.slice(0, n.seg).reduce((sum, g) => sum + (g.lineIndex === seg.lineIndex ? g.words.length : 0), n.word) };
  let panel: ReactNode = null;
  const activityProps = { shown: n.items, open: n.phase >= 4, solved: instant, onResult, onComplete, onProgress };
  if (slide.quiz) panel = <QuizActivity quiz={slide.quiz} {...activityProps} />;
  else if (slide.sort) panel = <SortActivity sort={slide.sort} {...activityProps} />;
  else if (slide.order) panel = <OrderActivity order={slide.order} {...activityProps} />;
  else if (slide.bits) panel = <BitsActivity bits={slide.bits} hintsUsed={hintsUsed} {...activityProps} />;
  else if (slide.click) panel = <ClickActivity click={slide.click} {...activityProps} />;
  else if (slide.builder) panel = <BuilderActivity builder={slide.builder} {...activityProps} />;
  else if (slide.grid) panel = <GridActivity grid={slide.grid} {...activityProps} />;
  else if (slide.debug) panel = <DebugActivity debug={slide.debug} {...activityProps} />;
  else if (slide.routine) panel = <RoutineActivity routine={slide.routine} {...activityProps} onFigure={setFigureOverride} />;
  else if (slide.typing) panel = <TypingActivity typing={slide.typing} {...activityProps} />;
  else if (slide.files) panel = <FilesActivity files={slide.files} {...activityProps} />;
  else if (slide.canvas) panel = <CanvasActivity canvas={slide.canvas} {...activityProps} />;
  else if (slide.panel) panel = <ExplainPanel panel={slide.panel} reached={n.reached} all={n.lineDone} solved={instant} lit={litSteps(slide, result, fb)} onSolved={onComplete} onResult={onResult} />;
  else if (slide.offscreen)
    panel = (
      <OffscreenPanel
        title={slide.offscreen.title}
        steps={slide.offscreen.steps}
        stepAt={slide.offscreen.stepAt}
        stepTo={slide.offscreen.stepTo}
        // a guest is never pointed to the parents' area (founder, 26 Dec)
        note={slide.offscreen.accountNote && getActiveChild() ? `${slide.offscreen.parentNote} ${slide.offscreen.accountNote}` : slide.offscreen.parentNote}
        moreNotes={slide.offscreen.moreNotes}
        printCard={slide.offscreen.printCard ? printCardOf(lesson, slide.offscreen.printCard) : undefined}
        reached={n.reached}
        all={n.lineDone}
        read={panelRead}
        onReplay={off && off.panelFrom > 0 ? undefined : n.replay}
      />
    );
  else if (slide.lockedClosing) panel = <LockedClosingPanel unit={unit} title={slide.lockedClosing.title} line={slide.lockedClosing.line} currentLessonId={lesson.id} />;
  else if (slide.closing?.celebrate?.badge)
    panel = <BadgeCard celebrate={slide.closing.celebrate} printButton={<PrintBadgeButton unit={unit} text={slide.closing.summary} className={styles.badgePrint} />} />;
  else if (slide.closing?.celebrate) panel = <CelebrateCard celebrate={slide.closing.celebrate} />;
  else if (slide.closing?.mission)
    panel = (
      <div className={styles.nextCard}>
        <MissionCard {...slide.closing.mission} read={lineRead} />
      </div>
    );
  else if (slide.closing?.next) {
    const next = slide.closing.next;
    panel =
      next.from > 0 ? (
        <OldClosing next={next} read={lineRead}>
          <ClosingCard summary={slide.closing.summary} number={lesson.number} />
        </OldClosing>
      ) : (
        <NextCard next={next} read={lineRead} />
      );
  } else if (slide.closing) panel = <ClosingCard summary={slide.closing.summary} number={lesson.number} />;
  else if (slide.levelClosing) panel = <CertificatePreview unit={unit} />;
  else if (slide.unitClosing) panel = <UnitClosingCard unit={unit} summary={slide.unitClosing.summary} layout={slide.unitClosing.layout} />;
  const together = seg ? slide.columnCast?.[String(seg.lineIndex)] : undefined;

  const columnBox: Box = column.plate
    ? { left: 1280 - PLATE.right - PLATE.size, right: 1280 - PLATE.right, top: 720 - PLATE.bottom - PLATE.size, bottom: 720 - PLATE.bottom }
    : figureBox({ ...column, ...columnPlacement(column) });

  return shell(
    <>
      {background}
      {slide.unitClosing?.doorCard && <DoorCard box={slide.unitClosing.doorCard} text={slide.unitClosing.doorCard.text ?? null} />}
      <section
        className={slide.lockedClosing ? styles.lockedPanel : slide.levelClosing ? styles.certPanel : slide.unitClosing?.layout === 'tall' ? styles.closingPanelTall : isClosing && !slide.closing?.next && !slide.closing?.mission ? styles.closingPanel : styles.panel}
        data-visible={slide.levelClosing ? certShown || instant : (n.phase >= 3 && !panelWaits) || (isClosing && n.lineDone) || (Boolean(slide.closing?.next) && n.phase >= 2)}
        data-input-open={n.phase >= 4}
        data-stuck={stuck || undefined}
        onPointerDown={nudge}
        onKeyDown={nudge}
        aria-label={slide.name}
        style={{
          // the board's height is a minimum: a quiz with a longer question still shows all its options (4.5 s6 was cut off)
          ...((!isClosing || slide.closing?.next || slide.closing?.mission) && slide.panelHeight ? { minHeight: slide.panelHeight } : {}),
          ...(slide.panelTitleSize ? ({ '--panel-title-size': `${slide.panelTitleSize}px` } as CSSProperties) : {}),
        }}
      >
        <PropSizes.Provider value={slide.propSizes ?? {}}>{panel}</PropSizes.Provider>
      </section>
      {together?.map((c) => (
        <CharacterFigure key={c.asset} image={c} visible={ready} talking={columnTalking} style={{ right: c.right, bottom: c.bottom }} />
      ))}
      {result?.drawing && (
        // 1.3 s7 «البيت الذي رسمه الطفل يظهر في عمود الشخصية»
        <div className={styles.drawingCard} style={columnPlacement(column)} data-testid="drawing" aria-hidden="true">
          <LampGrid grid={result.drawing} dot={36} gap={10} pad={18} radius={26} glow={10} />
        </div>
      )}
      {COLUMN_TEMPLATES.has(slide.template) && !together && !result?.drawing && (
        <CharacterFigure
          key={column.asset}
          image={column}
          visible={ready && (n.phase >= 1 || instant)}
          talking={columnTalking}
          style={columnPlacement(column)}
          swapped={column.asset !== firstColumn.current}
        />
      )}
      {result && ownSuccess(slide, result) ? (
        <PlacedBubble
          key={`fb-${resultKey}`}
          mode="column"
          figures={[columnBox]}
          speaker={null}
          render={(ref, style, tail, size, fontSize) => (
            <>
              <Bubble
                ref={ref}
                speaker={result.line!.speaker}
                words={page.words}
                word={page.word}
                count={page.index + 1}
                total={page.total}
                onReplay={() => setResultKey((k) => k + 1)}
                style={style}
                tail={tail}
                visible
                size={size}
                fontSize={fontSize}
              />
              {/* the result is still announced, as with the feedback card */}
              <p className={styles.srOnly} role="status">
                {result.line!.text}
              </p>
            </>
          )}
        />
      ) : result?.tone === 'hint' ? (
        // T5: the hint card takes the bubble's place in the column, and is read aloud
        <div key={`hint-${resultKey}`} className={styles.hintCard} role="status">
          <div>
            <span aria-hidden="true">
              <BulbIcon />
            </span>
            <b>{result.title}</b>
          </div>
          <p>{result.line!.text}</p>
        </div>
      ) : result ? (
        <PlacedBubble
          key={`fb-${resultKey}`}
          mode="column"
          figures={[columnBox]}
          speaker={null}
          render={(ref, style, _tail, size) => (
            <div className={styles.columnTop} style={style}>
              <FeedbackCard
                ref={ref}
                tone={result.tone as 'ok' | 'retry' | 'ack'}
                title={result.title}
                words={page.words}
                word={result.line ? page.word : 0}
                announce={page.total > 1 ? result.line!.text : undefined}
                size={size}
              />
            </div>
          )}
        />
      ) : progressOn && pl ? (
        <PlacedBubble
          key="progress"
          mode="column"
          figures={[columnBox]}
          speaker={null}
          render={(ref, style, tail, size, fontSize) => (
            <Bubble
              ref={ref}
              speaker={pl.speaker}
              words={splitWords(pl.text)}
              word={pr.word}
              count={1}
              total={1}
              onReplay={() => setProgressKey((k) => k + 1)}
              style={style}
              tail={tail}
              visible
              size={size}
              fontSize={fontSize}
            />
          )}
        />
      ) : ideaSeg ? (
        <PlacedBubble
          key="idea"
          mode="column"
          figures={[columnBox]}
          speaker={null}
          board={slide.boardBubbles?.[ideaSeg.lineIndex] ?? null}
          onHeight={onColumnHeight}
          render={(ref, style, tail, size, fontSize) => (
            <Bubble
              ref={ref}
              speaker={ideaSeg.speaker}
              words={ideaSeg.words}
              word={ideaSeg.words.length}
              count={bubbleSegs.indexOf(ideaSeg) + 1}
              total={bubbleSegs.length}
              onReplay={n.replay}
              style={style}
              tail={tail}
              visible={bubbleVisible}
              size={size}
              fontSize={fontSize}
            />
          )}
        />
      ) : (
        seg &&
        !inPanel && (
          <PlacedBubble
            key={n.seg}
            mode="column"
            figures={[columnBox]}
            speaker={null}
            board={slide.boardBubbles?.[seg.lineIndex] ?? null}
            onHeight={onColumnHeight}
            render={(ref, style, tail, size, fontSize) => (
              <Bubble
                ref={ref}
                speaker={speaker}
                tight={tightSeg === n.seg}
                words={seg.words}
                word={n.word}
                count={bubbleSegs.indexOf(seg) + 1}
                total={bubbleSegs.length}
                onReplay={n.replay}
                style={style}
                tail={tail}
                visible={bubbleVisible}
                size={size}
                fontSize={fontSize}
              />
            )}
          />
        )
      )}
      {hints && !instant && result?.tone !== 'ok' && (
        <button type="button" className={styles.hintButton} aria-disabled={!inputOpen || hintsUsed >= hints.lines.length || undefined} onClick={() => inputOpen && askHint()}>
          <BulbIcon />
          {hints.button}
          <small>{(hints.left ?? '').replace('{n}', toArabicDigits(hints.lines.length - hintsUsed))}</small>
        </button>
      )}
      {(slide.sort?.solo ?? slide.bits?.solo) && <span className={styles.soloNote}>{(slide.sort?.solo ?? slide.bits?.solo)!.note}</span>}
      {burst && <ConfettiBurst key={burst.k} x={burst.x} y={burst.y} />}
      {rain && <ConfettiRain />}
    </>,
  );
}

/* ---------- bubble placement (measured, so long sentences never cover a head) ---------- */

const SCENE_TOP = 96;
const COLUMN_TOP = 110;
// Text never goes below the boards' sizes: scene 26 → 24 px, column 24 → 22 px (board L11-03).
// Narrower bubbles stay clear of a neighbour; wider ones are shorter. Tried in this order.
const SCENE_OPTIONS = [
  { width: 460, size: 0 },
  { width: 400, size: 0 },
  { width: 540, size: 0 },
  { width: 360, size: 0 },
  { width: 620, size: 0 },
  { width: 400, size: 1 },
  { width: 620, size: 1 },
];
const COLUMN_OPTIONS = [
  { width: 356, size: 0 },
  { width: 356, size: 1 },
];

/** Every column bubble on the boards: top 110, right 24, width 356, text 22 px, tail at right 160. */
const COLUMN_BOARD: BoardBubble = { board: '', top: 110, right: 24, width: 356, fontSize: 22, tailRight: 160 };

/** Tip of the boards' tail (40 px wide, tip 14 px from its left), from the bubble's left edge. */
const tailTip = (b: BoardBubble) => (b.tailRight === null ? null : b.width - b.tailRight - 26);

function PlacedBubble({
  mode,
  figures,
  speaker,
  board = null,
  onHeight,
  render,
}: {
  mode: 'scene' | 'column';
  figures: Box[];
  speaker: Box | null;
  /** The box the design board draws for this line: used exactly as drawn. */
  board?: BoardBubble | null;
  /** Column only: the bubble body's height once laid out (Sawi's plate for long lines). */
  onHeight?: (height: number) => void;
  render: (
    ref: (el: HTMLDivElement | null) => void,
    style: CSSProperties,
    tail: number | null,
    size: number,
    fontSize: number | null,
  ) => ReactNode;
}) {
  if (mode === 'column') {
    const b = board ? { ...COLUMN_BOARD, fontSize: board.fontSize ?? COLUMN_BOARD.fontSize } : COLUMN_BOARD;
    return <ColumnBubble onHeight={onHeight} render={(ref) => render(ref, { top: b.top, right: b.right, width: b.width }, tailTip(b), 0, b.fontSize)} />;
  }
  if (board) return <BoardBubbleBox board={board} figures={figures} speaker={speaker} render={render} />;
  return <FittedBubble mode={mode} figures={figures} speaker={speaker} render={render} />;
}

/** A column bubble in its fixed place; reports its body height (the text decides it). */
function ColumnBubble({ onHeight, render }: { onHeight?: (height: number) => void; render: (ref: (el: HTMLDivElement | null) => void) => ReactNode }) {
  const el = useRef<HTMLDivElement | null>(null);
  useLayoutEffect(() => {
    if (el.current && onHeight) onHeight(el.current.offsetHeight);
  });
  return <>{render((n) => (el.current = n))}</>;
}

/**
 * The box a board draws for a line, kept when the doc's text fits it. When the full doc line makes it
 * too tall for the heads below (or it touches a card), the measured placement takes over.
 */
function BoardBubbleBox({
  board,
  figures,
  speaker,
  render,
}: {
  board: BoardBubble;
  figures: Box[];
  speaker: Box | null;
  render: Parameters<typeof FittedBubble>[0]['render'];
}) {
  const [failed, setFailed] = useState<BoardBubble | null>(null);
  const el = useRef<HTMLDivElement | null>(null);
  useLayoutEffect(() => {
    const node = el.current;
    if (!node || failed === board) return;
    const left = 1280 - board.right - board.width;
    const box = { left, right: left + board.width, top: board.top, bottom: board.top + node.offsetHeight };
    if (bubbleProblems(box, figures, obstacleBoxes(node)).length) setFailed(board);
  });
  if (failed === board) return <FittedBubble mode="scene" figures={figures} speaker={speaker} render={render} />;
  return <>{render((n) => (el.current = n), { top: board.top, right: board.right, width: board.width }, tailTip(board), 0, board.fontSize)}</>;
}

function FittedBubble({
  mode,
  figures,
  speaker,
  render,
}: {
  mode: 'scene' | 'column';
  figures: Box[];
  speaker: Box | null;
  render: (
    ref: (el: HTMLDivElement | null) => void,
    style: CSSProperties,
    tail: number | null,
    size: number,
    fontSize: number | null,
  ) => ReactNode;
}) {
  const options = mode === 'scene' ? SCENE_OPTIONS : COLUMN_OPTIONS;
  const [attempt, setAttempt] = useState(0);
  const [placed, setPlaced] = useState<{ left: number; tail: number | null; leanRight?: boolean; shifts?: number[] } | null>(null);
  const el = useRef<HTMLDivElement | null>(null);
  // Scene: three rounds over the widths. 1: above the speaker; 2: aside of a card that takes their
  // sky; 3: above the speaker while the scene card steps sideways (engine/bubble-layout cardShift).
  const round = mode === 'scene' ? Math.floor(attempt / options.length) : 0;
  const aside = round === 1;
  const opt = options[Math.min(attempt - round * options.length, options.length - 1)]!;
  const rounds = mode === 'scene' ? 3 * options.length : options.length;
  const top = mode === 'scene' ? SCENE_TOP : COLUMN_TOP;

  useLayoutEffect(() => {
    const node = el.current;
    if (!node) return;
    const height = node.offsetHeight; // the body; bubbleProblems accounts for the hanging button
    const obstacles = mode === 'scene' ? obstacleBoxes(node) : [];
    // In the column the bubble has a fixed place (x 900–1256); only its text size can change.
    const columnLeft = 1280 - 24 - opt.width;
    const cards = mode === 'scene' ? sceneCards(node) : [];
    const fixed = mode === 'scene' ? obstacleBoxes(node, true) : [];
    const stepAside = (): BubblePlacement & { shifts?: number[] } | null => {
      const q = placeBubble({ width: opt.width, height, top, figures, obstacles: fixed, speaker });
      if (!q) return null;
      const body = { left: q.left, right: q.left + opt.width, top, bottom: top + height };
      const shifts = cards.map((c) => cardShift(c.box, body, figures));
      return shifts.every((x) => x !== null) ? { ...q, shifts: shifts as number[] } : null;
    };
    const p =
      mode === 'scene'
        ? round === 2
          ? stepAside()
          : placeBubble({ width: opt.width, height, top, figures, obstacles, speaker, aside })
        : bubbleProblems({ left: columnLeft, right: columnLeft + opt.width, top, bottom: top + height }, figures, []).length === 0
          ? { left: columnLeft, tail: 178 }
          : null;
    const next =
      p ??
      (attempt < rounds - 1
        ? null
        : (placeBubble({ width: opt.width, height: 0, top, figures: [], obstacles: [], speaker }) ?? { left: 24, tail: null }));
    if (!next) {
      setAttempt((a) => a + 1);
      return;
    }
    // Object.is: a NaN position must never count as "changed" on every render (that loops forever).
    if (!Number.isFinite(next.left)) return;
    setPlaced((prev) =>
      prev && Object.is(prev.left, next.left) && Object.is(prev.tail, next.tail) && prev.leanRight === next.leanRight && String(prev.shifts) === String((next as { shifts?: number[] }).shifts)
        ? prev
        : next,
    );
  });

  // Cards that step aside for this line (round 3) move back when the bubble leaves.
  const shiftKey = String(placed?.shifts ?? '');
  useLayoutEffect(() => {
    const node = el.current;
    const shifts = placed?.shifts;
    if (!node || !shifts?.some((x) => x)) return;
    const moved = sceneCards(node).map((c, i) => {
      // margins move the layout box (left-placed cards use the first, right-placed the second)
      c.el.style.marginLeft = `${shifts[i] ?? 0}px`;
      c.el.style.marginRight = `${-(shifts[i] ?? 0)}px`;
      return c.el;
    });
    return () =>
      moved.forEach((m) => {
        m.style.marginLeft = '';
        m.style.marginRight = '';
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shiftKey]);

  const style: CSSProperties =
    mode === 'column'
      ? { top, right: 24, width: opt.width }
      : {
          top,
          left: placed?.left ?? 1280 - 24 - opt.width,
          width: opt.width,
          visibility: placed ? undefined : 'hidden',
          // bubble moved aside of a card: the tail leans toward the speaker
          ...(placed?.leanRight ? ({ '--tail-flip': -1 } as CSSProperties) : {}),
        };
  return <>{render((n) => (el.current = n), style, mode === 'scene' ? (placed?.tail ?? null) : 178, opt.size, null)}</>;
}

/** Box of a block in stage px, at its own place (a card stepping aside is measured where it belongs). */
function stageBox(o: Element, stage: Element): Box {
  const el = o as HTMLElement;
  if (el.dataset.sceneCard !== undefined) {
    // Scene cards: from their own placement (stage px), so a step aside or its transition never
    // feeds back into the layout.
    const w = el.offsetWidth;
    const h = el.offsetHeight;
    const left = el.style.left ? parseFloat(el.style.left) : 1280 - parseFloat(el.style.right || '0') - w;
    const top = el.style.top ? parseFloat(el.style.top) : 720 - parseFloat(el.style.bottom || '0') - h;
    return { left, right: left + w, top, bottom: top + h };
  }
  const s = stage.getBoundingClientRect();
  const k = s.width / 1280;
  const r = o.getBoundingClientRect();
  return { left: (r.left - s.left) / k, right: (r.right - s.left) / k, top: (r.top - s.top) / k, bottom: (r.bottom - s.top) / k };
}

/** Other blocks in the scene (scene cards, reflection card) in stage px; `fixedOnly`: not the scene cards. */
function obstacleBoxes(node: HTMLElement, fixedOnly = false): Box[] {
  const stage = node.closest('[data-testid="stage"]');
  const slide = node.closest(`.${styles.slide}`);
  if (!stage || !slide) return [];
  return [...slide.querySelectorAll(fixedOnly ? '[data-obstacle]:not([data-scene-card])' : '[data-obstacle]')].map((o) => stageBox(o, stage));
}

function sceneCards(node: HTMLElement): { el: HTMLElement; box: Box }[] {
  const stage = node.closest('[data-testid="stage"]');
  const slide = node.closest(`.${styles.slide}`);
  if (!stage || !slide) return [];
  return [...slide.querySelectorAll<HTMLElement>('[data-scene-card]')].map((el) => ({ el, box: stageBox(el, stage) }));
}

/**
 * Longest bubble (in words) that still keeps 30 px clear of the head below it, at the boards' type
 * sizes: a full-body child or Noor in the column leaves room for two lines, Sawi (shorter) for
 * three, a plate portrait for four; scene bubbles are wider. tests/e2e/layout.spec.ts checks it.
 */
/* ---------- poses ---------- */

function who(asset: string): string {
  return asset.split('_')[0]!;
}

function unionBox(boxes: Box[]): Box {
  return {
    left: Math.min(...boxes.map((b) => b.left)),
    right: Math.max(...boxes.map((b) => b.right)),
    top: Math.min(...boxes.map((b) => b.top)),
    bottom: Math.max(...boxes.map((b) => b.bottom)),
  };
}

/** Cast and column pose at the current sentence: base poses plus every mood change up to here. */
function poseAt(slide: Slide, line: number, sentence: number): { cast: CharacterImage[]; column: CharacterImage | null } {
  const cast = new Map((slide.cast ?? []).map((c) => [who(c.asset), c]));
  let column: CharacterImage | null = null;
  const keys = Object.keys(slide.moods ?? {})
    .map((k) => ({ k, l: Number(k.split('.')[0]), s: Number(k.split('.')[1] ?? 0) }))
    .sort((a, b) => a.l - b.l || a.s - b.s);
  for (const { k, l, s } of keys) {
    if (l > line || (l === line && s > sentence)) break;
    for (const [w, img] of Object.entries(slide.moods![k]!)) {
      if (w === 'column') column = img;
      else cast.set(w, img);
    }
  }
  return { cast: [...cast.values()], column };
}

/**
 * Board L24-06: when an activity's success line is said by the character standing in the column
 * (not Sawi), that character celebrates and says it in a speech bubble instead of Sawi's card.
 */
/**
 * The bubble page of a result line that holds word `word` (a «‖» in the scripts starts a new page):
 * the page's words, the word inside the page, and «n من m».
 */
function linePage(line: Line | null, word: number): { words: string[]; word: number; index: number; total: number } {
  const all = line ? splitWords(line.text) : [];
  const starts = [0, ...(line?.pages ?? [])];
  let index = 0;
  starts.forEach((s, i) => {
    if (word >= s) index = i;
  });
  const from = starts[index]!;
  const to = starts[index + 1] ?? all.length;
  return { words: all.slice(from, to), word: word < 0 ? word : word - from, index, total: starts.length };
}

function ownSuccess(slide: Slide, result: ActivityResult | null): boolean {
  if (result?.tone === 'ok' && result.talk && result.line) return true;
  const who = result?.tone === 'ok' ? result.line?.speaker : undefined;
  return Boolean(slide.activity && slide.template !== 'question' && who && who !== 'sawi' && slide.column?.asset.startsWith(`${who}_`));
}

function columnCharacter(slide: Slide, moodColumn: CharacterImage | null, result: ActivityResult | null): CharacterImage {
  if (slide.activity) {
    // T5: with a hint on screen Sawi thinks in the round plate
    const thinking = slide.sort?.hints?.figure ?? slide.bits?.hints?.figure;
    if (result?.tone === 'hint' && thinking) return { ...figure(thinking), plate: true, height: PLATE.size - 22 };
    // 1.3 s3: after the first tap Sawi keeps explaining, in the same pose
    if (result?.tone === 'ok' && result.talk) return result.figure ? figure(result.figure) : (slide.okFigure ?? moodColumn ?? slide.column ?? EXPRESSIONS.rest());
    if (ownSuccess(slide, result)) return figure(`${result!.line!.speaker}_celebrate`);
    if (result?.tone === 'ok') return slide.okFigure ?? EXPRESSIONS.ok();
    if (result?.tone === 'retry') return EXPRESSIONS.retry();
    if (slide.template === 'question') return EXPRESSIONS.rest();
  }
  return moodColumn ?? slide.column ?? EXPRESSIONS.rest();
}

