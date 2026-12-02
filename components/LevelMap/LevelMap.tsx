import type { CSSProperties } from 'react';
import type { Level } from '@/lib/content-types';
import type { LevelMapView, StationView } from '@/engine/level-map';
import { STAGE_WIDTH } from '@/components/Stage/Stage';
import { lessonNumber, toArabicDigits } from '@/lib/arabic';
import { LockIcon, ShieldIcon, StarIcon } from '@/components/icons';
import styles from './LevelMap.module.css';

const STATION_SIZE: Record<StationView['state'], number> = { done: 46, current: 60, locked: 42 };
const STATE_LABEL: Record<StationView['state'], string> = {
  done: 'مكتمل',
  current: 'الدرس الحالي',
  locked: 'مقفل',
};

// Sawi stands beside the current station (offsets measured on board Map-L1).
const GUIDE = { height: 100, width: 54, dx: 38, dy: -121, shadowDx: 44, shadowDy: -27, bubbleDx: 104, bubbleDy: -117 };
// Past this x the bubble would leave the stage, so Sawi stands on the other side.
const GUIDE_FLIP_X = 1000;

interface LevelMapProps {
  level: Level;
  view: LevelMapView;
  onOpenLesson?: (lessonId: string) => void;
  onOpenParents?: () => void;
}

/** The level path (board Map-L1): background, unit signs, badges, stations and Sawi. */
export function LevelMap({ level, view, onOpenLesson, onOpenParents }: LevelMapProps) {
  const { map } = level;
  const unitNumber = (unitId: string) => view.units.findIndex((u) => u.unit.id === unitId) + 1;
  const unitById = new Map(view.units.map((u) => [u.unit.id, u]));

  return (
    <div className={styles.map}>
      <img
        className={styles.background}
        src={map.background.src}
        alt={map.background.alt}
        style={{ filter: `blur(${map.background.blurPx}px)` }}
        width={1280}
        height={720}
        fetchPriority="high"
      />
      <div className={styles.veil} aria-hidden="true" />

      {map.signs.map((sign) => {
        const unit = unitById.get(sign.unit)!.unit;
        return (
          <div key={sign.unit} className={styles.sign} style={at(sign.x, sign.y)}>
            <span className={styles.peg} data-side="start" aria-hidden="true" />
            <span className={styles.peg} data-side="end" aria-hidden="true" />
            <span className="visually-hidden">{`الوحدة ${toArabicDigits(unitNumber(sign.unit))}: `}</span>
            {unit.sign}
          </div>
        );
      })}

      {map.badges.map((badge) => {
        const unitView = unitById.get(badge.unit)!;
        const n = toArabicDigits(unitNumber(badge.unit));
        return (
          <div
            key={badge.unit}
            role="img"
            aria-label={unitView.complete ? `شارة الوحدة ${n}، حصلت عليها` : `شارة الوحدة ${n}`}
            className={styles.badge}
            style={at(badge.x, badge.y)}
          >
            <ShieldIcon earned={unitView.complete} />
          </div>
        );
      })}

      <ol className={styles.stations} aria-label="دروس المستوى">
        {view.stations.map((station) => (
          <li key={station.lessonId}>
            <Station station={station} onOpen={onOpenLesson} />
          </li>
        ))}
      </ol>

      {view.current && <Guide station={view.current} image={map.guide.image} bubble={map.guide.bubble} />}

      <div className={styles.levelPill}>
        <span className={styles.avatar} aria-hidden="true">
          {/* Temporary until the avatar art is wired to the child profile (founder note on Map-L1). */}
          <img src="/art/characters/sawi_avatar.webp" alt="" width={42} height={42} />
        </span>
        <h1 className={styles.levelTitle}>{level.title}</h1>
        <span className={styles.divider} aria-hidden="true" />
        <span className={styles.stars}>
          <StarIcon size={22} fill="var(--tasawi-gold)" stroke="var(--map-gold-shadow)" />
          <span className="visually-hidden">النجوم: </span>
          <b>{`${toArabicDigits(view.completedCount)} من ${toArabicDigits(view.total)}`}</b>
        </span>
      </div>

      <button type="button" className={styles.parentsButton} onClick={onOpenParents}>
        <LockIcon /> ركن الأهل
      </button>
    </div>
  );
}

function Station({ station, onOpen }: { station: StationView; onOpen?: (lessonId: string) => void }) {
  const size = STATION_SIZE[station.state];
  const locked = station.state === 'locked';
  return (
    <button
      type="button"
      className={styles.station}
      data-state={station.state}
      aria-label={`الدرس ${lessonNumber(station.lessonNumber)}، ${STATE_LABEL[station.state]}`}
      aria-disabled={locked || undefined}
      aria-current={station.state === 'current' ? 'step' : undefined}
      style={{ ...at(station.x - size / 2, station.y - size / 2), width: size, height: size }}
      onClick={locked ? undefined : () => onOpen?.(station.lessonId)}
    >
      {station.state === 'done' && <StarIcon size={24} />}
      {station.state === 'current' && <span className={styles.stationNumber}>{toArabicDigits(station.index)}</span>}
      {station.state === 'locked' && <LockIcon />}
    </button>
  );
}

function Guide({ station, image, bubble }: { station: StationView; image: { src: string; alt: string }; bubble: string }) {
  const flip = station.x > GUIDE_FLIP_X;
  const top = station.y + GUIDE.dy;
  const sawiLeft = flip ? station.x - GUIDE.dx - GUIDE.width : station.x + GUIDE.dx;
  const shadowLeft = flip ? station.x - GUIDE.shadowDx - 42 : station.x + GUIDE.shadowDx;
  const bubbleStyle: CSSProperties = flip
    ? { right: STAGE_WIDTH - (station.x - GUIDE.bubbleDx), top: station.y + GUIDE.bubbleDy }
    : { left: station.x + GUIDE.bubbleDx, top: station.y + GUIDE.bubbleDy };

  return (
    <div className={styles.guide} data-flip={flip || undefined}>
      <div className={styles.guideShadow} style={at(shadowLeft, station.y + GUIDE.shadowDy)} aria-hidden="true" />
      <img
        className={styles.guideImage}
        src={image.src}
        alt={image.alt}
        style={{ ...at(sawiLeft, top), height: GUIDE.height }}
        height={GUIDE.height}
      />
      <p className={styles.bubble} style={bubbleStyle}>
        {bubble}
        <span className={styles.bubbleTail} aria-hidden="true" />
      </p>
    </div>
  );
}

/** Absolute position in stage design pixels (see Stage.module.css on why these are physical). */
function at(x: number, y: number): CSSProperties {
  return { left: x, top: y };
}
