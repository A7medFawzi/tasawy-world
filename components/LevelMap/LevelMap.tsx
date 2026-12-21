import type { CSSProperties } from 'react';
import type { Level } from '@/lib/content-types';
import type { LevelMapView, StationView } from '@/engine/level-map';
import { STAGE_WIDTH } from '@/components/Stage/Stage';
import { lessonNumber, toArabicDigits } from '@/lib/arabic';
import { LockIcon, ShieldIcon, StarIcon } from '@/components/icons';
import { OfflinePill } from '@/components/Offline/OfflineDialog';
import styles from './LevelMap.module.css';

const STATION_SIZE: Record<StationView['state'], number> = { done: 46, current: 60, locked: 42 };
const STATE_LABEL: Record<StationView['state'], string> = {
  done: 'مكتمل',
  current: 'الدرس الحالي',
  locked: 'مقفل',
};

// Sawi stands beside the current station (offsets measured on board Map-L1).
// Each station chooses its side and whether Sawi stands above or below the road
// (content/levels/*.json, `guide`), so he never covers the top bar, a sign or another station.
const GUIDE = { height: 100, width: 54, shadowWidth: 42, dx: 38, dyAbove: -121, dyBelow: 28, shadowDy: 94, bubbleDx: 104, bubbleDy: 4 };

interface LevelMapProps {
  level: Level;
  view: LevelMapView;
  onOpenLesson?: (lessonId: string) => void;
  onOpenParents?: () => void;
  /** «العب بدون إنترنت» (board Off-1): opens the download dialog. */
  onOpenOffline?: () => void;
  /** Lessons that exist as content; others cannot open yet (units 2 and 4 arrive in step 3). */
  isAvailable?: (lessonId: string) => boolean;
}

/** The level path (board Map-L1): background, unit signs, badges, stations and Sawi. */
export function LevelMap({ level, view, onOpenLesson, onOpenParents, onOpenOffline, isAvailable = () => true }: LevelMapProps) {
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
          <div key={sign.unit} className={styles.sign} style={at(sign.x, sign.y)} data-testid="map-sign">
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
            <Station station={station} onOpen={onOpenLesson} available={isAvailable(station.lessonId)} />
          </li>
        ))}
      </ol>

      {view.current && (
        <Guide
          station={view.current}
          image={map.guide.image}
          bubble={view.completedCount === 0 ? map.guide.bubbleStart : map.guide.bubbleContinue}
        />
      )}

      <div className={styles.levelPill} data-testid="level-pill">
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
      {onOpenOffline && <OfflinePill className={styles.offlineButton} onClick={onOpenOffline} />}
    </div>
  );
}

function Station({ station, onOpen, available }: { station: StationView; onOpen?: (lessonId: string) => void; available: boolean }) {
  const size = STATION_SIZE[station.state];
  const locked = station.state === 'locked' || !available;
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
  const left = station.guide.side === 'left';
  const top = station.y + (station.guide.below ? GUIDE.dyBelow : GUIDE.dyAbove);
  const sawiLeft = left ? station.x - GUIDE.dx - GUIDE.width : station.x + GUIDE.dx;
  const shadowLeft = sawiLeft + (GUIDE.width - GUIDE.shadowWidth) / 2;
  const bubbleStyle: CSSProperties = left
    ? { right: STAGE_WIDTH - (station.x - GUIDE.bubbleDx), top: top + GUIDE.bubbleDy }
    : { left: station.x + GUIDE.bubbleDx, top: top + GUIDE.bubbleDy };

  return (
    <div className={styles.guide} data-side={station.guide.side} data-testid="guide">
      <div className={styles.guideShadow} style={at(shadowLeft, top + GUIDE.shadowDy)} aria-hidden="true" />
      <img
        className={styles.guideImage}
        src={image.src}
        alt={image.alt}
        style={{ ...at(sawiLeft, top), height: GUIDE.height }}
        height={GUIDE.height}
        data-testid="guide-image"
      />
      <p className={styles.bubble} style={bubbleStyle} data-testid="guide-bubble">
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
