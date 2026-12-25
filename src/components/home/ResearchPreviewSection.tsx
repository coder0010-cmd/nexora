import { ArrowUpRight, ChevronDown, ChevronUp, FlaskConical } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from '../../context/useRouter';
import { MEDIA_ASSETS, RESEARCH_ENTRIES } from '../../data';
import { MediaFrame } from '../ui/MediaFrame';
import { SectionHeader } from '../ui/SectionHeader';
import { StatusBadge } from '../ui/StatusBadge';

export function ResearchPreviewSection() {
  const { navigate } = useRouter();
  const entries = RESEARCH_ENTRIES.slice(0, 4);
  const [expandedId, setExpandedId] = useState<string>(entries[0].id);

  return (
    <section className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="06 // RESEARCH & NOTES"
          title="Technical explorations &"
          italicAccent="open field notes."
          subtitle="Structured research memos, compiler hypotheses, and hardware experiments documented transparently as ongoing inquiries."
          actionLabel="Open Research Archive"
          onAction={() => navigate('/research')}
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left Visual Studio Anchor */}
          <div className="nx-surface overflow-hidden rounded-[26px] lg:col-span-5">
            <MediaFrame
              asset={MEDIA_ASSETS.labBench}
              aspectClass="aspect-[16/10]"
              topRightTag="BENCH ARCHIVE"
            />
            <div className="space-y-4 p-6 sm:p-7">
              <div className="flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.14em] text-[#C5AA78] uppercase">
                <FlaskConical className="h-3.5 w-3.5" />
                <span>Independent Methodology</span>
              </div>
              <h3 className="font-display text-xl font-semibold text-[#F0F2E9] sm:text-2xl">
                Documenting hypotheses{' '}
                <span className="font-editorial text-[1.12em] font-normal italic text-[#9BCBB0]">
                  before they harden into dogma.
                </span>
              </h3>
              <p className="text-sm leading-relaxed text-[#A5B5AA]">
                Each archive entry separates core physical questions, analytical methodology, observed trade-offs, and unanswered bottlenecks across silicon and AI systems.
              </p>
              <button
                type="button"
                onClick={() => navigate('/research')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C5AA78] hover:underline"
              >
                <span>Browse All Research Dossiers</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Right Expandable Technical Notes Index */}
          <div className="space-y-3.5 lg:col-span-7">
            {entries.map((entry) => {
              const isOpen = expandedId === entry.id;
              return (
                <div
                  key={entry.id}
                  className={`rounded-2xl border transition-all duration-300 ${
                    isOpen
                      ? 'border-[#C5AA78]/40 bg-[#112D25]/90'
                      : 'border-[#9BCBB0]/14 bg-[#0D211B]/75 hover:border-[#9BCBB0]/30'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? '' : entry.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-start justify-between gap-4 p-5 text-left"
                  >
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono-tech text-[11px] text-[#C5AA78]">
                          {entry.referenceCode}
                        </span>
                        <span className="rounded border border-[#9BCBB0]/18 bg-[#081A16]/75 px-2 py-0.5 text-[10px] font-medium text-[#9BCBB0]">
                          {entry.type}
                        </span>
                        <span className="text-xs text-[#A5B5AA]">
                          {entry.category}
                        </span>
                      </div>
                      <h4 className="font-display text-base font-semibold text-[#F0F2E9] sm:text-lg">
                        {entry.title}
                      </h4>
                    </div>

                    <div className="mt-1 shrink-0 rounded-full border border-[#9BCBB0]/16 bg-[#081A16]/70 p-1.5 text-[#A5B5AA]">
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4 text-[#C5AA78]" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="space-y-4 border-t border-[#9BCBB0]/12 px-5 pt-4 pb-5">
                      <p className="text-sm leading-relaxed text-[#A5B5AA]">
                        {entry.abstract}
                      </p>

                      {entry.observations[0] && (
                        <div className="rounded-xl border border-[#9BCBB0]/12 bg-[#081A16]/75 p-3.5 text-xs">
                          <span className="font-mono-tech text-[10px] tracking-[0.12em] text-[#9BCBB0] uppercase">
                            Key Observation · {entry.observations[0].parameter}
                          </span>
                          <p className="mt-1 text-[#F0F2E9]">
                            {entry.observations[0].observation}
                          </p>
                        </div>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <StatusBadge label={entry.status} tone="emerald" />
                        <button
                          type="button"
                          onClick={() => navigate(`/research/${entry.slug}`)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C5AA78] hover:underline"
                        >
                          <span>Open Full Research Note</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
