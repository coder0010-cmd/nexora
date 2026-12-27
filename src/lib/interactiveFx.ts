/**
 * NEXORA Lightweight Interactive FX Engine
 * Drives cursor-tracking spotlight glow, subtle 3D card tilt, and magnetic buttons
 * using a single rAF-throttled pointermove listener (GPU-only CSS vars & transforms).
 */

const SPOTLIGHT_SELECTOR = '.nx-surface, .nx-surface-elevated, [data-nx-spotlight]';
const MAGNETIC_SELECTOR = '[data-nx-magnetic]';
const TILT_SELECTOR = '[data-nx-tilt]';

export function initInteractiveFx(): () => void {
  if (typeof window === 'undefined') return () => {};

  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia?.('(pointer: fine)').matches;
  if (reducedMotion || !finePointer) return () => {};

  let rafId = 0;
  let pointerX = -9999;
  let pointerY = -9999;
  let activeSpotlight: HTMLElement | null = null;
  let activeMagnetic: HTMLElement | null = null;
  let activeTilt: HTMLElement | null = null;

  const clearSpotlight = () => {
    if (activeSpotlight) {
      activeSpotlight.style.removeProperty('--nx-spot-opacity');
      activeSpotlight = null;
    }
  };

  const clearMagnetic = () => {
    if (activeMagnetic) {
      activeMagnetic.style.transform = '';
      activeMagnetic = null;
    }
  };

  const clearTilt = () => {
    if (activeTilt) {
      activeTilt.style.transform = '';
      activeTilt = null;
    }
  };

  const updateFrame = () => {
    rafId = 0;
    const el = document.elementFromPoint(pointerX, pointerY) as HTMLElement | null;

    // 1. Spotlight glow on surfaces/cards
    const spotTarget = el?.closest?.(SPOTLIGHT_SELECTOR) as HTMLElement | null;
    if (spotTarget !== activeSpotlight) {
      clearSpotlight();
      activeSpotlight = spotTarget;
    }
    if (activeSpotlight) {
      const rect = activeSpotlight.getBoundingClientRect();
      const x = pointerX - rect.left;
      const y = pointerY - rect.top;
      activeSpotlight.style.setProperty('--nx-mx', `${x.toFixed(1)}px`);
      activeSpotlight.style.setProperty('--nx-my', `${y.toFixed(1)}px`);
      activeSpotlight.style.setProperty('--nx-spot-opacity', '1');
    }

    // 2. Magnetic pull on primary buttons
    const magTarget = el?.closest?.(MAGNETIC_SELECTOR) as HTMLElement | null;
    if (magTarget !== activeMagnetic) {
      clearMagnetic();
      activeMagnetic = magTarget;
    }
    if (activeMagnetic) {
      const rect = activeMagnetic.getBoundingClientRect();
      const relX = (pointerX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const relY = (pointerY - (rect.top + rect.height / 2)) / (rect.height / 2);
      const tx = Math.max(-1, Math.min(1, relX)) * 6.5;
      const ty = Math.max(-1, Math.min(1, relY)) * 5;
      activeMagnetic.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
    }

    // 3. Subtle 3D tilt depth on featured frames/cards
    const tiltTarget = el?.closest?.(TILT_SELECTOR) as HTMLElement | null;
    if (tiltTarget !== activeTilt) {
      clearTilt();
      activeTilt = tiltTarget;
    }
    if (activeTilt) {
      const rect = activeTilt.getBoundingClientRect();
      const normX = (pointerX - rect.left) / rect.width - 0.5;
      const normY = (pointerY - rect.top) / rect.height - 0.5;
      const maxDeg = Number(activeTilt.dataset.nxTiltMax || '2.8');
      const rotY = normX * maxDeg * 2;
      const rotX = -normY * maxDeg * 2;
      activeTilt.style.transform = `perspective(1100px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
    }
  };

  const onPointerMove = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    pointerX = e.clientX;
    pointerY = e.clientY;
    if (!rafId) {
      rafId = window.requestAnimationFrame(updateFrame);
    }
  };

  const onPointerLeave = () => {
    clearSpotlight();
    clearMagnetic();
    clearTilt();
  };

  document.addEventListener('pointermove', onPointerMove, { passive: true });
  document.addEventListener('pointerleave', onPointerLeave, { passive: true });
  window.addEventListener('blur', onPointerLeave, { passive: true });

  return () => {
    if (rafId) window.cancelAnimationFrame(rafId);
    document.removeEventListener('pointermove', onPointerMove);
    document.removeEventListener('pointerleave', onPointerLeave);
    window.removeEventListener('blur', onPointerLeave);
    onPointerLeave();
  };
}
