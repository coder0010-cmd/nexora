import { PlayCircle } from 'lucide-react';
import { PHYSICS_DOMAINS } from '../../data/physics';
import type { SimId } from '../../types/silicon';

interface PhysicsExplorerViewProps {
  activeDomainId: string;
  onSelectDomain: (id: string) => void;
  onOpenSim: (simId: SimId) => void;
}

export function PhysicsExplorerView({ activeDomainId, onSelectDomain, onOpenSim }: PhysicsExplorerViewProps) {
  const domain = PHYSICS_DOMAINS.find((d) => d.id === activeDomainId) ?? PHYSICS_DOMAINS[0];

  return (
    <div className="su-page-view">
      <div className="su-page-header">
        <div>
          <div className="su-scale-kicker">PHYSICS CURRICULUM // DOMAINS A – K</div>
          <h1 className="su-page-title">Physics Behind Every Transistor &amp; Watt</h1>
        </div>
        {domain.relatedSimId && (
          <button type="button" className="su-pill-btn active" onClick={() => onOpenSim(domain.relatedSimId!)}>
            <PlayCircle size={14} />
            <span>Open Related Simulator</span>
          </button>
        )}
      </div>

      <div className="su-page-content">
        <div className="su-chip-list" style={{ marginBottom: 18 }}>
          {PHYSICS_DOMAINS.map((d) => (
            <button
              key={d.id}
              type="button"
              className={`su-pill-btn ${d.id === domain.id ? 'active' : ''}`}
              onClick={() => onSelectDomain(d.id)}
            >
              <span style={{ color: '#d4a373', fontFamily: 'monospace' }}>{d.code}</span>
              <span>{d.title}</span>
            </button>
          ))}
        </div>

        <div className="su-card" style={{ marginBottom: 16 }}>
          <div className="su-info-label">Domain {domain.code} · {domain.subtitle}</div>
          <h2 style={{ margin: '2px 0 8px', fontFamily: 'var(--font-display)', fontSize: 22 }}>{domain.title}</h2>
          <p className="su-info-text" style={{ fontSize: 13.5 }}>{domain.summary}</p>
        </div>

        <div className="su-grid-2">
          {domain.concepts.map((c) => (
            <div key={c.name} className="su-card">
              <h3 style={{ margin: '0 0 6px', fontFamily: 'var(--font-display)', fontSize: 15, color: '#f2f0ea' }}>{c.name}</h3>
              <p className="su-info-text">{c.explanation}</p>
              {c.formula && <div className="su-equation-box" style={{ marginTop: 10 }}>{c.formula}</div>}
              <div style={{ marginTop: 10, paddingTop: 8, borderTop: '1px solid rgba(242,240,234,0.12)', fontSize: 11.5, color: '#e8c9a5' }}>
                <strong>GPU Application:</strong> {c.gpuApplication}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
