import { ArrowRight, Compass, Cpu } from 'lucide-react';
import { useRouter } from '../../context/useRouter';
import { SITE_CONFIG } from '../../data';
import { ExplodedChip3D } from './ExplodedChip3D';

export function HeroSection() {
  const { navigate } = useRouter();

  return (
    <section
      id="hero-core"
      data-nx-section="hero-core"
      data-nx-module="MOD_01 // N1_CORE_STAGE"
      className="nx-section-bp relative overflow-hidden pt-28 pb-14 sm:pt-36 sm:pb-20 lg:pt-38 lg:pb-24"
    >
      {/* Subtle architectural perspective grid */}
      <div
        aria-hidden="true"
        className="nx-hero-grid pointer-events-none absolute inset-0 opacity-65"
      />

      {/* Subtle hexagonal hardware calibration watermark (stealth titanium engineering motif) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 400"
        className="pointer-events-none absolute top-14 left-1/2 h-[380px] w-[620px] -translate-x-1/2 opacity-[0.14]"
        fill="none"
      >
        <polygon points="300,26 424,98 424,242 300,314 176,242 176,98" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
        <polygon points="300,48 404,108 404,232 300,292 196,232 196,108" stroke="rgba(255,255,255,0.18)" strokeWidth="0.75" strokeDasharray="3 5" />
        <path d="M138 112 L100 170 L138 228" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
        <path d="M114 112 L76 170 L114 228" stroke="rgba(255,255,255,0.14)" strokeWidth="0.9" />
        <path d="M462 112 L500 170 L462 228" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
        <path d="M486 112 L524 170 L486 228" stroke="rgba(255,255,255,0.14)" strokeWidth="0.9" />
        <circle cx="300" cy="170" r="88" stroke="rgba(255,255,255,0.16)" strokeWidth="1" strokeDasharray="2 6" />
      </svg>

      {/* Subtle architectural radial key light behind hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-24 mx-auto h-[520px] max-w-5xl rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.11)_0%,rgba(232,236,242,0.03)_42%,transparent_72%)] blur-2xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Editorial Headline Stack */}
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-3 font-mono-tech text-[11px] tracking-[0.22em] text-[#d8dce3] uppercase">
            <span className="h-px w-8 bg-[#d8dce3]/45" aria-hidden="true" />
            <span>{SITE_CONFIG.heroEyebrow}</span>
            <span className="h-px w-8 bg-[#d8dce3]/45" aria-hidden="true" />
          </div>

          <h1 className="font-display text-4xl font-semibold tracking-[-0.03em] text-[#f5f6f8] sm:text-6xl lg:text-[4.5rem] lg:leading-[1.06]">
            Explore. Engineer.{' '}
            <span className="relative inline-block font-editorial text-[1.12em] font-normal italic text-[#c8ced8]">
              Evolve.
              <span
                aria-hidden="true"
                className="absolute right-0 -bottom-1 left-0 h-px bg-gradient-to-r from-transparent via-[#d8dce3]/75 to-transparent"
              />
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#9399a6] sm:text-lg">
            {SITE_CONFIG.heroSupportingText}
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <button
              type="button"
              data-nx-magnetic
              onClick={() => navigate('/lab')}
              className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#cfd5de] px-7 py-3.5 text-sm font-semibold text-[#050507] shadow-[0_14px_34px_-12px_rgba(216,220,227,0.75)] transition-all duration-300 hover:bg-[#e4e8ee] hover:shadow-[0_18px_40px_-10px_rgba(200,206,216,0.45)] sm:w-auto"
            >
              <Cpu className="h-4 w-4 text-[#f5f6f8]" />
              <span>Explore AI Lab</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              data-nx-magnetic
              onClick={() => navigate('/explorer')}
              className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-[#d8dce3]/35 bg-[#111216]/65 px-7 py-3.5 text-sm font-medium text-[#f5f6f8] backdrop-blur-md transition-all duration-300 hover:border-[#d8dce3]/70 hover:bg-[#1a1c22] sm:w-auto"
            >
              <Compass className="h-4 w-4 text-[#d8dce3]" />
              <span>Discover Technology</span>
            </button>
          </div>
        </div>

        {/* Hero Signature Interactive 3D Exploded Semiconductor Processor */}
        <div
          className="relative mx-auto mt-12 max-w-6xl overflow-hidden rounded-[26px] border border-[#c8ced8]/20 bg-[#0c0d10] p-1.5 shadow-[0_40px_110px_-28px_rgba(0,0,0,0.95)] sm:mt-14 sm:p-2"
        >
          {/* Champagne corner reticles */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-4 left-4 z-20 h-4 w-4 border-t border-l border-[#d8dce3]/65"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-4 right-4 z-20 h-4 w-4 border-t border-r border-[#d8dce3]/65"
          />

          <div className="relative overflow-hidden rounded-[20px] bg-[#060608]">
            <div className="aspect-[4/3] w-full sm:aspect-[21/10]">
              <ExplodedChip3D />
            </div>

            {/* Top-left coordinate & Top-right platform marker */}
            <div className="pointer-events-none absolute inset-x-4 top-4 flex items-center justify-between sm:inset-x-7 sm:top-6">
              <span className="rounded-full border border-[#c8ced8]/20 bg-[#060608]/75 px-3 py-1 font-mono-tech text-[10px] tracking-[0.16em] text-[#c8ced8] uppercase backdrop-blur-md">
                SILICON × INTELLIGENCE
              </span>
              <span className="hidden rounded-full border border-[#d8dce3]/30 bg-[#060608]/75 px-3 py-1 font-mono-tech text-[10px] tracking-[0.16em] text-[#d8dce3] uppercase backdrop-blur-md sm:inline-flex">
                DIE // NEXORA CORE
              </span>
            </div>

            {/* Bottom Technical Status Indicators */}
            <div className="relative z-10 border-t border-[#c8ced8]/14 bg-[#060608]/85 px-4 py-3.5 backdrop-blur-md sm:px-7">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-6">
                {SITE_CONFIG.platformStatusItems.map((item, idx) => (
                  <div
                    key={item.label}
                    className={`flex items-center justify-between sm:justify-start sm:gap-3 ${
                      idx > 0 ? 'sm:border-l sm:border-[#c8ced8]/12 sm:pl-6' : ''
                    }`}
                  >
                    <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#9399a6] uppercase">
                      {item.label}
                    </span>
                    <span className="inline-flex items-center gap-2 font-mono-tech text-xs font-medium tracking-[0.08em] text-[#f5f6f8]">
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rounded-full ${
                          idx === 1 ? 'bg-[#d8dce3]' : 'bg-[#cfd5de]'
                        }`}
                      />
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
