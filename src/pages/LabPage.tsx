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
  'Biomedical & Anatomy',
  'Quantum Computing',
  'Chemistry & Materials',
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
          className="inline-flex items-center gap-2 rounded-full border border-[#c8ced8]/20 bg-[#111216]/65 px-4 py-2 text-xs font-medium text-[#9399a6] transition-colors hover:border-[#d8dce3]/45 hover:text-[#f5f6f8]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to AI Lab</span>
        </button>

        {/* Header */}
        <div className="mt-8 space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono-tech text-xs tracking-[0.16em] text-[#d8dce3]">
              {project.code}
            </span>
            <span className="text-[#c8ced8]/30">/</span>
            <span className="text-xs text-[#c8ced8]">{project.category}</span>
            <StatusBadge label={project.status} tone="emerald" />
            <span className="font-mono-tech text-xs text-[#9399a6]">{project.year}</span>
          </div>

          <h1 className="font-display text-3xl font-semibold tracking-tight text-[#f5f6f8] sm:text-5xl">
            {project.name}{' '}
            {project.italicAccent && (
              <span className="font-editorial text-[1.12em] font-normal italic text-[#c8ced8]">
                — {project.italicAccent}
              </span>
            )}
          </h1>

          <p className="max-w-3xl text-base leading-relaxed text-[#9399a6] sm:text-lg">
            {project.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {project.internalRoute && (
              <button
                type="button"
                onClick={() => navigate(project.internalRoute!)}
                className="inline-flex items-center gap-2 rounded-full bg-[#cfd5de] px-5 py-2.5 text-xs font-semibold text-[#050507] hover:bg-[#f5f6f8]"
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
                className="inline-flex items-center gap-2 rounded-full border border-[#d8dce3]/45 bg-[#111216] px-5 py-2.5 text-xs font-medium text-[#f5f6f8] hover:border-[#d8dce3]"
              >
                <span>Launch Live Site</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#d8dce3]" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#c8ced8]/25 bg-[#060608] px-5 py-2.5 text-xs font-medium text-[#c8ced8] hover:border-[#c8ced8]/55 hover:text-[#f5f6f8]"
              >
                <span>GitHub Repo</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            {project.credits && (
              <span className="font-mono-tech text-[11px] text-[#d8dce3]">
                {project.credits}
              </span>
            )}
          </div>
        </div>

        {/* Visual Showcase Gallery */}
        <div className="mt-9 space-y-3">
          <MediaFrame
            asset={activeMedia}
            aspectClass="aspect-[16/9] rounded-[26px] border border-[#c8ced8]/18"
            hoverZoom={false}
            priority
            topRightTag={project.category}
          />
          {activeMedia.caption && (
            <p className="font-mono-tech text-[11px] text-[#9399a6]">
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
                      ? 'border-[#d8dce3] ring-2 ring-[#d8dce3]/35'
                      : 'border-[#c8ced8]/16 opacity-65 hover:opacity-100'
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
              <h2 className="font-mono-tech text-xs tracking-[0.16em] text-[#d8dce3] uppercase">
                Overview & System Intent
              </h2>
              <p className="text-base leading-relaxed text-[#f5f6f8]/90">
                {project.description}
              </p>
            </section>

            <section className="nx-surface rounded-2xl p-6">
              <div className="mb-3 flex items-center gap-2 font-mono-tech text-xs tracking-[0.14em] text-[#c8ced8] uppercase">
                <Layers className="h-4 w-4 text-[#d8dce3]" />
                <span>Architectural Design Notes</span>
              </div>
              <p className="text-sm leading-relaxed text-[#9399a6]">
                {project.architectureNotes}
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-mono-tech text-xs tracking-[0.16em] text-[#d8dce3] uppercase">
                Key Features & Design Focus
              </h2>
              <ul className="space-y-3">
                {project.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-3 rounded-xl border border-[#c8ced8]/12 bg-[#0c0d10]/75 p-4 text-sm text-[#f5f6f8]/90"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#cfd5de]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="nx-surface rounded-2xl p-6">
              <h2 className="font-mono-tech text-xs tracking-[0.16em] text-[#d8dce3] uppercase">
                System Specifications
              </h2>
              <dl className="mt-4 space-y-3">
                {project.specifications.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-baseline justify-between gap-4 border-b border-[#c8ced8]/12 pb-3 text-sm last:border-0 last:pb-0"
                  >
                    <dt className="text-[#9399a6]">{spec.label}</dt>
                    <dd className="text-right font-medium text-[#f5f6f8]">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="nx-surface rounded-2xl p-6">
              <h2 className="font-mono-tech text-xs tracking-[0.16em] text-[#c8ced8] uppercase">
                Technologies & Stack Concepts
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[#c8ced8]/20 bg-[#060608]/80 px-3 py-1.5 font-mono-tech text-xs text-[#c8ced8]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#d8dce3]/25 bg-[#0c0d10]/80 p-5 text-xs leading-relaxed text-[#9399a6]">
              {project.placeholderNotice}
            </div>
          </aside>
        </div>

        {/* Related Lab Projects */}
        <div className="mt-16 border-t border-[#c8ced8]/14 pt-12">
          <h2 className="font-display text-2xl font-semibold text-[#f5f6f8]">
            More in <span className="font-editorial italic text-[#c8ced8]">AI Lab</span>
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {related.map((item) => (
              <article
                key={item.id}
                onClick={() => navigate(`/lab/${item.slug}`)}
                className="group nx-surface flex cursor-pointer flex-col overflow-hidden rounded-2xl transition-colors hover:border-[#d8dce3]/40"
              >
                <MediaFrame asset={item.media} aspectClass="aspect-[16/9]" topRightTag={item.category} />
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <span className="font-mono-tech text-[10px] text-[#d8dce3]">
                      {item.code}
                    </span>
                    <h3 className="mt-1 font-display text-lg font-semibold text-[#f5f6f8]">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#9399a6]">{item.summary}</p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#c8ced8]">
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
          <div className="flex items-center gap-2.5 font-mono-tech text-[11px] tracking-[0.18em] text-[#d8dce3] uppercase">
            <span className="h-px w-6 bg-[#d8dce3]/50" />
            <span>NEXORA // AI LAB</span>
          </div>
          <h1 className="font-display text-4xl font-semibold tracking-tight text-[#f5f6f8] sm:text-5xl">
            Experimental systems &{' '}
            <span className="font-editorial text-[1.12em] font-normal italic text-[#c8ced8]">
              personal prototypes.
            </span>
          </h1>
          <p className="text-base leading-relaxed text-[#9399a6]">
            Every flagship system built and deployed by Abhishek — spanning modular aerospace physics, AD102 GPU architecture, 3D molecular biology, nuclear fusion, N-body astrophysics, and local-first AI.
          </p>
        </div>

        {/* Flagship Spotlight Banner */}
        <div className="mt-10 grid overflow-hidden rounded-[26px] border border-[#c8ced8]/18 bg-[#0c0d10] lg:grid-cols-12">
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
                <span className="font-mono-tech text-[11px] text-[#d8dce3]">
                  {flagship.code}
                </span>
                <StatusBadge label={flagship.status} tone="emerald" />
              </div>
              <h2 className="font-display text-2xl font-semibold text-[#f5f6f8] sm:text-3xl">
                {flagship.name}
              </h2>
              <p className="text-sm leading-relaxed text-[#9399a6]">
                {flagship.description}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3 border-t border-[#c8ced8]/12 pt-5">
              {flagship.liveUrl ? (
                <a
                  href={flagship.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#cfd5de] px-5 py-2.5 text-xs font-semibold text-[#050507] hover:bg-[#f5f6f8]"
                >
                  <span>Launch Live 3D</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => openProjectModal(flagship.slug)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#cfd5de] px-5 py-2.5 text-xs font-semibold text-[#050507] hover:bg-[#f5f6f8]"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>Quick Overlay</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => navigate(`/lab/${flagship.slug}`)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#d8dce3]/35 bg-[#111216] px-5 py-2.5 text-xs font-medium text-[#f5f6f8] hover:border-[#d8dce3]"
              >
                <span>Open Full Dossier</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#d8dce3]" />
              </button>
            </div>
          </div>
        </div>

        {/* Search & Category Controls */}
        <div className="mt-12 flex flex-col gap-4 rounded-2xl border border-[#c8ced8]/14 bg-[#0c0d10]/80 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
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
                      ? 'border-[#d8dce3]/60 bg-[#1a1c22] text-[#f5f6f8]'
                      : 'border-[#c8ced8]/15 bg-[#060608]/70 text-[#9399a6] hover:text-[#f5f6f8]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#9399a6]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter projects or tech..."
              aria-label="Filter AI Lab projects"
              className="w-full rounded-xl border border-[#c8ced8]/18 bg-[#060608] py-2 pr-3 pl-9 text-xs text-[#f5f6f8] placeholder-[#9399a6]/60 focus:border-[#d8dce3] focus:outline-none"
            />
          </div>
        </div>

        {/* Project Gallery Grid */}
        {filteredProjects.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-[#c8ced8]/14 bg-[#0c0d10]/60 py-16 text-center">
            <p className="text-sm font-medium text-[#f5f6f8]">
              No lab projects matched your current filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-3 text-xs text-[#d8dce3] hover:underline"
            >
              Reset Lab Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="group nx-surface flex flex-col overflow-hidden rounded-[22px] transition-all duration-300 hover:border-[#d8dce3]/40"
              >
                <MediaFrame
                  asset={project.media}
                  aspectClass="aspect-[16/10]"
                  topRightTag={project.category}
                />

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[#d8dce3]">
                        {project.code} · {project.year}
                      </span>
                      <StatusBadge
                        label={project.status}
                        tone={project.status === 'Active Prototype' ? 'emerald' : 'neutral'}
                      />
                    </div>

                    <h3 className="font-display text-xl font-semibold text-[#f5f6f8]">
                      {project.name}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#9399a6] sm:text-sm">
                      {project.summary}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-[#c8ced8]/14 bg-[#060608]/70 px-2 py-0.5 font-mono-tech text-[10px] text-[#c8ced8]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-2 border-t border-[#c8ced8]/12 pt-4">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => openProjectModal(project.slug)}
                        className="text-xs font-medium text-[#c8ced8] hover:text-[#f5f6f8]"
                      >
                        Inspect
                      </button>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-xs font-medium text-[#d8dce3] hover:underline"
                        >
                          Live ↗
                        </a>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => navigate(`/lab/${project.slug}`)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#f5f6f8] group-hover:text-[#d8dce3]"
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
