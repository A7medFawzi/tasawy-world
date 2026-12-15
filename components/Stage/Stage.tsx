'use client';

import { createContext, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import styles from './Stage.module.css';
import { RotateHint } from './RotateHint';

export const STAGE_WIDTH = 1280;
export const STAGE_HEIGHT = 720;

/** The stage's current scale (CSS px per design px), for parts that adapt to the screen size. */
export const StageScale = createContext(1);

/** Largest scale at which the 1280×720 stage fits inside the given box. */
export function fitScale(width: number, height: number): number {
  if (width <= 0 || height <= 0) return 0;
  return Math.min(width / STAGE_WIDTH, height / STAGE_HEIGHT);
}

interface StageProps {
  /** Accessible name of the stage region. */
  label: string;
  children: ReactNode;
}

/**
 * Fixed 1280×720 design space, scaled with `transform: scale()` to fit the viewport,
 * centred and letterboxed with the cream background (build plan, step 1).
 * Everything inside is laid out in design pixels, exactly as on the boards.
 */
export function Stage({ label, children }: StageProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useLayoutEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const update = () => setScale(fitScale(frame.clientWidth, frame.clientHeight));
    update();
    const observer = new ResizeObserver(update);
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  return (
    <>
    <RotateHint />
    <div ref={frameRef} className={styles.frame}>
      <div
        className={styles.box}
        style={{ width: STAGE_WIDTH * scale, height: STAGE_HEIGHT * scale, visibility: scale ? 'visible' : 'hidden' }}
      >
        <section
          aria-label={label}
          className={styles.stage}
          data-testid="stage"
          style={{ width: STAGE_WIDTH, height: STAGE_HEIGHT, transform: `scale(${scale})` }}
        >
          <StageScale.Provider value={scale || 1}>{children}</StageScale.Provider>
        </section>
      </div>
    </div>
    </>
  );
}
