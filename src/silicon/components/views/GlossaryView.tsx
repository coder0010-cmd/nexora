import { ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { ARCHITECTURE_PROFILE, OFFICIAL_REFERENCES } from '../../data/architectureProfile';
import { ALL_COMPONENTS } from '../../data/components';
import { GLOSSARY_ENTRIES } from '../../data/glossary';
import type { SceneId, SimId } from '../../types/silicon';

interface GlossaryViewProps {
  onJumpComponent: (id: string, sceneId: SceneId) => void;
  onOpenSim: (simId: SimId) => void;
}

export function GlossaryView({ onJumpComponent, onOpenSim }: GlossaryViewProps) {
  const [query, setQuery] = useState('');
  const filtered = GLOSSARY_ENTRIES.filter((g) => `${g.term} ${g.category} ${g.definition}`.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <div className="su-page-view">
      <div className="su-page-header">
        <div>
          <div className="su-scale-kicker">VERIFIED SPECIFICATIONS &amp; TECHNICAL GLOSSARY</div>
          <h1 className="su-page-title">AD102 Profile, Terms &amp; Official NVIDIA Sources</h1>
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter glossary..."
          style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid rgba(242,240,234,0.25)', background: '#111317', color: '#f2f0ea', fontSize: 12.5, minWidth: 220 }}
        />
      </div>

      <div className="su-page-content" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div className="su-card">
          <div className="su-info-label">{ARCHITECTURE_PROFILE.name}</div>
          <div className="su-grid-3" style={{ marginTop: 10 }}>
            {ARCHITECTURE_PROFILE.fullDieSummary.map((row) => (
              <div key={row.label} className="su-metric">
                <div className="su-metric-label">{row.label}</div>
                <div className="su-metric-val" style={{ fontSize: 12.5 }}>{row.value}</div>
              </div>
            ))}
          </div>
          <p className="su-info-text" style={{ marginTop: 12 }}>{ARCHITECTURE_PROFILE.retailNote}</p>
          <p className="su-info-text" style={{ marginTop: 6, color: '#d4af37', fontSize: 11.5 }}>{ARCHITECTURE_PROFILE.disclaimer}</p>
        </div>

        <div className="su-grid-2">
          {filtered.map((entry) => (
            <div key={entry.term} className="su-card">
              <div className="su-badge-row"><span className="su-badge cyan">{entry.category}</span></div>
              <h3 style={{ margin: '0 0 6px', fontFamily: 'var(--font-display)', fontSize: 15 }}>{entry.term}</h3>
              <p className="su-info-text" style={{ marginBottom: 10 }}>{entry.definition}</p>
              <div style={{ display: 'flex', gap: 6 }}>
                {entry.relatedComponentId && (
                  <button
                    type="button"
                    className="su-link-chip"
                    onClick={() => {
                      const comp = ALL_COMPONENTS.find((c) => c.id === entry.relatedComponentId);
                      if (comp) onJumpComponent(comp.id, comp.sceneId);
                    }}
                  >
                    Inspect 3D
                  </button>
                )}
                {entry.relatedSimId && (
                  <button type="button" className="su-link-chip" onClick={() => onOpenSim(entry.relatedSimId!)}>
                    Open Simulator
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="su-card">
          <div className="su-info-label">Official Primary Documentation</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8 }}>
            {Object.values(OFFICIAL_REFERENCES).map((ref) => (
              <a key={ref.url} href={ref.url} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 13 }}>
                <ExternalLink size={13} />
                <span>{ref.title} — <span style={{ color: '#68665f' }}>{ref.source}</span></span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
