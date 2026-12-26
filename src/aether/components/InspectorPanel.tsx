import { AlertTriangle, Eye, EyeOff, Plus, Trash2 } from 'lucide-react';
import { getMaterial } from '../data/materials';
import { CATEGORY_MAP, getModule } from '../data/modules';
import type { ConfidenceLevel, DesignEvaluation, ModuleCategoryId } from '../types/aether';

interface InspectorPanelProps {
  selectedModuleId: string | null;
  moduleIds: string[];
  evaluation: DesignEvaluation;
  hiddenSlots: Set<string>;
  onAddOrSwapModule: (moduleId: string) => void;
  onRemoveOneModule: (moduleId: string) => void;
  onToggleHideSlot: (slot: ModuleCategoryId) => void;
  onJumpToView: (view: 'materials' | 'energy' | 'dashboard') => void;
}

const CONFIDENCE_LABELS: Record<ConfidenceLevel, { label: string; cls: string }> = {
  sourced: { label: 'Sourced Typical', cls: 'sage' },
  estimated: { label: 'Estimated Range', cls: 'slate' },
  conceptual: { label: 'Conceptual Ref', cls: 'amber' },
  illustrative: { label: 'Illustrative', cls: '' },
};

export function InspectorPanel({
  selectedModuleId,
  moduleIds,
  evaluation,
  hiddenSlots,
  onAddOrSwapModule,
  onRemoveOneModule,
  onToggleHideSlot,
  onJumpToView,
}: InspectorPanelProps) {
  const mod = selectedModuleId ? getModule(selectedModuleId) : undefined;
  const mat = mod ? getMaterial(mod.materialId) : undefined;
  const qty = mod ? moduleIds.filter((id) => id === mod.id).length : 0;

  return (
    <aside className="ax-panel right" aria-label="Component inspection dossier">
      <div className="ax-panel-head">
        <span className="ax-kicker">
          {mod ? `${mod.code} · Inspection Dossier` : 'Assembly Overview'}
        </span>
        <h2
          style={{
            margin: '4px 0 0',
            fontFamily: 'var(--font-serif)',
            fontSize: 22,
            fontWeight: 400,
            lineHeight: 1.1,
          }}
        >
          {mod ? mod.name : 'Conceptual Digital Twin'}
        </h2>
      </div>

      <div className="ax-panel-scroll">
        {mod ? (
          <>
            <div className="ax-dossier-sec" style={{ paddingTop: 4 }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
                <span className="ax-badge">
                  {CATEGORY_MAP.get(mod.slot)?.label ?? mod.slot}
                </span>
                <span className={`ax-badge ${CONFIDENCE_LABELS[mod.confidence].cls}`}>
                  {CONFIDENCE_LABELS[mod.confidence].label}
                </span>
                {qty > 0 && <span className="ax-badge sage">Installed ×{qty}</span>}
              </div>

              <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.6, color: 'var(--text-secondary)' }}>
                {mod.description}
              </p>

              {mod.missingDataFlag && (
                <div
                  style={{
                    marginTop: 10,
                    padding: '8px 10px',
                    borderRadius: 8,
                    border: '1px solid rgba(212, 161, 95, 0.42)',
                    background: 'rgba(212, 161, 95, 0.08)',
                    display: 'flex',
                    gap: 8,
                    fontSize: 11.5,
                    color: '#ebcb9a',
                  }}
                >
                  <AlertTriangle size={14} style={{ flexShrink: 0, marginTop: 1 }} />
                  <span>{mod.missingDataFlag}</span>
                </div>
              )}

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 12 }}>
                <button
                  type="button"
                  className="ax-btn primary"
                  style={{ flex: 1 }}
                  onClick={() => onAddOrSwapModule(mod.id)}
                >
                  <Plus size={12} />
                  {mod.multiAllowed ? 'Add Instance' : qty > 0 ? 'Installed' : 'Swap Into Slot'}
                </button>
                {qty > 0 && (
                  <button
                    type="button"
                    className="ax-btn danger"
                    onClick={() => onRemoveOneModule(mod.id)}
                    aria-label="Remove module"
                  >
                    <Trash2 size={12} />
                  </button>
                )}
                <button
                  type="button"
                  className="ax-btn"
                  onClick={() => onToggleHideSlot(mod.slot)}
                  title="Hide or show entire slot layer"
                >
                  {hiddenSlots.has(mod.slot) ? <EyeOff size={12} /> : <Eye size={12} />}
                </button>
              </div>
            </div>

            <div className="ax-dossier-sec">
              <span className="ax-kicker">Comparative Unit Estimates</span>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 8 }}>
                <div style={{ padding: 10, borderRadius: 8, border: '1px solid var(--hairline)' }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-muted)' }}>EST. COST</div>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: 22 }}>${mod.estimatedCostUsd}</div>
                </div>
                <div style={{ padding: 10, borderRadius: 8, border: '1px solid var(--hairline)' }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-muted)' }}>EST. MASS</div>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: 22 }}>{mod.estimatedMassKg.toFixed(2)} kg</div>
                </div>
              </div>
            </div>

            {mat && (
              <div className="ax-dossier-sec">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="ax-kicker">Material Reference</span>
                  <button
                    type="button"
                    className="ax-btn"
                    style={{ height: 22, fontSize: 9.5, padding: '0 8px' }}
                    onClick={() => onJumpToView('materials')}
                  >
                    Compare All
                  </button>
                </div>
                <div style={{ fontSize: 13.5, fontWeight: 500, marginTop: 6 }}>{mat.name}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{mat.categoryLabel}</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, marginTop: 8, fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--text-secondary)' }}>
                  <div>Density: {mat.densityKgM3} kg/m³</div>
                  <div>Modulus: {mat.elasticModulusGpa} GPa</div>
                  <div>Strength: {mat.strengthMpa} MPa</div>
                  <div>Max Temp: {mat.maxServiceTempC} °C</div>
                  <div>Ref Cost: ~${mat.relativeCostUsdPerKg}/kg</div>
                  <div>Circularity: {mat.sustainabilityScore}/100</div>
                </div>
              </div>
            )}

            <div className="ax-dossier-sec">
              <span className="ax-kicker">Conceptual Engineering Properties</span>
              <dl style={{ margin: '8px 0 0', display: 'grid', gridTemplateColumns: '1fr auto', gap: '6px 12px', fontSize: 11.5 }}>
                {mod.engineeringProps.aspectRatioConcept !== undefined && (
                  <>
                    <dt style={{ color: 'var(--text-muted)' }}>Aspect Ratio Archetype</dt>
                    <dd style={{ margin: 0, fontFamily: 'var(--font-mono)' }}>{mod.engineeringProps.aspectRatioConcept}</dd>
                  </>
                )}
                {mod.engineeringProps.solarAreaM2 !== undefined && (
                  <>
                    <dt style={{ color: 'var(--text-muted)' }}>Conceptual Solar Area</dt>
                    <dd style={{ margin: 0, fontFamily: 'var(--font-mono)' }}>{mod.engineeringProps.solarAreaM2} m² eq.</dd>
                  </>
                )}
                {mod.engineeringProps.solarEfficiency !== undefined && (
                  <>
                    <dt style={{ color: 'var(--text-muted)' }}>PV Conversion Eff.</dt>
                    <dd style={{ margin: 0, fontFamily: 'var(--font-mono)' }}>{Math.round(mod.engineeringProps.solarEfficiency * 100)}%</dd>
                  </>
                )}
                {mod.engineeringProps.batteryCapacityWh !== undefined && (
                  <>
                    <dt style={{ color: 'var(--text-muted)' }}>Storage Reference</dt>
                    <dd style={{ margin: 0, fontFamily: 'var(--font-mono)' }}>{mod.engineeringProps.batteryCapacityWh} Wh</dd>
                  </>
                )}
                {mod.engineeringProps.specificEnergyWhKg !== undefined && (
                  <>
                    <dt style={{ color: 'var(--text-muted)' }}>Specific Energy</dt>
                    <dd style={{ margin: 0, fontFamily: 'var(--font-mono)' }}>{mod.engineeringProps.specificEnergyWhKg} Wh/kg</dd>
                  </>
                )}
                {mod.engineeringProps.powerDrawW !== undefined && (
                  <>
                    <dt style={{ color: 'var(--text-muted)' }}>Nominal Elec. Load</dt>
                    <dd style={{ margin: 0, fontFamily: 'var(--font-mono)' }}>{mod.engineeringProps.powerDrawW} W</dd>
                  </>
                )}
                {mod.engineeringProps.thermalResistanceKW !== undefined && (
                  <>
                    <dt style={{ color: 'var(--text-muted)' }}>Thermal Resistance R_th</dt>
                    <dd style={{ margin: 0, fontFamily: 'var(--font-mono)' }}>{mod.engineeringProps.thermalResistanceKW} K/W</dd>
                  </>
                )}
                {mod.engineeringProps.stiffnessIndex !== undefined && (
                  <>
                    <dt style={{ color: 'var(--text-muted)' }}>Stiffness Index (1–10)</dt>
                    <dd style={{ margin: 0, fontFamily: 'var(--font-mono)' }}>{mod.engineeringProps.stiffnessIndex}</dd>
                  </>
                )}
                {mod.engineeringProps.dragIndexDelta !== undefined && (
                  <>
                    <dt style={{ color: 'var(--text-muted)' }}>Conceptual ΔC_D0</dt>
                    <dd style={{ margin: 0, fontFamily: 'var(--font-mono)' }}>
                      {mod.engineeringProps.dragIndexDelta >= 0 ? '+' : ''}
                      {mod.engineeringProps.dragIndexDelta.toFixed(4)}
                    </dd>
                  </>
                )}
                {mod.engineeringProps.enclosureClass && (
                  <>
                    <dt style={{ color: 'var(--text-muted)' }}>Enclosure Concept</dt>
                    <dd style={{ margin: 0, textAlign: 'right', color: 'var(--text-secondary)' }}>{mod.engineeringProps.enclosureClass}</dd>
                  </>
                )}
              </dl>
            </div>

            <div className="ax-dossier-sec">
              <span className="ax-kicker">Source & Provenance</span>
              <p style={{ margin: '6px 0 0', fontSize: 11.5, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                {mod.dataSource}
              </p>
            </div>
          </>
        ) : (
          <>
            <div className="ax-dossier-sec" style={{ paddingTop: 4 }}>
              <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.6, color: 'var(--text-secondary)' }}>
                Click any module on the 3D CAD assembly or in the left catalog to inspect its material properties,
                cost/mass contribution, and physics parameters.
              </p>
            </div>

            <div className="ax-dossier-sec">
              <span className="ax-kicker">Live Assembly Summary</span>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 8 }}>
                <div style={{ padding: 10, borderRadius: 8, border: '1px solid var(--hairline)' }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-muted)' }}>EST. TOTAL COST</div>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: 22 }}>${evaluation.totalCostUsd.toLocaleString()}</div>
                </div>
                <div style={{ padding: 10, borderRadius: 8, border: '1px solid var(--hairline)' }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-muted)' }}>EST. MASS</div>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: 22 }}>{evaluation.totalMassKg.toFixed(2)} kg</div>
                </div>
                <div style={{ padding: 10, borderRadius: 8, border: '1px solid var(--hairline)' }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-muted)' }}>SOLAR AREA</div>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: 20 }}>{evaluation.totalSolarAreaM2.toFixed(2)} m²</div>
                </div>
                <div style={{ padding: 10, borderRadius: 8, border: '1px solid var(--hairline)' }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-muted)' }}>BATTERY CAP</div>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: 20 }}>{evaluation.totalBatteryWh} Wh</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 6, marginTop: 10 }}>
                <button type="button" className="ax-btn" style={{ flex: 1 }} onClick={() => onJumpToView('energy')}>
                  Energy Lab
                </button>
                <button type="button" className="ax-btn" style={{ flex: 1 }} onClick={() => onJumpToView('dashboard')}>
                  Dashboard
                </button>
              </div>
            </div>

            {evaluation.feasibilityWarnings.length > 0 && (
              <div className="ax-dossier-sec">
                <span className="ax-kicker">Active Design Notes</span>
                <ul style={{ margin: '8px 0 0', paddingLeft: 16, color: '#ebcb9a', fontSize: 11.5, lineHeight: 1.55 }}>
                  {evaluation.feasibilityWarnings.map((w) => (
                    <li key={w} style={{ marginBottom: 4 }}>{w}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="ax-dossier-sec">
              <span className="ax-kicker">Educational Integrity Notice</span>
              <p style={{ margin: '6px 0 0', fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.55 }}>
                Conceptual digital twin only — zero build-ready aircraft dimensions, layup schedules, propulsion sizing,
                wiring diagrams, flight-control instructions, or flight-testing procedures.
              </p>
            </div>
          </>
        )}
      </div>
    </aside>
  );
}
