import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

// The palette must match CLAUDE.md §8 exactly; no other brand colours.
const EXPECTED: Record<string, string> = {
  '--tasawi-deep': '#240F60',
  '--tasawi-purple': '#6D2EC1',
  '--tasawi-orange': '#FE7101',
  '--tasawi-gold': '#FFBE21',
  '--tasawi-cream': '#F8F6FC',
  '--tasawi-lilac': '#EDE6F9',
  '--tasawi-ink': '#262039',
  '--tasawi-white': '#FFFFFF',
  '--tasawi-border': '#DCD1EE',
  '--tasawi-muted': '#706781',
  '--tasawi-soft-orange': '#FFF0E3',
  '--feedback-correct': '#16A36F',
  '--feedback-correct-bg': '#E6F7EF',
  '--feedback-correct-text': '#0E7A55',
  '--feedback-retry': '#E5534B',
  '--feedback-retry-bg': '#FDECEC',
  '--feedback-retry-text': '#B3261E',
};

const css = fs.readFileSync(path.join(__dirname, '../../app/tokens.css'), 'utf8');

describe('design tokens', () => {
  it('match CLAUDE.md §8', () => {
    const found = Object.fromEntries([...css.matchAll(/(--(?:tasawi|feedback)-[\w-]+):\s*(#[0-9A-Fa-f]{6})/g)].map((m) => [m[1], m[2]]));
    expect(found).toEqual(EXPECTED);
  });
});

describe('fonts', () => {
  const fonts = fs.readFileSync(path.join(__dirname, '../../app/fonts.css'), 'utf8');
  it('are self-hosted only', () => {
    const urls = [...fonts.matchAll(/url\('([^']+)'\)/g)].map((m) => m[1]!);
    expect(urls.length).toBeGreaterThan(0);
    for (const url of urls) {
      expect(url.startsWith('/fonts/')).toBe(true);
      expect(fs.existsSync(path.join(__dirname, '../../public', url))).toBe(true);
    }
  });
});
