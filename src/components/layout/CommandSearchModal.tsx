import {
  ArrowUpRight,
  Compass,
  Cpu,
  FileText,
  FlaskConical,
  Layers,
  Play,
  ScanLine,
  Search,
  Sparkles,
  Volume2,
  Wrench,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from '../../context/useRouter';
import { useWorkspace } from '../../context/useWorkspace';
import {
  AI_TOOLS,
  LAB_PROJECTS,
  RESEARCH_ENTRIES,
  TECH_ARTICLES,
  searchPlatformContent,
} from '../../data';
import { CHIP_LAYERS } from '../../lib/chipSpecs';
import { isSoundEnabled, toggleSound } from '../../lib/soundEngine';
import type { SearchResultItem } from '../../types/content';

interface PaletteAction {
  id: string;
  label: string;
  subtitle: string;
  badge: string;
  icon: 'xray' | 'explode' | 'tour' | 'axiom' | 'sound' | 'layer';
  run: () => void;
}

export function CommandSearchModal() {
  const { searchOpen, setSearchOpen, navigate, openAxiom } = useRouter();
  if (!searchOpen) return null;
  return (
    <CommandSearchDialog
      setSearchOpen={setSearchOpen}
      navigate={navigate}
      openAxiom={openAxiom}
    />
  );
}

function CommandSearchDialog({
  setSearchOpen,
  navigate,
  openAxiom,
}: {
  setSearchOpen: (open: boolean) => void;
  navigate: (to: string) => void;
  openAxiom: (prompt?: string) => void;
}) {
  const {
    xrayMode,
    toggleXrayMode,
    toggleChipExplode,
    startTour,
    selectChipLayer,
    setChipExplodeOverride,
  } = useWorkspace();

  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => window.clearTimeout(timer);
  }, []);

  const actions = useMemo<PaletteAction[]>(() => {
    const base: PaletteAction[] = [
      {
        id: 'act-xray',
        label: xrayMode ? 'Disable X-Ray Blueprint Mode' : 'Enable X-Ray Blueprint Mode',
        subtitle: 'Toggle live CAD gridlines, module markers, and 3D wireframe silicon',
        badge: 'KEY X',
        icon: 'xray',
        run: () => {
          toggleXrayMode();
          setSearchOpen(false);
        },
      },
      {
        id: 'act-explode',
        label: 'Explode / Assemble N1 Core Chip',
        subtitle: 'Toggle vertical separation across all 4 Three.js processor layers',
        badge: 'KEY E',
        icon: 'explode',
        run: () => {
          if (window.location.pathname !== '/' && !window.location.pathname.endsWith('/nexora/')) {
            navigate('/');
          }
          toggleChipExplode();
          setSearchOpen(false);
        },
      },
      {
        id: 'act-tour',
        label: 'Start Guided Platform Tour',
        subtitle: '4-step cinematic walkthrough with N1 Chip, X-Ray, and Bus Topology',
        badge: 'TOUR',
        icon: 'tour',
        run: () => {
          setSearchOpen(false);
          startTour();
        },
      },
      {
        id: 'act-axiom',
        label: 'Open AXIOM Live Inspector',
        subtitle: 'Context-aware side drawer synced to whatever module is open',
        badge: 'CTRL+.',
        icon: 'axiom',
        run: () => {
          setSearchOpen(false);
          openAxiom();
        },
      },
      {
        id: 'act-sound',
        label: isSoundEnabled() ? 'Mute Interface Audio' : 'Enable Interface Audio',
        subtitle: 'Toggle subtle Web Audio click and transition cues',
        badge: 'AUDIO',
        icon: 'sound',
        run: () => {
          toggleSound();
          setSearchOpen(false);
        },
      },
      ...CHIP_LAYERS.map<PaletteAction>((layer) => ({
        id: `layer-${layer.id}`,
        label: `Inspect N1 Layer ${layer.code}: ${layer.name}`,
        subtitle: layer.role,
        badge: 'LAYER',
        icon: 'layer',
        run: () => {
          setSearchOpen(false);
          navigate('/');
          window.setTimeout(() => {
            setChipExplodeOverride(layer.explodeTarget);
            selectChipLayer(layer.id, true);
            openAxiom();
          }, 90);
        },
      })),
    ];

    const q = query.trim().toLowerCase();
    if (!q) return base.slice(0, 5);
    return base.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.subtitle.toLowerCase().includes(q) ||
        a.badge.toLowerCase().includes(q),
    );
  }, [
    navigate,
    openAxiom,
    query,
    selectChipLayer,
    setChipExplodeOverride,
    setSearchOpen,
    startTour,
    toggleChipExplode,
    toggleXrayMode,
    xrayMode,
  ]);

  const contentResults = useMemo<SearchResultItem[]>(() => {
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

  const combinedCount = actions.length + contentResults.length;

  const getActionIcon = (icon: PaletteAction['icon']) => {
    switch (icon) {
      case 'xray':
        return <ScanLine className="h-4 w-4 text-[#C5AA78]" />;
      case 'explode':
      case 'layer':
        return <Layers className="h-4 w-4 text-[#8fb8e8]" />;
      case 'tour':
        return <Play className="h-4 w-4 text-[#C5AA78]" />;
      case 'axiom':
        return <Sparkles className="h-4 w-4 text-[#C5AA78]" />;
      case 'sound':
        return <Volume2 className="h-4 w-4 text-[#8fb8e8]" />;
    }
  };

  const getKindIcon = (kind: SearchResultItem['kind']) => {
    switch (kind) {
      case 'Project':
        return <Cpu className="h-4 w-4 text-[#8fb8e8]" />;
      case 'AI Tool':
        return <Wrench className="h-4 w-4 text-[#C5AA78]" />;
      case 'Tech Article':
        return <Compass className="h-4 w-4 text-[#8fb8e8]" />;
      case 'Research':
        return <FlaskConical className="h-4 w-4 text-[#C5AA78]" />;
    }
  };

  const runItemAt = (idx: number) => {
    if (idx < actions.length) {
      actions[idx].run();
      return;
    }
    const content = contentResults[idx - actions.length];
    if (content) navigate(content.route);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (combinedCount ? (prev + 1) % combinedCount : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) =>
        combinedCount ? (prev - 1 + combinedCount) % combinedCount : 0,
      );
    } else if (e.key === 'Enter' && combinedCount > 0) {
      e.preventDefault();
      runItemAt(selectedIndex);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="NEXORA Command Palette"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#020408]/78 px-4 pt-16 backdrop-blur-md sm:pt-24"
      onClick={() => setSearchOpen(false)}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#8fb8e8]/25 bg-[#081020]/96 shadow-[0_32px_90px_-15px_rgba(0,0,0,0.94)] backdrop-blur-xl"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        {/* Input */}
        <div className="flex items-center gap-3 border-b border-[#8fb8e8]/14 px-4 py-3.5 sm:px-5">
          <Search className="h-4 w-4 shrink-0 text-[#C5AA78]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Jump to a project, inspect N1 layers, or run X-Ray / Tour..."
            className="w-full bg-transparent text-sm text-[#f1f5fb] placeholder-[#94a5bd]/65 focus:outline-none sm:text-[15px]"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedIndex(0);
              }}
              className="rounded-lg px-2 py-1 text-xs text-[#94a5bd] hover:bg-[#162542] hover:text-[#f1f5fb]"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label="Close command palette"
            className="rounded-lg border border-[#8fb8e8]/15 p-1.5 text-[#94a5bd] hover:border-[#C5AA78]/40 hover:text-[#f1f5fb]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="max-h-[58vh] overflow-y-auto p-2.5 sm:p-3">
          {actions.length > 0 && (
            <div className="mb-3">
              <div className="mb-1.5 px-2 font-mono-tech text-[10px] tracking-[0.16em] text-[#C5AA78] uppercase">
                Live Actions &amp; Modes
              </div>
              <ul className="space-y-1">
                {actions.map((action, i) => {
                  const active = i === selectedIndex;
                  return (
                    <li key={action.id}>
                      <button
                        type="button"
                        onClick={action.run}
                        onMouseEnter={() => setSelectedIndex(i)}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                          active
                            ? 'border-[#C5AA78]/45 bg-[#162542]/85'
                            : 'border-transparent hover:bg-[#0f1a30]/65'
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#C5AA78]/25 bg-[#060b16]">
                            {getActionIcon(action.icon)}
                          </div>
                          <div className="min-w-0">
                            <div className="truncate text-sm font-medium text-[#f1f5fb]">
                              {action.label}
                            </div>
                            <div className="truncate text-xs text-[#94a5bd]">
                              {action.subtitle}
                            </div>
                          </div>
                        </div>
                        <span className="shrink-0 rounded border border-[#8fb8e8]/20 bg-[#060b16]/85 px-2 py-0.5 font-mono-tech text-[9.5px] text-[#C5AA78]">
                          {action.badge}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          <div>
            <div className="mb-1.5 px-2 font-mono-tech text-[10px] tracking-[0.16em] text-[#94a5bd] uppercase">
              {query.trim()
                ? `${contentResults.length} matching ${contentResults.length === 1 ? 'entry' : 'entries'}`
                : 'Platform Index'}
            </div>

            {combinedCount === 0 ? (
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <FileText className="mb-2.5 h-6 w-6 text-[#2563eb]" />
                <p className="text-sm font-medium text-[#f1f5fb]">
                  No entries found for &ldquo;{query}&rdquo;
                </p>
                <p className="mt-1 text-xs text-[#94a5bd]">
                  Try X-Ray, Tour, N1 Die, Silicon, HELIX, Aether-X, or Tokamak.
                </p>
              </div>
            ) : (
              <ul className="space-y-1">
                {contentResults.map((item, idx) => {
                  const globalIdx = actions.length + idx;
                  const active = globalIdx === selectedIndex;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => navigate(item.route)}
                        onMouseEnter={() => setSelectedIndex(globalIdx)}
                        className={`flex w-full items-start justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                          active
                            ? 'border-[#C5AA78]/40 bg-[#162542]/85'
                            : 'border-transparent hover:bg-[#0f1a30]/65'
                        }`}
                      >
                        <div className="flex min-w-0 items-start gap-3">
                          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#8fb8e8]/15 bg-[#060b16]">
                            {getKindIcon(item.kind)}
                          </div>
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="truncate text-sm font-medium text-[#f1f5fb]">
                                {item.title}
                              </span>
                              <span className="rounded border border-[#8fb8e8]/18 bg-[#060b16]/75 px-1.5 py-0.5 font-mono-tech text-[10px] text-[#8fb8e8]">
                                {item.kind}
                              </span>
                            </div>
                            <p className="mt-0.5 line-clamp-1 text-xs text-[#94a5bd]">
                              {item.subtitle}
                            </p>
                          </div>
                        </div>
                        <div className="flex shrink-0 items-center gap-2 self-center">
                          <span className="hidden font-mono-tech text-[10px] text-[#C5AA78] sm:inline">
                            {item.code}
                          </span>
                          <ArrowUpRight className="h-4 w-4 text-[#94a5bd]" />
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>

        {/* Footer hints */}
        <div className="flex items-center justify-between border-t border-[#8fb8e8]/12 bg-[#040812]/85 px-4 py-2 text-[10.5px] text-[#94a5bd]">
          <span className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Run</span>
            <span>X X-Ray</span>
            <span>Esc Close</span>
          </span>
          <span className="font-mono-tech text-[9.5px] text-[#8fb8e8]">NEXORA COMMAND</span>
        </div>
      </div>
    </div>
  );
}
