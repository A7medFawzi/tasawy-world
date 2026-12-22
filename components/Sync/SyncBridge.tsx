'use client';

import { useEffect } from 'react';
import { setSaveListener } from '@/engine/progress';
import { getActiveChild } from '@/lib/child-session';
import { SIGNUP_ENABLED } from '@/lib/features';

/**
 * Keeps a signed-in child's progress in step with the server. It does nothing (and loads nothing) in guest mode or
 * while accounts are closed. Mounted once in the root layout; it follows the active child (set after the PIN).
 * After a sync it fires `tasawy:progress` so a screen that already read the progress can read it again.
 */
export function SyncBridge() {
  useEffect(() => {
    if (!SIGNUP_ENABLED) return;
    let alive = true;
    let current: string | null = null;
    const attach = async () => {
      const child = getActiveChild();
      if (!child) { setSaveListener(null); current = null; return; }
      if (child.id === current) return;
      current = child.id;
      const sync = await import('@/lib/sync');
      if (!alive) return;
      setSaveListener((p) => sync.queuePush(child.id, p));
      if (await sync.syncChild(child.id)) window.dispatchEvent(new Event('tasawy:progress'));
    };
    const online = () => { const c = getActiveChild(); if (c) void import('@/lib/sync').then((s) => s.syncChild(c.id)).then((r) => r && window.dispatchEvent(new Event('tasawy:progress'))); };
    void attach();
    window.addEventListener('tasawy:child', attach);
    window.addEventListener('online', online);
    return () => { alive = false; setSaveListener(null); window.removeEventListener('tasawy:child', attach); window.removeEventListener('online', online); };
  }, []);
  return null;
}
