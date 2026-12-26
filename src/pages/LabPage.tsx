import { ArrowLeft, ArrowUpRight, CheckCircle2, Eye, Layers, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { LiveGitHubProjectsRail } from '../components/lab/LiveGitHubProjectsRail';
import { MediaFrame } from '../components/ui/MediaFrame';
import { StatusBadge } from '../components/ui/StatusBadge';
import { useRouter } from '../context/useRouter';
import { LAB_PROJECTS, getFlagshipProject, getProjectBySlug } from '../data';
import type { LabCategory, LabProject } from '../types/content';

const LAB_CATEGORIES: Array<'All' | LabCategory> = [
  'All',
  'Aerospace & Physics',
  'Silicon & Hardware',
  'AI in Biology',
  'Fusion & Energy',
  'Astrophysics & Sim',
  'Local AI & Systems',
];

function LabProjectDetailView({ project }: { project: LabProject }) {
  const { navigate } = useRouter();
  const [selectedMediaIdx, setSelectedMediaIdx] = useState(0);

  const activeMedia = project.gallery[selectedMediaIdx] ?? project.media;
  const related = LAB_PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 2);

  return (
    <div className="nx-page-enter pt-28 pb-16 sm:pt-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => navigate('/lab')}
          className="inline-flex items-center gap-2 rounded-full border border-[#9BCBB0]/20 bg-[#112D25]/65 px-4 py-2 text-xs font-medium text-[#A5B5AA] transition-colors hover:border-[#C5AA78]/45 hover:text-[#F0F2E9]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to AI Lab</span>
        </button>

        {/* Header */}
        <div className="mt-8 space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono-tech text-xs tracking-[0.16em] text-[#C5AA78]">
              {project.code}
            </span>
            <span className="text-[#9BCBB0]/30">/</span>
            <span className="text-xs text-[#9BCBB0]">{project.category}</span>
            <StatusBadge label={project.status} tone="emerald" />
            <span className="font-mono-tech text-xs text-[#A5B5AA]">{project.year}</span>
          </div>

          <h1 className="font-display text-3xl font-semibold tracking-tight text-[#F0F2E9] sm:text-5xl">
            {project.name}{' '}
            {project.italicAccent && (
              <span className="font-editorial text-[1.12em] font-normal italic text-[#9BCBB0]">
                — {project.italicAccent}
              </span>
            )}
          </h1>

          <p className="max-w-3xl text-base leading-relaxed text-[#A5B5AA] sm:text-lg">
            {project.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {project.internalRoute && (
              <button
                type="button"
                onClick={() => navigate(project.internalRoute!)}
                className="inline-flex items-center gap-2 rounded-full bg-[#368363] px-5 py-2.5 text-xs font-semibold text-[#F0F2E9] hover:bg-[#3f9672]"
              >
                <span>Open Embedded Lab</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#C5AA78]/45 bg-[#112D25] px-5 py-2.5 text-xs font-medium text-[#F0F2E9] hover:border-[#C5AA78]"
              >
                <span>Launch Live Site</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#C5AA78]" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#9BCBB0]/25 bg-[#081A16] px-5 py-2.5 text-xs font-medium text-[#9BCBB0] hover:border-[#9BCBB0]/55 hover:text-[#F0F2E9]"
              >
                <span>GitHub Repo</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            {project.credits && (
              <span className="font-mono-tech text-[11px] text-[#C5AA78]">
                {project.credits}
              </span>
            )}
          </div>
        </div>

        {/* Visual Showcase Gallery */}
        <div className="mt-9 space-y-3">
          <MediaFrame
            asset={activeMedia}
            aspectClass="aspect-[16/9] rounded-[26px] border border-[#9BCBB0]/18"
            hoverZoom={false}
            priority
            topRightTag={project.category}
          />
          {activeMedia.caption && (
            <p className="font-mono-tech text-[11px] text-[#A5B5AA]">
              {activeMedia.caption}
            </p>
          )}
          {project.gallery.length > 1 && (
            <div className="flex flex-wrap gap-3 pt-1">
              {project.gallery.map((img, idx) => (
                <button
                  key={img.id + idx}
                  type="button"
                  onClick={() => setSelectedMediaIdx(idx)}
                  className={`overflow-hidden rounded-xl border transition-all ${
                    idx === selectedMediaIdx
                      ? 'border-[#C5AA78] ring-2 ring-[#C5AA78]/35'
                      : 'border-[#9BCBB0]/16 opacity-65 hover:opacity-100'
                  }`}
                >
                  <img src={img.src} alt={img.alt} className="h-16 w-28 object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Deep Dossier Layout */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <section className="space-y-3">
              <h2 className="font-mono-tech text-xs tracking-[0.16em] text-[#C5AA78] uppercase">
                Overview & System Intent
              </h2>
              <p className="text-base leading-relaxed text-[#F0F2E9]/90">
                {project.description}
              </p>
            </section>

            <section className="nx-surface rounded-2xl p-6">
              <div className="mb-3 flex items-center gap-2 font-mono-tech text-xs tracking-[0.14em] text-[#9BCBB0] uppercase">
                <Layers className="h-4 w-4 text-[#C5AA78]" />
                <span>Architectural Design Notes</span>
              </div>
              <p className="text-sm leading-relaxed text-[#A5B5AA]">
                {project.architectureNotes}
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-mono-tech text-xs tracking-[0.16em] text-[#C5AA78] uppercase">
                Key Features & Design Focus
              </h2>
              <ul className="space-y-3">
                {project.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-3 rounded-xl border border-[#9BCBB0]/12 bg-[#0D211B]/75 p-4 text-sm text-[#F0F2E9]/90"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#368363]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="nx-surface rounded-2xl p-6">
              <h2 className="font-mono-tech text-xs tracking-[0.16em] text-[#C5AA78] uppercase">
                System Specifications
              </h2>
              <dl className="mt-4 space-y-3">
                {project.specifications.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-baseline justify-between gap-4 border-b border-[#9BCBB0]/12 pb-3 text-sm last:border-0 last:pb-0"
                  >
                    <dt className="text-[#A5B5AA]">{spec.label}</dt>
                    <dd className="text-right font-medium text-[#F0F2E9]">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="nx-surface rounded-2xl p-6">
              <h2 className="font-mono-tech text-xs tracking-[0.16em] text-[#9BCBB0] uppercase">
                Technologies & Stack Concepts
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[#9BCBB0]/20 bg-[#081A16]/80 px-3 py-1.5 font-mono-tech text-xs text-[#9BCBB0]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#C5AA78]/25 bg-[#0D211B]/80 p-5 text-xs leading-relaxed text-[#A5B5AA]">
              {project.placeholderNotice}
            </div>
          </aside>
        </div>

        {/* Related Lab Projects */}
        <div className="mt-16 border-t border-[#9BCBB0]/14 pt-12">
          <h2 className="font-display text-2xl font-semibold text-[#F0F2E9]">
            More in <span className="font-editorial italic text-[#9BCBB0]">AI Lab</span>
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {related.map((item) => (
              <article
                key={item.id}
                onClick={() => navigate(`/lab/${item.slug}`)}
                className="group nx-surface flex cursor-pointer flex-col overflow-hidden rounded-2xl transition-colors hover:border-[#C5AA78]/40"
              >
                <MediaFrame asset={item.media} aspectClass="aspect-[16/9]" topRightTag={item.category} />
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <span className="font-mono-tech text-[10px] text-[#C5AA78]">
                      {item.code}
                    </span>
                    <h3 className="mt-1 font-display text-lg font-semibold text-[#F0F2E9]">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#A5B5AA]">{item.summary}</p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#9BCBB0]">
                    <span>Inspect Project</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function LabPage({ slug }: { slug: string | null }) {
  const { navigate, openProjectModal } = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<'All' | LabCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = useMemo(() => {
    return LAB_PROJECTS.filter((project) => {
      const matchesCat =
        selectedCategory === 'All' || project.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        [
          project.name,
          project.subtitle,
          project.summary,
          project.category,
          project.code,
          ...project.technologies,
        ]
          .join(' ')
          .toLowerCase()
          .includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const detailProject = slug ? getProjectBySlug(slug) : undefined;
  if (detailProject) {
    return <LabProjectDetailView key={detailProject.slug} project={detailProject} />;
  }

  const flagship = getFlagshipProject();

  return (
    <div className="nx-page-enter pt-28 pb-16 sm:pt-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="max-w-3xl space-y-4">
          <div className="flex items-center gap-2.5 font-mono-tech text-[11px] tracking-[0.18em] text-[#C5AA78] uppercase">
            <span className="h-px w-6 bg-[#C5AA78]/50" />
            <span>NEXORA // AI LAB</span>
          </div>
          <h1 className="font-display text-4xl font-semibold tracking-tight text-[#F0F2E9] sm:text-5xl">
            Experimental systems &{' '}
            <span className="font-editorial text-[1.12em] font-normal italic text-[#9BCBB0]">
              personal prototypes.
            </span>
          </h1>
          <p className="text-base leading-relaxed text-[#A5B5AA]">
            Every flagship system built and deployed by Abhishek — spanning modular aerospace physics, AD102 GPU architecture, 3D molecular biology, nuclear fusion, N-body astrophysics, and local-first AI.
          </p>
        </div>

        {/* Flagship Spotlight Banner */}
        <div className="mt-10 grid overflow-hidden rounded-[26px] border border-[#9BCBB0]/18 bg-[#0D211B] lg:grid-cols-12">
          <div className="lg:col-span-7">
            <MediaFrame
              asset={flagship.media}
              aspectClass="aspect-[16/9] lg:h-full lg:aspect-auto"
              priority
              topRightTag="FEATURED BUILD"
            />
          </div>
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono-tech text-[11px] text-[#C5AA78]">
                  {flagship.code}
                </span>
                <StatusBadge label={flagship.status} tone="emerald" />
              </div>
              <h2 className="font-display text-2xl font-semibold text-[#F0F2E9] sm:text-3xl">
                {flagship.name}
              </h2>
              <p className="text-sm leading-relaxed text-[#A5B5AA]">
                {flagship.description}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3 border-t border-[#9BCBB0]/12 pt-5">
              {flagship.liveUrl ? (
                <a
                  href={flagship.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#368363] px-5 py-2.5 text-xs font-semibold text-[#F0F2E9] hover:bg-[#3f9672]"
                >
                  <span>Launch Live 3D</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => openProjectModal(flagship.slug)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#368363] px-5 py-2.5 text-xs font-semibold text-[#F0F2E9] hover:bg-[#3f9672]"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>Quick Overlay</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => navigate(`/lab/${flagship.slug}`)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#C5AA78]/35 bg-[#112D25] px-5 py-2.5 text-xs font-medium text-[#F0F2E9] hover:border-[#C5AA78]"
              >
                <span>Open Full Dossier</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#C5AA78]" />
              </button>
            </div>
          </div>
        </div>

        {/* Search & Category Controls */}
        <div className="mt-12 flex flex-col gap-4 rounded-2xl border border-[#9BCBB0]/14 bg-[#0D211B]/80 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {LAB_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'border-[#C5AA78]/60 bg-[#19382D] text-[#F0F2E9]'
                      : 'border-[#9BCBB0]/15 bg-[#081A16]/70 text-[#A5B5AA] hover:text-[#F0F2E9]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#A5B5AA]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter projects or tech..."
              aria-label="Filter AI Lab projects"
              className="w-full rounded-xl border border-[#9BCBB0]/18 bg-[#081A16] py-2 pr-3 pl-9 text-xs text-[#F0F2E9] placeholder-[#A5B5AA]/60 focus:border-[#C5AA78] focus:outline-none"
            />
          </div>
        </div>

        {/* Project Gallery Grid */}
        {filteredProjects.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-[#9BCBB0]/14 bg-[#0D211B]/60 py-16 text-center">
            <p className="text-sm font-medium text-[#F0F2E9]">
              No lab projects matched your current filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-3 text-xs text-[#C5AA78] hover:underline"
            >
              Reset Lab Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="group nx-surface flex flex-col overflow-hidden rounded-[22px] transition-all duration-300 hover:border-[#C5AA78]/40"
              >
                <MediaFrame
                  asset={project.media}
                  aspectClass="aspect-[16/10]"
                  topRightTag={project.category}
                />

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[#C5AA78]">
                        {project.code} · {project.year}
                      </span>
                      <StatusBadge
                        label={project.status}
                        tone={project.status === 'Active Prototype' ? 'emerald' : 'neutral'}
                      />
                    </div>

                    <h3 className="font-display text-xl font-semibold text-[#F0F2E9]">
                      {project.name}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#A5B5AA] sm:text-sm">
                      {project.summary}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-[#9BCBB0]/14 bg-[#081A16]/70 px-2 py-0.5 font-mono-tech text-[10px] text-[#9BCBB0]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-2 border-t border-[#9BCBB0]/12 pt-4">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => openProjectModal(project.slug)}
                        className="text-xs font-medium text-[#9BCBB0] hover:text-[#F0F2E9]"
                      >
                        Inspect
                      </button>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-xs font-medium text-[#C5AA78] hover:underline"
                        >
                          Live ↗
                        </a>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => navigate(`/lab/${project.slug}`)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#F0F2E9] group-hover:text-[#C5AA78]"
                    >
                      <span>View Project</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Auto-Synced Public GitHub Releases (AETHER-X, Silicon Universe, Tokamak, HELIX, COSMOS, future repos) */}
        <LiveGitHubProjectsRail />
      </div>
    </div>
  );
}
