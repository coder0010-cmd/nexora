import { useMemo, useState } from 'react';
import { AlertTriangle, BookmarkPlus, Trash2 } from 'lucide-react';
import { evaluateConfiguration } from '../engine/designEngine';
import { runEnergyPhysics } from '../engine/energyPhysicsEngine';
import type {
  DesignEvaluation,
  DesignPreset,
  EnergyPhysicsResult,
  EnergySimParams,
} from '../types/aether';

interface DashboardViewProps {
  evaluation: DesignEvaluation;
  energyResult: EnergyPhysicsResult;
  energyParams: EnergySimParams;
  presets: DesignPreset[];
  activePresetId: string;
  onApplyPreset: (id: string) => void;
  onSaveSnapshot: (name: string) => void;
  onDeleteSnapshot: (id: string) => void;
}

export function DashboardView({
  evaluation,
  energyResult,
  energyParams,
  presets,
  activePresetId,
  onApplyPreset,
  onSaveSnapshot,
  onDeleteSnapshot,
}: DashboardViewProps) {
  const [snapName, setSnapName] = useState('');

  const comparisons = useMemo(() => {
    return presets.map((p) => {
      const ev = evaluateConfiguration(p.moduleIds);
      const en = runEnergyPhysics(ev, energyParams);
      return { preset: p, ev, en };
    });
  }, [presets, energyParams]);

  const maxCatMass = Math.max(1, ...evaluation.categoryBreakdown.map((c) => c.massKg));
  const maxCatCost = Math.max(1, ...evaluation.categoryBreakdown.map((c) => c.costUsd));
  const totalConf = Math.max(1, evaluation.moduleCount);

  return (
    <main className="ax-page">
      <div className="ax-page-inner">
        <div className="ax-page-head">
          <div>
            <span className="ax-kicker">Design Evaluation &amp; Comparison</span>
            <h1 className="ax-page-title">Live Architecture Dashboard</h1>
          </div>
          <form
            style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}
            onSubmit={(e) => {
              e.preventDefault();
              const clean = snapName.trim();
              if (!clean) return;
              onSaveSnapshot(clean);
              setSnapName('');
            }}
          >
            <input
              type="text"
              className="ax-search"
              style={{ width: 200 }}
              placeholder="Snapshot name…"
              value={snapName}
              onChange={(e) => setSnapName(e.target.value)}
            />
            <button type="submit" className="ax-btn primary">
              <BookmarkPlus size={13} /> Save Snapshot
            </button>
          </form>
        </div>

        {/* Live KPI Grid */}
        <div className="ax-grid-4" style={{ marginBottom: 20 }}>
          <div className="ax-surface">
            <span className="ax-kicker">Est. Component Cost</span>
            <div className="ax-metric-val">${evaluation.totalCostUsd.toLocaleString()}</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>
              Est. raw material share: ${evaluation.estimatedMaterialShareUsd.toLocaleString()}
            </div>
          </div>
          <div className="ax-surface">
            <span className="ax-kicker">Est. Component Mass</span>
            <div className="ax-metric-val">{evaluation.totalMassKg.toFixed(2)} kg</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>
              {evaluation.moduleCount} active modules · Circularity {evaluation.weightedSustainability}/100
            </div>
          </div>
          <div className="ax-surface">
            <span className="ax-kicker">Energy Model Status</span>
            <div
              className="ax-metric-val"
              style={{
                fontSize: 24,
                textTransform: 'capitalize',
                color:
                  energyResult.energyStatus === 'surplus'
                    ? '#b4d4c6'
                    : energyResult.energyStatus === 'marginal'
                    ? '#ebcb9a'
                    : '#e3a7a2',
              }}
            >
              {energyResult.energyStatus.replace('-', ' ')}
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 6 }}>
              Net 24h: {energyResult.netDailyWh >= 0 ? '+' : ''}{energyResult.netDailyWh.toFixed(0)} Wh · Max L/D {energyResult.maxLiftToDragRatio}
            </div>
          </div>
          <div className="ax-surface">
            <span className="ax-kicker">Conceptual Readiness</span>
            <div className="ax-metric-val">{evaluation.feasibilityScore}%</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>
              {evaluation.feasibilityWarnings.length} note(s) · {evaluation.missingDataWarnings.length} data flag(s)
            </div>
          </div>
        </div>

        {/* Category Cost & Mass Bars + Material Breakdown */}
        <div className="ax-grid-2" style={{ marginBottom: 20 }}>
          <div className="ax-surface">
            <span className="ax-kicker">Category Mass &amp; Cost Breakdown</span>
            <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 11 }}>
              {evaluation.categoryBreakdown.map((c) => (
                <div key={c.slot}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, marginBottom: 4 }}>
                    <span style={{ color: c.count > 0 ? 'var(--text-primary)' : '#e3a7a2' }}>
                      {c.label} {c.count > 0 ? `(×${c.count})` : '— empty'}
                    </span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--text-secondary)' }}>
                      {c.massKg.toFixed(2)} kg · ${c.costUsd.toLocaleString()}
                    </span>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
                    <div style={{ height: 5, borderRadius: 99, background: 'rgba(241,238,232,0.06)', overflow: 'hidden' }}>
                      <div
                        style={{
                          width: `${(c.massKg / maxCatMass) * 100}%`,
                          height: '100%',
                          background: 'var(--accent-slate)',
                        }}
                      />
                    </div>
                    <div style={{ height: 5, borderRadius: 99, background: 'rgba(241,238,232,0.06)', overflow: 'hidden' }}>
                      <div
                        style={{
                          width: `${(c.costUsd / maxCatCost) * 100}%`,
                          height: '100%',
                          background: 'var(--accent-bronze)',
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 12, fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', display: 'flex', gap: 14 }}>
              <span style={{ color: 'var(--accent-slate)' }}>■ Mass share</span>
              <span style={{ color: 'var(--accent-bronze)' }}>■ Cost share</span>
            </div>
          </div>

          <div className="ax-surface">
            <span className="ax-kicker">Material Mass Allocation &amp; Data Confidence</span>
            <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
              {evaluation.materialBreakdown.slice(0, 7).map((mb) => (
                <div key={mb.materialId} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12, paddingBottom: 6, borderBottom: '1px solid var(--hairline)' }}>
                  <div>
                    <div style={{ color: 'var(--text-primary)' }}>{mb.name}</div>
                    <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>
                      {mb.categoryLabel} · Circularity {mb.sustainabilityScore}/100
                    </div>
                  </div>
                  <div style={{ textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--text-secondary)' }}>
                    <div>{mb.massKg.toFixed(2)} kg</div>
                    <div style={{ color: 'var(--accent-bronze)' }}>~${mb.costShareUsd.toFixed(0)}</div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 16 }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, color: 'var(--text-muted)', marginBottom: 6 }}>
                CONFIDENCE PROVENANCE MIX
              </div>
              <div style={{ display: 'flex', height: 8, borderRadius: 99, overflow: 'hidden', gap: 2 }}>
                <div style={{ width: `${(evaluation.confidenceCounts.sourced / totalConf) * 100}%`, background: '#78a290' }} title="Sourced" />
                <div style={{ width: `${(evaluation.confidenceCounts.estimated / totalConf) * 100}%`, background: '#7ea0b8' }} title="Estimated" />
                <div style={{ width: `${(evaluation.confidenceCounts.conceptual / totalConf) * 100}%`, background: '#d4a15f' }} title="Conceptual" />
                <div style={{ width: `${(evaluation.confidenceCounts.illustrative / totalConf) * 100}%`, background: '#68665f' }} title="Illustrative" />
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 7, fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>
                <span style={{ color: '#b4d4c6' }}>Sourced: {evaluation.confidenceCounts.sourced}</span>
                <span style={{ color: '#bfd4e4' }}>Est: {evaluation.confidenceCounts.estimated}</span>
                <span style={{ color: '#ebcb9a' }}>Concept: {evaluation.confidenceCounts.conceptual}</span>
                <span>Illus: {evaluation.confidenceCounts.illustrative}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Feasibility Warnings & Missing Data Audit */}
        {(evaluation.feasibilityWarnings.length > 0 || evaluation.missingDataWarnings.length > 0) && (
          <div className="ax-grid-2" style={{ marginBottom: 22 }}>
            <div className="ax-surface" style={{ borderColor: 'rgba(212,161,95,0.3)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#ebcb9a', marginBottom: 8 }}>
                <AlertTriangle size={14} />
                <span className="ax-kicker" style={{ color: '#ebcb9a' }}>Feasibility &amp; Completeness Checks</span>
              </div>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12, lineHeight: 1.6, color: 'var(--text-secondary)' }}>
                {evaluation.feasibilityWarnings.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
            </div>

            <div className="ax-surface">
              <span className="ax-kicker">Missing / Unvalidated Data Flags</span>
              {evaluation.missingDataWarnings.length === 0 ? (
                <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 8 }}>
                  No explicit missing-data placeholder warnings on currently selected modules (all figures remain educational estimates).
                </p>
              ) : (
                <ul style={{ margin: '8px 0 0', paddingLeft: 18, fontSize: 12, lineHeight: 1.6, color: '#ebcb9a' }}>
                  {evaluation.missingDataWarnings.map((w) => (
                    <li key={w}>{w}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}

        {/* Preset Comparison Table */}
        <div style={{ marginBottom: 10 }}>
          <span className="ax-kicker">Side-by-Side Concept Comparison (Live Calculated)</span>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 26, fontWeight: 400, margin: '4px 0 12px' }}>
            Saved &amp; Built-In Presets
          </h2>
        </div>

        <div className="ax-table-wrap">
          <table className="ax-table">
            <thead>
              <tr>
                <th>Configuration</th>
                <th>Modules</th>
                <th>Est. Cost</th>
                <th>Est. Mass</th>
                <th>Solar / Batt</th>
                <th>24h Net</th>
                <th>Peak T</th>
                <th>Max L/D</th>
                <th>Readiness</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {comparisons.map(({ preset, ev, en }) => {
                const isActive = preset.id === activePresetId;
                return (
                  <tr key={preset.id} style={{ background: isActive ? 'rgba(201,152,107,0.06)' : undefined }}>
                    <td style={{ color: 'var(--text-primary)', fontWeight: 500 }}>
                      {preset.name}
                      {isActive && <span className="ax-badge amber" style={{ marginLeft: 8 }}>Active</span>}
                      <div style={{ fontSize: 10.5, color: 'var(--text-muted)', fontWeight: 400 }}>
                        {preset.tagline}
                      </div>
                    </td>
                    <td style={{ fontFamily: 'var(--font-mono)' }}>{ev.moduleCount}</td>
                    <td style={{ fontFamily: 'var(--font-mono)' }}>${ev.totalCostUsd.toLocaleString()}</td>
                    <td style={{ fontFamily: 'var(--font-mono)' }}>{ev.totalMassKg.toFixed(2)} kg</td>
                    <td style={{ fontFamily: 'var(--font-mono)' }}>
                      {ev.totalSolarAreaM2.toFixed(2)}m² / {ev.totalBatteryWh}Wh
                    </td>
                    <td
                      style={{
                        fontFamily: 'var(--font-mono)',
                        color: en.netDailyWh >= 0 ? '#b4d4c6' : '#e3a7a2',
                      }}
                    >
                      {en.netDailyWh >= 0 ? '+' : ''}{en.netDailyWh.toFixed(0)} Wh
                    </td>
                    <td style={{ fontFamily: 'var(--font-mono)' }}>{en.peakTempC.toFixed(1)} °C</td>
                    <td style={{ fontFamily: 'var(--font-mono)' }}>{en.maxLiftToDragRatio}</td>
                    <td style={{ fontFamily: 'var(--font-mono)' }}>{ev.feasibilityScore}%</td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button
                          type="button"
                          className={`ax-btn${isActive ? ' active' : ''}`}
                          style={{ height: 24, fontSize: 10, padding: '0 9px' }}
                          onClick={() => onApplyPreset(preset.id)}
                        >
                          {isActive ? 'Loaded' : 'Load'}
                        </button>
                        {preset.createdByUser && (
                          <button
                            type="button"
                            className="ax-btn danger"
                            style={{ height: 24, padding: '0 7px' }}
                            aria-label={`Delete snapshot ${preset.name}`}
                            onClick={() => onDeleteSnapshot(preset.id)}
                          >
                            <Trash2 size={11} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
