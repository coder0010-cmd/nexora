import { ArrowRight, Compass, Cpu } from 'lucide-react';
import { useRouter } from '../../context/useRouter';
import { SITE_CONFIG } from '../../data';
import { SemiconductorCore3D } from './SemiconductorCore3D';

export function HeroSection() {
  const { navigate } = useRouter();

  return (
    <section
      id="hero-core"
      data-nx-section="hero-core"
      data-nx-module="MOD_01 // N1_SILICON_STAGE"
      className="relative flex min-h-[calc(100svh-56px)] w-full flex-col justify-between overflow-hidden border-b border-[#c8ced8]/12 bg-[#060608] pt-20"
    >
      {/* Full-bleed interactive 3D Semiconductor Core */}
      <div className="absolute inset-0 z-0">
        <SemiconductorCore3D />
      </div>

      {/* Directional obsidian readability scrim (keeps right-side silicon core crisp) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            'linear-gradient(92deg, rgba(6,6,8,0.94) 0%, rgba(6,6,8,0.72) 38%, rgba(6,6,8,0.10) 70%, rgba(6,6,8,0.28) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-28"
        style={{
          background: 'linear-gradient(to top, rgba(6,6,8,0.96) 0%, rgba(6,6,8,0) 100%)',
        }}
      />

      {/* Subtle top instrumentation strip */}
      <div className="pointer-events-none relative z-10 mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 pt-4 sm:px-6 sm:pt-6 lg:px-10">
        <div className="flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.2em] text-[#9399a6] uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-[#e4e8ee]" />
          <span>SILICON CORE // ACTIVE</span>
        </div>
        <div className="hidden items-center gap-6 font-mono-tech text-[10px] tracking-[0.2em] text-[#9399a6] uppercase md:flex">
          <span>INTERPOSER // 2.5D STACK</span>
          <span className="text-[#d8dce3]">DIE // NEXORA CORE</span>
        </div>
      </div>

      {/* Primary Hero Copy */}
      <div className="pointer-events-none relative z-10 mx-auto my-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 sm:py-14 lg:px-10">
        <div className="pointer-events-auto max-w-xl space-y-6">
          <div className="inline-flex items-center gap-2.5 rounded-sm border border-[#d8dce3]/28 bg-[#0c0d10]/88 px-3 py-1 font-mono-tech text-[10px] tracking-[0.2em] text-[#cfd5de] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#d8dce3]" aria-hidden="true" />
            <span>{SITE_CONFIG.heroEyebrow}</span>
          </div>

          <h1 className="font-display text-[clamp(2.5rem,5.4vw,4.85rem)] leading-[0.98] font-semibold tracking-[-0.03em] text-[#f5f6f8]">
            Explore. Engineer.{' '}
            <span className="relative inline-block font-editorial text-[1.12em] font-normal text-[#c8ced8] italic">
              Evolve.
              <span
                aria-hidden="true"
                className="absolute right-0 -bottom-1 left-0 h-px bg-gradient-to-r from-[#d8dce3]/75 via-[#d8dce3]/40 to-transparent"
              />
            </span>
          </h1>

          <p className="max-w-md text-[15px] leading-relaxed text-[#cfd5de]/78 sm:text-[17px]">
            {SITE_CONFIG.heroSupportingText}
          </p>

          {/* Primary & Secondary CTAs (no backdrop-blur for 60fps smoothness) */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => navigate('/lab')}
              className="group inline-flex items-center justify-center gap-2 rounded-sm bg-[#e4e8ee] px-6 py-3 text-[13px] font-semibold tracking-wide text-[#060608] transition-colors hover:bg-white"
            >
              <Cpu className="h-4 w-4 text-[#060608]" />
              <span>Explore AI Lab</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>

            <button
              type="button"
              onClick={() => navigate('/explorer')}
              className="group inline-flex items-center justify-center gap-2 rounded-sm border border-[#d8dce3]/32 bg-[#0c0d10]/90 px-6 py-3 text-[13px] font-medium tracking-wide text-[#f5f6f8] transition-colors hover:border-[#e4e8ee]/65 hover:bg-[#1a1c22]"
            >
              <Compass className="h-4 w-4 text-[#d8dce3]" />
              <span>Discover Technology</span>
            </button>
          </div>

          {/* Platform Status Ledger */}
          <div className="grid max-w-md grid-cols-3 gap-4 border-t border-[#c8ced8]/15 pt-5">
            {SITE_CONFIG.platformStatusItems.map((item) => (
              <div key={item.label} className="space-y-0.5">
                <div className="font-mono-tech text-[10px] tracking-[0.14em] text-[#9399a6] uppercase">
                  {item.label}
                </div>
                <div className="font-mono-tech text-[13px] font-semibold text-[#f5f6f8]">
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom-left subtle instrumentation */}
      <div className="pointer-events-none relative z-10 mx-auto flex w-full max-w-[1440px] flex-wrap items-center gap-x-6 gap-y-1.5 px-4 pr-56 pb-5 sm:px-6 sm:pr-80 sm:pb-6 lg:px-10">
        <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#9399a6] uppercase">
          SILICON × <span className="text-[#f5f6f8]">INTELLIGENCE</span>
        </span>
        <span className="hidden font-mono-tech text-[10px] tracking-[0.18em] text-[#9399a6] uppercase sm:inline">
          BUS SIGNALS // <span className="text-[#d8dce3]">LIVE</span>
        </span>
        <span className="hidden font-mono-tech text-[9px] tracking-[0.12em] text-[#9399a6]/75 uppercase lg:inline">
          Drag to orbit · Explode die layers
        </span>
      </div>
    </section>
  );
}
