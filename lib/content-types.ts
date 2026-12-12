/** Content types for levels and units (CLAUDE.md §7). Lessons arrive in step 2. */

export interface ImageRef {
  src: string;
  /** Arabic alt text. Required for every image. */
  alt: string;
}

/** A point in the 1280×720 stage design space (physical px from the top-left of the board). */
export interface StagePoint {
  x: number;
  y: number;
}

export interface LessonRef {
  id: string; // e.g. "L1-U1-1.1"
  number: string; // e.g. "1.1"
  title: string;
}

export interface Unit {
  id: string; // e.g. "L1-U1"
  level: number;
  unit: number;
  title: string;
  place: string;
  /** Text on the wooden signpost of the level map (with light tashkeel). */
  sign: string;
  badge: {
    id: string;
    name: string;
    image: ImageRef;
    /** Printable badge sheet (activities.md §3): the unit's colour and its tint. */
    color: string;
    tint: string;
    /** The sheet's sentence when the unit has no unit-closing summary (Unit 4, founder approved 4 Dec 2026). */
    text?: string;
  };
  lessons: LessonRef[];
}

/**
 * Where Sawi stands when this station is current. Default: right of the station, above the road
 * (as on board Map-L1). Physical sides, because stage coordinates are physical.
 */
export interface GuidePlacement {
  side?: 'left' | 'right';
  below?: boolean;
}

export interface LevelMapLayout {
  board: string;
  background: ImageRef & { blurPx: number };
  signs: (StagePoint & { unit: string })[];
  badges: (StagePoint & { unit: string })[];
  /** Station centres, in path order. */
  stations: (StagePoint & { lesson: string; guide?: GuidePlacement })[];
  /** Sawi's line by the current station: before any lesson is done, and after (founder decision, 4 Dec 2026). */
  guide: { image: ImageRef; bubbleStart: string; bubbleContinue: string };
}

export interface Level {
  id: string; // e.g. "L1"
  level: number;
  title: string;
  units: string[];
  map: LevelMapLayout;
}
