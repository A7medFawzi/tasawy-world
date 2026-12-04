import map from '@/content/characters/map.json';

interface Entry {
  src: string;
  missing?: boolean;
  standIn?: string;
}

const assets = map.assets as Record<string, Entry>;

/** File for a character asset key. Poses the founder has not delivered yet use a stand-in. */
export function characterSrc(asset: string): string {
  return assets[asset]?.src ?? `/art/characters/${asset}.webp`;
}

export function isStandIn(asset: string): boolean {
  return Boolean(assets[asset]?.missing);
}

export function propSrc(key: string): string {
  return `/art/props/${key}.webp`;
}
