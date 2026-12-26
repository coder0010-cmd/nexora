import { useMemo, useState } from 'react';
import { MATERIAL_DATABASE } from '../data/materials';
import type { MaterialCategoryId, MaterialRecord } from '../types/aether';

const CATEGORIES: { id: 'all' | MaterialCategoryId; label: string }[] = [
  { id: 'all', label: 'All Materials (12)' },
  { id: 'aluminium-alloys', label: 'Aluminium Alloys' },
  { id: 'composites', label: 'Composites' },
  { id: 'reinforced-polymers', label: 'Reinforced Polymers' },
  { id: 'engineering-plastics', label: 'Engineering Plastics' },
  { id: 'recycled-polymers', label: 'Recycled Polymers' },
];

const BASIS_META: Record<MaterialRecord['valueBasis'], { label: string; cls: string }> = {
  'sourced-typical': { label: 'Sourced Typical', cls: 'sage' },
  'estimated-range': { label: 'Estimated Range', cls: 'slate' },
  'conceptual-index': { label: 'Conceptual Index', cls: 'amber' },
};

const CAT_COLOR: Record<MaterialCategoryId, string> = {
  'aluminium-alloys': '#9ab4c9',
  composites: '#c9986b',
  'reinforced-polymers': '#a19d94',
  'engineering-plastics': '#d4a15f',
  'recycled-polymers': '#78a290',
};

