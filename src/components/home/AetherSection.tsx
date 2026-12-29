import { ArrowRight, ExternalLink, Layers, Plane, Scale, Sparkles, Sun } from 'lucide-react';
import { useRouter } from '../../context/useRouter';
import { MEDIA_ASSETS } from '../../data';
import { MediaFrame } from '../ui/MediaFrame';
import { SectionHeader } from '../ui/SectionHeader';

const AETHER_HIGHLIGHTS = [
  {
    icon: Plane,
    code: '01',
    title: '45 Conceptual Modules',
    detail: '9 aerospace slots: airframe, wings, tail, landing gear, solar PV, battery, avionics, payload & thermal.',
  },
  {
    icon: Scale,
    code: '02',
    title: '12-Material Ashby Lab',
    detail: 'Specific stiffness (E/ρ) vs strength (σ/ρ), circularity, max temp & sourced datasheet ranges.',
  },
  {
    icon: Sun,
    code: '03',
    title: 'Pure Physics Engine',
    detail: '24h Euler solar-battery SOC balance, lumped thermal equilibrium & dimensionless L/D drag polar.',
  },
  {
    icon: Layers,
    code: '04',
    title: 'Live CAD & Snapshots',
    detail: 'Dynamic Three.js explode/isolate/X-ray viewport with zero hardcoded totals & local preset diffs.',
  },
] as const;

export function AetherSection() {
  const { navigate, openAxiom } = useRouter();

  return (
    <section className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="06 // AEROSPACE MODULAR SYSTEMS"
          title="Configure conceptual airframes,"
          italicAccent="governed by pure physics."
          subtitle="Step inside AETHER-X Modular Design Studio—an educational 3D aerospace digital twin uniting a 45-module catalog, material science lab, live cost/mass engine, and solar-battery-thermal simulator."
          actionLabel="Open AETHER-X Studio"
          onAction={() => navigate('/aether-x')}
        />

        <div className="mt-12 grid overflow-hidden rounded-[28px] border border-[#c8ced8]/20 bg-[#0c0d10] shadow-[0_32px_90px_-26px_rgba(0,0,0,0.88)] lg:grid-cols-12">
          {/* Left: Capabilities & Actions */}
          <div className="relative flex flex-col justify-between border-b border-[#c8ced8]/14 p-6 sm:p-9 lg:col-span-6 lg:border-r lg:border-b-0">
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.16em] text-[#d8dce3] uppercase">
                  <Plane className="h-3.5 w-3.5" />
                  <span>NEXORA × AETHER-X</span>
                </span>
                <span className="rounded-full border border-[#cfd5de]/45 bg-[#111216] px-3 py-0.5 font-mono-tech text-[10px] text-[#c8ced8]">
                  3D AEROSPACE TWIN
                </span>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                {AETHER_HIGHLIGHTS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.code}
                      className="rounded-2xl border border-[#c8ced8]/14 bg-[#060608]/75 p-4 transition-colors hover:border-[#d8dce3]/35"
                    >
                      <div className="flex items-center justify-between">
                        <Icon className="h-4 w-4 text-[#c8ced8]" />
                        <span className="font-mono-tech text-[10px] text-[#d8dce3]">
                          {item.code}
                        </span>
                      </div>
                      <h3 className="mt-2.5 font-display text-sm font-semibold text-[#f5f6f8]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#9399a6]">
                        {item.detail}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-7 space-y-4 border-t border-[#c8ced8]/12 pt-5">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/aether-x')}
                  className="group inline-flex items-center gap-2 rounded-full bg-[#cfd5de] px-6 py-2.5 text-xs font-semibold text-[#050507] shadow-[0_12px_28px_-10px_rgba(216,220,227,0.7)] transition-all hover:bg-[#f5f6f8]"
                >
                  <Plane className="h-3.5 w-3.5" />
                  <span>Launch AETHER-X Studio</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>
                <a
                  href="https://coder0010-cmd.github.io/aether-x/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#d8dce3]/35 bg-[#111216]/80 px-5 py-2.5 text-xs font-medium text-[#f5f6f8] transition-colors hover:border-[#d8dce3]"
                >
                  <span>Standalone Link</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#d8dce3]" />
                </a>
                <button
                  type="button"
                  onClick={() => openAxiom('Explain AETHER-X Modular Design Studio and its physics engine')}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#c8ced8]/25 bg-[#060608] px-4 py-2.5 text-xs font-medium text-[#d8dce3] transition-colors hover:border-[#d8dce3]"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Ask AXIOM</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[10px] text-[#9399a6]">
                <span>AETHER-X · CREATED BY ABHISHEK</span>
                <span className="text-[#d8dce3]">EDUCATIONAL SIMULATOR ONLY</span>
              </div>
            </div>
          </div>

          {/* Right: Bespoke Studio Visual */}
          <div className="relative flex flex-col justify-between bg-[#060608] lg:col-span-6">
            <div className="group relative flex-1 overflow-hidden">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-4 right-4 z-20 h-4 w-4 border-t border-r border-[#d8dce3]/65"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 left-4 z-20 h-4 w-4 border-b border-l border-[#d8dce3]/65"
              />
              <MediaFrame
                asset={MEDIA_ASSETS.aetherXStudio}
                aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[380px]"
                topRightTag="AETHER-X · CAD"
              />
            </div>

            <div className="grid gap-px bg-[#c8ced8]/12 sm:grid-cols-2">
              <div className="bg-[#0c0d10]/95 px-5 py-4">
                <div className="font-mono-tech text-[10px] tracking-[0.14em] text-[#d8dce3] uppercase">
                  Modular Catalog
                </div>
                <div className="mt-1 font-display text-sm font-semibold text-[#f5f6f8]">
                  45 Modules · 9 Slots · 12 Materials
                </div>
              </div>
              <div className="bg-[#0c0d10]/95 px-5 py-4">
                <div className="font-mono-tech text-[10px] tracking-[0.14em] text-[#d8dce3] uppercase">
                  Live Simulation
                </div>
                <div className="mt-1 font-display text-sm font-semibold text-[#f5f6f8]">
                  24h Solar-SOC · Thermal · Drag Polar
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
