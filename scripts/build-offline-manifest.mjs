// Writes public/offline/manifest.json: what the service worker and the «العب بدون إنترنت» dialog need to
// know to keep a unit on the device (lesson pages, art, audio). Run before `next build` (see package.json).
// Chunk files are not listed: the page that downloads a unit reads them from the lesson pages' HTML.
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const pub = path.join(root, 'public');
const exists = (rel) => fs.existsSync(path.join(pub, rel));

const audio = new Set(JSON.parse(fs.readFileSync(path.join(root, 'content/audio/manifest.json'), 'utf8')).files ?? []);
const artDirs = ['characters', 'characters/720', 'props', 'backgrounds', 'avatars'];

/** Every art file a piece of lesson JSON can show: explicit /art paths, and asset names like «sawi_happy». */
function assetsOf(json) {
  const out = new Set();
  const walk = (v) => {
    if (typeof v === 'string') {
      if (v.startsWith('/art/')) out.add(v);
      else if (/^[a-z]+(?:_[a-z0-9]+)+$/.test(v)) for (const d of artDirs) if (exists(`art/${d}/${v}.webp`)) out.add(`/art/${d}/${v}.webp`);
    } else if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === 'object') {
      Object.entries(v).forEach(([k, x]) => {
        walk(k); // propSizes and moods are keyed by asset name
        walk(x);
      });
    }
  };
  walk(json);
  return [...out].filter((u) => exists(u.slice(1)));
}

// Sawi's poses and the unit badges can appear in any lesson (feedback states, closings): part of every unit.
const shared = new Set();
for (const d of artDirs) for (const f of fs.existsSync(path.join(pub, 'art', d)) ? fs.readdirSync(path.join(pub, 'art', d)) : []) if (/^(sawi_|badge_|prop_coat|prop_key)/.test(f) && f.endsWith('.webp')) shared.add(`/art/${d}/${f}`);
for (const f of fs.readdirSync(path.join(pub, 'art/brand'))) if (/\.(webp|png|svg)$/.test(f)) shared.add(`/art/brand/${f}`);

const units = {};
const lessonsRoot = path.join(root, 'content/lessons');
for (const level of fs.readdirSync(lessonsRoot)) {
  for (const unit of fs.readdirSync(path.join(lessonsRoot, level))) {
    const unitId = `${level}-${unit}`;
    const pages = [];
    const art = new Set(shared);
    const audioUrls = [];
    for (const file of fs.readdirSync(path.join(lessonsRoot, level, unit)).sort()) {
      const lesson = JSON.parse(fs.readFileSync(path.join(lessonsRoot, level, unit, file), 'utf8'));
      pages.push(`/lesson/${lesson.id}`);
      assetsOf(lesson).forEach((a) => art.add(a));
      const [l, u, n] = lesson.id.split('-');
      for (const f of audio) if (f.startsWith(`${lesson.id}-`)) audioUrls.push(`/audio/${l}/${u}/${n}/${f}`);
    }
    units[unitId] = { pages, assets: [...art].sort(), audio: audioUrls.sort() };
  }
}

const fonts = fs.readdirSync(path.join(pub, 'fonts')).filter((f) => f.endsWith('.woff2')).map((f) => `/fonts/${f}`);
// the map's own art: everything the level JSON points at, plus Sawi's avatar in the top bar
const mapArt = new Set(['/art/characters/sawi_avatar.webp']);
for (const f of fs.readdirSync(path.join(root, 'content/levels'))) assetsOf(JSON.parse(fs.readFileSync(path.join(root, 'content/levels', f), 'utf8'))).forEach((a) => mapArt.add(a));
for (const f of fs.readdirSync(path.join(root, 'content/units'))) assetsOf(JSON.parse(fs.readFileSync(path.join(root, 'content/units', f), 'utf8'))).forEach((a) => mapArt.add(a));
const manifest = {
  // the shell pages the worker keeps for the map and the «لا يوجد إنترنت» panel
  shell: ['/', '/map/1', '/offline', '/parents', '/parents/account'],
  shellAssets: [...fonts, ...mapArt, ...[...shared].filter((u) => u.includes('/brand/'))].sort(),
  units,
};
fs.mkdirSync(path.join(pub, 'offline'), { recursive: true });
fs.writeFileSync(path.join(pub, 'offline/manifest.json'), JSON.stringify(manifest) + '\n');
console.log(`offline manifest: ${Object.keys(units).length} units, ${Object.values(units).reduce((n, u) => n + u.assets.length, 0)} art files`);
