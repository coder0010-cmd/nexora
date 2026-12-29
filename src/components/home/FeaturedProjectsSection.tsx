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
  const secondaryFeatured = getFeaturedProjects()
    .filter((p) => p.id !== flagship.id)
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
          className="mt-12 grid overflow-hidden rounded-[28px] border border-[#9BCBB0]/18 bg-[#0D211B] shadow-[0_32px_80px_-24px_rgba(0,0,0,0.85)] lg:grid-cols-12"
        >
          {/* Left Surface: Editorial manifesto + action chips */}
          <div className="relative flex flex-col justify-between overflow-hidden border-b border-[#9BCBB0]/12 p-6 sm:p-10 lg:col-span-5 lg:border-r lg:border-b-0">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -left-20 h-72 w-72 rounded-full bg-[#368363]/20 blur-3xl"
            />
            <div className="relative space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono-tech text-[11px] tracking-[0.16em] text-[#C5AA78]">
                  {flagship.code} · FLAGSHIP
                </span>
                <StatusBadge label={flagship.status} tone="emerald" />
              </div>

              <h3 className="font-display text-3xl font-semibold tracking-tight text-[#F0F2E9] sm:text-4xl">
                {flagship.name}{' '}
                {flagship.italicAccent && (
                  <span className="block font-editorial text-[1.14em] font-normal italic text-[#9BCBB0]">
                    {flagship.italicAccent}
                  </span>
                )}
              </h3>

              <p className="text-sm leading-relaxed text-[#A5B5AA] sm:text-[15px]">
                {flagship.summary}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {flagship.technologies.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#9BCBB0]/18 bg-[#112D25]/80 px-3 py-1 font-mono-tech text-[10px] text-[#9BCBB0]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative mt-8 space-y-4 border-t border-[#9BCBB0]/12 pt-6">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  data-nx-magnetic
                  onClick={() => openProjectModal(flagship.slug)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#F0F2E9] px-5 py-2.5 text-xs font-semibold text-[#081A16] transition-transform hover:scale-[1.02]"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>Quick Inspect</span>
                </button>
                <button
                  type="button"
                  data-nx-magnetic
                  onClick={() => navigate(`/lab/${flagship.slug}`)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#C5AA78]/35 bg-[#112D25]/80 px-5 py-2.5 text-xs font-medium text-[#F0F2E9] transition-colors hover:border-[#C5AA78]"
                >
                  <span>View Project</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#C5AA78]" />
                </button>
              </div>
              <p className="font-mono-tech text-[10px] text-[#A5B5AA]/80">
                CATEGORY // {flagship.category.toUpperCase()}
              </p>
            </div>
          </div>

          {/* Right Surface: Dramatic Hardware Photography + Dual Micro-Spec Strip */}
          <div className="relative flex flex-col justify-between bg-[#081A16] lg:col-span-7">
            <div className="group relative flex-1 overflow-hidden">
              <MediaFrame
                asset={flagship.media}
                aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[340px]"
                topRightTag={flagship.year}
              />
            </div>

            {/* Dual Spec Overlay Strip */}
            <div className="grid gap-px bg-[#9BCBB0]/12 sm:grid-cols-2">
              {flagship.specifications.slice(0, 2).map((spec) => (
                <div
                  key={spec.label}
                  className="bg-[#0D211B]/95 px-6 py-4 backdrop-blur-md"
                >
                  <div className="font-mono-tech text-[10px] tracking-[0.15em] text-[#C5AA78] uppercase">
                    {spec.label}
                  </div>
                  <div className="mt-1 font-display text-sm font-semibold text-[#F0F2E9]">
                    {spec.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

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
                className={`group nx-surface overflow-hidden rounded-[24px] transition-all duration-300 hover:border-[#C5AA78]/38 ${spanClass} ${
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
                      <span className="font-mono-tech text-[11px] tracking-[0.14em] text-[#C5AA78]">
                        {project.code}
                      </span>
                      <StatusBadge
                        label={project.status}
                        tone={project.status === 'Active Prototype' ? 'emerald' : 'neutral'}
                      />
                    </div>

                    <h3 className="font-display text-xl font-semibold tracking-tight text-[#F0F2E9] sm:text-2xl">
                      {project.name}{' '}
                      {project.italicAccent && (
                        <span className="font-editorial text-[1.08em] font-normal italic text-[#9BCBB0]">
                          — {project.italicAccent}
                        </span>
                      )}
                    </h3>

                    <p className="text-sm leading-relaxed text-[#A5B5AA]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#9BCBB0]/12 pt-4">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => openProjectModal(project.slug)}
                        className="text-xs font-medium text-[#9BCBB0] transition-colors hover:text-[#F0F2E9]"
                      >
                        Quick Spec
                      </button>
                      <button
                        type="button"
                        onClick={() => inspectInAxiom(project)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#C5AA78] transition-colors hover:text-[#F0F2E9]"
                      >
                        <Sparkles className="h-3 w-3" />
                        <span>Ask AXIOM</span>
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigate(`/lab/${project.slug}`)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F0F2E9] transition-colors group-hover:text-[#C5AA78]"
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