export function MaterialLabView({ activeMaterialIds }: { activeMaterialIds: Set<string> }) {
  const [catFilter, setCatFilter] = useState<'all' | MaterialCategoryId>('all');
  const [sortBy, setSortBy] = useState<'specStiffness' | 'specStrength' | 'cost' | 'sustainability' | 'temp'>('specStiffness');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const enriched = useMemo(() => {
    return MATERIAL_DATABASE.map((m) => ({
      ...m,
      // Specific stiffness: GPa / (g/cm³) ≡ MN·m/kg
      specStiffness: m.elasticModulusGpa / (m.densityKgM3 / 1000),
      // Specific strength: MPa / (g/cm³) ≡ kN·m/kg
      specStrength: m.strengthMpa / (m.densityKgM3 / 1000),
    }));
  }, []);

  const filtered = useMemo(() => {
    const list = enriched.filter((m) => catFilter === 'all' || m.category === catFilter);
    return [...list].sort((a, b) => {
      if (sortBy === 'specStiffness') return b.specStiffness - a.specStiffness;
      if (sortBy === 'specStrength') return b.specStrength - a.specStrength;
      if (sortBy === 'cost') return a.relativeCostUsdPerKg - b.relativeCostUsdPerKg;
      if (sortBy === 'temp') return b.maxServiceTempC - a.maxServiceTempC;
      return b.sustainabilityScore - a.sustainabilityScore;
    });
  }, [enriched, catFilter, sortBy]);

  // Ashby Scatter plot bounds (Specific Stiffness E/ρ vs Specific Strength σ/ρ)
  const plotW = 740;
  const plotH = 320;
  const pad = { l: 58, r: 80, t: 26, b: 44 };
  const innerW = plotW - pad.l - pad.r;
  const innerH = plotH - pad.t - pad.b;

  const maxX = 48; // MN·m/kg
  const maxY = 420; // kN·m/kg
  const sx = (v: number) => pad.l + Math.min(1, v / maxX) * innerW;
  const sy = (v: number) => pad.t + (1 - Math.min(1, v / maxY)) * innerH;

  const LABEL_CFG: Record<string, { text: string; dx: number; dy: number; anchor: 'start' | 'end' | 'middle' }> = {
    'cf-epoxy-quasi': { text: 'CF / Epoxy', dx: -16, dy: 4, anchor: 'end' },
    'aramid-core': { text: 'Aramid Core', dx: -14, dy: 4, anchor: 'end' },
    'al-7075-t6': { text: 'Al 7075-T6', dx: 0, dy: -16, anchor: 'middle' },
    'al-6061-t6': { text: 'Al 6061-T6', dx: 15, dy: 4, anchor: 'start' },
    'al-5052-h32': { text: 'Al 5052-H32', dx: 0, dy: 24, anchor: 'middle' },
    'gf-epoxy': { text: 'E-Glass / Epoxy', dx: 14, dy: 4, anchor: 'start' },
    'pa6-gf30': { text: 'PA6-GF30', dx: 14, dy: 3, anchor: 'start' },
    'rpet-gf20': { text: 'rPET-GF20', dx: 16, dy: 4, anchor: 'start' },
    peek: { text: 'PEEK', dx: 0, dy: -15, anchor: 'middle' },
    'rpet-virgin': { text: 'rPET', dx: 15, dy: 7, anchor: 'start' },
    petg: { text: 'PETG', dx: 15, dy: 19, anchor: 'start' },
    rhdpe: { text: 'rHDPE', dx: 15, dy: 31, anchor: 'start' },
  };

  const hovered = hoveredId ? enriched.find((m) => m.id === hoveredId) : null;

  return (
    <main className="ax-page">
      <div className="ax-page-inner">
        <div className="ax-page-head">
          <div>
            <span className="ax-kicker">Material Research Database</span>
            <h1 className="ax-page-title">Specific Properties &amp; Sustainability Lab</h1>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {(['specStiffness', 'specStrength', 'sustainability', 'temp', 'cost'] as const).map((key) => (
              <button
                key={key}
                type="button"
                className={`ax-btn${sortBy === key ? ' active' : ''}`}
                style={{ height: 26, fontSize: 10.5 }}
                onClick={() => setSortBy(key)}
              >
                {key === 'specStiffness'
                  ? 'Sort: E/ρ'
                  : key === 'specStrength'
                  ? 'Sort: σ/ρ'
                  : key === 'sustainability'
                  ? 'Sort: Circularity'
                  : key === 'temp'
                  ? 'Sort: Max Temp'
                  : 'Sort: $/kg'}
              </button>
            ))}
          </div>
        </div>

        <div className="ax-cat-row" style={{ marginBottom: 18 }}>
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`ax-btn${catFilter === c.id ? ' active' : ''}`}
              style={{ height: 26, fontSize: 10.5 }}
              onClick={() => setCatFilter(c.id)}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="ax-surface" style={{ marginBottom: 20 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 10 }}>
            <div>
              <span className="ax-kicker">Ashby Comparative Chart</span>
              <div style={{ fontSize: 13.5, color: 'var(--text-primary)', marginTop: 2 }}>
                Specific Stiffness (E/ρ) vs. Specific Strength (σ/ρ) — Bubble Size = Relative Circularity
              </div>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>
              {Object.entries(CAT_COLOR).map(([k, color]) => (
                <span key={k} style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: color, display: 'inline-block' }} />
                  {k.replace('-', ' ')}
                </span>
              ))}
            </div>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <svg
              viewBox={`0 0 ${plotW} ${plotH}`}
              style={{ width: '100%', minWidth: 560, height: 'auto', display: 'block' }}
              role="img"
              aria-label="Ashby scatter chart of specific stiffness versus specific strength"
            >
              {[0, 12, 24, 36, 48].map((xv) => (
                <g key={xv}>
                  <line x1={sx(xv)} y1={pad.t} x2={sx(xv)} y2={plotH - pad.b} stroke="rgba(234,230,223,0.07)" />
                  <text x={sx(xv)} y={plotH - pad.b + 16} fill="#7e7a72" fontSize={10} textAnchor="middle" fontFamily="JetBrains Mono">
                    {xv}
                  </text>
                </g>
              ))}
              {[0, 100, 200, 300, 400].map((yv) => (
                <g key={yv}>
                  <line x1={pad.l} y1={sy(yv)} x2={plotW - pad.r} y2={sy(yv)} stroke="rgba(234,230,223,0.07)" />
                  <text x={pad.l - 10} y={sy(yv) + 3} fill="#7e7a72" fontSize={10} textAnchor="end" fontFamily="JetBrains Mono">
                    {yv}
                  </text>
                </g>
              ))}

              <text x={pad.l + innerW / 2} y={plotH - 8} fill="#a19d94" fontSize={10.5} textAnchor="middle" fontFamily="JetBrains Mono">
                Specific Stiffness E / ρ (MN·m/kg)
              </text>
              <text
                x={14}
                y={pad.t + innerH / 2}
                fill="#a19d94"
                fontSize={10.5}
                textAnchor="middle"
                fontFamily="JetBrains Mono"
                transform={`rotate(-90 14 ${pad.t + innerH / 2})`}
              >
                Specific Strength σ / ρ (kN·m/kg)
              </text>

              {enriched.map((m) => {
                const visible = catFilter === 'all' || m.category === catFilter;
                const isUsed = activeMaterialIds.has(m.id);
                const r = 5.5 + (m.sustainabilityScore / 100) * 7.5;
                const cx = sx(m.specStiffness);
                const cy = sy(m.specStrength);
                const cfg = LABEL_CFG[m.id] ?? {
                  text: m.name.split(' (')[0],
                  dx: r + 5,
                  dy: 3,
                  anchor: 'start' as const,
                };
                return (
                  <g
                    key={m.id}
                    opacity={visible ? (hoveredId && hoveredId !== m.id ? 0.32 : 1) : 0.1}
                    style={{ cursor: 'pointer', transition: 'opacity 0.15s' }}
                    onMouseEnter={() => setHoveredId(m.id)}
                    onMouseLeave={() => setHoveredId(null)}
                  >
                    {isUsed && (
                      <circle cx={cx} cy={cy} r={r + 4} fill="none" stroke="#f1eee8" strokeWidth={1.2} strokeDasharray="3 2" />
                    )}
                    <circle cx={cx} cy={cy} r={r} fill={CAT_COLOR[m.category]} fillOpacity={0.78} stroke="#07090c" strokeWidth={1.2} />
                    <text
                      x={cx + cfg.dx}
                      y={cy + cfg.dy}
                      textAnchor={cfg.anchor}
                      fill={isUsed ? '#f1eee8' : '#a19d94'}
                      fontSize={9.5}
                      fontFamily="Manrope"
                    >
                      {cfg.text}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {hovered ? (
            <div style={{ marginTop: 10, paddingTop: 10, borderTop: '1px solid var(--hairline)', display: 'flex', flexWrap: 'wrap', gap: 16, fontSize: 12 }}>
              <strong style={{ color: 'var(--text-primary)' }}>{hovered.name}</strong>
              <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-bronze)' }}>
                E/ρ = {hovered.specStiffness.toFixed(1)} · σ/ρ = {hovered.specStrength.toFixed(0)}
              </span>
              <span style={{ color: 'var(--text-secondary)' }}>{hovered.sustainabilityNote}</span>
            </div>
          ) : (
            <div style={{ marginTop: 8, fontSize: 11, color: 'var(--text-muted)' }}>
              Dashed halo denotes materials used in your active assembly. Hover any bubble to inspect sustainability notes.
            </div>
          )}
        </div>

        <div className="ax-table-wrap">
          <table className="ax-table">
            <thead>
              <tr>
                <th>Material</th>
                <th>Category</th>
                <th>Density</th>
                <th>Modulus</th>
                <th>Strength</th>
                <th style={{ textTransform: 'none' }}>E / ρ</th>
                <th style={{ textTransform: 'none' }}>σ / ρ</th>
                <th>Max Temp</th>
                <th>Ref $/kg</th>
                <th>Circularity</th>
                <th>Basis</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((m) => (
                <tr key={m.id}>
                  <td style={{ color: 'var(--text-primary)', fontWeight: 500 }}>
                    {m.name}
                    {activeMaterialIds.has(m.id) && (
                      <span className="ax-badge sage" style={{ marginLeft: 8 }}>In Use</span>
                    )}
                    <div style={{ fontSize: 10.5, color: 'var(--text-muted)', fontWeight: 400, marginTop: 2 }}>
                      {m.sourceCitation}
                    </div>
                  </td>
                  <td>{m.categoryLabel}</td>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>{m.densityKgM3} kg/m³</td>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>{m.elasticModulusGpa} GPa</td>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>
                    {m.strengthMpa} MPa
                    <div style={{ fontSize: 9, color: 'var(--text-muted)' }}>{m.strengthType}</div>
                  </td>
                  <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-bronze)' }}>{m.specStiffness.toFixed(1)}</td>
                  <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-slate)' }}>{m.specStrength.toFixed(0)}</td>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>{m.maxServiceTempC} °C</td>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>${m.relativeCostUsdPerKg}</td>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>{m.sustainabilityScore}/100</td>
                  <td>
                    <span className={`ax-badge ${BASIS_META[m.valueBasis].cls}`}>
                      {BASIS_META[m.valueBasis].label}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p style={{ marginTop: 14, fontSize: 11.5, color: 'var(--text-muted)', lineHeight: 1.6 }}>
          Data Integrity Notice: Material values represent published typical comparative datasheet ranges for educational
          material selection ONLY — NOT certified aerospace allowables (e.g., MMPDS/CMH-17), measured coupon tests, or
          structural layup prescriptions.
        </p>
      </div>
    </main>
  );
}
