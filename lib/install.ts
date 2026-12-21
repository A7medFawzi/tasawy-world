/**
 * Install card support (parents' area only). `beforeinstallprompt` fires where the browser can install the
 * app (Chrome, Edge, Samsung Internet, Opera: Android and desktop); iPhone and iPad have no such event, so
 * they get the three manual steps. Everywhere else the card stays hidden. Only «لاحقًا» is remembered, on this
 * device.
 */
import { useEffect, useState } from 'react';

const DISMISSED = 'tasawy.install.dismissed';
const EVENT = 'tasawy:install-prompt';

interface InstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

let deferred: InstallPromptEvent | null = null;

/** Called once from the root layout so the event is kept even if the parents' page opens later. */
export function captureInstallPrompt(): void {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferred = e as InstallPromptEvent;
    window.dispatchEvent(new Event(EVENT));
  });
  window.addEventListener('appinstalled', () => {
    deferred = null;
    window.dispatchEvent(new Event(EVENT));
  });
}

export function isStandalone(): boolean {
  return window.matchMedia('(display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
}

/** iPhone, iPad (including iPadOS, which reports itself as a Mac with a touch screen). */
export function isAppleTouch(): boolean {
  const ua = navigator.userAgent;
  return /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

export function installDismissed(): boolean {
  try {
    return window.localStorage.getItem(DISMISSED) === '1';
  } catch {
    return false;
  }
}

export function dismissInstall(): void {
  try {
    window.localStorage.setItem(DISMISSED, '1');
  } catch {
    /* nothing to remember */
  }
  window.dispatchEvent(new Event(EVENT));
}

export type InstallMode = 'prompt' | 'ios' | null;

/** What the card should offer on this device: the browser's prompt, the iPhone steps, or nothing. */
export function useInstallMode(): { mode: InstallMode; install: () => Promise<void> } {
  const [mode, setMode] = useState<InstallMode>(null);
  useEffect(() => {
    const update = () => {
      if (isStandalone() || installDismissed()) return setMode(null);
      if (deferred) return setMode('prompt');
      setMode(isAppleTouch() ? 'ios' : null);
    };
    update();
    window.addEventListener(EVENT, update);
    return () => window.removeEventListener(EVENT, update);
  }, []);
  const install = async () => {
    if (!deferred) return;
    const event = deferred;
    deferred = null; // a prompt can be used once
    await event.prompt();
    await event.userChoice.catch(() => undefined);
    window.dispatchEvent(new Event(EVENT));
  };
  return { mode, install };
}
