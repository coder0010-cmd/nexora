import { ArrowLeft, Cpu, ExternalLink, Flame, Layers, Zap } from 'lucide-react';
import { lazy, Suspense } from 'react';
import { useRouter } from '../context/useRouter';
import { LabErrorBoundary } from '../helix/components/lab/LabErrorBoundary';
import type { SectionId } from '../silicon/types/silicon';

const SiliconWorkbench = lazy(() =>
  import('../silicon/SiliconWorkbench').then((m) => ({ default: m.SiliconWorkbench })),
);

const SILICON_PILLARS = [
  {
    icon: Cpu,
    title: 'Macro to Microscopic Drill-Down',
    summary:
      'Step smoothly from triple-slot cooler assembly & PCB down through the AD102 die, GPC, TPC, SM (sm_89), CUDA FMA datapath, CMOS gates, MOSFET, and diamond-cubic silicon lattice.',
  },
  {
    icon: Layers,
    title: '20 Independently Explodable Parts',
    summary:
      'Inspect fans, vapor chamber, heat pipes, fins, GDDR6X ring, multi-phase VRM, PCIe ×16 fingers, 12VHPWR, internal copper planes, and BGA solder spheres.',
  },
  {
    icon: Zap,
    title: '13 Live Physics & GPU Simulators',
    summary:
      'Test MOSFET I_D–V_DS, CMOS inverter VTC, logic gates, Varshni bandgap, PN junctions, SRAM/DRAM refresh, thermal R_th chain, warps, BVH ray tracing, and 4×4 Tensor MMA.',
  },
  {
    icon: Flame,
    title: 'Verified Ada AD102 Reference',
    summary:
      'Specifications grounded in official NVIDIA Ada Lovelace documentation (76.3B transistors, 608.4 mm², 144 SMs full die, 96 MB L2) clearly distinguishing confirmed facts from schematics.',
  },
] as const;

const VALID_SECTIONS: SectionId[] = [
  'overview',
  'assembly',
  'architecture',
  'sm-lab',
  'cuda-lab',
  'tensor-lab',
  'rt-lab',
  'memory-arch',
  'physics',
  'transistor-lab',
  'digital-lab',
  'thermal-lab',
  'fabrication',
  'data-flow',
  'glossary',
];

export function SiliconPage({ slug }: { slug: string | null }) {
  const { navigate } = useRouter();
  const initialSection: SectionId =
    slug && VALID_SECTIONS.includes(slug as SectionId)
      ? (slug as SectionId)
      : 'overview';

  return (
    <div className="nx-page-enter pt-28 pb-16 sm:pt-34">
      <div className="mx-auto max-w-[1640px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="inline-flex items-center gap-2 rounded-full border border-[#9BCBB0]/20 bg-[#112D25]/65 px-4 py-2 text-xs font-medium text-[#A5B5AA] transition-colors hover:border-[#C5AA78]/45 hover:text-[#F0F2E9]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to NEXORA Home</span>
            </button>

            <a
              href="https://coder0010-cmd.github.io/silicon-universe/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#C5AA78]/40 bg-[#112D25]/80 px-4 py-2 text-xs font-medium text-[#C5AA78] transition-colors hover:border-[#C5AA78] hover:text-[#F0F2E9]"
            >
              <span>Open Standalone Monograph</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-7 grid items-end gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              <div className="flex items-center gap-2.5 font-mono-tech text-[11px] tracking-[0.18em] text-[#C5AA78] uppercase">
                <span className="h-px w-6 bg-[#C5AA78]/50" />
                <span>NEXORA × SILICON UNIVERSE // GPU &amp; CHIP ARCHITECTURE</span>
              </div>

              <h1 className="font-display text-4xl font-semibold tracking-tight text-[#F0F2E9] sm:text-5xl">
                From external cooler down to{' '}
                <span className="font-editorial text-[1.12em] font-normal italic text-[#9BCBB0]">
                  silicon transistors.
                </span>
              </h1>

              <p className="max-w-3xl text-base leading-relaxed text-[#A5B5AA]">
                An interactive 3D semiconductor digital twin and engineering monograph built to explore how an Ada Lovelace-class GPU computes—from vapor chambers and GDDR6X traces down to CMOS gates, MOSFET channels, and atomic lattices.
              </p>
            </div>

            <div className="rounded-2xl border border-[#C5AA78]/30 bg-[#0D211B]/90 p-4 text-xs lg:col-span-4">
              <div className="flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.14em] text-[#C5AA78] uppercase">
                <Cpu className="h-3.5 w-3.5" />
                <span>Creator &amp; Profile</span>
              </div>
              <p className="mt-1.5 leading-relaxed text-[#A5B5AA]">
                Created &amp; engineered by{' '}
                <strong className="font-medium text-[#F0F2E9]">Abhishek</strong>.
                Verified educational reference:{' '}
                <strong className="font-medium text-[#C5AA78]">AD102 (CC 8.9 / sm_89)</strong>{' '}
                — optimized for mobile, tablet, and desktop.
              </p>
            </div>
          </div>

          <div className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {SILICON_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className="nx-surface rounded-2xl p-5">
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

        {/* Full Embedded Interactive Silicon Universe Lab */}
        <div className="mt-10">
          <LabErrorBoundary fallbackTitle="The embedded Silicon Universe 3D GPU lab encountered a loading issue. Tap Retry to reload it cleanly.">
            <Suspense
              fallback={
                <div className="flex min-h-[540px] items-center justify-center rounded-[28px] border border-[#9BCBB0]/20 bg-[#0D211B] p-8 text-sm text-[#A5B5AA]">
                  Initializing Embedded 3D Silicon Universe...
                </div>
              }
            >
              <SiliconWorkbench initialSection={initialSection} />
            </Suspense>
          </LabErrorBoundary>
        </div>
      </div>
    </div>
  );
}
