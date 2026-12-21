'use client';

import { useEffect } from 'react';
import { captureInstallPrompt } from '@/lib/install';

/** Registers the hand-written service worker (public/sw.js) in production builds, and keeps the browser's install prompt for the parents' page. */
export function ServiceWorkerRegister() {
  useEffect(() => {
    captureInstallPrompt();
  }, []);
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production' || !('serviceWorker' in navigator)) return;
    const register = () => void navigator.serviceWorker.register('/sw.js').catch(() => undefined);
    if (document.readyState === 'complete') register();
    else window.addEventListener('load', register, { once: true });
  }, []);
  return null;
}
