import { ArrowRight, Dna, FlaskConical, GitBranch, Layers, Microscope, Sparkles } from 'lucide-react';
import { useRouter } from '../../context/useRouter';
import { MEDIA_ASSETS } from '../../data';
import { MediaFrame } from '../ui/MediaFrame';
import { SectionHeader } from '../ui/SectionHeader';

const BIO_AI_FRONTIERS = [
  {
    icon: Dna,
    code: '01',
    title: '3D Structural Modeling',
    detail:
      'Computational geometry and deep learning illuminate how DNA grooves, histones, and protein domains fold and dock.',
  },
  {
    icon: GitBranch,
    code: '02',
    title: 'Sequence & Variant Decoding',
    detail:
      'Language models and deterministic codon classifiers evaluate how substitutions and indels reshape reading frames.',
  },
  {
    icon: Layers,
    code: '03',
    title: 'Epigenomic & Chromatin Maps',
    detail:
      'Pattern-recognition pipelines analyze CpG methylation and histone acetylation signals governing chromatin accessibility.',
  },
  {
    icon: FlaskConical,
    code: '04',
    title: 'Interactive Laboratory (HELIX)',
    detail:
      'Explore all 10 interactive molecular biology modules—from replication forks to live mutation simulation—directly inside NEXORA.',
  },
] as const;

export function BioAISection() {
  const { navigate, openAxiom } = useRouter();

  return (
    <section className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="04 // USE OF AI IN BIOLOGY"
          title="Decoding life’s molecular architecture,"
          italicAccent="powered by intelligence."
          subtitle="Exploring how artificial intelligence, computational sequence modeling, and interactive 3D structural simulation transform biological research—powered by the integrated HELIX Molecular Lab."
          actionLabel="Open Bio-AI Lab"
          onAction={() => navigate('/bio-ai')}
        />

        {/* Split Editorial Bio-AI Showcase */}
        <div className="mt-12 grid overflow-hidden rounded-[28px] border border-[#9BCBB0]/20 bg-[#0D211B] shadow-[0_32px_90px_-26px_rgba(0,0,0,0.88)] lg:grid-cols-12">
          {/* Left: Scientific Capabilities + Credits */}
          <div className="relative flex flex-col justify-between border-b border-[#9BCBB0]/14 p-6 sm:p-9 lg:col-span-6 lg:border-r lg:border-b-0">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -left-16 h-64 w-64 rounded-full bg-[#368363]/16 blur-3xl"
            />

            <div className="relative space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.16em] text-[#C5AA78] uppercase">
                  <Microscope className="h-3.5 w-3.5" />
                  <span>NEXORA × HELIX INTEGRATION</span>
                </span>
                <span className="rounded-full border border-[#368363]/45 bg-[#112D25] px-3 py-0.5 font-mono-tech text-[10px] text-[#9BCBB0]">
                  3D MOLECULAR WORKBENCH
                </span>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                {BIO_AI_FRONTIERS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.code}
                      className="rounded-2xl border border-[#9BCBB0]/14 bg-[#081A16]/75 p-4 transition-colors hover:border-[#C5AA78]/35"
                    >
                      <div className="flex items-center justify-between">
                        <Icon className="h-4 w-4 text-[#9BCBB0]" />
                        <span className="font-mono-tech text-[10px] text-[#C5AA78]">
                          {item.code}
                        </span>
                      </div>
                      <h3 className="mt-2.5 font-display text-sm font-semibold text-[#F0F2E9]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#A5B5AA]">
                        {item.detail}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="relative mt-7 space-y-4 border-t border-[#9BCBB0]/12 pt-5">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/bio-ai')}
                  className="group inline-flex items-center gap-2 rounded-full bg-[#368363] px-6 py-2.5 text-xs font-semibold text-[#F0F2E9] shadow-[0_12px_28px_-10px_rgba(54,131,99,0.7)] transition-all hover:bg-[#3f9672]"
                >
                  <Dna className="h-3.5 w-3.5" />
                  <span>Launch 3D DNA &amp; Bio-AI Lab</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/bio-ai/mutations')}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#C5AA78]/35 bg-[#112D25]/80 px-5 py-2.5 text-xs font-medium text-[#F0F2E9] transition-colors hover:border-[#C5AA78]"
                >
                  <span>Try Mutation Simulator</span>
                </button>
                <button
                  type="button"
                  onClick={() => openAxiom('Explain DNA double helix & AI in Biology')}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#9BCBB0]/25 bg-[#081A16] px-4 py-2.5 text-xs font-medium text-[#C5AA78] transition-colors hover:border-[#C5AA78]"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Ask AXIOM</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[10px] text-[#A5B5AA]">
                <span>HELIX MODULE · BUILT BY ABHISHEK · IDEA BY VED</span>
                <span className="text-[#C5AA78]">10 MODULES · 3 DEPTH LEVELS</span>
              </div>
            </div>
          </div>

          {/* Right: Bespoke Obsidian & Champagne-Gold DNA Visual */}
          <div className="relative flex flex-col justify-between bg-[#081A16] lg:col-span-6">
            <div className="group relative flex-1 overflow-hidden">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-4 left-4 z-20 h-4 w-4 border-t border-l border-[#C5AA78]/65"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 right-4 z-20 h-4 w-4 border-r border-b border-[#C5AA78]/65"
              />
              <MediaFrame
                asset={MEDIA_ASSETS.bioAiHelix}
                aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[380px]"
                topRightTag="AI × BIOLOGY"
              />
            </div>

            <div className="grid gap-px bg-[#9BCBB0]/12 sm:grid-cols-2">
              <div className="bg-[#0D211B]/95 px-5 py-4">
                <div className="font-mono-tech text-[10px] tracking-[0.14em] text-[#C5AA78] uppercase">
                  Structural Geometry
                </div>
                <div className="mt-1 font-display text-sm font-semibold text-[#F0F2E9]">
                  Interactive 3D B-DNA (~3.4 nm Pitch)
                </div>
              </div>
              <div className="bg-[#0D211B]/95 px-5 py-4">
                <div className="font-mono-tech text-[10px] tracking-[0.14em] text-[#C5AA78] uppercase">
                  Curriculum Depth
                </div>
                <div className="mt-1 font-display text-sm font-semibold text-[#F0F2E9]">
                  Foundation · Advanced · Research
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
