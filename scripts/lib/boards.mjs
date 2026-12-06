/**
 * Reads layout facts straight from the design sources (design/source/<board>.dc.html), so the
 * app copies the boards' numbers instead of approximating them.
 */
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');

const decode = (s) =>
  s
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/[⁦-⁩]/g, '');

export function boardSource(id) {
  const file = path.join(root, 'design/source', `${id}.dc.html`);
  return fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : null;
}

const NAMES = { 'ساوي': 'sawi', 'سلمى': 'salma', 'آدم': 'adam', 'الجدة نور': 'noor', 'الراوي': 'narrator', 'سلمى وآدم': 'salma-adam', 'آدم وسلمى': 'adam-salma' };

/**
 * The speech bubble of a board: box (top, right, width), text size, tail offset (from the
 * bubble's right edge to the tail's right edge), speaker and text. Null when the board shows
 * no speech bubble (feedback cards, cards without a speaker).
 */
export function boardBubble(id) {
  const src = boardSource(id);
  if (!src) return null;
  const m = src.match(
    /<div style="position:absolute;top:(\d+)px;right:(\d+)px;width:(\d+)px;[^"]*"><div style="display:flex;align-items:center;gap:10px;margin-bottom:6px"><span style="width:10px;height:10px;border-radius:50%;background:#FE7101"><\/span><b[^>]*>([^<]*)<\/b>[\s\S]*?<\/div><p style="([^"]*)">([\s\S]*?)<\/p>([\s\S]*?)<\/div>/,
  );
  if (!m) return null;
  const speaker = NAMES[decode(m[4]).trim()];
  if (!speaker) return null;
  const tail = m[7].match(/bottom:-22px;right:(\d+)px/);
  const fs_ = m[5].match(/font-size:(\d+)px/);
  return {
    top: Number(m[1]),
    right: Number(m[2]),
    width: Number(m[3]),
    fontSize: fs_ ? Number(fs_[1]) : null,
    tailRight: tail ? Number(tail[1]) : null,
    speaker,
    text: decode(m[6].replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim(),
  };
}

/** The content panel of a board (the white 34 px card at x 40–876): its height, if drawn. */
export function boardPanel(id) {
  const src = boardSource(id);
  if (!src) return null;
  const m = src.match(/<div style="position:absolute;top:110px;right:404px;left:40px;height:(\d+)px;[^"]*border-radius:34px/);
  return m ? { height: Number(m[1]) } : null;
}

/** Picture sizes on a board, by prop name (first use): { prop_storage: { height: 190 } }. */
export function boardProps(id) {
  const src = boardSource(id);
  if (!src) return {};
  const out = {};
  for (const m of src.matchAll(/props\/([a-z_0-9]+)\.webp" alt="[^"]*" style="([^"]*)"/g)) {
    if (out[m[1]]) continue;
    const h = m[2].match(/(?:^|;)height:(\d+)px/);
    const w = m[2].match(/(?:^|;)width:(\d+)px/);
    if (h || w) out[m[1]] = { ...(h ? { height: Number(h[1]) } : {}), ...(w ? { width: Number(w[1]) } : {}) };
  }
  return out;
}

/** Text size of the panel title (h2) on a board. */
export function boardPanelTitleSize(id) {
  const src = boardSource(id);
  const m = src?.match(/border-radius:34px;padding:[^"]*"><h2 style="[^"]*font-size:(\d+)px/);
  return m ? Number(m[1]) : null;
}

/** Numbered steps of an off-screen board (gold 44 px numbers), in order. */
export function boardSteps(id) {
  const src = boardSource(id);
  if (!src) return [];
  return [...src.matchAll(/width:44px;height:44px;[^"]*background:#FFBE21[^"]*">[^<]*<\/span><p style="[^"]*">([\s\S]*?)<\/p>/g)].map((m) =>
    decode(m[1].replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim(),
  );
}

/** Characters standing on a board: asset, right, bottom, height (design px). */
export function boardCast(id) {
  const src = boardSource(id);
  if (!src) return [];
  return [...src.matchAll(/characters\/(?:\d+\/)?([a-z_0-9]+)\.webp" alt="[^"]*" style="position:absolute;right:(\d+)px;bottom:(\d+)px;height:(\d+)px/g)].map((m) => ({
    asset: m[1],
    right: Number(m[2]),
    bottom: Number(m[3]),
    height: Number(m[4]),
  }));
}

/**
 * Sort bins as drawn on a board: title, dashed border colour, and its icon (a prop picture, or a
 * line icon on a coloured tile). Geometry and pictures only; titles are used to match bins.
 */
export function boardBuckets(id) {
  const src = boardSource(id)?.replace(/\s+/g, ' ');
  if (!src) return [];
  const out = [];
  for (const m of src.matchAll(/border:3px dashed (#[0-9A-Fa-f]{3,6})[^"]*"><div style="display:flex;align-items:center;gap:10px">(.*?)<h3[^>]*>([^<]*)<\/h3>/g)) {
    const icon = m[2];
    const prop = icon.match(/props\/([a-z_0-9]+)\.webp" alt="" style="height:(\d+)px/);
    const tile = icon.match(/<span style="width:(\d+)px;height:\d+px;border-radius:(\d+)px;background:(#[0-9A-Fa-f]+)[^"]*"><svg width="(\d+)" height="\d+" viewBox="0 0 24 24" fill="none" stroke="(#[0-9A-Fa-f]+)"[^>]*>(.*?)<\/svg>/);
    out.push({
      title: decode(m[3]).trim(),
      border: m[1],
      ...(prop ? { prop: prop[1], propHeight: Number(prop[2]) } : {}),
      ...(tile ? { tile: { size: Number(tile[1]), radius: Number(tile[2]), bg: tile[3], icon: Number(tile[4]), stroke: tile[5], svg: tile[6] } } : {}),
    });
  }
  return out;
}

/** Reflection card on a board: its width and question size (top-left card at y 110). */
export function boardReflection(id) {
  const src = boardSource(id)?.replace(/\s+/g, ' ');
  const m = src?.match(/position:absolute;top:110px;left:40px;width:(\d+)px;box-sizing:border-box;background:#fff;border-radius:30px;.*?<h2 style="[^"]*font-size:(\d+)px/);
  return m ? { width: Number(m[1]), titleSize: Number(m[2]) } : null;
}
