import { ArrowUpRight, Eye, Sparkles } from 'lucide-react';
import { useRouter } from '../../context/useRouter';
import { useWorkspace } from '../../context/useWorkspace';
import { getFeaturedProjects, getFlagshipProject } from '../../data';
import type { LabProject } from '../../types/content';
import { MediaFrame } from '../ui/MediaFrame';
import { SectionHeader } from '../ui/SectionHeader';
import { StatusBadge } from '../ui/StatusBadge';

export function FeaturedProjectsSection() {
  const { navigate, openProjectModal, openAxiom } = useRouter();
  const { setFocusedEntity } = useWorkspace();
  const flagship = getFlagshipProject();
  const newLiveLabs = getFeaturedProjects().filter((p) =>
    ['proj-atlas', 'proj-quantum', 'proj-alchemy', 'proj-vitalis'].includes(p.id),
  );
  const secondaryFeatured = getFeaturedProjects()
    .filter(
      (p) =>
        p.id !== flagship.id &&
        !['proj-atlas', 'proj-quantum', 'proj-alchemy', 'proj-vitalis'].includes(p.id),
    )
    .slice(0, 3);

  const inspectInAxiom = (project: LabProject) => {
    setFocusedEntity({
      kind: 'project',
      id: project.id,
      code: `${project.code} · ${project.category.toUpperCase()}`,
      label: project.name,
      subtitle: project.italicAccent ?? project.status,
      summary: project.summary,
      specs: project.specifications.slice(0, 4).map((s) => ({
        label: s.label,
        value: s.value,
      })),
      tags: project.technologies.slice(0, 4),
      route: `/lab/${project.slug}`,
      externalUrl: project.liveUrl,
    });
    openAxiom();
  };

  return (
    <section
      id="featured-builds"
      data-nx-section="featured-builds"
      data-nx-module="MOD_03 // LIVE_BUILDS"
      className="nx-section-bp relative py-16 sm:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="03 // AI LAB SHOWCASE"
          title="Real builds &"
          italicAccent="live interactive labs."
          subtitle="Explore every live platform built by Abhishek across modular aerospace physics, GPU microarchitecture, 3D molecular biology, nuclear fusion, and astrophysics."
          actionLabel="Explore Full AI Lab"
          onAction={() => navigate('/lab')}
        />

        {/* Flagship Asymmetric Split Stage (inspired by atmospheric editorial split layout) */}
        <div
          data-nx-spotlight
          className="mt-12 grid overflow-hidden rounded-[28px] border border-[#c8ced8]/18 bg-[#0c0d10] shadow-[0_32px_80px_-24px_rgba(0,0,0,0.85)] lg:grid-cols-12"
        >
          {/* Left Surface: Editorial manifesto + action chips */}
          <div className="relative flex flex-col justify-between overflow-hidden border-b border-[#c8ced8]/12 p-6 sm:p-10 lg:col-span-5 lg:border-r lg:border-b-0">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -left-20 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(207,213,222,0.22)_0%,transparent_70%)]"
            />
            <div className="relative space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono-tech text-[11px] tracking-[0.16em] text-[#d8dce3]">
                  {flagship.code} · FLAGSHIP
                </span>
                <StatusBadge label={flagship.status} tone="emerald" />
              </div>

              <h3 className="font-display text-3xl font-semibold tracking-tight text-[#f5f6f8] sm:text-4xl">
                {flagship.name}{' '}
                {flagship.italicAccent && (
                  <span className="block font-editorial text-[1.14em] font-normal italic text-[#c8ced8]">
                    {flagship.italicAccent}
                  </span>
                )}
              </h3>

              <p className="text-sm leading-relaxed text-[#9399a6] sm:text-[15px]">
                {flagship.summary}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {flagship.technologies.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#c8ced8]/18 bg-[#111216]/80 px-3 py-1 font-mono-tech text-[10px] text-[#c8ced8]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative mt-8 space-y-4 border-t border-[#c8ced8]/12 pt-6">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  data-nx-magnetic
                  onClick={() => openProjectModal(flagship.slug)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#f5f6f8] px-5 py-2.5 text-xs font-semibold text-[#060608] transition-transform hover:scale-[1.02]"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>Quick Inspect</span>
                </button>
                <button
                  type="button"
                  data-nx-magnetic
                  onClick={() => navigate(`/lab/${flagship.slug}`)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#d8dce3]/35 bg-[#111216]/80 px-5 py-2.5 text-xs font-medium text-[#f5f6f8] transition-colors hover:border-[#d8dce3]"
                >
                  <span>View Project</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#d8dce3]" />
                </button>
              </div>
              <p className="font-mono-tech text-[10px] text-[#9399a6]/80">
                CATEGORY // {flagship.category.toUpperCase()}
              </p>
            </div>
          </div>

          {/* Right Surface: Dramatic Hardware Photography + Dual Micro-Spec Strip */}
          <div className="relative flex flex-col justify-between bg-[#060608] lg:col-span-7">
            <div className="group relative flex-1 overflow-hidden">
              <MediaFrame
                asset={flagship.media}
                aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[340px]"
                topRightTag={flagship.year}
              />
            </div>

            {/* Dual Spec Overlay Strip */}
            <div className="grid gap-px bg-[#c8ced8]/12 sm:grid-cols-2">
              {flagship.specifications.slice(0, 2).map((spec) => (
                <div
                  key={spec.label}
                  className="bg-[#0c0d10]/95 px-6 py-4 backdrop-blur-md"
                >
                  <div className="font-mono-tech text-[10px] tracking-[0.15em] text-[#d8dce3] uppercase">
                    {spec.label}
                  </div>
                  <div className="mt-1 font-display text-sm font-semibold text-[#f5f6f8]">
                    {spec.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* NEW 2026 LIVE 3D LABS — Crisp Preview Thumbnails Visible Before Click */}
        {newLiveLabs.length > 0 && (
          <div className="mt-10 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.16em] text-[#d8dce3] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span>LIVE 3D SCIENTIFIC LABS // AXIOM INTEGRATED</span>
              </div>
              <span className="font-mono-tech text-[10px] text-[#9399a6]">
                {newLiveLabs.length} Interactive Releases · Preview &amp; Launch
              </span>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {newLiveLabs.map((project) => (
                <article
                  key={project.id}
                  data-nx-spotlight
                  className="group nx-surface flex flex-col overflow-hidden rounded-[24px] transition-all duration-300 hover:border-[#d8dce3]/45"
                >
                  <a
                    href={project.liveUrl ?? `#/lab/${project.slug}`}
                    target={project.liveUrl ? '_blank' : undefined}
                    rel={project.liveUrl ? 'noreferrer' : undefined}
                    className="relative block aspect-[16/9] w-full overflow-hidden border-b border-[#c8ced8]/12 bg-[#060608]"
                  >
                    <img
                      src={project.media.src}
                      alt={project.media.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060608]/80 via-transparent to-transparent" />
                    <span className="absolute top-3.5 right-3.5 rounded-md border border-white/15 bg-[#060608]/80 px-2.5 py-1 font-mono-tech text-[9.5px] tracking-wider text-[#f5f6f8] uppercase backdrop-blur-sm">
                      {project.category}
                    </span>
                  </a>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono-tech text-[11px] tracking-[0.14em] text-[#d8dce3]">
                          {project.code} · {project.year}
                        </span>
                        <StatusBadge label="LIVE · AXIOM" tone="emerald" />
                      </div>

                      <h3 className="font-display text-xl font-semibold tracking-tight text-[#f5f6f8] sm:text-2xl">
                        {project.name}{' '}
                        {project.italicAccent && (
                          <span className="font-editorial text-[1.06em] font-normal italic text-[#c8ced8]">
                            — {project.italicAccent}
                          </span>
                        )}
                      </h3>

                      <p className="text-xs leading-relaxed text-[#9399a6] sm:text-sm">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#c8ced8]/12 pt-4">
                      <div className="flex flex-wrap items-center gap-2.5">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 rounded-full bg-[#f5f6f8] px-3.5 py-1.5 text-[11px] font-semibold text-[#060608] transition hover:scale-[1.02]"
                          >
                            <span>Launch Live</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => inspectInAxiom(project)}
                          className="inline-flex items-center gap-1 rounded-full border border-[#d8dce3]/30 bg-[#111216] px-3 py-1.5 text-[11px] font-medium text-[#d8dce3] hover:border-[#d8dce3]"
                        >
                          <Sparkles className="h-3 w-3" />
                          <span>Ask AXIOM</span>
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => navigate(`/lab/${project.slug}`)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#c8ced8] hover:text-white"
                      >
                        <span>Dossier</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Editorial Asymmetric Grid for Remaining Featured Projects */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {secondaryFeatured.map((project, idx) => {
            const spanClass =
              idx === 0
                ? 'lg:col-span-5'
                : idx === 1
                  ? 'lg:col-span-7'
                  : 'lg:col-span-12';

            const isWideRow = idx === 2;

            return (
              <article
                key={project.id}
                className={`group nx-surface overflow-hidden rounded-[24px] transition-all duration-300 hover:border-[#d8dce3]/38 ${spanClass} ${
                  isWideRow ? 'grid lg:grid-cols-12' : 'flex flex-col'
                }`}
              >
                <div className={isWideRow ? 'lg:col-span-6' : ''}>
                  <MediaFrame
                    asset={project.media}
                    aspectClass={
                      isWideRow
                        ? 'aspect-[16/9] lg:h-full lg:aspect-auto'
                        : 'aspect-[16/10]'
                    }
                    topRightTag={project.category}
                  />
                </div>

                <div
                  className={`flex flex-1 flex-col justify-between p-6 sm:p-7 ${
                    isWideRow ? 'lg:col-span-6 lg:p-8' : ''
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-tech text-[11px] tracking-[0.14em] text-[#d8dce3]">
                        {project.code}
                      </span>
                      <StatusBadge
                        label={project.status}
                        tone={project.status === 'Active Prototype' ? 'emerald' : 'neutral'}
                      />
                    </div>

                    <h3 className="font-display text-xl font-semibold tracking-tight text-[#f5f6f8] sm:text-2xl">
                      {project.name}{' '}
                      {project.italicAccent && (
                        <span className="font-editorial text-[1.08em] font-normal italic text-[#c8ced8]">
                          — {project.italicAccent}
                        </span>
                      )}
                    </h3>

                    <p className="text-sm leading-relaxed text-[#9399a6]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#c8ced8]/12 pt-4">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => openProjectModal(project.slug)}
                        className="text-xs font-medium text-[#c8ced8] transition-colors hover:text-[#f5f6f8]"
                      >
                        Quick Spec
                      </button>
                      <button
                        type="button"
                        onClick={() => inspectInAxiom(project)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#d8dce3] transition-colors hover:text-[#f5f6f8]"
                      >
                        <Sparkles className="h-3 w-3" />
                        <span>Ask AXIOM</span>
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigate(`/lab/${project.slug}`)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#f5f6f8] transition-colors group-hover:text-[#d8dce3]"
                    >
                      <span>View Project</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
