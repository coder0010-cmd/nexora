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
    <section className="mt-16 border-t border-[#9BCBB0]/14 pt-12">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.16em] text-[#C5AA78] uppercase">
            <FolderGit2 className="h-3.5 w-3.5" />
            <span>Auto-Synced Public GitHub Releases</span>
          </div>
          <h2 className="mt-1.5 font-display text-2xl font-semibold text-[#F0F2E9] sm:text-3xl">
            Live Engineering Projects{' '}
            <span className="font-editorial italic text-[#9BCBB0]">
              by Abhishek.
            </span>
          </h2>
          <p className="mt-1 text-sm text-[#A5B5AA]">
            Automatically synced from public repositories under{' '}
            <code className="text-[#9BCBB0]">github.com/{GITHUB_OWNER}</code> — including AETHER-X, Silicon Universe, Tokamak Fusion Reactor, HELIX &amp; COSMOS.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void loadRepos(true)}
          className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-[#9BCBB0]/22 bg-[#112D25] px-4 py-2 text-xs font-medium text-[#F0F2E9] hover:border-[#C5AA78]/50 sm:self-auto"
        >
          <RefreshCw className={`h-3.5 w-3.5 text-[#C5AA78] ${syncing ? 'animate-spin' : ''}`} />
          <span>{isLive ? 'Synced Live' : 'Refresh GitHub'}</span>
        </button>
      </div>

      <div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((proj) => (
          <article
            key={proj.name}
            className="nx-surface flex flex-col justify-between rounded-[22px] p-5 transition-colors hover:border-[#C5AA78]/40"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-tech text-[10px] text-[#C5AA78]">
                  {proj.language ?? 'Project'}
                </span>
                <span className="rounded border border-[#368363]/40 bg-[#081A16] px-2 py-0.5 font-mono-tech text-[9px] text-[#9BCBB0]">
                  {proj.source === 'live-github-sync' ? 'LIVE SYNC' : 'INDEXED'}
                </span>
              </div>

              <h3 className="mt-2 font-display text-lg font-semibold text-[#F0F2E9]">
                {proj.title}
              </h3>

              <p className="mt-1.5 text-xs leading-relaxed text-[#A5B5AA]">
                {proj.description}
              </p>

              {proj.credits && (
                <p className="mt-2.5 font-mono-tech text-[10px] text-[#9BCBB0]">
                  {proj.credits}
                </p>
              )}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#9BCBB0]/12 pt-4">
              {proj.liveUrl && (
                <a
                  href={proj.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-[#368363] px-3 py-1.5 text-[11px] font-semibold text-[#F0F2E9] hover:bg-[#3f9672]"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              )}
              <a
                href={proj.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-[#9BCBB0]/20 bg-[#081A16] px-3 py-1.5 text-[11px] text-[#F0F2E9] hover:border-[#C5AA78]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <button
                type="button"
                onClick={() => openAxiom(`Tell me about ${proj.title}`)}
                className="inline-flex items-center gap-1 rounded-full border border-[#C5AA78]/35 bg-[#112D25] px-3 py-1.5 text-[11px] text-[#C5AA78] hover:border-[#C5AA78]"
              >
                <Sparkles className="h-3 w-3" />
                <span>Ask AXIOM</span>
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
