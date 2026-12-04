/**
 * Sound effects made in the browser with WebAudio (reference board L11-Celebrate). No audio files,
 * no error sound ever. A global toggle mutes every effect; the choice is kept on this device.
 */

const KEY = 'tasawy.sound';
let ctx: AudioContext | null = null;
let muted: boolean | null = null;
const listeners = new Set<(muted: boolean) => void>();

export function isMuted(): boolean {
  if (muted === null) {
    try {
      muted = window.localStorage.getItem(KEY) === 'off';
    } catch {
      muted = false;
    }
  }
  return muted;
}

export function setMuted(value: boolean): void {
  muted = value;
  try {
    window.localStorage.setItem(KEY, value ? 'off' : 'on');
  } catch {
    // keep the in-memory choice
  }
  listeners.forEach((fn) => fn(value));
}

export function onMutedChange(fn: (muted: boolean) => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function audio(): AudioContext | null {
  if (isMuted()) return null;
  try {
    if (!ctx) {
      const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return null;
      ctx = new Ctor();
    }
    if (ctx.state === 'suspended') void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

function tone(ac: AudioContext, f: number, t0: number, dur: number, type: OscillatorType, vol: number) {
  const o = ac.createOscillator();
  const g = ac.createGain();
  o.type = type;
  o.frequency.value = f;
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(vol, t0 + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g);
  g.connect(ac.destination);
  o.start(t0);
  o.stop(t0 + dur + 0.05);
}

/** Soft tap when a card or option is touched (also used on a wrong answer: never an error sound). */
export function playTap(): void {
  const ac = audio();
  if (ac) tone(ac, 660, ac.currentTime, 0.06, 'sine', 0.04);
}

/** Short chime for a correct answer. */
export function playChime(): void {
  const ac = audio();
  if (!ac) return;
  const t = ac.currentTime;
  for (const [f, d] of [
    [1046.5, 0],
    [1318.5, 0.09],
    [1568, 0.18],
  ] as const) {
    tone(ac, f, t + d, 0.45, 'sine', 0.12);
    tone(ac, f * 2, t + d, 0.25, 'sine', 0.025);
  }
}

/** Lesson-end celebration melody. */
export function playMelody(): void {
  const ac = audio();
  if (!ac) return;
  const t = ac.currentTime;
  const notes = [
    [523.25, 0],
    [659.25, 0.13],
    [783.99, 0.26],
    [1046.5, 0.39],
    [783.99, 0.6],
    [1046.5, 0.74],
  ] as const;
  notes.forEach(([f, d], k) => {
    tone(ac, f, t + d, k === notes.length - 1 ? 0.9 : 0.3, 'triangle', 0.13);
    tone(ac, f * 2, t + d, 0.2, 'sine', 0.03);
  });
}
