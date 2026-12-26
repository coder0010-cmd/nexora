import { useMemo, useState } from 'react';
import { Eye, EyeOff, Plus, Trash2 } from 'lucide-react';
import { MODULE_CATEGORIES, MODULE_LIBRARY } from '../data/modules';
import type { ConfidenceLevel, DesignPreset, ModuleCategoryId } from '../types/aether';

interface LibraryPanelProps {
  moduleIds: string[];
  presets: DesignPreset[];
  activePresetId: string;
  selectedModuleId: string | null;
  hiddenSlots: Set<string>;
  onApplyPreset: (presetId: string) => void;
  onAddOrSwapModule: (moduleId: string) => void;
  onRemoveOneModule: (moduleId: string) => void;
  onSelectCatalogModule: (moduleId: string) => void;
  onToggleHideSlot: (slot: ModuleCategoryId) => void;
}

const CONFIDENCE_TONE: Record<ConfidenceLevel, string> = {
  sourced: 'sage',
  estimated: 'slate',
  conceptual: 'amber',
  illustrative: '',
};

export function LibraryPanel({
  moduleIds,
  presets,
  activePresetId,
  selectedModuleId,
  hiddenSlots,
  onApplyPreset,
  onAddOrSwapModule,
  onRemoveOneModule,
  onSelectCatalogModule,
  onToggleHideSlot,
}: LibraryPanelProps) {
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState<'all' | ModuleCategoryId>('all');

  const countMap = useMemo(() => {
    const m = new Map<string, number>();
    for (const id of moduleIds) {
      m.set(id, (m.get(id) ?? 0) + 1);
    }
    return m;
  }, [moduleIds]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return MODULE_LIBRARY.filter((mod) => {
      if (catFilter !== 'all' && mod.slot !== catFilter) return false;
      if (!q) return true;
      return (
        mod.name.toLowerCase().includes(q) ||
        mod.shortName.toLowerCase().includes(q) ||
        mod.code.toLowerCase().includes(q) ||
        mod.description.toLowerCase().includes(q) ||
        mod.materialId.toLowerCase().includes(q)
      );
    });
  }, [search, catFilter]);

  return (
    <aside className="ax-panel left" aria-label="Modular component library">
      <div className="ax-panel-head">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <span className="ax-kicker">Component Library</span>
          <span className="ax-badge">{MODULE_LIBRARY.length} Modules</span>
        </div>

        <label style={{ display: 'block', fontSize: 10, color: 'var(--text-muted)', marginBottom: 4, fontFamily: 'var(--font-mono)' }}>
          CONFIGURATION PRESET
        </label>
        <select
          aria-label="Select design preset"
          className="ax-search"
          value={activePresetId}
          onChange={(e) => onApplyPreset(e.target.value)}
          style={{ marginBottom: 9 }}
        >
          {presets.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}{p.createdByUser ? ' (Saved)' : ''}
            </option>
          ))}
        </select>

        <input
          type="search"
          className="ax-search"
          placeholder="Search modules, code, material…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="ax-cat-row" role="tablist" aria-label="Module category filter">
          <button
            type="button"
            className={`ax-btn${catFilter === 'all' ? ' active' : ''}`}
            style={{ height: 24, fontSize: 10, padding: '0 9px' }}
            onClick={() => setCatFilter('all')}
          >
            All
          </button>
          {MODULE_CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`ax-btn${catFilter === c.id ? ' active' : ''}`}
              style={{ height: 24, fontSize: 10, padding: '0 9px' }}
              onClick={() => setCatFilter(c.id)}
            >
              {c.shortLabel}
            </button>
          ))}
        </div>

        {catFilter !== 'all' && (
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
            <span style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>
              {MODULE_CATEGORIES.find((c) => c.id === catFilter)?.description}
            </span>
            <button
              type="button"
              className="ax-btn"
              style={{ height: 22, fontSize: 9.5, padding: '0 7px', flexShrink: 0 }}
              onClick={() => onToggleHideSlot(catFilter)}
              title="Toggle visibility of this layer in 3D"
            >
              {hiddenSlots.has(catFilter) ? <EyeOff size={11} /> : <Eye size={11} />}
            </button>
          </div>
        )}
      </div>

      <div className="ax-panel-scroll">
        {filtered.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', fontSize: 12, padding: '16px 4px', textAlign: 'center' }}>
            No matching modules found.
          </p>
        ) : (
          filtered.map((mod) => {
            const qty = countMap.get(mod.id) ?? 0;
            const isSelected = selectedModuleId === mod.id;
            return (
              <div
                key={mod.id}
                role="button"
                tabIndex={0}
                className={`ax-mod-item${isSelected ? ' active' : ''}`}
                onClick={() => onSelectCatalogModule(mod.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectCatalogModule(mod.id);
                  }
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 6 }}>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--accent-bronze)', letterSpacing: '0.08em' }}>
                      {mod.code} · {mod.slot.toUpperCase()}
                    </div>
                    <div style={{ fontSize: 12.5, fontWeight: 500, color: 'var(--text-primary)', marginTop: 2 }}>
                      {mod.name}
                    </div>
                  </div>
                  {qty > 0 && (
                    <span className="ax-badge sage" style={{ flexShrink: 0 }}>
                      {mod.multiAllowed ? `×${qty}` : 'Active'}
                    </span>
                  )}
                </div>

                <div className="ax-mod-meta">
                  <span>${mod.estimatedCostUsd} · {mod.estimatedMassKg.toFixed(2)} kg</span>
                  <span className={`ax-badge ${CONFIDENCE_TONE[mod.confidence]}`}>
                    {mod.confidence}
                  </span>
                </div>

                <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
                  <button
                    type="button"
                    className={`ax-btn${qty === 0 || mod.multiAllowed ? '' : ' active'}`}
                    style={{ height: 24, fontSize: 10, padding: '0 9px', flex: 1 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      onAddOrSwapModule(mod.id);
                    }}
                  >
                    <Plus size={11} />
                    {mod.multiAllowed
                      ? qty > 0
                        ? 'Add Another'
                        : 'Add Module'
                      : qty > 0
                      ? 'Installed'
                      : 'Select / Swap'}
                  </button>
                  {qty > 0 && (
                    <button
                      type="button"
                      className="ax-btn danger"
                      style={{ height: 24, fontSize: 10, padding: '0 8px' }}
                      aria-label={`Remove ${mod.name}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onRemoveOneModule(mod.id);
                      }}
                    >
                      <Trash2 size={11} />
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </aside>
  );
}
