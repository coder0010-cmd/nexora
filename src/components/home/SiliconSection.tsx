import { ArrowRight, Cpu, ExternalLink, Flame, Layers, Sparkles, Zap } from 'lucide-react';
import { useRouter } from '../../context/useRouter';
import { MEDIA_ASSETS } from '../../data';
import { MediaFrame } from '../ui/MediaFrame';
import { SectionHeader } from '../ui/SectionHeader';

const SILICON_HIGHLIGHTS = [
  {
    icon: Cpu,
    code: '01',
    title: '10 Nested 3D Scales',
    detail: 'GPU card → AD102 die → GPC → TPC → SM → CUDA ALU → CMOS gates → MOSFET → silicon lattice.',
  },
  {
    icon: Layers,
    code: '02',
    title: '20 Explodable Parts',
    detail: 'Separate layer sliders reveal vapor chamber, heat pipes, fins, VRAM, VRM, copper planes & BGA.',
  },
  {
    icon: Zap,
    code: '03',
    title: '13 Physics Simulators',
    detail: 'Live MOSFET I_D–V_DS, CMOS VTC, bandgap, PN junction, DRAM refresh, warps, BVH & Tensor MMA.',
  },
  {
    icon: Flame,
    code: '04',
    title: 'Mobile & Desktop Ready',
    detail: 'Responsive portrait 3D camera scaling, swipeable controls & Swiss monograph dossier layout.',
  },
] as const;

export function SiliconSection() {
  const { navigate, openAxiom } = useRouter();

  return (
    <section className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="05 // SEMICONDUCTOR & GPU ARCHITECTURE"
          title="Inside the silicon engine,"
          italicAccent="from cooler to transistor."
          subtitle="Explore our interactive Ada Lovelace (AD102) educational digital twin directly inside NEXORA—built to unpack GPU architecture, digital electronics, fabrication, and solid-state physics."
          actionLabel="Open Silicon Lab"
          onAction={() => navigate('/silicon')}
        />

        <div className="mt-12 grid overflow-hidden rounded-[28px] border border-[#9BCBB0]/20 bg-[#0D211B] shadow-[0_32px_90px_-26px_rgba(0,0,0,0.88)] lg:grid-cols-12">
          {/* Left: Chip Visual */}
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
                asset={MEDIA_ASSETS.dieArchitecture}
                aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[380px]"
                topRightTag="AD102 · SM_89"
              />
            </div>

            <div className="grid gap-px bg-[#9BCBB0]/12 sm:grid-cols-2">
              <div className="bg-[#0D211B]/95 px-5 py-4">
                <div className="font-mono-tech text-[10px] tracking-[0.14em] text-[#C5AA78] uppercase">
                  Reference Profile
                </div>
                <div className="mt-1 font-display text-sm font-semibold text-[#F0F2E9]">
                  12 GPC · 72 TPC · 144 SM · 96 MB L2
                </div>
              </div>
              <div className="bg-[#0D211B]/95 px-5 py-4">
                <div className="font-mono-tech text-[10px] tracking-[0.14em] text-[#C5AA78] uppercase">
                  Interactive Labs
                </div>
                <div className="mt-1 font-display text-sm font-semibold text-[#F0F2E9]">
                  15 Chapters · 11 Physics Domains
                </div>
              </div>
            </div>
          </div>

          {/* Right: Capabilities & Actions */}
          <div className="relative flex flex-col justify-between border-t border-[#9BCBB0]/14 p-6 sm:p-9 lg:col-span-6 lg:border-t-0 lg:border-l">
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.16em] text-[#C5AA78] uppercase">
                  <Cpu className="h-3.5 w-3.5" />
                  <span>NEXORA × SILICON UNIVERSE</span>
                </span>
                <span className="rounded-full border border-[#368363]/45 bg-[#112D25] px-3 py-0.5 font-mono-tech text-[10px] text-[#9BCBB0]">
                  3D GPU DIGITAL TWIN
                </span>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                {SILICON_HIGHLIGHTS.map((item) => {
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

            <div className="mt-7 space-y-4 border-t border-[#9BCBB0]/12 pt-5">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/silicon')}
                  className="group inline-flex items-center gap-2 rounded-full bg-[#368363] px-6 py-2.5 text-xs font-semibold text-[#F0F2E9] shadow-[0_12px_28px_-10px_rgba(54,131,99,0.7)] transition-all hover:bg-[#3f9672]"
                >
                  <Cpu className="h-3.5 w-3.5" />
                  <span>Launch 3D GPU Lab</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>
                <a
                  href="https://coder0010-cmd.github.io/silicon-universe/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#C5AA78]/35 bg-[#112D25]/80 px-5 py-2.5 text-xs font-medium text-[#F0F2E9] transition-colors hover:border-[#C5AA78]"
                >
                  <span>Standalone Link</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#C5AA78]" />
                </a>
                <button
                  type="button"
                  onClick={() => openAxiom('Explain NVIDIA AD102 SM and Silicon Universe')}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#9BCBB0]/25 bg-[#081A16] px-4 py-2.5 text-xs font-medium text-[#C5AA78] transition-colors hover:border-[#C5AA78]"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Ask AXIOM</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[10px] text-[#A5B5AA]">
                <span>SILICON UNIVERSE · CREATED BY ABHISHEK</span>
                <span className="text-[#C5AA78]">CC 8.9 · 76.3B TRANSISTORS</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
