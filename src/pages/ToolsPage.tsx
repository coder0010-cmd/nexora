import { ArrowLeft, ArrowUpRight, Clock, Search, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ToolWorkbenchPanel } from '../components/tools/ToolWorkbenchModal';
import { StatusBadge } from '../components/ui/StatusBadge';
import { ToolIcon } from '../components/ui/ToolIcon';
import { useRouter } from '../context/useRouter';
import {
  AI_TOOLS,
  getFeaturedTools,
  getRecentlyAddedTools,
  getToolBySlug,
} from '../data';
import type { AITool, ToolCategory } from '../types/content';

const TOOL_CATEGORIES: Array<'All' | ToolCategory> = [
  'All',
  'Silicon & Analysis',
  'Code & Architecture',
  'Research Utilities',
  'Prompt & Synthesis',
  'Document & Knowledge',
];

function ToolDetailView({ tool }: { tool: AITool }) {
  const { navigate } = useRouter();
  const siblingTools = AI_TOOLS.filter((t) => t.slug !== tool.slug).slice(0, 3);

  return (
    <div className="nx-page-enter pt-28 pb-16 sm:pt-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => navigate('/tools')}
          className="inline-flex items-center gap-2 rounded-full border border-[#c8ced8]/20 bg-[#111216]/65 px-4 py-2 text-xs font-medium text-[#9399a6] transition-colors hover:border-[#d8dce3]/45 hover:text-[#f5f6f8]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to AI Tools Directory</span>
        </button>

        <div className="mt-8 flex flex-col justify-between gap-5 border-b border-[#c8ced8]/14 pb-8 sm:flex-row sm:items-end">
          <div className="flex items-start gap-4">
            <ToolIcon name={tool.iconName} size="lg" />
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono-tech text-xs text-[#d8dce3]">
                  {tool.code}
                </span>
                <span className="text-[#c8ced8]/30">/</span>
                <span className="text-xs text-[#c8ced8]">{tool.category}</span>
                <StatusBadge label={tool.status} tone="gold" />
              </div>
              <h1 className="mt-2 font-display text-3xl font-semibold text-[#f5f6f8] sm:text-4xl">
                {tool.name}
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#9399a6] sm:text-base">
                {tool.description}
              </p>
            </div>
          </div>
          <span className="font-mono-tech text-xs text-[#9399a6]">
            Added {tool.addedDate}
          </span>
        </div>

        <div className="mt-8 nx-surface rounded-[28px] p-5 sm:p-8">
          <ToolWorkbenchPanel key={tool.id} tool={tool} compactHeader />
        </div>

        {/* Other Tools */}
        <div className="mt-16 border-t border-[#c8ced8]/14 pt-10">
          <h2 className="font-display text-xl font-semibold text-[#f5f6f8]">
            Explore Other <span className="font-editorial italic text-[#c8ced8]">Tool Interfaces</span>
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {siblingTools.map((other) => (
              <button
                key={other.id}
                type="button"
                onClick={() => navigate(`/tools/${other.slug}`)}
                className="nx-surface flex flex-col justify-between rounded-2xl p-5 text-left transition-colors hover:border-[#d8dce3]/40"
              >
                <div className="flex items-start gap-3">
                  <ToolIcon name={other.iconName} size="sm" />
                  <div>
                    <div className="font-mono-tech text-[10px] text-[#d8dce3]">
                      {other.code}
                    </div>
                    <div className="font-display text-base font-semibold text-[#f5f6f8]">
                      {other.name}
                    </div>
                  </div>
                </div>
                <p className="mt-3 line-clamp-2 text-xs text-[#9399a6]">
                  {other.tagline}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ToolsPage({ slug }: { slug: string | null }) {
  const { navigate, openToolModal } = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<'All' | ToolCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTools = useMemo(() => {
    return AI_TOOLS.filter((tool) => {
      const catMatch =
        selectedCategory === 'All' || tool.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const queryMatch =
        !q ||
        [tool.name, tool.tagline, tool.description, tool.category, tool.code]
          .join(' ')
          .toLowerCase()
          .includes(q);
      return catMatch && queryMatch;
    });
  }, [selectedCategory, searchQuery]);

  const detailTool = slug ? getToolBySlug(slug) : undefined;
  if (detailTool) {
    return <ToolDetailView tool={detailTool} />;
  }

  const featuredTools = getFeaturedTools().slice(0, 2);
  const recentTools = getRecentlyAddedTools();

  return (
    <div className="nx-page-enter pt-28 pb-16 sm:pt-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl space-y-4">
            <div className="flex items-center gap-2.5 font-mono-tech text-[11px] tracking-[0.18em] text-[#d8dce3] uppercase">
              <span className="h-px w-6 bg-[#d8dce3]/50" />
              <span>NEXORA // AI TOOLS DIRECTORY</span>
            </div>
            <h1 className="font-display text-4xl font-semibold tracking-tight text-[#f5f6f8] sm:text-5xl">
              Precision utility interfaces,{' '}
              <span className="font-editorial text-[1.12em] font-normal italic text-[#c8ced8]">
                architected for integration.
              </span>
            </h1>
            <p className="text-base leading-relaxed text-[#9399a6]">
              Explore frontend prototype interfaces designed for silicon budgeting, system specification drafting, paper distillation, and bottleneck exploration. Each module exposes a clean integration contract ready for live AI backends.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-2xl border border-[#d8dce3]/30 bg-[#0c0d10]/85 px-4 py-3 text-xs text-[#f5f6f8]">
            <Sparkles className="h-4 w-4 shrink-0 text-[#d8dce3]" />
            <span>Interactive UI Prototypes · Live AI APIs plug in later</span>
          </div>
        </div>

        {/* Featured Tools Strip */}
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {featuredTools.map((tool) => (
            <div
              key={tool.id}
              className="nx-surface-elevated flex flex-col justify-between rounded-[24px] p-6 sm:p-7"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <ToolIcon name={tool.iconName} size="lg" />
                    <div>
                      <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#d8dce3] uppercase">
                        FEATURED · {tool.category}
                      </span>
                      <h2 className="mt-0.5 font-display text-2xl font-semibold text-[#f5f6f8]">
                        {tool.name}
                      </h2>
                    </div>
                  </div>
                  <StatusBadge label={tool.status} tone="gold" />
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#9399a6]">
                  {tool.description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#c8ced8]/14 pt-4">
                <button
                  type="button"
                  onClick={() => openToolModal(tool.slug)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#cfd5de] px-5 py-2.5 text-xs font-semibold text-[#050507] hover:bg-[#f5f6f8]"
                >
                  <span>Launch Interface Preview</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate(`/tools/${tool.slug}`)}
                  className="text-xs font-medium text-[#d8dce3] hover:underline"
                >
                  Open Full Workbench
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Search + Category Filters */}
        <div className="mt-12 flex flex-col gap-4 rounded-2xl border border-[#c8ced8]/14 bg-[#0c0d10]/80 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {TOOL_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'border-[#d8dce3]/60 bg-[#1a1c22] text-[#f5f6f8]'
                      : 'border-[#c8ced8]/15 bg-[#060608]/70 text-[#9399a6] hover:text-[#f5f6f8]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#9399a6]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search AI tools..."
              aria-label="Search AI tools"
              className="w-full rounded-xl border border-[#c8ced8]/18 bg-[#060608] py-2 pr-3 pl-9 text-xs text-[#f5f6f8] placeholder-[#9399a6]/60 focus:border-[#d8dce3] focus:outline-none"
            />
          </div>
        </div>

        {/* Main Tools Grid */}
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredTools.map((tool) => (
            <article
              key={tool.id}
              className="group nx-surface flex flex-col justify-between rounded-[22px] p-6 transition-all hover:border-[#d8dce3]/40"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <ToolIcon name={tool.iconName} size="md" />
                  <StatusBadge
                    label={tool.status}
                    tone={tool.status === 'UI Prototype' ? 'emerald' : 'neutral'}
                  />
                </div>

                <div className="mt-4">
                  <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[#d8dce3]">
                    {tool.code} · {tool.category}
                  </span>
                  <h3 className="mt-1 font-display text-xl font-semibold text-[#f5f6f8]">
                    {tool.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#9399a6] sm:text-sm">
                    {tool.description}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#c8ced8]/12 pt-4">
                <button
                  type="button"
                  onClick={() => openToolModal(tool.slug)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#c8ced8]/22 bg-[#1a1c22]/70 px-3.5 py-1.5 text-xs font-medium text-[#f5f6f8] hover:border-[#d8dce3]/50"
                >
                  <span>Open Tool Interface</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigate(`/tools/${tool.slug}`)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#d8dce3] hover:underline"
                >
                  <span>Detail</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Recently Added Strip */}
        <div className="mt-16 border-t border-[#c8ced8]/14 pt-12">
          <div className="mb-6 flex items-center gap-2.5">
            <Clock className="h-4 w-4 text-[#d8dce3]" />
            <h2 className="font-display text-2xl font-semibold text-[#f5f6f8]">
              Recently Added{' '}
              <span className="font-editorial italic text-[#c8ced8]">Workbenches</span>
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {recentTools.map((tool) => (
              <button
                key={tool.id}
                type="button"
                onClick={() => navigate(`/tools/${tool.slug}`)}
                className="rounded-2xl border border-[#c8ced8]/14 bg-[#0c0d10]/85 p-4 text-left transition-all hover:border-[#d8dce3]/45 hover:bg-[#111216]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-[10px] text-[#d8dce3]">
                    {tool.addedDate}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#c8ced8]" />
                </div>
                <div className="mt-2 font-display text-sm font-semibold text-[#f5f6f8]">
                  {tool.name}
                </div>
                <div className="mt-1 line-clamp-2 text-xs text-[#9399a6]">
                  {tool.tagline}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
