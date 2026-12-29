import { useEffect, useRef, useState } from 'react';
import { useRouter } from '../../context/useRouter';

const CHAPTER_MAP: Record<string, { code: string; title: string }> = {
  '/lab': { code: '01 // LAB ARCHIVE', title: 'AI Lab Projects' },
  '/tools': { code: '02 // WORKBENCHES', title: 'Modular AI Tools' },
  '/silicon': { code: '03 // AD102 LAB', title: 'Silicon Universe' },
  '/bio-ai': { code: '04 // MOLECULAR AI', title: 'HELIX Bio-AI Lab' },
  '/aether-x': { code: '05 // AEROSPACE TWIN', title: 'AETHER-X Studio' },
  '/explorer': { code: '06 // DISPATCHES', title: 'Tech Explorer' },
  '/research': { code: '07 // ARCHIVE', title: 'Research Notes' },
  '/about': { code: '08 // PHILOSOPHY', title: 'About NEXORA' },
};

/**
 * Fast (~520ms) luxury obsidian-emerald curtain transition when switching
 * between major platform modules — zero cheesy neon tunnels, zero lag.
 */
export function ProjectEntryCurtain() {
  const { route } = useRouter();
  const prevPathRef = useRef<string>(route.basePath);
  const [chapter, setChapter] = useState<{ code: string; title: string } | null>(null);
  const [phase, setPhase] = useState<'idle' | 'enter' | 'exit'>('idle');

  useEffect(() => {
    if (route.basePath === prevPathRef.current) return;
    prevPathRef.current = route.basePath;

    const meta = CHAPTER_MAP[route.basePath];
    if (!meta) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const tStart = window.setTimeout(() => {
      setChapter(meta);
      setPhase('enter');
    }, 0);
    const tExit = window.setTimeout(() => setPhase('exit'), 340);
    const tDone = window.setTimeout(() => {
      setPhase('idle');
      setChapter(null);
    }, 640);

    return () => {
      window.clearTimeout(tStart);
      window.clearTimeout(tExit);
      window.clearTimeout(tDone);
    };
  }, [route.basePath]);

  if (phase === 'idle' || !chapter) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[70] flex items-center justify-center bg-[#04100D]/96 backdrop-blur-xl transition-opacity duration-300 ${
        phase === 'enter' ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div className="flex flex-col items-center gap-2 text-center">
        <div className="flex items-center gap-3 font-mono-tech text-[10px] tracking-[0.26em] text-[#C5AA78] uppercase">
          <span className="h-px w-8 bg-[#C5AA78]/50" />
          <span>{chapter.code}</span>
          <span className="h-px w-8 bg-[#C5AA78]/50" />
        </div>
        <div className="font-display text-3xl font-semibold tracking-tight text-[#F0F2E9] sm:text-5xl">
          {chapter.title}
        </div>
        <span className="mt-2 h-px w-24 bg-gradient-to-r from-transparent via-[#9BCBB0]/70 to-transparent" />
      </div>
    </div>
  );
}
