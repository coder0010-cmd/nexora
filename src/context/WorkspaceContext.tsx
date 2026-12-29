import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { CHIP_LAYERS, GUIDED_TOUR_STEPS, type ChipLayerId } from '../lib/chipSpecs';
import { playClick, playModalOpen } from '../lib/soundEngine';
import { useRouter } from './useRouter';
import {
  WorkspaceContext,
  type FocusedEntity,
  type WorkspaceContextValue,
} from './useWorkspace';

function scrollToSection(sectionId: string) {
  window.setTimeout(() => {
    const el = document.querySelector(`[data-nx-section="${sectionId}"]`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (sectionId === 'hero-core') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, 80);
}

export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const { navigate, openAxiom, axiomOpen, closeAxiom, route } = useRouter();
  const [xrayMode, setXrayModeState] = useState(false);
  const [chipExplodeOverride, setChipExplodeOverride] = useState<number | null>(null);
  const [activeChipLayer, setActiveChipLayer] = useState<ChipLayerId | null>(null);
  const [activeSection, setActiveSection] = useState('hero-core');
  const [focusedEntity, setFocusedEntity] = useState<FocusedEntity | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [tourActive, setTourActive] = useState(false);
  const [tourStep, setTourStep] = useState(0);

  const axiomOpenRef = useRef(axiomOpen);
  useEffect(() => {
    axiomOpenRef.current = axiomOpen;
  }, [axiomOpen]);

  // Sync X-Ray Blueprint attribute on <html> for global CSS blueprint grid & crosshairs
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.xray = xrayMode ? 'on' : 'off';
    return () => {
      delete root.dataset.xray;
    };
  }, [xrayMode]);

  // Track smooth page scroll progress for evolving ambient environment
  useEffect(() => {
    let rafId = 0;
    const update = () => {
      rafId = 0;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const p = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      setScrollProgress(p);
      document.documentElement.style.setProperty('--nx-scroll', p.toFixed(4));
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [route.fullPath]);

  // Reset stale focusedEntity when switching pages so Live Context stays accurate
  const prevBasePathRef = useRef(route.basePath);
  useEffect(() => {
    if (prevBasePathRef.current !== route.basePath) {
      prevBasePathRef.current = route.basePath;
      if (!tourActive) {
        const t = window.setTimeout(() => {
          setFocusedEntity(null);
          setActiveChipLayer(null);
        }, 0);
        return () => window.clearTimeout(t);
      }
    }
    return undefined;
  }, [route.basePath, tourActive]);

  // Observe visible sections on the page so AXIOM & ambient BG always know what's in view
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const nodes = Array.from(document.querySelectorAll('[data-nx-section]'));
    if (nodes.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const top = visible[0]?.target?.getAttribute('data-nx-section');
        if (top) {
          setActiveSection(top);
        }
      },
      { threshold: [0.2, 0.45, 0.7] },
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [route.fullPath]);

  const setXrayMode = useCallback((next: boolean) => {
    setXrayModeState(next);
  }, []);

  const toggleXrayMode = useCallback(() => {
    playClick();
    setXrayModeState((prev) => !prev);
  }, []);

  const toggleChipExplode = useCallback(() => {
    playClick();
    setChipExplodeOverride((prev) => {
      if (prev === null) return 0.96;
      return prev > 0.5 ? 0 : 0.96;
    });
  }, []);

  const selectChipLayer = useCallback(
    (layer: ChipLayerId | null, focus = true) => {
      setActiveChipLayer(layer);
      if (!layer) return;
      const spec = CHIP_LAYERS.find((l) => l.id === layer);
      if (!spec) return;
      if (focus) {
        setFocusedEntity({
          kind: 'chip-layer',
          id: `n1-${spec.id}`,
          code: `N1 // LAYER ${spec.code}`,
          label: `${spec.name} — ${spec.role}`,
          subtitle: 'NEXORA Core · Exploded 3D Processor',
          summary: spec.summary,
          specs: spec.specs,
          tags: ['3D Silicon', 'N1 Core', spec.name],
          route: spec.linkedRoute,
        });
      }
    },
    [],
  );

  const applyTourStep = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(GUIDED_TOUR_STEPS.length - 1, index));
      const step = GUIDED_TOUR_STEPS[clamped];
      setTourStep(clamped);
      setTourActive(true);
      setXrayModeState(step.xray);
      setChipExplodeOverride(step.chipExplode);
      if (step.chipLayer) {
        const spec = CHIP_LAYERS.find((l) => l.id === step.chipLayer);
        setActiveChipLayer(step.chipLayer);
        if (spec) {
          setFocusedEntity({
            kind: 'chip-layer',
            id: `n1-${spec.id}`,
            code: `TOUR ${step.code}`,
            label: `${spec.name} — ${spec.role}`,
            subtitle: step.title,
            summary: step.summary,
            specs: spec.specs,
            tags: ['Guided Tour', spec.name],
            route: spec.linkedRoute,
          });
        }
      } else {
        setActiveChipLayer(null);
        setFocusedEntity({
          kind: 'section',
          id: step.sectionId,
          code: `TOUR ${step.code}`,
          label: step.title,
          subtitle: 'Guided Platform Walkthrough',
          summary: step.summary,
          tags: ['Guided Tour', 'Architecture'],
        });
      }

      if (route.basePath !== step.route) {
        navigate(step.route);
        window.setTimeout(() => {
          openAxiom();
          scrollToSection(step.sectionId);
        }, 120);
      } else {
        scrollToSection(step.sectionId);
      }
    },
    [navigate, openAxiom, route.basePath],
  );

  const startTour = useCallback(() => {
    playModalOpen();
    openAxiom();
    applyTourStep(0);
  }, [applyTourStep, openAxiom]);

  const stopTour = useCallback(() => {
    setTourActive(false);
    setChipExplodeOverride(null);
  }, []);

  // Power keyboard shortcuts: X (X-Ray), E (Explode Chip), Cmd/Ctrl+. (AXIOM)
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isTyping =
        target &&
        (['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName) ||
          target.isContentEditable);

      if ((event.metaKey || event.ctrlKey) && event.key === '.') {
        event.preventDefault();
        playModalOpen();
        if (axiomOpenRef.current) closeAxiom();
        else openAxiom();
        return;
      }

      if (isTyping || event.metaKey || event.ctrlKey || event.altKey) return;

      const key = event.key.toLowerCase();
      if (key === 'x') {
        event.preventDefault();
        toggleXrayMode();
      } else if (key === 'e' && route.basePath === '/') {
        event.preventDefault();
        toggleChipExplode();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [closeAxiom, openAxiom, route.basePath, toggleChipExplode, toggleXrayMode]);

  const value = useMemo<WorkspaceContextValue>(
    () => ({
      xrayMode,
      setXrayMode,
      toggleXrayMode,
      chipExplodeOverride,
      setChipExplodeOverride,
      toggleChipExplode,
      activeChipLayer,
      selectChipLayer,
      activeSection,
      setActiveSection,
      focusedEntity,
      setFocusedEntity,
      scrollProgress,
      tourActive,
      tourStep,
      startTour,
      stopTour,
      goToTourStep: applyTourStep,
    }),
    [
      xrayMode,
      setXrayMode,
      toggleXrayMode,
      chipExplodeOverride,
      toggleChipExplode,
      activeChipLayer,
      selectChipLayer,
      activeSection,
      focusedEntity,
      scrollProgress,
      tourActive,
      tourStep,
      startTour,
      stopTour,
      applyTourStep,
    ],
  );

  return (
    <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>
  );
}
