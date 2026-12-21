/**
 * Offline play (build step 4). A unit is «downloaded» when its lesson pages, scripts, art and audio are in the
 * Cache API under `tasawy-offline-v1`, which the service worker (public/sw.js) reads when the network is gone.
 * The only thing remembered about it is a list of unit ids in this browser (strictly necessary storage).
 * Nothing is sent anywhere: files are fetched from our own origin and kept on the device.
 */
import { useEffect, useState } from 'react';

const CACHE = 'tasawy-offline-v1';
const KEY = 'tasawy.offline.units';
const EVENT = 'tasawy:offline-units';

export interface UnitFiles {
  pages: string[];
  assets: string[];
  audio: string[];
}
interface OfflineManifest {
  shell: string[];
  shellAssets: string[];
  units: Record<string, UnitFiles>;
}

let manifestPromise: Promise<OfflineManifest> | null = null;
function loadManifest(): Promise<OfflineManifest> {
  manifestPromise ??= fetch('/offline/manifest.json', { cache: 'no-cache' }).then((r) => {
    if (!r.ok) throw new Error('no offline manifest');
    return r.json() as Promise<OfflineManifest>;
  });
  manifestPromise.catch(() => (manifestPromise = null));
  return manifestPromise;
}

export function offlineSupported(): boolean {
  return typeof window !== 'undefined' && 'caches' in window && 'serviceWorker' in navigator;
}

export function downloadedUnits(): string[] {
  try {
    const raw = window.localStorage.getItem(KEY);
    const list = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(list) ? list.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function saveDownloaded(units: string[]): void {
  try {
    window.localStorage.setItem(KEY, JSON.stringify([...new Set(units)]));
  } catch {
    /* storage blocked: the unit still works offline, the dialog just forgets it */
  }
  window.dispatchEvent(new Event(EVENT));
}

export function isUnitDownloaded(unitId: string): boolean {
  return downloadedUnits().includes(unitId);
}

/** Runs `worker` over `items`, a few at a time. */
async function pool<T>(items: T[], size: number, worker: (item: T) => Promise<void>): Promise<void> {
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(size, items.length) }, async () => {
      while (next < items.length) await worker(items[next++]!);
    }),
  );
}

async function put(cache: Cache, url: string, optional: boolean): Promise<void> {
  if (await cache.match(url)) return;
  const res = await fetch(url);
  if (res.ok) await cache.put(url, res);
  else if (!optional) throw new Error(`${url}: ${res.status}`);
}

/**
 * Keeps a whole unit on the device: every lesson page, the scripts and styles those pages use, the art, and the
 * audio files that exist (a file that is not recorded yet is skipped and picked up later by `topUpAudio`).
 * `onProgress` gets 0…1 for a bar; no sizes or percentages are shown. Resolves true when everything is stored.
 */
export async function downloadUnit(unitId: string, onProgress?: (fraction: number) => void): Promise<boolean> {
  if (!offlineSupported()) return false;
  try {
    const manifest = await loadManifest();
    const unit = manifest.units[unitId];
    if (!unit) return false;
    const cache = await caches.open(CACHE);
    const chunks = new Set<string>();
    // 1. the lesson pages, and the hashed files they use
    for (const page of unit.pages) {
      const res = await fetch(page, { cache: 'reload' });
      if (!res.ok) throw new Error(`${page}: ${res.status}`);
      const html = await res.clone().text();
      await cache.put(page, res);
      for (const f of html.match(/\/_next\/static\/[^"'\\\s)<>]+/g) ?? []) chunks.add(f);
    }
    // 2. the rest, a few at a time
    const jobs = [
      ...[...chunks].map((u) => ({ u, optional: false })),
      ...unit.assets.map((u) => ({ u, optional: false })),
      ...unit.audio.map((u) => ({ u, optional: true })),
    ];
    let done = 0;
    await pool(jobs, 6, async (job) => {
      try {
        await put(cache, job.u, job.optional);
      } catch (e) {
        if (!job.optional) throw e;
      }
      onProgress?.(++done / jobs.length);
    });
    saveDownloaded([...downloadedUnits(), unitId]);
    return true;
  } catch {
    return false;
  }
}

/** When online, fetches the audio of downloaded units that is on the server but not yet on the device. */
export async function topUpAudio(): Promise<void> {
  if (!offlineSupported() || !navigator.onLine) return;
  const units = downloadedUnits();
  if (!units.length) return;
  try {
    const manifest = await loadManifest();
    const cache = await caches.open(CACHE);
    const missing: string[] = [];
    for (const id of units) for (const u of manifest.units[id]?.audio ?? []) if (!(await cache.match(u))) missing.push(u);
    await pool(missing, 4, (u) => put(cache, u, true).catch(() => undefined));
  } catch {
    /* try again next time */
  }
}

/** True while the browser says it is online. */
export function useOnline(): boolean {
  const [online, setOnline] = useState(true);
  useEffect(() => {
    const update = () => setOnline(navigator.onLine);
    update();
    window.addEventListener('online', update);
    window.addEventListener('offline', update);
    return () => {
      window.removeEventListener('online', update);
      window.removeEventListener('offline', update);
    };
  }, []);
  return online;
}

/** The ids of the units kept on this device (updates when a download finishes). */
export function useDownloadedUnits(): string[] {
  const [units, setUnits] = useState<string[]>([]);
  useEffect(() => {
    const update = () => setUnits(downloadedUnits());
    update();
    window.addEventListener(EVENT, update);
    window.addEventListener('storage', update);
    return () => {
      window.removeEventListener(EVENT, update);
      window.removeEventListener('storage', update);
    };
  }, []);
  return units;
}
