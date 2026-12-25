import { ArrowDownRight, ArrowUpLeft, ExternalLink, FlaskConical, PlayCircle } from 'lucide-react';
import { getComponent } from '../../data/components';
import type { ExplanationLevel, SceneId, SimId } from '../../types/silicon';

interface InspectorPanelProps {
  componentId: string;
  explanationLevel: ExplanationLevel;
  onEnterScene: (sceneId: SceneId, defaultComponentId?: string) => void;
  onGoParentScene: () => void;
  canGoUp: boolean;
  onSelectComponent: (id: string, sceneId?: SceneId) => void;
  onOpenSim: (simId: SimId) => void;
  onOpenPhysics: (domainId: string) => void;
  className?: string;
}

export function InspectorPanel({
  componentId,
  explanationLevel,
  onEnterScene,
  onGoParentScene,
  canGoUp,
  onSelectComponent,
  onOpenSim,
  onOpenPhysics,
  className = '',
}: InspectorPanelProps) {
  const comp = getComponent(componentId) ?? getComponent('gpu-card')!;

  const specBadgeClass =
    comp.specStatus === 'confirmed-ada-spec'
      ? 'green'
      : comp.specStatus === 'absent-on-ad102'
        ? 'rose'
        : comp.specStatus === 'conceptual-schematic'
          ? 'amber'
          : 'cyan';

  return (
    <aside className={`su-inspector ${className}`} aria-label="Component Scientific Inspector">
      <div className="su-inspector-head">
        <div className="su-badge-row">
          <span className={`su-badge ${specBadgeClass}`}>{comp.specTag}</span>
          <span className="su-badge">{comp.kind}</span>
        </div>
        <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 700, lineHeight: 1.25 }}>
          {comp.name}
        </h2>
        <div style={{ display: 'flex', gap: 6, marginTop: 10 }}>
          {comp.enterSceneId && (
            <button
              type="button"
              id="su-explore-inside-btn"
              className="su-primary-btn"
              onClick={() => onEnterScene(comp.enterSceneId!, comp.subcomponentIds[0])}
            >
              <ArrowDownRight size={15} />
              <span>Explore Inside</span>
            </button>
          )}
          {canGoUp && (
            <button
              type="button"
              className="su-pill-btn"
              style={{ flexShrink: 0, height: 'auto', padding: '8px 10px' }}
              onClick={onGoParentScene}
              title="Return to parent architectural level"
            >
              <ArrowUpLeft size={14} />
              <span>Up</span>
            </button>
          )}
        </div>
      </div>

      <div className="su-inspector-body">
        <div className="su-info-block">
          <div className="su-info-label">
            {explanationLevel === 'beginner' ? 'Plain Overview' : 'Technical Analysis'}
          </div>
          <p className="su-info-text">
            {explanationLevel === 'beginner' ? comp.beginnerDefinition : comp.engineeringExplanation}
          </p>
        </div>

        <div className="su-info-block">
          <div className="su-info-label">Primary Function &amp; Purpose</div>
          <p className="su-info-text" style={{ marginBottom: 8 }}>
            <strong style={{ color: '#f2f0ea', fontWeight: 600 }}>Function —</strong> {comp.primaryFunction}
          </p>
          <p className="su-info-text">
            <strong style={{ color: '#f2f0ea', fontWeight: 600 }}>Purpose —</strong> {comp.whyItExists}
          </p>
        </div>

        <div className="su-info-block">
          <div className="su-info-label">Structure &amp; Principle</div>
          <p className="su-info-text" style={{ marginBottom: 8 }}>{comp.internalStructure}</p>
          <p className="su-info-text" style={{ color: '#c8c4bb' }}>{comp.operatingPrinciple}</p>
        </div>

        {comp.equations.length > 0 && (
          <div className="su-info-block">
            <div className="su-info-label">Equations</div>
            {comp.equations.map((eq) => (
              <div key={eq.label} style={{ marginBottom: 10 }}>
                <div style={{ fontSize: 10.5, color: '#a3a097', fontFamily: 'var(--font-mono)' }}>{eq.label}</div>
                <div className="su-equation-box">{eq.formula}</div>
                <div style={{ fontSize: 11, color: '#68665f', marginTop: 4 }}>{eq.meaning}</div>
              </div>
            ))}
          </div>
        )}

        {(comp.relatedSimId || comp.relatedPhysicsDomainId) && (
          <div className="su-info-block" style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {comp.relatedSimId && (
              <button
                type="button"
                className="su-pill-btn active"
                style={{ flex: 1, justifyContent: 'center' }}
                onClick={() => onOpenSim(comp.relatedSimId!)}
              >
                <PlayCircle size={13} />
                <span>Open Simulation</span>
              </button>
            )}
            {comp.relatedPhysicsDomainId && (
              <button
                type="button"
                className="su-pill-btn"
                style={{ flex: 1, justifyContent: 'center' }}
                onClick={() => onOpenPhysics(comp.relatedPhysicsDomainId!)}
              >
                <FlaskConical size={13} />
                <span>Physics</span>
              </button>
            )}
          </div>
        )}

        <div className="su-info-block">
          <div className="su-info-label">Relevant Physics</div>
          <div className="su-chip-list">
            {comp.relevantPhysics.map((ph) => (
              <span key={ph} className="su-badge cyan">{ph}</span>
            ))}
          </div>
        </div>

        {comp.subcomponentIds.length > 0 && (
          <div className="su-info-block">
            <div className="su-info-label">Subcomponents</div>
            <div className="su-chip-list">
              {comp.subcomponentIds.map((sid) => {
                const sub = getComponent(sid);
                if (!sub) return null;
                return (
                  <button
                    key={sid}
                    type="button"
                    className="su-link-chip"
                    onClick={() => onSelectComponent(sub.id, sub.sceneId)}
                  >
                    {sub.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {comp.relatedIds.length > 0 && (
          <div className="su-info-block">
            <div className="su-info-label">Connected Relationships</div>
            <div className="su-chip-list">
              {comp.relatedIds.map((rid) => {
                const rel = getComponent(rid);
                if (!rel) return null;
                return (
                  <button
                    key={rid}
                    type="button"
                    className="su-link-chip"
                    onClick={() => onSelectComponent(rel.id, rel.sceneId)}
                  >
                    ↗ {rel.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="su-info-block">
          <div className="su-info-label">Real-World Applications</div>
          <ul style={{ margin: 0, paddingLeft: 16, fontSize: 12, color: '#a3a097', lineHeight: 1.55 }}>
            {comp.applications.map((app) => (
              <li key={app}>{app}</li>
            ))}
          </ul>
        </div>

        {comp.references.length > 0 && (
          <div className="su-info-block">
            <div className="su-info-label">Primary References</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {comp.references.map((ref) => (
                <a
                  key={ref.url}
                  href={ref.url}
                  target="_blank"
                  rel="noreferrer"
                  style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11.5 }}
                >
                  <ExternalLink size={12} />
                  <span>{ref.title}</span>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
