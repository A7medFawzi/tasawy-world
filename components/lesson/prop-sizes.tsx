'use client';

import { createContext, useContext, type CSSProperties } from 'react';

/** Picture sizes read from the slide's design board (scripts/lib/boards.mjs → slide.propSizes). */
export const PropSizes = createContext<Record<string, { height?: number; width?: number }>>({});

/** The board's size for a prop picture, or undefined to keep the component's default. */
export function usePropStyle(name: string | undefined): CSSProperties | undefined {
  const sizes = useContext(PropSizes);
  const s = name ? sizes[name] : undefined;
  if (!s) return undefined;
  return { height: s.height ?? 'auto', width: s.width ?? 'auto', maxHeight: 'none', maxWidth: '100%', objectFit: 'contain' };
}
