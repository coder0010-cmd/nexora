import { ArrowUpRight, Database, FileCode2, Layers } from 'lucide-react';
import { MediaFrame } from '../components/ui/MediaFrame';
import { useRouter } from '../context/useRouter';
import { MEDIA_ASSETS, SITE_CONFIG } from '../data';

export function AboutPage() {
  const { navigate } = useRouter();
  const { aboutShort } = SITE_CONFIG;

  return (
    <div className="nx-page-enter pt-28 pb-16 sm:pt-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Intro */}
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <div className="flex items-center gap-2.5 font-mono-tech text-[11px] tracking-[0.18em] text-[#C5AA78] uppercase">
              <span className="h-px w-6 bg-[#C5AA78]/50" />
              <span>ABOUT NEXORA</span>
            </div>

            <h1 className="font-display text-4xl font-semibold tracking-tight text-[#f1f5fb] sm:text-5xl">
              An independent sanctuary for{' '}
              <span className="font-editorial text-[1.12em] font-normal italic text-[#8fb8e8]">
                AI craft, silicon & inquiry.
              </span>
            </h1>

            <div className="space-y-4 text-base leading-relaxed text-[#94a5bd]">
              {aboutShort.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <p>
                Created and engineered by{' '}
                <strong className="font-medium text-[#f1f5fb]">Abhishek</strong> as a calm,
                enduring workspace where experimental prototypes, AI utilities, and the
                integrated{' '}
                <strong className="font-medium text-[#8fb8e8]">HELIX Bio-AI DNA Lab</strong>{' '}
                (concept &amp; idea by{' '}
                <strong className="font-medium text-[#C5AA78]">Ved</strong>) live under one
                cohesive architecture—without corporate hype or fabricated milestones.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-[#8fb8e8]/20 bg-[#0a1222] p-2">
              <MediaFrame
                asset={MEDIA_ASSETS.heroChip}
                aspectClass="aspect-[4/3] rounded-2xl"
                topRightTag="CREATED BY ABHISHEK"
              />
            </div>
          </div>
        </div>

        {/* Three Pillars */}
        <section className="mt-16 border-t border-[#8fb8e8]/14 pt-12">
          <h2 className="font-display text-2xl font-semibold text-[#f1f5fb] sm:text-3xl">
            Platform{' '}
            <span className="font-editorial italic text-[#8fb8e8]">Architecture</span>
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            <div className="nx-surface flex flex-col justify-between rounded-2xl p-6">
              <div>
                <span className="font-mono-tech text-xs text-[#C5AA78]">01 // LAB</span>
                <h3 className="mt-2 font-display text-xl font-semibold text-[#f1f5fb]">
                  AI Lab
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#94a5bd]">
                  Personal engineering prototypes, quantized edge modules, optical matrix studies, and embodied system experiments.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/lab')}
                className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#8fb8e8] hover:text-[#C5AA78]"
              >
                <span>Visit AI Lab</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="nx-surface flex flex-col justify-between rounded-2xl p-6">
              <div>
                <span className="font-mono-tech text-xs text-[#C5AA78]">02 // TOOLS</span>
                <h3 className="mt-2 font-display text-xl font-semibold text-[#f1f5fb]">
                  AI Tools
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#94a5bd]">
                  Clean, distraction-free utility prototypes built with structured parameter contracts so real inference pipelines connect seamlessly later.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/tools')}
                className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#8fb8e8] hover:text-[#C5AA78]"
              >
                <span>Visit AI Tools</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="nx-surface flex flex-col justify-between rounded-2xl p-6">
              <div>
                <span className="font-mono-tech text-xs text-[#C5AA78]">03 // BIO-AI</span>
                <h3 className="mt-2 font-display text-xl font-semibold text-[#f1f5fb]">
                  AI in Biology
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#94a5bd]">
                  Integrated HELIX 3D DNA molecular intelligence lab covering architecture, replication, translation, and genetic mutations.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/bio-ai')}
                className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#8fb8e8] hover:text-[#C5AA78]"
              >
                <span>Open Bio-AI Lab</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="nx-surface flex flex-col justify-between rounded-2xl p-6">
              <div>
                <span className="font-mono-tech text-xs text-[#C5AA78]">
                  04 // EXPLORER &amp; RESEARCH
                </span>
                <h3 className="mt-2 font-display text-xl font-semibold text-[#f1f5fb]">
                  Publication &amp; Archive
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#94a5bd]">
                  Longform dispatches across semiconductors, quantum control, robotics, and structured research notes documenting open engineering questions.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/explorer')}
                className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#8fb8e8] hover:text-[#C5AA78]"
              >
                <span>Visit Tech Explorer</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </section>

        {/* Content Management Readiness Blueprint */}
        <section className="nx-surface-elevated mt-16 rounded-[28px] p-6 sm:p-9">
          <div className="max-w-3xl space-y-3">
            <span className="font-mono-tech text-[11px] tracking-[0.16em] text-[#C5AA78] uppercase">
              PHASE 01 // CONTENT & RUNTIME READINESS
            </span>
            <h2 className="font-display text-2xl font-semibold text-[#f1f5fb] sm:text-3xl">
              Engineered to grow without redesign.
            </h2>
            <p className="text-sm leading-relaxed text-[#94a5bd] sm:text-base">
              Every card, editorial view, image slot, and interactive tool workbench reads from strongly typed schemas separate from UI components—making content replacement and backend integration direct.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-[#8fb8e8]/14 bg-[#060b16]/75 p-5">
              <Database className="h-5 w-5 text-[#8fb8e8]" />
              <h3 className="mt-3 font-display text-sm font-semibold text-[#f1f5fb]">
                Decoupled Data Schemas
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#94a5bd]">
                Projects, Tools, Articles, and Research entries live inside typed registries under <code className="text-[#8fb8e8]">src/data/</code> with centralized selectors.
              </p>
            </div>

            <div className="rounded-2xl border border-[#8fb8e8]/14 bg-[#060b16]/75 p-5">
              <Layers className="h-5 w-5 text-[#C5AA78]" />
              <h3 className="mt-3 font-display text-sm font-semibold text-[#f1f5fb]">
                Centralized Media Registry
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#94a5bd]">
                All photographic and visual slots resolve through <code className="text-[#8fb8e8]">MEDIA_ASSETS</code>, ready for local swaps or remote CDN URLs.
              </p>
            </div>

            <div className="rounded-2xl border border-[#8fb8e8]/14 bg-[#060b16]/75 p-5">
              <FileCode2 className="h-5 w-5 text-[#8fb8e8]" />
              <h3 className="mt-3 font-display text-sm font-semibold text-[#f1f5fb]">
                Typed Tool Adapter Hooks
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#94a5bd]">
                Each AI Tool carries an explicit <code className="text-[#8fb8e8]">integrationHook</code> schema so real model endpoints bind cleanly into existing UI controls.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
