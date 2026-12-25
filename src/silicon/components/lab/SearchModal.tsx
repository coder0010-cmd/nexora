import { X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ALL_COMPONENTS } from '../../data/components';
import { GLOSSARY_ENTRIES } from '../../data/glossary';
import { PHYSICS_DOMAINS } from '../../data/physics';
import type { SceneId, SimId } from '../../types/silicon';

interface SearchModalProps {
  onClose: () => void;
  onJumpComponent: (id: string, sceneId: SceneId) => void;
  onJumpPhysics: (domainId: string) => void;
  onJumpSim: (simId: SimId) => void;
}

export function SearchModal({ onClose, onJumpComponent, onJumpPhysics, onJumpSim }: SearchModalProps) {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const comps = ALL_COMPONENTS.filter((c) => !q || `${c.name} ${c.shortLabel} ${c.category} ${c.beginnerDefinition}`.toLowerCase().includes(q)).slice(0, 10);
    const phys = PHYSICS_DOMAINS.filter((p) => !q || `${p.title} ${p.subtitle} ${p.concepts.map((c) => c.name).join(' ')}`.toLowerCase().includes(q)).slice(0, 6);
    const gloss = GLOSSARY_ENTRIES.filter((g) => !q || `${g.term} ${g.definition}`.toLowerCase().includes(q)).slice(0, 8);
    return { comps, phys, gloss };
  }, [query]);

  return (
    <div className="su-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Search Silicon Universe">
      <div className="su-modal" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <input
            autoFocus
            type="text"
            className="su-search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search any GPU part, physics topic, equation, or glossary term..."
          />
          <button type="button" onClick={onClose} style={{ background: '#0e1014', border: 'none', borderBottom: '1px solid rgba(242,240,234,0.13)', padding: '14px 16px', color: '#a3a097' }} aria-label="Close search">
            <X size={16} />
          </button>
        </div>

        <div style={{ overflowY: 'auto', padding: 14, display: 'flex', flexDirection: 'column', gap: 14 }}>
          {results.comps.length > 0 && (
            <div>
              <div className="su-info-label">3D Components &amp; Subsystems</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                {results.comps.map((c) => (
                  <button key={c.id} type="button" className="su-tree-btn" onClick={() => { onJumpComponent(c.id, c.sceneId); onClose(); }}>
                    <span><strong>{c.name}</strong> <span style={{ color: '#68665f', fontSize: 10.5 }}>· {c.category}</span></span>
                    <span className="su-badge green">{c.sceneId}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.phys.length > 0 && (
            <div>
              <div className="su-info-label">Physics Curriculum (A–K)</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                {results.phys.map((p) => (
                  <button key={p.id} type="button" className="su-tree-btn" onClick={() => { onJumpPhysics(p.id); onClose(); }}>
                    <span><strong>{p.code}. {p.title}</strong> — <span style={{ color: '#68665f', fontSize: 11 }}>{p.subtitle}</span></span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.gloss.length > 0 && (
            <div>
              <div className="su-info-label">Glossary Entries</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                {results.gloss.map((g) => (
                  <button
                    key={g.term}
                    type="button"
                    className="su-tree-btn"
                    onClick={() => {
                      if (g.relatedComponentId) {
                        const target = ALL_COMPONENTS.find((c) => c.id === g.relatedComponentId);
                        if (target) onJumpComponent(target.id, target.sceneId);
                      } else if (g.relatedSimId) {
                        onJumpSim(g.relatedSimId);
                      }
                      onClose();
                    }}
                  >
                    <span><strong>{g.term}</strong> — <span style={{ color: '#68665f', fontSize: 11 }}>{g.definition.slice(0, 72)}...</span></span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
