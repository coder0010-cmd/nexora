import { ArrowUpRight, SlidersHorizontal } from 'lucide-react';
import { useRouter } from '../../context/useRouter';
import { getFeaturedTools } from '../../data';
import { SectionHeader } from '../ui/SectionHeader';
import { StatusBadge } from '../ui/StatusBadge';
import { ToolIcon } from '../ui/ToolIcon';

export function ToolsPreviewSection() {
  const { navigate, openToolModal } = useRouter();
  const featuredTools = getFeaturedTools();

  return (
    <section className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="03 // AI TOOLS WORKBENCH"
          title="Focused utility interfaces,"
          italicAccent="ready for live compute."
          subtitle="Frontend tool prototypes engineered around calm visual clarity and typed adapter hooks so future AI runtimes drop straight in."
          actionLabel="Explore All Tools"
          onAction={() => navigate('/tools')}
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {featuredTools.map((tool) => (
            <article
              key={tool.id}
              className="group nx-surface flex flex-col justify-between rounded-[24px] p-6 transition-all duration-300 hover:border-[#C5AA78]/40 sm:p-7"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <ToolIcon name={tool.iconName} size="md" />
                    <div>
                      <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#C5AA78] uppercase">
                        {tool.code} · {tool.category}
                      </span>
                      <h3 className="mt-0.5 font-display text-xl font-semibold text-[#F0F2E9]">
                        {tool.name}
                      </h3>
                    </div>
                  </div>
                  <StatusBadge label={tool.status} tone="gold" />
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#A5B5AA]">
                  {tool.description}
                </p>

                {/* Micro preview of schema hook readiness */}
                <div className="mt-5 flex flex-wrap items-center gap-2 rounded-xl border border-[#9BCBB0]/12 bg-[#081A16]/70 px-3.5 py-2.5 text-[11px]">
                  <SlidersHorizontal className="h-3.5 w-3.5 text-[#368363]" />
                  <span className="text-[#A5B5AA]">Adapter Hook:</span>
                  <code className="font-mono-tech text-[#9BCBB0]">
                    {tool.integrationHook.adapterId}
                  </code>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#9BCBB0]/12 pt-4">
                <button
                  type="button"
                  onClick={() => openToolModal(tool.slug)}
                  className="inline-flex items-center gap-2 rounded-full border border-[#9BCBB0]/24 bg-[#19382D]/75 px-4 py-2 text-xs font-semibold text-[#F0F2E9] transition-all hover:border-[#C5AA78]/55 hover:bg-[#368363]"
                >
                  <span>Open Tool Interface</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#C5AA78] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>

                <button
                  type="button"
                  onClick={() => navigate(`/tools/${tool.slug}`)}
                  className="text-xs text-[#A5B5AA] transition-colors hover:text-[#F0F2E9]"
                >
                  Full Workbench →
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
