/* عالم تساوي: service worker, written by hand (no library, no network calls outside this origin).
 *
 * Two caches:
 *  - tasawy-offline-v1: the app shell (map, «لا يوجد إنترنت» page, parents' pages) and every unit the child
 *    downloaded for offline play. The page writes the unit files here (lib/offline.ts); the worker only reads them.
 *  - tasawy-runtime-v1: static files seen while playing online (fonts, art, hashed JS/CSS), so a visited screen
 *    loads fast.
 * Lesson pages are NOT cached just by being visited: a lesson works offline only when its unit was downloaded;
 * otherwise the calm /offline page is shown. Audio is never stored by this worker; the download stores it, and
 * a missing file (not recorded yet) is simply asked from the network.
 * Nothing here sends or stores anything about the child.
 */
const OFFLINE = 'tasawy-offline-v1';
const RUNTIME = 'tasawy-runtime-v1';
const KEEP = [OFFLINE, RUNTIME];
const SHELL = ['/offline', '/', '/map/1', '/parents', '/parents/account'];
const NAV_WAIT_MS = 3500;

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(precacheShell().catch(() => undefined));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) if (!KEEP.includes(key)) await caches.delete(key);
      await self.clients.claim();
    })(),
  );
});

/** Fetches a page, stores it, and stores the hashed script/style files its HTML points at. */
async function cachePage(cache, url) {
  const res = await fetch(url, { cache: 'reload' });
  if (!res.ok) return;
  const html = await res.clone().text();
  await cache.put(url, res);
  const files = new Set(html.match(/\/_next\/static\/[^"'\\\s)<>]+/g) ?? []);
  await Promise.all([...files].map((f) => cacheFile(cache, f)));
}

async function cacheFile(cache, url) {
  if (await cache.match(url)) return;
  try {
    const res = await fetch(url);
    if (res.ok) await cache.put(url, res);
  } catch {
    /* offline right now: it is fetched when the page is next online */
  }
}

async function precacheShell() {
  const cache = await caches.open(OFFLINE);
  for (const url of SHELL) await cachePage(cache, url).catch(() => undefined);
  try {
    const manifest = await (await fetch('/offline/manifest.json')).json();
    await Promise.all((manifest.shellAssets ?? []).map((u) => cacheFile(cache, u)));
  } catch {
    /* the manifest is only missing in development */
  }
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (req.mode === 'navigate') {
    event.respondWith(navigate(req, url));
    return;
  }
  const path = url.pathname;
  if (path.startsWith('/_next/static/') || path.startsWith('/fonts/') || path.startsWith('/art/')) {
    event.respondWith(cacheFirst(req));
  } else if (path.startsWith('/audio/')) {
    event.respondWith(audio(req));
  }
});

/** Pages: network first (so a new version arrives), the saved copy when the network is gone or slow. */
async function navigate(req, url) {
  const saved = await caches.match(url.pathname, { ignoreSearch: true, cacheName: OFFLINE });
  const network = fetch(req).catch(() => null);
  if (!saved) {
    const res = await network;
    return res ?? (await offlinePage());
  }
  const first = await Promise.race([network, new Promise((r) => setTimeout(() => r(undefined), NAV_WAIT_MS))]);
  return first ?? saved;
}

async function offlinePage() {
  const page = await caches.match('/offline', { cacheName: OFFLINE });
  return (
    page ??
    new Response('<!doctype html><meta charset="utf-8"><title>عالم تساوي</title>', { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } })
  );
}

async function cacheFirst(req) {
  const hit = await caches.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok && res.status === 200) {
    const copy = res.clone();
    caches.open(RUNTIME).then((c) => c.put(req, copy));
  }
  return res;
}

/** Audio: from the saved unit when it is there (with byte ranges, which Safari asks for), else the network. */
async function audio(req) {
  const hit = await caches.match(req.url);
  if (!hit) return fetch(req);
  const range = req.headers.get('range');
  if (!range) return hit;
  const buf = await hit.arrayBuffer();
  const m = /bytes=(\d+)-(\d*)/.exec(range);
  if (!m) return hit;
  const start = Number(m[1]);
  const end = m[2] ? Math.min(Number(m[2]), buf.byteLength - 1) : buf.byteLength - 1;
  return new Response(buf.slice(start, end + 1), {
    status: 206,
    headers: {
      'Content-Type': hit.headers.get('Content-Type') || 'audio/mpeg',
      'Content-Range': `bytes ${start}-${end}/${buf.byteLength}`,
      'Content-Length': String(end - start + 1),
    },
  });
}
