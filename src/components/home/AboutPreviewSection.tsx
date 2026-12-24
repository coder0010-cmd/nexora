import { ArrowUpRight } from 'lucide-react';
import { useRouter } from '../../context/useRouter';
import { MEDIA_ASSETS, SITE_CONFIG } from '../../data';
import { MediaFrame } from '../ui/MediaFrame';

export function AboutPreviewSection() {
  const { navigate } = useRouter();
  const { aboutShort } = SITE_CONFIG;

  return (
    <section className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="nx-surface-elevated relative overflow-hidden rounded-[32px] p-6 sm:p-10 lg:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 bottom-0 h-80 w-80 rounded-full bg-[#368363]/16 blur-3xl"
          />

          <div className="relative grid items-center gap-10 lg:grid-cols-12">
            {/* Editorial Narrative */}
            <div className="space-y-6 lg:col-span-7">
              <div className="flex items-center gap-2.5 font-mono-tech text-[11px] tracking-[0.18em] text-[#C5AA78] uppercase">
                <span className="h-px w-6 bg-[#C5AA78]/50" aria-hidden="true" />
                <span>{aboutShort.eyebrow}</span>
              </div>

              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F0F2E9] sm:text-4xl">
                {aboutShort.headline}{' '}
                <span className="font-editorial text-[1.14em] font-normal italic text-[#9BCBB0]">
                  {aboutShort.italicAccent}
                </span>
              </h2>

              <div className="space-y-4 text-sm leading-relaxed text-[#A5B5AA] sm:text-base">
                {aboutShort.paragraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>

              <div className="grid gap-4 pt-2 sm:grid-cols-3">
                {aboutShort.pillars.map((pillar) => (
                  <div
                    key={pillar.code}
                    className="rounded-2xl border border-[#9BCBB0]/14 bg-[#081A16]/70 p-4"
                  >
                    <div className="font-mono-tech text-[10px] tracking-[0.14em] text-[#C5AA78]">
                      {pillar.code}
                    </div>
                    <div className="mt-1.5 font-display text-sm font-semibold text-[#F0F2E9]">
                      {pillar.title}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A5B5AA]">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => navigate('/about')}
                  className="inline-flex items-center gap-2 rounded-full border border-[#C5AA78]/40 bg-[#081A16]/70 px-5 py-2.5 text-xs font-semibold text-[#F0F2E9] transition-colors hover:border-[#C5AA78] hover:bg-[#19382D]"
                >
                  <span>Explore Platform Philosophy</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#C5AA78]" />
                </button>
              </div>
            </div>

            {/* Right Visual Frame */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-[#9BCBB0]/20 bg-[#081A16] p-2">
                <MediaFrame
                  asset={MEDIA_ASSETS.waferHorizon}
                  aspectClass="aspect-[4/3] rounded-2xl"
                  topRightTag="INDEPENDENT LAB"
                />
                <div className="flex items-center justify-between px-3 py-3 text-xs">
                  <span className="font-editorial text-base italic text-[#9BCBB0]">
                    Explore. Engineer. Evolve.
                  </span>
                  <span className="font-mono-tech text-[10px] text-[#C5AA78]">
                    NEXORA ARCHITECTURE
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
