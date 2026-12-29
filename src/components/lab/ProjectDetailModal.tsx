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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#010102]/82 p-3 backdrop-blur-md sm:p-6"
      onClick={() => openProjectModal(null)}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[#c8ced8]/22 bg-[#0c0d10] shadow-[0_40px_110px_-20px_rgba(0,0,0,0.95)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#c8ced8]/14 bg-[#0c0d10]/90 px-5 py-4 backdrop-blur-xl sm:px-7">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono-tech text-xs text-[#d8dce3]">
              {project.code}
            </span>
            <span className="text-[#c8ced8]/30">/</span>
            <span className="text-xs text-[#9399a6]">{project.category}</span>
            <StatusBadge label={project.status} tone="emerald" />
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => navigate(`/lab/${project.slug}`)}
              className="hidden items-center gap-1.5 rounded-full border border-[#d8dce3]/35 bg-[#1a1c22]/70 px-3.5 py-1.5 text-xs font-medium text-[#f5f6f8] transition-colors hover:border-[#d8dce3] sm:inline-flex"
            >
              <span>Full Dossier</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#d8dce3]" />
            </button>
            <button
              type="button"
              onClick={() => openProjectModal(null)}
              aria-label="Close project detail"
              className="rounded-full border border-[#c8ced8]/18 bg-[#111216] p-2 text-[#9399a6] transition-colors hover:border-[#d8dce3]/45 hover:text-[#f5f6f8]"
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
              aspectClass="aspect-[16/9] rounded-2xl border border-[#c8ced8]/16"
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
                        ? 'border-[#d8dce3] ring-1 ring-[#d8dce3]/40'
                        : 'border-[#c8ced8]/15 opacity-70 hover:opacity-100'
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
                <h2 className="font-display text-2xl font-semibold tracking-tight text-[#f5f6f8] sm:text-3xl">
                  {project.name}{' '}
                  {project.italicAccent && (
                    <span className="font-editorial text-[1.12em] font-normal italic text-[#c8ced8]">
                      — {project.italicAccent}
                    </span>
                  )}
                </h2>
                <p className="mt-1.5 text-sm text-[#d8dce3]">{project.subtitle}</p>
              </div>

              <p className="text-sm leading-relaxed text-[#9399a6] sm:text-[15px]">
                {project.description}
              </p>

              <div className="rounded-2xl border border-[#c8ced8]/14 bg-[#060608]/70 p-4">
                <div className="mb-2 flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.12em] text-[#c8ced8] uppercase">
                  <Layers className="h-3.5 w-3.5 text-[#d8dce3]" />
                  <span>Architecture Note</span>
                </div>
                <p className="text-xs leading-relaxed text-[#9399a6] sm:text-sm">
                  {project.architectureNotes}
                </p>
              </div>
            </div>

            {/* Specs & Features */}
            <div className="space-y-5 lg:col-span-5">
              <div className="rounded-2xl border border-[#c8ced8]/14 bg-[#111216]/65 p-4">
                <h3 className="font-mono-tech text-[11px] tracking-[0.14em] text-[#d8dce3] uppercase">
                  Specifications
                </h3>
                <dl className="mt-3 space-y-2.5">
                  {project.specifications.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex items-baseline justify-between gap-3 border-b border-[#c8ced8]/10 pb-2 text-xs last:border-0 last:pb-0"
                    >
                      <dt className="text-[#9399a6]">{spec.label}</dt>
                      <dd className="text-right font-medium text-[#f5f6f8]">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="space-y-2.5">
                <h3 className="font-mono-tech text-[11px] tracking-[0.14em] text-[#c8ced8] uppercase">
                  Capabilities & Features
                </h3>
                <ul className="space-y-2">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[#9399a6]"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#cfd5de]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[#c8ced8]/18 bg-[#060608]/75 px-2.5 py-1 font-mono-tech text-[11px] text-[#c8ced8]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#d8dce3]/25 bg-[#060608]/75 px-4 py-3 text-xs text-[#9399a6] sm:flex-row sm:items-center">
            <span>{project.credits ?? project.placeholderNotice}</span>
            <div className="flex flex-wrap items-center gap-4">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 font-medium text-[#c8ced8] hover:underline"
                >
                  <span>Live Site</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              <button
                type="button"
                onClick={() => navigate(`/lab/${project.slug}`)}
                className="inline-flex shrink-0 items-center gap-1.5 font-medium text-[#d8dce3] hover:underline"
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
