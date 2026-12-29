import { useEffect, useState } from 'react';
import { useRouter } from '../../context/useRouter';
import { useWorkspace } from '../../context/useWorkspace';
import { BUILD_HASH } from '../../lib/chipSpecs';

export function TelemetryBar() {
  const { route, openAxiom } = useRouter();
  const { xrayMode, toggleXrayMode, focusedEntity, activeSection, scrollProgress } =
    useWorkspace();
  const [fps, setFps] = useState(60);
  const [viewport, setViewport] = useState(() =>
    typeof window !== 'undefined' ? `${window.innerWidth}×${window.innerHeight}` : '—',
  );

  useEffect(() => {
    const onResize = () => {
      setViewport(`${window.innerWidth}×${window.innerHeight}`);
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    let rafId = 0;
    let frames = 0;
    let last = performance.now();
    const loop = (now: number) => {
      frames += 1;
      const dt = now - last;
      if (dt >= 750) {
        setFps(Math.min(144, Math.round((frames * 1000) / dt)));
        frames = 0;
        last = now;
      }
      rafId = window.requestAnimationFrame(loop);
    };
    rafId = window.requestAnimationFrame(loop);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const contextLabel = focusedEntity
    ? focusedEntity.label
    : `${route.basePath === '/' ? 'Home' : route.basePath.slice(1).toUpperCase()} · ${activeSection}`;

  return (
    <div className="border-t border-[#9BCBB0]/12 bg-[#04100D]/92 px-4 py-1.5 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-1 font-mono-tech text-[9.5px] tracking-[0.12em] text-[#A5B5AA]/80 uppercase">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="inline-flex items-center gap-1.5">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                xrayMode ? 'bg-[#C5AA78]' : 'bg-[#368363]'
              }`}
            />
            <span>FPS {fps}</span>
          </span>
          <span className="hidden sm:inline">VP {viewport}</span>
          <button
            type="button"
            onClick={toggleXrayMode}
            className="transition hover:text-[#C5AA78]"
            title="Toggle X-Ray Blueprint (X)"
          >
            MODE{' '}
            <span className={xrayMode ? 'text-[#C5AA78]' : 'text-[#9BCBB0]'}>
              {xrayMode ? 'X-RAY CAD' : 'OBSIDIAN'}
            </span>
          </button>
          <span className="hidden md:inline">
            SCROLL {Math.round(scrollProgress * 100)}%
          </span>
        </div>

        <div className="flex items-center gap-x-4">
          <button
            type="button"
            onClick={() => openAxiom()}
            className="max-w-[200px] truncate text-left transition hover:text-[#F0F2E9] sm:max-w-[280px]"
            title="Inspect current context in AXIOM"
          >
            CTX: <span className="text-[#9BCBB0]">{contextLabel}</span>
          </button>
          <span className="hidden text-[#C5AA78]/80 sm:inline">BUILD {BUILD_HASH}</span>
        </div>
      </div>
    </div>
  );
}
