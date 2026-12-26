#!/usr/bin/env node
// Lists every voiced line of the lesson JSON, for the audio pipeline (CLAUDE.md §9). No audio is generated.
//   content/audio/lines.json ← { file, speaker, text } per line, grouped by lesson
// content/audio/manifest.json (the files that exist) is left to the audio pipeline.
//
// Usage: node scripts/audio-manifest.mjs
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const lessonsDir = path.join(root, 'content/lessons');

/** Every object with an audio name, wherever it sits in a slide (lines, feedback, hints, results). */
function collect(node, out) {
  if (Array.isArray(node)) node.forEach((x) => collect(x, out));
  else if (node && typeof node === 'object') {
    if (typeof node.audio === 'string' && typeof node.text === 'string') out.set(node.audio, { file: node.audio, speaker: node.speaker, text: node.text });
    Object.values(node).forEach((x) => collect(x, out));
  }
}

const lessons = {};
for (const file of fs.readdirSync(lessonsDir, { recursive: true }).filter((f) => String(f).endsWith('.json')).sort()) {
  const lesson = JSON.parse(fs.readFileSync(path.join(lessonsDir, String(file)), 'utf8'));
  const lines = new Map();
  collect(lesson.slides, lines);
  lessons[lesson.id] = [...lines.values()];
}
fs.writeFileSync(path.join(root, 'content/audio/lines.json'), JSON.stringify(lessons, null, 2) + '\n');
console.log(`${Object.values(lessons).flat().length} lines in ${Object.keys(lessons).length} lessons.`);
