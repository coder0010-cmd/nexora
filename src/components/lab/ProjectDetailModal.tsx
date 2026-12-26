import { ArrowUpRight, CheckCircle2, Layers, X } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from '../../context/useRouter';
import { getProjectBySlug } from '../../data';
import type { LabProject } from '../../types/content';
import { MediaFrame } from '../ui/MediaFrame';
import { StatusBadge } from '../ui/StatusBadge';

export function ProjectDetailModal() {
  const { activeProjectModalSlug, openProjectModal, navigate } = useRouter();
  const project = activeProjectModalSlug
    ? getProjectBySlug(activeProjectModalSlug)
    : undefined;

  if (!project) return null;

  return (
    <ProjectDetailModalContent
      key={project.slug}
      project={project}
      openProjectModal={openProjectModal}
      navigate={navigate}
    />
  );
}

function ProjectDetailModalContent({
  project,
  openProjectModal,
  navigate,
}: {
  project: LabProject;
  openProjectModal: (slug: string | null) => void;
  navigate: (to: string) => void;
}) {
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);

  const activeMedia = project.gallery[selectedImageIdx] ?? project.media;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.name} details`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#040D0B]/82 p-3 backdrop-blur-md sm:p-6"
      onClick={() => openProjectModal(null)}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[#9BCBB0]/22 bg-[#0D211B] shadow-[0_40px_110px_-20px_rgba(0,0,0,0.95)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#9BCBB0]/14 bg-[#0D211B]/90 px-5 py-4 backdrop-blur-xl sm:px-7">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono-tech text-xs text-[#C5AA78]">
              {project.code}
            </span>
            <span className="text-[#9BCBB0]/30">/</span>
            <span className="text-xs text-[#A5B5AA]">{project.category}</span>
            <StatusBadge label={project.status} tone="emerald" />
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => navigate(`/lab/${project.slug}`)}
              className="hidden items-center gap-1.5 rounded-full border border-[#C5AA78]/35 bg-[#19382D]/70 px-3.5 py-1.5 text-xs font-medium text-[#F0F2E9] transition-colors hover:border-[#C5AA78] sm:inline-flex"
            >
              <span>Full Dossier</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#C5AA78]" />
            </button>
            <button
              type="button"
              onClick={() => openProjectModal(null)}
              aria-label="Close project detail"
              className="rounded-full border border-[#9BCBB0]/18 bg-[#112D25] p-2 text-[#A5B5AA] transition-colors hover:border-[#C5AA78]/45 hover:text-[#F0F2E9]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="space-y-7 p-5 sm:p-8">
          {/* Gallery */}
          <div className="space-y-3">
            <MediaFrame
              asset={activeMedia}
              aspectClass="aspect-[16/9] rounded-2xl border border-[#9BCBB0]/16"
              hoverZoom={false}
              priority
              topRightTag={project.year}
            />
            {project.gallery.length > 1 && (
              <div className="flex flex-wrap gap-2.5">
                {project.gallery.map((img, idx) => (
                  <button
                    key={img.id + idx}
                    type="button"
                    onClick={() => setSelectedImageIdx(idx)}
                    className={`overflow-hidden rounded-xl border transition-all ${
                      idx === selectedImageIdx
                        ? 'border-[#C5AA78] ring-1 ring-[#C5AA78]/40'
                        : 'border-[#9BCBB0]/15 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="h-14 w-24 object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Header & Description */}
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <div>
                <h2 className="font-display text-2xl font-semibold tracking-tight text-[#F0F2E9] sm:text-3xl">
                  {project.name}{' '}
                  {project.italicAccent && (
                    <span className="font-editorial text-[1.12em] font-normal italic text-[#9BCBB0]">
                      — {project.italicAccent}
                    </span>
                  )}
                </h2>
                <p className="mt-1.5 text-sm text-[#C5AA78]">{project.subtitle}</p>
              </div>

              <p className="text-sm leading-relaxed text-[#A5B5AA] sm:text-[15px]">
                {project.description}
              </p>

              <div className="rounded-2xl border border-[#9BCBB0]/14 bg-[#081A16]/70 p-4">
                <div className="mb-2 flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.12em] text-[#9BCBB0] uppercase">
                  <Layers className="h-3.5 w-3.5 text-[#C5AA78]" />
                  <span>Architecture Note</span>
                </div>
                <p className="text-xs leading-relaxed text-[#A5B5AA] sm:text-sm">
                  {project.architectureNotes}
                </p>
              </div>
            </div>

            {/* Specs & Features */}
            <div className="space-y-5 lg:col-span-5">
              <div className="rounded-2xl border border-[#9BCBB0]/14 bg-[#112D25]/65 p-4">
                <h3 className="font-mono-tech text-[11px] tracking-[0.14em] text-[#C5AA78] uppercase">
                  Specifications
                </h3>
                <dl className="mt-3 space-y-2.5">
                  {project.specifications.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex items-baseline justify-between gap-3 border-b border-[#9BCBB0]/10 pb-2 text-xs last:border-0 last:pb-0"
                    >
                      <dt className="text-[#A5B5AA]">{spec.label}</dt>
                      <dd className="text-right font-medium text-[#F0F2E9]">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="space-y-2.5">
                <h3 className="font-mono-tech text-[11px] tracking-[0.14em] text-[#9BCBB0] uppercase">
                  Capabilities & Features
                </h3>
                <ul className="space-y-2">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[#A5B5AA]"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#368363]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[#9BCBB0]/18 bg-[#081A16]/75 px-2.5 py-1 font-mono-tech text-[11px] text-[#9BCBB0]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#C5AA78]/25 bg-[#081A16]/75 px-4 py-3 text-xs text-[#A5B5AA] sm:flex-row sm:items-center">
            <span>{project.credits ?? project.placeholderNotice}</span>
            <div className="flex flex-wrap items-center gap-4">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 font-medium text-[#9BCBB0] hover:underline"
                >
                  <span>Live Site</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              <button
                type="button"
                onClick={() => navigate(`/lab/${project.slug}`)}
                className="inline-flex shrink-0 items-center gap-1.5 font-medium text-[#C5AA78] hover:underline"
              >
                <span>Open Full Project Page</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
