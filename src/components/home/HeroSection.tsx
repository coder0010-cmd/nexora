import { ArrowRight, Compass, Cpu } from 'lucide-react';
import { useState, type MouseEvent } from 'react';
import { useRouter } from '../../context/useRouter';
import { MEDIA_ASSETS, SITE_CONFIG } from '../../data';

export function HeroSection() {
  const { navigate } = useRouter();
  const [spotlight, setSpotlight] = useState({ x: 50, y: 45, active: false });

  const handleHeroMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    e.currentTarget.style.setProperty('--hx', `${x.toFixed(1)}%`);
    e.currentTarget.style.setProperty('--hy', `${y.toFixed(1)}%`);
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y, active: true });
  };

  return (
    <section
      onMouseMove={handleHeroMouseMove}
      className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28"
    >
      {/* Interactive cursor-reactive perspective grid */}
      <div
        aria-hidden="true"
        className="nx-hero-grid pointer-events-none absolute inset-0 opacity-85 transition-opacity duration-500"
      />

      {/* Subtle architectural radial glow behind hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-24 mx-auto h-[520px] max-w-5xl rounded-full bg-[radial-gradient(ellipse_at_center,rgba(54,131,99,0.28)_0%,rgba(197,170,120,0.06)_38%,transparent_72%)] blur-2xl"
      />

      {/* Live cursor-following ambient aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(540px circle at var(--hx, 50%) var(--hy, 38%), rgba(54, 131, 99, 0.16), rgba(197, 170, 120, 0.05) 38%, transparent 72%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Editorial Headline Stack */}
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-3 font-mono-tech text-[11px] tracking-[0.22em] text-[#C5AA78] uppercase">
            <span className="h-px w-8 bg-[#C5AA78]/45" aria-hidden="true" />
            <span>{SITE_CONFIG.heroEyebrow}</span>
            <span className="h-px w-8 bg-[#C5AA78]/45" aria-hidden="true" />
          </div>

          <h1 className="font-display text-4xl font-semibold tracking-[-0.03em] text-[#F0F2E9] sm:text-6xl lg:text-[4.5rem] lg:leading-[1.06]">
            Explore. Engineer.{' '}
            <span className="relative inline-block font-editorial text-[1.12em] font-normal italic text-[#9BCBB0]">
              Evolve.
              <span
                aria-hidden="true"
                className="absolute right-0 -bottom-1 left-0 h-px bg-gradient-to-r from-transparent via-[#C5AA78]/75 to-transparent"
              />
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#A5B5AA] sm:text-lg">
            {SITE_CONFIG.heroSupportingText}
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <button
              type="button"
              data-nx-magnetic
              onClick={() => navigate('/lab')}
              className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#368363] px-7 py-3.5 text-sm font-semibold text-[#F0F2E9] shadow-[0_14px_34px_-12px_rgba(54,131,99,0.75)] transition-all duration-300 hover:bg-[#3e9671] hover:shadow-[0_18px_40px_-10px_rgba(155,203,176,0.45)] sm:w-auto"
            >
              <Cpu className="h-4 w-4 text-[#F0F2E9]" />
              <span>Explore AI Lab</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              data-nx-magnetic
              onClick={() => navigate('/explorer')}
              className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-[#C5AA78]/35 bg-[#112D25]/65 px-7 py-3.5 text-sm font-medium text-[#F0F2E9] backdrop-blur-md transition-all duration-300 hover:border-[#C5AA78]/70 hover:bg-[#19382D] sm:w-auto"
            >
              <Compass className="h-4 w-4 text-[#C5AA78]" />
              <span>Discover Technology</span>
            </button>
          </div>
        </div>

        {/* Hero Signature Semiconductor Chip Frame */}
        <div
          data-nx-tilt
          data-nx-tilt-max="1.8"
          data-nx-spotlight
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setSpotlight((s) => ({ ...s, active: false }))}
          className="relative mx-auto mt-12 max-w-6xl overflow-hidden rounded-[26px] border border-[#9BCBB0]/20 bg-[#0D211B] p-1.5 shadow-[0_40px_110px_-28px_rgba(0,0,0,0.95)] sm:mt-14 sm:p-2"
        >
          {/* Champagne corner reticles */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-4 left-4 z-20 h-4 w-4 border-t border-l border-[#C5AA78]/65"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-4 right-4 z-20 h-4 w-4 border-t border-r border-[#C5AA78]/65"
          />

          <div className="relative overflow-hidden rounded-[20px] bg-[#081A16]">
            <div className="aspect-[16/9] w-full sm:aspect-[21/10]">
              <img
                src={MEDIA_ASSETS.heroChip.src}
                alt={MEDIA_ASSETS.heroChip.alt}
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover object-center"
              />
            </div>

            {/* Interactive radial sheen overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-500"
              style={{
                opacity: spotlight.active ? 1 : 0.45,
                background: `radial-gradient(480px circle at ${spotlight.x}% ${spotlight.y}%, rgba(197, 170, 120, 0.14), rgba(54, 131, 99, 0.10) 40%, transparent 72%)`,
              }}
            />

            {/* Vignette for edge fusion */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#081A16] via-[#081A16]/15 to-[#081A16]/35"
            />

            {/* Top-left coordinate & Top-right platform marker */}
            <div className="pointer-events-none absolute inset-x-4 top-4 flex items-center justify-between sm:inset-x-7 sm:top-6">
              <span className="rounded-full border border-[#9BCBB0]/20 bg-[#081A16]/75 px-3 py-1 font-mono-tech text-[10px] tracking-[0.16em] text-[#9BCBB0] uppercase backdrop-blur-md">
                SILICON × INTELLIGENCE
              </span>
              <span className="hidden rounded-full border border-[#C5AA78]/30 bg-[#081A16]/75 px-3 py-1 font-mono-tech text-[10px] tracking-[0.16em] text-[#C5AA78] uppercase backdrop-blur-md sm:inline-flex">
                DIE // NEXORA CORE
              </span>
            </div>

            {/* Bottom Technical Status Indicators */}
            <div className="relative z-10 border-t border-[#9BCBB0]/14 bg-[#081A16]/85 px-4 py-3.5 backdrop-blur-md sm:px-7">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-6">
                {SITE_CONFIG.platformStatusItems.map((item, idx) => (
                  <div
                    key={item.label}
                    className={`flex items-center justify-between sm:justify-start sm:gap-3 ${
                      idx > 0 ? 'sm:border-l sm:border-[#9BCBB0]/12 sm:pl-6' : ''
                    }`}
                  >
                    <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#A5B5AA] uppercase">
                      {item.label}
                    </span>
                    <span className="inline-flex items-center gap-2 font-mono-tech text-xs font-medium tracking-[0.08em] text-[#F0F2E9]">
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rounded-full ${
                          idx === 1 ? 'bg-[#C5AA78]' : 'bg-[#368363]'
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
