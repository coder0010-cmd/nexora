/**
 * NEXORA Lightweight Interactive FX Engine
 * Drives ONLY a subtle, calm cursor-tracking spotlight sheen on cards
 * (removed magnetic button jumping and 3D card warping so UI stays crisp & steady).
 */

const SPOTLIGHT_SELECTOR = '.nx-surface, .nx-surface-elevated, [data-nx-spotlight]';

export function initInteractiveFx(): () => void {
  if (typeof window === 'undefined') return () => {};

  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia?.('(pointer: fine)').matches;
  if (reducedMotion || !finePointer) return () => {};

  let rafId = 0;
  let pointerX = -9999;
  let pointerY = -9999;
  let activeSpotlight: HTMLElement | null = null;
  let isScrolling = false;
  let scrollTimer = 0;

  const clearSpotlight = () => {
    if (activeSpotlight) {
      activeSpotlight.style.removeProperty('--nx-spot-opacity');
      activeSpotlight = null;
    }
  };

  const updateFrame = () => {
    rafId = 0;
    if (isScrolling) return;
    const el = document.elementFromPoint(pointerX, pointerY) as HTMLElement | null;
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
      activeSpotlight.style.setProperty('--nx-spot-opacity', '0.7');
    }
  };

  const onPointerMove = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse' || isScrolling) return;
    pointerX = e.clientX;
    pointerY = e.clientY;
    if (!rafId) {
      rafId = window.requestAnimationFrame(updateFrame);
    }
  };

  const onScroll = () => {
    isScrolling = true;
    clearSpotlight();
    if (scrollTimer) window.clearTimeout(scrollTimer);
    scrollTimer = window.setTimeout(() => {
      isScrolling = false;
      scrollTimer = 0;
    }, 150);
  };

  const onPointerLeave = () => {
    clearSpotlight();
  };

  document.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });
  document.addEventListener('pointerleave', onPointerLeave, { passive: true });
  window.addEventListener('blur', onPointerLeave, { passive: true });

  return () => {
    if (rafId) window.cancelAnimationFrame(rafId);
    if (scrollTimer) window.clearTimeout(scrollTimer);
    document.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('scroll', onScroll);
    document.removeEventListener('pointerleave', onPointerLeave);
    window.removeEventListener('blur', onPointerLeave);
    clearSpotlight();
  };
}
