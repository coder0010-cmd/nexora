import { ArrowUpRight, Compass, Cpu, FileText, FlaskConical, Search, Wrench, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from '../../context/useRouter';
import {
  AI_TOOLS,
  LAB_PROJECTS,
  RESEARCH_ENTRIES,
  TECH_ARTICLES,
  searchPlatformContent,
} from '../../data';
import type { SearchResultItem } from '../../types/content';

export function CommandSearchModal() {
  const { searchOpen, setSearchOpen, navigate } = useRouter();
  if (!searchOpen) return null;
  return <CommandSearchDialog setSearchOpen={setSearchOpen} navigate={navigate} />;
}

function CommandSearchDialog({
  setSearchOpen,
  navigate,
}: {
  setSearchOpen: (open: boolean) => void;
  navigate: (to: string) => void;
}) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => window.clearTimeout(timer);
  }, []);

  const results = useMemo<SearchResultItem[]>(() => {
    if (query.trim().length > 0) {
      return searchPlatformContent(query);
    }
    return [
      {
        id: LAB_PROJECTS[0].id,
        kind: 'Project',
        title: LAB_PROJECTS[0].name,
        subtitle: LAB_PROJECTS[0].subtitle,
        category: LAB_PROJECTS[0].category,
        code: LAB_PROJECTS[0].code,
        route: `/lab/${LAB_PROJECTS[0].slug}`,
      },
      {
        id: AI_TOOLS[0].id,
        kind: 'AI Tool',
        title: AI_TOOLS[0].name,
        subtitle: AI_TOOLS[0].tagline,
        category: AI_TOOLS[0].category,
        code: AI_TOOLS[0].code,
        route: `/tools/${AI_TOOLS[0].slug}`,
      },
      {
        id: TECH_ARTICLES[0].id,
        kind: 'Tech Article',
        title: `${TECH_ARTICLES[0].title} ${TECH_ARTICLES[0].italicAccent ?? ''}`,
        subtitle: TECH_ARTICLES[0].excerpt,
        category: TECH_ARTICLES[0].category,
        code: TECH_ARTICLES[0].issueNumber,
        route: `/explorer/${TECH_ARTICLES[0].slug}`,
      },
      {
        id: RESEARCH_ENTRIES[0].id,
        kind: 'Research',
        title: RESEARCH_ENTRIES[0].title,
        subtitle: RESEARCH_ENTRIES[0].abstract,
        category: RESEARCH_ENTRIES[0].category,
        code: RESEARCH_ENTRIES[0].referenceCode,
        route: `/research/${RESEARCH_ENTRIES[0].slug}`,
      },
    ];
  }, [query]);

  const getKindIcon = (kind: SearchResultItem['kind']) => {
    switch (kind) {
      case 'Project':
        return <Cpu className="h-4 w-4 text-[#9BCBB0]" />;
      case 'AI Tool':
        return <Wrench className="h-4 w-4 text-[#C5AA78]" />;
      case 'Tech Article':
        return <Compass className="h-4 w-4 text-[#9BCBB0]" />;
      case 'Research':
        return <FlaskConical className="h-4 w-4 text-[#C5AA78]" />;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (results.length ? (prev + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) =>
        results.length ? (prev - 1 + results.length) % results.length : 0,
      );
    } else if (e.key === 'Enter' && results[selectedIndex]) {
      e.preventDefault();
      navigate(results[selectedIndex].route);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Global platform search"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#040D0B]/80 px-4 pt-16 backdrop-blur-md sm:pt-24"
      onClick={() => setSearchOpen(false)}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#9BCBB0]/25 bg-[#0D211B] shadow-[0_32px_90px_-15px_rgba(0,0,0,0.92)]"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        {/* Search Input Header */}
        <div className="flex items-center gap-3 border-b border-[#9BCBB0]/14 px-4 py-3.5 sm:px-5">
          <Search className="h-4 w-4 shrink-0 text-[#C5AA78]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Search AI Lab projects, tools, semiconductors, photonics, research..."
            className="w-full bg-transparent text-sm text-[#F0F2E9] placeholder-[#A5B5AA]/65 focus:outline-none sm:text-base"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedIndex(0);
              }}
              className="rounded-lg px-2 py-1 text-xs text-[#A5B5AA] hover:bg-[#19382D] hover:text-[#F0F2E9]"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
            className="rounded-lg border border-[#9BCBB0]/15 p-1.5 text-[#A5B5AA] hover:border-[#C5AA78]/40 hover:text-[#F0F2E9]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Quick Topic Shortcuts */}
        <div className="flex flex-wrap items-center gap-2 border-b border-[#9BCBB0]/10 bg-[#081A16]/55 px-4 py-2.5 sm:px-5">
          <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[#A5B5AA] uppercase">
            Index:
          </span>
          {['Aether-X', 'Silicon', 'DNA', 'Tokamak', 'COSMOS', 'Quantum'].map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => {
                setQuery(term);
                setSelectedIndex(0);
              }}
              className="rounded-full border border-[#9BCBB0]/16 bg-[#112D25]/60 px-2.5 py-0.5 text-[11px] text-[#A5B5AA] transition-colors hover:border-[#C5AA78]/40 hover:text-[#F0F2E9]"
            >
              {term}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="max-h-[56vh] overflow-y-auto p-2.5 sm:p-3">
          <div className="mb-1.5 px-2 font-mono-tech text-[10px] tracking-[0.16em] text-[#A5B5AA] uppercase">
            {query.trim()
              ? `${results.length} matching ${results.length === 1 ? 'entry' : 'entries'}`
              : 'Curated Entry Points'}
          </div>

          {results.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <FileText className="mb-2.5 h-6 w-6 text-[#368363]" />
              <p className="text-sm font-medium text-[#F0F2E9]">
                No entries found for &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1 text-xs text-[#A5B5AA]">
                Try terms like Silicon, Photonics, Chiplets, Speculative, or Cryogenic.
              </p>
            </div>
          ) : (
            <ul className="space-y-1">
              {results.map((item, index) => {
                const active = index === selectedIndex;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => navigate(item.route)}
                      onMouseEnter={() => setSelectedIndex(index)}
                      className={`flex w-full items-start justify-between gap-3 rounded-xl border px-3.5 py-3 text-left transition-all ${
                        active
                          ? 'border-[#C5AA78]/40 bg-[#19382D]/85'
                          : 'border-transparent hover:bg-[#112D25]/65'
                      }`}
                    >
                      <div className="flex min-w-0 items-start gap-3">
                        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#9BCBB0]/15 bg-[#081A16]">
                          {getKindIcon(item.kind)}
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="truncate text-sm font-medium text-[#F0F2E9]">
                              {item.title}
                            </span>
                            <span className="rounded border border-[#9BCBB0]/18 bg-[#081A16]/75 px-1.5 py-0.5 font-mono-tech text-[10px] text-[#9BCBB0]">
                              {item.kind}
                            </span>
                          </div>
                          <p className="mt-0.5 line-clamp-1 text-xs text-[#A5B5AA]">
                            {item.subtitle}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2 self-center">
                        <span className="hidden font-mono-tech text-[10px] text-[#C5AA78] sm:inline">
                          {item.code}
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-[#A5B5AA]" />
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer keyboard hints */}
        <div className="flex items-center justify-between border-t border-[#9BCBB0]/12 bg-[#081A16]/70 px-4 py-2 text-[11px] text-[#A5B5AA]">
          <span className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Open</span>
            <span>Esc Close</span>
          </span>
          <span className="font-mono-tech text-[10px] text-[#9BCBB0]">NEXORA INDEX</span>
        </div>
      </div>
    </div>
  );
}
