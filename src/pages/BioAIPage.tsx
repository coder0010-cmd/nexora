import { ArrowLeft, Cpu, Dna, GitBranch, Layers, Microscope } from 'lucide-react';
import { lazy, Suspense } from 'react';
import { useRouter } from '../context/useRouter';
import { LabErrorBoundary } from '../helix/components/lab/LabErrorBoundary';
import type { ModuleId } from '../helix/types/helix';

const HelixWorkbench = lazy(() =>
  import('../helix/HelixWorkbench').then((m) => ({ default: m.HelixWorkbench })),
);

const AI_BIOLOGY_PILLARS = [
  {
    icon: Cpu,
    title: 'Protein & Complex Structure Prediction',
    summary:
      'Transformer and geometric attention architectures predict 3D macromolecular folds and interface contacts from sequence alignments, accelerating structural hypothesis generation ahead of cryo-EM and X-ray validation.',
  },
  {
    icon: GitBranch,
    title: 'Genomic Language Models & Variant Scoring',
    summary:
      'Sequence foundation models inspect long-range promoter, splice-site, and exon contexts to prioritize whether point substitutions or indels are likely benign, regulatory, or structurally disruptive.',
  },
  {
    icon: Layers,
    title: 'Epigenomic & Single-Cell Pattern Inference',
    summary:
      'Representation learning synthesizes ATAC-seq chromatin accessibility, CpG methylation, and ChIP-seq histone marks to map how cell types deploy identical DNA sequences selectively.',
  },
  {
    icon: Microscope,
    title: 'Interactive Molecular Intelligence Education',
    summary:
      'Below, the integrated HELIX workbench combines canonical 3D B-DNA geometry with step-by-step cellular simulation timelines and three-layer scientific depth.',
  },
] as const;

const VALID_HELIX_MODULES: ModuleId[] = [
  'overview',
  'architecture',
  'explorer',
  'replication',
  'transcription',
  'translation',
  'chromosomes',
  'mutations',
  'epigenetics',
  'library',
];

export function BioAIPage({ slug }: { slug: string | null }) {
  const { navigate } = useRouter();
  const initialModule: ModuleId =
    slug && VALID_HELIX_MODULES.includes(slug as ModuleId)
      ? (slug as ModuleId)
      : 'overview';

  return (
    <div className="nx-page-enter pt-28 pb-16 sm:pt-34">
      <div className="mx-auto max-w-[1640px] px-4 sm:px-6 lg:px-8">
        {/* Top Back Link & Editorial Masthead */}
        <div className="mx-auto max-w-7xl">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 rounded-full border border-[#9BCBB0]/20 bg-[#112D25]/65 px-4 py-2 text-xs font-medium text-[#A5B5AA] transition-colors hover:border-[#C5AA78]/45 hover:text-[#F0F2E9]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to NEXORA Home</span>
          </button>

          <div className="mt-7 grid items-end gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              <div className="flex items-center gap-2.5 font-mono-tech text-[11px] tracking-[0.18em] text-[#C5AA78] uppercase">
                <span className="h-px w-6 bg-[#C5AA78]/50" />
                <span>NEXORA × HELIX // USE OF AI IN BIOLOGY</span>
              </div>

              <h1 className="font-display text-4xl font-semibold tracking-tight text-[#F0F2E9] sm:text-5xl">
                Artificial intelligence meets{' '}
                <span className="font-editorial text-[1.12em] font-normal italic text-[#9BCBB0]">
                  molecular biology.
                </span>
              </h1>

              <p className="max-w-3xl text-base leading-relaxed text-[#A5B5AA]">
                An aesthetic convergence of computational intelligence and biological structure—exploring how AI models decode macromolecular folding, genomic variation, and chromatin regulation alongside the integrated HELIX 3D DNA workbench.
              </p>
            </div>

            <div className="rounded-2xl border border-[#C5AA78]/30 bg-[#0D211B]/90 p-4 text-xs lg:col-span-4">
              <div className="flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.14em] text-[#C5AA78] uppercase">
                <Dna className="h-3.5 w-3.5" />
                <span>Credits & Provenance</span>
              </div>
              <p className="mt-1.5 leading-relaxed text-[#A5B5AA]">
                NEXORA Platform created by{' '}
                <strong className="font-medium text-[#F0F2E9]">Abhishek</strong>.
                Integrated HELIX Bio-AI Lab built by{' '}
                <strong className="font-medium text-[#F0F2E9]">Abhishek</strong>{' '}
                from an original concept &amp; idea by{' '}
                <strong className="font-medium text-[#C5AA78]">Ved</strong>.
              </p>
            </div>
          </div>

          {/* 4 AI-in-Biology Pillar Cards */}
          <div className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {AI_BIOLOGY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="nx-surface rounded-2xl p-5"
                >
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#C5AA78]/25 bg-[#19382D] text-[#9BCBB0]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h2 className="mt-3 font-display text-sm font-semibold text-[#F0F2E9]">
                    {pillar.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A5B5AA]">
                    {pillar.summary}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Full Embedded Interactive HELIX DNA Laboratory */}
        <div className="mt-10">
          <LabErrorBoundary fallbackTitle="The embedded HELIX Bio-AI lab encountered a loading issue. Tap Retry to reload it cleanly.">
            <Suspense
              fallback={
                <div className="flex min-h-[480px] items-center justify-center rounded-[28px] border border-[#9BCBB0]/20 bg-[#0D211B] p-8 text-sm text-[#A5B5AA]">
                  Loading Integrated 3D Bio-AI Molecular Lab...
                </div>
              }
            >
              <HelixWorkbench initialModule={initialModule} />
            </Suspense>
          </LabErrorBoundary>
        </div>
      </div>
    </div>
  );
}
