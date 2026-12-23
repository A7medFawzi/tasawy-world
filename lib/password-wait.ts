'use client';

import { useCallback, useEffect, useState } from 'react';

/**
 * A short wait after wrong account passwords, the same steps as the child PIN: every 5th wrong try waits 30 s,
 * then 1 min, then 5 min. Kept in this browser only, so it slows a person down but is not the protection:
 * that is the auth provider's own rate limit (docs/handoff/security-review-points.md).
 */
const KEY = 'tasawy.pw.wait';
const STEPS = [30, 60, 300];
type State = { tries: number; level: number; until: number };

function read(): State {
  try { return { tries: 0, level: 0, until: 0, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') }; }
  catch { return { tries: 0, level: 0, until: 0 }; }
}
function write(s: State) {
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* storage blocked */ }
}

export function usePasswordWait() {
  const [until, setUntil] = useState(0);
  const [left, setLeft] = useState(0);

  useEffect(() => { setUntil(read().until); }, []);
  useEffect(() => {
    const tick = () => setLeft(Math.max(0, Math.ceil((until - Date.now()) / 1000)));
    tick();
    if (until <= Date.now()) return;
    const timer = setInterval(tick, 500);
    return () => clearInterval(timer);
  }, [until]);

  /** Call with the sign-in error. Only a refused password counts; a network failure does not. */
  const failed = useCallback((status: number | undefined) => {
    if (status !== 400 && status !== 429) return;
    const s = read();
    s.tries += 1;
    if (status === 429 || s.tries >= 5) {
      s.until = Date.now() + STEPS[Math.min(s.level, STEPS.length - 1)]! * 1000;
      s.level += 1;
      s.tries = 0;
    }
    write(s);
    setUntil(s.until);
  }, []);
  const passed = useCallback(() => write({ tries: 0, level: 0, until: 0 }), []);

  return { left, failed, passed };
}
