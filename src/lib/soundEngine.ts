/**
 * NEXORA Sci-Fi UI Sound Engine
 * Pure Web Audio API synthesizer — zero MP3 assets, zero dependencies.
 * Auto-unlocks on first user gesture and respects localStorage preference.
 */

const STORAGE_KEY = 'nexora_sfx_enabled';

type SoundListener = (enabled: boolean) => void;

let audioCtx: AudioContext | null = null;
let enabled = readInitialPreference();
let lastHoverTime = 0;
const listeners = new Set<SoundListener>();

function readInitialPreference(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'false') return false;
    if (saved === 'true') return true;
  } catch {
    // Ignore storage restrictions
  }
  return true;
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    try {
      audioCtx = new Ctor();
    } catch {
      return null;
    }
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function isSoundEnabled(): boolean {
  return enabled;
}

export function subscribeSoundState(listener: SoundListener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function setSoundEnabled(next: boolean): void {
  enabled = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, String(next));
  } catch {
    // Ignore storage restrictions
  }
  listeners.forEach((fn) => fn(enabled));
  if (next) {
    getAudioContext();
    playBootChime();
  }
}

export function toggleSound(): boolean {
  const next = !enabled;
  setSoundEnabled(next);
  return next;
}

/** Subtle micro-tick when hovering interactive controls. */
export function playHover(): void {
  if (!enabled) return;
  const nowMs = performance.now();
  if (nowMs - lastHoverTime < 68) return;
  lastHoverTime = nowMs;

  const ctx = getAudioContext();
  if (!ctx || ctx.state !== 'running') return;

  const t = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(880, t);
  osc.frequency.exponentialRampToValueAtTime(1240, t + 0.022);

  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.linearRampToValueAtTime(0.018, t + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.026);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(t);
  osc.stop(t + 0.03);
}

/** Crisp digital pulse for button clicks. */
export function playClick(): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const t = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(520, t);
  osc.frequency.exponentialRampToValueAtTime(185, t + 0.048);

  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.linearRampToValueAtTime(0.042, t + 0.005);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.056);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(t);
  osc.stop(t + 0.062);
}

/** Smooth ascending sci-fi chime for modals, AXIOM AI, or lab launches. */
export function playModalOpen(): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const t = ctx.currentTime;
  const notes = [440, 659.25];
  notes.forEach((freq, idx) => {
    const start = t + idx * 0.045;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, start);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.12, start + 0.14);

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(0.026, start + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.16);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.18);
  });
}

/** Subtle two-tone silicon power-up chime when sound is enabled. */
export function playBootChime(): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const t = ctx.currentTime;
  const freqs = [293.66, 440, 587.33];
  freqs.forEach((freq, idx) => {
    const start = t + idx * 0.055;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, start);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, start);
    filter.frequency.exponentialRampToValueAtTime(600, start + 0.36);

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(0.024, start + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.38);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.4);
  });
}

/**
 * Attach delegated hover & click listeners across the document so every
 * button, link, and card gets tactile sci-fi sound feedback automatically.
 */
export function initGlobalSoundEngine(): () => void {
  if (typeof window === 'undefined') return () => {};

  const INTERACTIVE_SELECTOR = 'button, a[href], [role="button"], [data-nx-sound]';
  let lastTarget: Element | null = null;

  const unlock = () => {
    if (enabled) getAudioContext();
  };

  const onPointerOver = (e: PointerEvent) => {
    if (e.pointerType === 'touch') return;
    const target = (e.target as Element | null)?.closest?.(INTERACTIVE_SELECTOR) ?? null;
    if (!target || target === lastTarget) return;
    lastTarget = target;
    playHover();
  };

  const onClick = (e: MouseEvent) => {
    const target = (e.target as Element | null)?.closest?.(INTERACTIVE_SELECTOR);
    if (!target) return;
    // Skip playing click sound on the mute button itself (toggleSound handles it)
    if (target.hasAttribute('data-nx-sound-toggle')) return;
    playClick();
  };

  window.addEventListener('pointerdown', unlock, { once: true, passive: true });
  document.addEventListener('pointerover', onPointerOver, { passive: true });
  document.addEventListener('click', onClick, { passive: true });

  return () => {
    window.removeEventListener('pointerdown', unlock);
    document.removeEventListener('pointerover', onPointerOver);
    document.removeEventListener('click', onClick);
  };
}
