import { ArrowUpRight, Code2, Play, RotateCcw, Sparkles, X } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from '../../context/useRouter';
import { getToolBySlug } from '../../data';
import type { AITool, ToolPreset } from '../../types/content';
import { StatusBadge } from '../ui/StatusBadge';
import { ToolIcon } from '../ui/ToolIcon';

interface ToolWorkbenchPanelProps {
  tool: AITool;
  compactHeader?: boolean;
  onOpenFullPage?: () => void;
}

/**
 * Reusable interactive frontend prototype workbench for any AI Tool.
 * Renders typed inputs, presets, and realistic UI output frames
 * while remaining strictly decoupled from backend AI execution.
 */
export function ToolWorkbenchPanel({
  tool,
  compactHeader = false,
  onOpenFullPage,
}: ToolWorkbenchPanelProps) {
  const [values, setValues] = useState<Record<string, string | number>>(() => {
    const initial: Record<string, string | number> = {};
    tool.inputs.forEach((field) => {
      initial[field.id] = field.defaultValue;
    });
    return initial;
  });

  const [activePreset, setActivePreset] = useState<ToolPreset>(tool.samplePresets[0]);
  const [previewRunCount, setPreviewRunCount] = useState(1);
  const [showSchemaTab, setShowSchemaTab] = useState<'preview' | 'integration'>('preview');

  const applyPreset = (preset: ToolPreset) => {
    setActivePreset(preset);
    setValues({ ...preset.values });
    setPreviewRunCount((c) => c + 1);
  };

  const resetDefaults = () => {
    const defaults: Record<string, string | number> = {};
    tool.inputs.forEach((field) => {
      defaults[field.id] = field.defaultValue;
    });
    setValues(defaults);
    setActivePreset(tool.samplePresets[0]);
  };

  return (
    <div className="space-y-6">
      {!compactHeader && (
        <div className="flex flex-col justify-between gap-4 border-b border-[#9BCBB0]/14 pb-5 sm:flex-row sm:items-center">
          <div className="flex items-start gap-4">
            <ToolIcon name={tool.iconName} size="lg" />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono-tech text-xs text-[#C5AA78]">
                  {tool.code}
                </span>
                <StatusBadge label={tool.status} tone="gold" />
              </div>
              <h3 className="mt-1 font-display text-2xl font-semibold text-[#F0F2E9]">
                {tool.name}
              </h3>
              <p className="mt-1 text-sm text-[#A5B5AA]">{tool.tagline}</p>
            </div>
          </div>

          {onOpenFullPage && (
            <button
              type="button"
              onClick={onOpenFullPage}
              className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-[#9BCBB0]/22 bg-[#112D25] px-4 py-2 text-xs font-medium text-[#F0F2E9] transition-colors hover:border-[#C5AA78]/50"
            >
              <span>Open Dedicated Workspace</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#C5AA78]" />
            </button>
          )}
        </div>
      )}

      {/* Honest Frontend Prototype Banner */}
      <div className="flex flex-col justify-between gap-2 rounded-2xl border border-[#C5AA78]/30 bg-[#C5AA78]/8 px-4 py-3 text-xs text-[#F0F2E9] sm:flex-row sm:items-center">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 shrink-0 text-[#C5AA78]" />
          <span>
            <strong>Frontend Prototype Interface:</strong> Controls and preview cards demonstrate layout and state flow. Live AI computation hooks connect via{' '}
            <code className="rounded bg-[#081A16] px-1.5 py-0.5 font-mono-tech text-[11px] text-[#9BCBB0]">
              {tool.integrationHook.adapterId}
            </code>
            .
          </span>
        </div>
        <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[#C5AA78] uppercase">
          {tool.integrationHook.runtimeStage}
        </span>
      </div>

      {/* Main Split Workbench */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Input Configuration */}
        <div className="space-y-5 rounded-2xl border border-[#9BCBB0]/16 bg-[#081A16]/75 p-5 lg:col-span-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-tech text-[11px] tracking-[0.14em] text-[#9BCBB0] uppercase">
              Input Parameters
            </span>
            <button
              type="button"
              onClick={resetDefaults}
              className="inline-flex items-center gap-1 text-xs text-[#A5B5AA] hover:text-[#F0F2E9]"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Reset</span>
            </button>
          </div>

          {/* Preset pills */}
          <div className="space-y-1.5">
            <span className="text-[11px] text-[#A5B5AA]">Sample Presets</span>
            <div className="flex flex-wrap gap-2">
              {tool.samplePresets.map((preset) => {
                const isSelected = preset.id === activePreset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => applyPreset(preset)}
                    className={`rounded-full border px-3 py-1 text-xs transition-colors ${
                      isSelected
                        ? 'border-[#C5AA78]/60 bg-[#19382D] text-[#F0F2E9]'
                        : 'border-[#9BCBB0]/16 bg-[#112D25]/60 text-[#A5B5AA] hover:text-[#F0F2E9]'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dynamic Typed Controls */}
          <div className="space-y-4">
            {tool.inputs.map((field) => (
              <div key={field.id} className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor={`field-${tool.id}-${field.id}`}
                    className="text-xs font-medium text-[#F0F2E9]"
                  >
                    {field.label}
                  </label>
                  {field.type === 'range' && (
                    <span className="font-mono-tech text-xs text-[#C5AA78]">
                      {values[field.id]}
                      {field.unit ?? ''}
                    </span>
                  )}
                </div>

                {field.type === 'select' && field.options && (
                  <select
                    id={`field-${tool.id}-${field.id}`}
                    value={String(values[field.id] ?? '')}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, [field.id]: e.target.value }))
                    }
                    className="w-full rounded-xl border border-[#9BCBB0]/20 bg-[#0D211B] px-3 py-2 text-xs text-[#F0F2E9] focus:border-[#C5AA78] focus:outline-none"
                  >
                    {field.options.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                )}

                {field.type === 'range' && (
                  <input
                    id={`field-${tool.id}-${field.id}`}
                    type="range"
                    min={field.min}
                    max={field.max}
                    step={field.step ?? 1}
                    value={Number(values[field.id] ?? field.defaultValue)}
                    onChange={(e) =>
                      setValues((prev) => ({
                        ...prev,
                        [field.id]: Number(e.target.value),
                      }))
                    }
                    className="w-full accent-[#368363]"
                  />
                )}

                {field.type === 'textarea' && (
                  <textarea
                    id={`field-${tool.id}-${field.id}`}
                    rows={3}
                    value={String(values[field.id] ?? '')}
                    placeholder={field.placeholder}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, [field.id]: e.target.value }))
                    }
                    className="w-full resize-none rounded-xl border border-[#9BCBB0]/20 bg-[#0D211B] px-3 py-2.5 text-xs leading-relaxed text-[#F0F2E9] placeholder-[#A5B5AA]/55 focus:border-[#C5AA78] focus:outline-none"
                  />
                )}
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setPreviewRunCount((c) => c + 1)}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#368363] px-4 py-2.5 text-xs font-semibold tracking-wide text-[#F0F2E9] transition-all hover:bg-[#3f9672] active:scale-[0.99]"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            <span>Simulate UI Preview State</span>
          </button>
        </div>

        {/* Right: Structured Output Placeholder Frame */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#9BCBB0]/16 bg-[#112D25]/60 p-5 lg:col-span-7">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#9BCBB0]/12 pb-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowSchemaTab('preview')}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    showSchemaTab === 'preview'
                      ? 'bg-[#19382D] text-[#F0F2E9]'
                      : 'text-[#A5B5AA] hover:text-[#F0F2E9]'
                  }`}
                >
                  Output Frame
                </button>
                <button
                  type="button"
                  onClick={() => setShowSchemaTab('integration')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    showSchemaTab === 'integration'
                      ? 'bg-[#19382D] text-[#C5AA78]'
                      : 'text-[#A5B5AA] hover:text-[#F0F2E9]'
                  }`}
                >
                  <Code2 className="h-3.5 w-3.5" />
                  <span>Runtime Adapter Spec</span>
                </button>
              </div>
              <span className="font-mono-tech text-[10px] text-[#A5B5AA]">
                STATE REV #{previewRunCount}
              </span>
            </div>

            {showSchemaTab === 'preview' ? (
              <div className="space-y-4">
                <div>
                  <h4 className="font-display text-base font-semibold text-[#F0F2E9]">
                    {activePreset.previewTitle}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#A5B5AA]">
                    {activePreset.previewSummary}
                  </p>
                </div>

                {/* Live Parameter Echo */}
                <div className="rounded-xl border border-[#9BCBB0]/12 bg-[#081A16]/75 p-3.5">
                  <div className="mb-2 font-mono-tech text-[10px] tracking-[0.14em] text-[#9BCBB0] uppercase">
                    Active Frontend State Echo
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {tool.inputs.slice(0, 2).map((field) => (
                      <div key={field.id} className="text-xs">
                        <span className="text-[#A5B5AA]">{field.label}: </span>
                        <span className="font-medium text-[#F0F2E9]">
                          {String(values[field.id])}
                          {field.unit ?? ''}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Placeholder Structured Rows */}
                <div className="space-y-2">
                  {activePreset.structuredLines.map((row) => (
                    <div
                      key={row.key}
                      className="flex flex-col justify-between gap-1 rounded-xl border border-[#9BCBB0]/10 bg-[#0D211B]/80 px-3.5 py-2.5 sm:flex-row sm:items-center"
                    >
                      <span className="font-mono-tech text-[11px] text-[#9BCBB0]">
                        {row.key}
                      </span>
                      <span className="text-xs font-medium text-[#F0F2E9]">
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="text-[11px] leading-relaxed text-[#A5B5AA]">
                  {activePreset.notes}
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-xs leading-relaxed text-[#A5B5AA]">
                  This frontend module isolates UI inputs and presentation from execution so real API handlers can be attached without modifying layout components.
                </p>
                <div className="space-y-2 rounded-xl border border-[#C5AA78]/25 bg-[#081A16] p-4 font-mono-tech text-xs">
                  <div>
                    <span className="text-[#A5B5AA]">adapterId: </span>
                    <span className="text-[#C5AA78]">
                      &quot;{tool.integrationHook.adapterId}&quot;
                    </span>
                  </div>
                  <div>
                    <span className="text-[#A5B5AA]">endpoint: </span>
                    <span className="text-[#9BCBB0]">
                      &quot;{tool.integrationHook.expectedEndpoint}&quot;
                    </span>
                  </div>
                  <div>
                    <span className="text-[#A5B5AA]">contract: </span>
                    <span className="text-[#F0F2E9]">
                      {tool.integrationHook.schemaHint}
                    </span>
                  </div>
                </div>
                <div className="rounded-xl border border-[#9BCBB0]/12 bg-[#081A16]/70 p-3.5">
                  <div className="mb-1.5 font-mono-tech text-[10px] tracking-[0.14em] text-[#9BCBB0] uppercase">
                    Captured Payload Preview
                  </div>
                  <pre className="overflow-x-auto font-mono-tech text-[11px] leading-relaxed text-[#A5B5AA]">
                    {JSON.stringify(values, null, 2)}
                  </pre>
                </div>
              </div>
            )}
          </div>

          <div className="mt-5 flex flex-wrap gap-2 border-t border-[#9BCBB0]/12 pt-3">
            {tool.capabilities.map((cap) => (
              <span
                key={cap}
                className="rounded-full border border-[#9BCBB0]/14 bg-[#081A16]/60 px-2.5 py-0.5 text-[11px] text-[#A5B5AA]"
              >
                {cap}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ToolWorkbenchModal() {
  const { activeToolModalSlug, openToolModal, navigate } = useRouter();
  const tool = activeToolModalSlug ? getToolBySlug(activeToolModalSlug) : undefined;

  if (!tool) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${tool.name} workbench preview`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#040D0B]/82 p-3 backdrop-blur-md sm:p-6"
      onClick={() => openToolModal(null)}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-[#9BCBB0]/22 bg-[#0D211B] p-5 shadow-[0_40px_110px_-20px_rgba(0,0,0,0.95)] sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <span className="font-mono-tech text-[11px] tracking-[0.16em] text-[#C5AA78] uppercase">
            NEXORA // TOOL PROTOTYPE INTERFACE
          </span>
          <button
            type="button"
            onClick={() => openToolModal(null)}
            aria-label="Close tool interface"
            className="rounded-full border border-[#9BCBB0]/18 bg-[#112D25] p-2 text-[#A5B5AA] transition-colors hover:border-[#C5AA78]/45 hover:text-[#F0F2E9]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <ToolWorkbenchPanel
          key={tool.id}
          tool={tool}
          onOpenFullPage={() => navigate(`/tools/${tool.slug}`)}
        />
      </div>
    </div>
  );
}
