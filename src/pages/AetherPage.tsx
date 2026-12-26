import { ArrowLeft, ExternalLink, Layers, Plane, Scale, Sun } from 'lucide-react';
import { lazy, Suspense } from 'react';
import { useRouter } from '../context/useRouter';
import { LabErrorBoundary } from '../helix/components/lab/LabErrorBoundary';
import type { AppViewMode } from '../aether/types/aether';

const AetherWorkbench = lazy(() =>
  import('../aether/AetherWorkbench').then((m) => ({ default: m.AetherWorkbench })),
);

const AETHER_PILLARS = [
  {
    icon: Plane,
    title: '45 Modular Conceptual Parts',
    summary:
      'Swap airframes, airfoil wings, tails, landing gear, solar skins, batteries, avionics bays, payload pods, and thermal units across 9 aerospace slots.',
  },
  {
    icon: Scale,
    title: '12-Material Ashby Database',
    summary:
      'Compare aluminium alloys, composites, reinforced polymers, engineering plastics, and recycled polymers by E/ρ, σ/ρ, temperature, cost, and circularity.',
  },
  {
    icon: Sun,
    title: '24h Solar, Thermal & Drag Polar',
    summary:
      'Run live Euler solar-battery SOC simulation, lumped thermal equilibrium, and dimensionless parabolic drag-polar (L/D vs. C_L) experiments.',
  },
  {
    icon: Layers,
    title: 'Live Totals & Snapshot Diffs',
    summary:
      'Zero hardcoded numbers — every change recalculates cost, mass, feasibility warnings, missing-data flags, and side-by-side preset comparisons.',
  },
] as const;

const VALID_MODES: AppViewMode[] = ['studio', 'materials', 'energy', 'dashboard'];

export function AetherPage({ slug }: { slug: string | null }) {
  const { navigate } = useRouter();
  const initialMode: AppViewMode =
    slug && VALID_MODES.includes(slug as AppViewMode) ? (slug as AppViewMode) : 'studio';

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
              href="https://coder0010-cmd.github.io/aether-x/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#C5AA78]/40 bg-[#112D25]/80 px-4 py-2 text-xs font-medium text-[#C5AA78] transition-colors hover:border-[#C5AA78] hover:text-[#F0F2E9]"
            >
              <span>Open Standalone Studio</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-7 grid items-end gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              <div className="flex items-center gap-2.5 font-mono-tech text-[11px] tracking-[0.18em] text-[#C5AA78] uppercase">
                <span className="h-px w-6 bg-[#C5AA78]/50" />
                <span>NEXORA × AETHER-X // AEROSPACE MODULAR STUDIO</span>
              </div>

              <h1 className="font-display text-4xl font-semibold tracking-tight text-[#F0F2E9] sm:text-5xl">
                Conceptual aircraft systems,{' '}
                <span className="font-editorial text-[1.12em] font-normal italic text-[#9BCBB0]">
                  engineered from physics.
                </span>
              </h1>

              <p className="max-w-3xl text-base leading-relaxed text-[#A5B5AA]">
                An interactive educational 3D digital twin for assembling modular conceptual aerospace platforms, comparing sourced material tradeoffs, and simulating 24-hour solar-battery-thermal energy balance — without build-ready dimensions, wiring, or propulsion sizing.
              </p>
            </div>

            <div className="rounded-2xl border border-[#C5AA78]/30 bg-[#0D211B]/90 p-4 text-xs lg:col-span-4">
              <div className="flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.14em] text-[#C5AA78] uppercase">
                <Plane className="h-3.5 w-3.5" />
                <span>Creator &amp; Scope</span>
              </div>
              <p className="mt-1.5 leading-relaxed text-[#A5B5AA]">
                Created &amp; engineered by{' '}
                <strong className="font-medium text-[#F0F2E9]">Abhishek</strong>.
                Educational conceptual simulator ONLY —{' '}
                <strong className="font-medium text-[#C5AA78]">45 Modules · 12 Materials · 4 Presets</strong>{' '}
                — responsive on mobile, tablet, and desktop.
              </p>
            </div>
          </div>

          <div className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {AETHER_PILLARS.map((pillar) => {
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

        {/* Full Embedded Interactive AETHER-X Studio */}
        <div className="mt-10">
          <LabErrorBoundary fallbackTitle="The embedded AETHER-X 3D studio encountered a loading issue. Tap Retry to reload it cleanly.">
            <Suspense
              fallback={
                <div className="flex min-h-[540px] items-center justify-center rounded-[28px] border border-[#9BCBB0]/20 bg-[#0D211B] p-8 text-sm text-[#A5B5AA]">
                  Initializing Embedded 3D AETHER-X Studio...
                </div>
              }
            >
              <AetherWorkbench initialMode={initialMode} />
            </Suspense>
          </LabErrorBoundary>
        </div>
      </div>
    </div>
  );
}
