import { useEffect, useState } from 'react';
import { useRouter } from '../../context/useRouter';
import { useWorkspace } from '../../context/useWorkspace';
import { BUILD_HASH } from '../../lib/chipSpecs';

export function TelemetryBar() {
  const { route, openAxiom } = useRouter();
  const { xrayMode, toggleXrayMode, focusedEntity, activeSection } = useWorkspace();
  const [fps, setFps] = useState<number | null>(null);
  const [scrollPct, setScrollPct] = useState(0);
  const [viewport, setViewport] = useState(() =>
    typeof window !== 'undefined' ? `${window.innerWidth}×${window.innerHeight}` : '—',
  );

  useEffect(() => {
    let timer = 0;
    const onResize = () => {
      if (timer) window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        timer = 0;
        setViewport(`${window.innerWidth}×${window.innerHeight}`);
      }, 150);
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      if (timer) window.clearTimeout(timer);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  // Throttled local scroll percentage so parent tree never re-renders while scrolling
  useEffect(() => {
    let timer = 0;
    const read = () => {
      timer = 0;
      const maxS = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollPct(Math.round(Math.max(0, Math.min(100, (window.scrollY / maxS) * 100))));
    };
    const onScroll = () => {
      if (!timer) {
        timer = window.setTimeout(read, 140);
      }
    };
    read();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (timer) window.clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, [route.fullPath]);

  useEffect(() => {
    const finePointer =
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;

    let rafId = 0;
    let frames = 0;
    let last = performance.now();
    const loop = (now: number) => {
      frames += 1;
      const dt = now - last;
      if (dt >= 1200) {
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
    <div className="border-t border-[#c8ced8]/12 bg-[#020203]/96 px-4 py-1.5 lg:bg-[#020203]/94 lg:backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-1 font-mono-tech text-[9.5px] tracking-[0.12em] text-[#9399a6]/80 uppercase">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="inline-flex items-center gap-1.5">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                xrayMode ? 'bg-[#d8dce3]' : 'bg-[#cfd5de]'
              }`}
            />
            <span>{fps !== null ? `FPS ${fps}` : 'SYS LIVE'}</span>
          </span>
          <span className="hidden sm:inline">VP {viewport}</span>
          <button
            type="button"
            onClick={toggleXrayMode}
            className="transition hover:text-[#d8dce3]"
            title="Toggle X-Ray Blueprint (X)"
          >
            MODE{' '}
            <span className={xrayMode ? 'text-[#d8dce3]' : 'text-[#c8ced8]'}>
              {xrayMode ? 'X-RAY CAD' : 'OBSIDIAN'}
            </span>
          </button>
          <span className="hidden md:inline">SCROLL {scrollPct}%</span>
        </div>

        <div className="flex items-center gap-x-4">
          <button
            type="button"
            onClick={() => openAxiom()}
            className="max-w-[200px] truncate text-left transition hover:text-[#f5f6f8] sm:max-w-[280px]"
            title="Inspect current context in AXIOM"
          >
            CTX: <span className="text-[#c8ced8]">{contextLabel}</span>
          </button>
          <span className="hidden text-[#d8dce3]/80 sm:inline">BUILD {BUILD_HASH}</span>
        </div>
      </div>
    </div>
  );
}
