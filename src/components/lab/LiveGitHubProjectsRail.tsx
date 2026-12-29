import { ArrowUpRight, FolderGit2, RefreshCw, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useRouter } from '../../context/useRouter';
import {
  CURATED_PUBLIC_PROJECTS,
  GITHUB_OWNER,
  syncPublicGitHubProjects,
  type PublicGitHubProject,
} from '../../data/githubProjects';

export function LiveGitHubProjectsRail() {
  const { openAxiom } = useRouter();
  const [projects, setProjects] = useState<PublicGitHubProject[]>(CURATED_PUBLIC_PROJECTS);
  const [syncing, setSyncing] = useState(false);
  const [isLive, setIsLive] = useState(false);

  const loadRepos = async (force = false) => {
    setSyncing(true);
    const result = await syncPublicGitHubProjects(force);
    setProjects(result.projects);
    setIsLive(result.isLive);
    setSyncing(false);
  };

  useEffect(() => {
    let active = true;
    syncPublicGitHubProjects(false).then((result) => {
      if (!active) return;
      setProjects(result.projects);
      setIsLive(result.isLive);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="mt-16 border-t border-[#c8ced8]/14 pt-12">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.16em] text-[#d8dce3] uppercase">
            <FolderGit2 className="h-3.5 w-3.5" />
            <span>Auto-Synced Public GitHub Releases</span>
          </div>
          <h2 className="mt-1.5 font-display text-2xl font-semibold text-[#f5f6f8] sm:text-3xl">
            Live Engineering Projects{' '}
            <span className="font-editorial italic text-[#c8ced8]">
              by Abhishek.
            </span>
          </h2>
          <p className="mt-1 text-sm text-[#9399a6]">
            Automatically synced from public repositories under{' '}
            <code className="text-[#c8ced8]">github.com/{GITHUB_OWNER}</code> — including VITALIS, ALCHEMY, QUANTUM, A.T.L.A.S., AETHER-X, Silicon Universe, Tokamak, HELIX &amp; COSMOS.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void loadRepos(true)}
          className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-[#c8ced8]/22 bg-[#111216] px-4 py-2 text-xs font-medium text-[#f5f6f8] hover:border-[#d8dce3]/50 sm:self-auto"
        >
          <RefreshCw className={`h-3.5 w-3.5 text-[#d8dce3] ${syncing ? 'animate-spin' : ''}`} />
          <span>{isLive ? 'Synced Live' : 'Refresh GitHub'}</span>
        </button>
      </div>

      <div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((proj) => {
          const thumbMap: Record<string, string> = {
            vitalis: 'images/vitalis-cardio.webp',
            alchemy: 'images/alchemy-lab.webp',
            quantum: 'images/quantum-lab.webp',
            atlas: 'images/atlas-anatomy.webp',
            'aether-x': 'images/aether-x-studio.webp',
            'silicon-universe': 'images/die-architecture.webp',
            'tokamak-fusion-reactor': 'images/tokamak-reactor.webp',
            helix: 'images/bio-ai-helix.webp',
            cosmos: 'images/cosmos-universe.webp',
            nexora: 'images/hero-chip.webp',
          };
          const thumb = proj.thumbnail ?? thumbMap[proj.name.toLowerCase()];
          return (
          <article
            key={proj.name}
            className="group nx-surface flex flex-col justify-between overflow-hidden rounded-[22px] transition-colors hover:border-[#d8dce3]/45"
          >
            {thumb && (
              <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#c8ced8]/12 bg-[#060608]">
                <img
                  src={`${import.meta.env.BASE_URL}${thumb}`}
                  alt={`${proj.title} live preview`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060608]/80 via-transparent to-transparent" />
                <span className="absolute top-3 right-3 rounded-md border border-white/15 bg-[#060608]/80 px-2 py-0.5 font-mono-tech text-[9px] text-[#e5e9f0] backdrop-blur-sm">
                  {proj.language ?? 'LAB'}
                </span>
              </div>
            )}
            <div className="p-5 pb-0">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-tech text-[10px] text-[#d8dce3]">
                  {proj.language ?? 'Project'}
                </span>
                <span className="rounded border border-[#cfd5de]/40 bg-[#060608] px-2 py-0.5 font-mono-tech text-[9px] text-[#c8ced8]">
                  {proj.source === 'live-github-sync' ? 'LIVE SYNC' : 'INDEXED'}
                </span>
              </div>

              <h3 className="mt-2 font-display text-lg font-semibold text-[#f5f6f8]">
                {proj.title}
              </h3>

              <p className="mt-1.5 text-xs leading-relaxed text-[#9399a6]">
                {proj.description}
              </p>

              {proj.credits && (
                <p className="mt-2.5 font-mono-tech text-[10px] text-[#c8ced8]">
                  {proj.credits}
                </p>
              )}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#c8ced8]/12 p-5 pt-4">
              {proj.liveUrl && (
                <a
                  href={proj.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-[#cfd5de] px-3 py-1.5 text-[11px] font-semibold text-[#050507] hover:bg-[#f5f6f8]"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              )}
              <a
                href={proj.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-[#c8ced8]/20 bg-[#060608] px-3 py-1.5 text-[11px] text-[#f5f6f8] hover:border-[#d8dce3]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <button
                type="button"
                onClick={() => openAxiom(`Tell me about ${proj.title}`)}
                className="inline-flex items-center gap-1 rounded-full border border-[#d8dce3]/35 bg-[#111216] px-3 py-1.5 text-[11px] text-[#d8dce3] hover:border-[#d8dce3]"
              >
                <Sparkles className="h-3 w-3" />
                <span>Ask AXIOM</span>
              </button>
            </div>
          </article>
          );
        })}
      </div>
    </section>
  );
}
