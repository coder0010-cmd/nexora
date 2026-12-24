import { ArrowLeft, ArrowUpRight, FlaskConical, HelpCircle, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { MediaFrame } from '../components/ui/MediaFrame';
import { StatusBadge } from '../components/ui/StatusBadge';
import { useRouter } from '../context/useRouter';
import { RESEARCH_ENTRIES, getResearchBySlug } from '../data';
import type {
  ResearchCategory,
  ResearchEntry,
  ResearchType,
} from '../types/content';

const RESEARCH_TYPES: Array<'All' | ResearchType> = [
  'All',
  'Research Paper',
  'Technical Note',
  'Lab Experiment',
];

const RESEARCH_CATEGORIES: Array<'All' | ResearchCategory> = [
  'All',
  'Model Architectures',
  'Semiconductor Physics',
  'Photonic Interconnects',
  'Systems & Compilers',
  'Human-AI Interfaces',
];

function ResearchDossierView({ entry }: { entry: ResearchEntry }) {
  const { navigate } = useRouter();

  return (
    <div className="nx-page-enter pt-28 pb-16 sm:pt-36">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => navigate('/research')}
          className="inline-flex items-center gap-2 rounded-full border border-[#9BCBB0]/20 bg-[#112D25]/65 px-4 py-2 text-xs font-medium text-[#A5B5AA] transition-colors hover:border-[#C5AA78]/45 hover:text-[#F0F2E9]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Research Archive</span>
        </button>

        <div className="mt-8 space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono-tech text-xs text-[#C5AA78]">
              {entry.referenceCode}
            </span>
            <span className="rounded-full border border-[#9BCBB0]/20 bg-[#112D25] px-2.5 py-0.5 text-[11px] text-[#9BCBB0]">
              {entry.type}
            </span>
            <span className="text-xs text-[#A5B5AA]">{entry.category}</span>
            <StatusBadge label={entry.status} tone="emerald" />
          </div>

          <h1 className="font-display text-3xl font-semibold tracking-tight text-[#F0F2E9] sm:text-4xl">
            {entry.title}
          </h1>

          <p className="text-xs text-[#A5B5AA]">Updated {entry.updatedAt}</p>
        </div>

        <div className="mt-8">
          <MediaFrame
            asset={entry.coverImage}
            aspectClass="aspect-[16/9] rounded-[24px] border border-[#9BCBB0]/18"
            hoverZoom={false}
            priority
          />
        </div>

        <div className="mt-10 space-y-8">
          <section className="nx-surface rounded-2xl p-6">
            <h2 className="font-mono-tech text-xs tracking-[0.16em] text-[#C5AA78] uppercase">
              Abstract
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#F0F2E9]/90">
              {entry.abstract}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-mono-tech text-xs tracking-[0.16em] text-[#9BCBB0] uppercase">
              Core Inquiry Questions
            </h2>
            <ul className="space-y-2.5">
              {entry.keyQuestions.map((q) => (
                <li
                  key={q}
                  className="flex items-start gap-3 rounded-xl border border-[#9BCBB0]/14 bg-[#0D211B]/80 p-4 text-sm text-[#F0F2E9]/90"
                >
                  <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#C5AA78]" />
                  <span>{q}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-mono-tech text-xs tracking-[0.16em] text-[#9BCBB0] uppercase">
              Methodology
            </h2>
            <ul className="space-y-2.5">
              {entry.methodology.map((step) => (
                <li
                  key={step}
                  className="rounded-xl border border-[#9BCBB0]/12 bg-[#081A16]/75 p-4 text-sm leading-relaxed text-[#A5B5AA]"
                >
                  {step}
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-mono-tech text-xs tracking-[0.16em] text-[#C5AA78] uppercase">
              Recorded Observations
            </h2>
            <div className="divide-y divide-[#9BCBB0]/12 overflow-hidden rounded-2xl border border-[#9BCBB0]/16 bg-[#0D211B]/80">
              {entry.observations.map((obs) => (
                <div
                  key={obs.parameter}
                  className="grid gap-2 p-4 sm:grid-cols-12 sm:gap-4"
                >
                  <div className="font-mono-tech text-xs font-medium text-[#9BCBB0] sm:col-span-4">
                    {obs.parameter}
                  </div>
                  <div className="text-sm leading-relaxed text-[#F0F2E9]/90 sm:col-span-8">
                    {obs.observation}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-[#C5AA78]/25 bg-[#0D211B]/75 p-6">
            <h2 className="font-mono-tech text-xs tracking-[0.16em] text-[#C5AA78] uppercase">
              Open Questions for Next Iteration
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-[#A5B5AA]">
              {entry.openQuestions.map((oq) => (
                <li key={oq} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C5AA78]" />
                  <span>{oq}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

export function ResearchPage({ slug }: { slug: string | null }) {
  const { navigate } = useRouter();
  const [selectedType, setSelectedType] = useState<'All' | ResearchType>('All');
  const [selectedCategory, setSelectedCategory] = useState<'All' | ResearchCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredEntries = useMemo(() => {
    return RESEARCH_ENTRIES.filter((entry) => {
      const typeMatch = selectedType === 'All' || entry.type === selectedType;
      const catMatch =
        selectedCategory === 'All' || entry.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const queryMatch =
        !q ||
        [entry.title, entry.abstract, entry.category, entry.type, entry.referenceCode]
          .join(' ')
          .toLowerCase()
          .includes(q);
      return typeMatch && catMatch && queryMatch;
    });
  }, [selectedType, selectedCategory, searchQuery]);

  const detailEntry = slug ? getResearchBySlug(slug) : undefined;
  if (detailEntry) {
    return <ResearchDossierView entry={detailEntry} />;
  }

  return (
    <div className="nx-page-enter pt-28 pb-16 sm:pt-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <div className="flex items-center gap-2.5 font-mono-tech text-[11px] tracking-[0.18em] text-[#C5AA78] uppercase">
            <span className="h-px w-6 bg-[#C5AA78]/50" />
            <span>NEXORA // RESEARCH ARCHIVE</span>
          </div>
          <h1 className="font-display text-4xl font-semibold tracking-tight text-[#F0F2E9] sm:text-5xl">
            Technical notes, papers &{' '}
            <span className="font-editorial text-[1.12em] font-normal italic text-[#9BCBB0]">
              structured experiments.
            </span>
          </h1>
          <p className="text-base leading-relaxed text-[#A5B5AA]">
            A curated knowledge archive tracking hypotheses, silicon residency thresholds, photonic phase compensation, compiler passes, and low-glare interface engineering.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="mt-10 space-y-4 rounded-2xl border border-[#9BCBB0]/14 bg-[#0D211B]/80 p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 font-mono-tech text-[10px] tracking-[0.14em] text-[#A5B5AA] uppercase">
                Format:
              </span>
              {RESEARCH_TYPES.map((t) => {
                const active = selectedType === t;
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setSelectedType(t)}
                    className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                      active
                        ? 'border-[#C5AA78]/60 bg-[#19382D] text-[#F0F2E9]'
                        : 'border-[#9BCBB0]/15 bg-[#081A16]/70 text-[#A5B5AA] hover:text-[#F0F2E9]'
                    }`}
                  >
                    {t}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#A5B5AA]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search research archive..."
                aria-label="Search research archive"
                className="w-full rounded-xl border border-[#9BCBB0]/18 bg-[#081A16] py-2 pr-3 pl-9 text-xs text-[#F0F2E9] placeholder-[#A5B5AA]/60 focus:border-[#C5AA78] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 border-t border-[#9BCBB0]/10 pt-3">
            <span className="mr-1 font-mono-tech text-[10px] tracking-[0.14em] text-[#A5B5AA] uppercase">
              Topic:
            </span>
            {RESEARCH_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-lg border px-2.5 py-1 text-xs transition-colors ${
                    active
                      ? 'border-[#368363] bg-[#368363]/20 text-[#9BCBB0]'
                      : 'border-transparent bg-[#081A16]/50 text-[#A5B5AA] hover:text-[#F0F2E9]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Archive Entries */}
        {filteredEntries.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-[#9BCBB0]/14 bg-[#0D211B]/60 py-16 text-center">
            <FlaskConical className="mx-auto mb-3 h-6 w-6 text-[#368363]" />
            <p className="text-sm text-[#F0F2E9]">
              No research entries matched those filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedType('All');
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-3 text-xs text-[#C5AA78] hover:underline"
            >
              Clear Archive Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 space-y-5">
            {filteredEntries.map((entry) => (
              <article
                key={entry.id}
                onClick={() => navigate(`/research/${entry.slug}`)}
                className="group nx-surface grid cursor-pointer overflow-hidden rounded-[24px] transition-all hover:border-[#C5AA78]/40 lg:grid-cols-12"
              >
                <div className="lg:col-span-4">
                  <MediaFrame
                    asset={entry.coverImage}
                    aspectClass="aspect-[16/10] lg:h-full lg:aspect-auto"
                    topRightTag={entry.type}
                  />
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-7 lg:col-span-8">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono-tech text-xs text-[#C5AA78]">
                          {entry.referenceCode}
                        </span>
                        <span className="text-[#9BCBB0]/30">/</span>
                        <span className="text-xs text-[#9BCBB0]">
                          {entry.category}
                        </span>
                      </div>
                      <StatusBadge label={entry.status} tone="emerald" />
                    </div>

                    <h2 className="font-display text-xl font-semibold text-[#F0F2E9] transition-colors group-hover:text-[#9BCBB0] sm:text-2xl">
                      {entry.title}
                    </h2>

                    <p className="text-sm leading-relaxed text-[#A5B5AA]">
                      {entry.abstract}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#9BCBB0]/12 pt-4 text-xs">
                    <span className="text-[#A5B5AA]">Updated {entry.updatedAt}</span>
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#F0F2E9] group-hover:text-[#C5AA78]">
                      <span>Read Full Research Dossier</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
