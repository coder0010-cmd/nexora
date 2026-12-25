import { ChevronRight, Cpu, PanelLeft, PanelRight, Search } from 'lucide-react';
import { ARCHITECTURE_PROFILE } from '../../data/architectureProfile';
import { getBreadcrumbs } from '../../data/components';
import type { ExplanationLevel, SceneId } from '../../types/silicon';

interface TopCommandBarProps {
  selectedComponentId: string;
  explanationLevel: ExplanationLevel;
  railOpen: boolean;
  inspectorOpen: boolean;
  onToggleRail: () => void;
  onToggleInspector: () => void;
  onChangeLevel: (lvl: ExplanationLevel) => void;
  onOpenSearch: () => void;
  onNavigateComponent: (id: string, sceneId?: SceneId) => void;
  onGoHome: () => void;
}

export function TopCommandBar({
  selectedComponentId,
  explanationLevel,
  railOpen,
  inspectorOpen,
  onToggleRail,
  onToggleInspector,
  onChangeLevel,
  onOpenSearch,
  onNavigateComponent,
  onGoHome,
}: TopCommandBarProps) {
  const crumbs = getBreadcrumbs(selectedComponentId);

  return (
    <header className="su-topbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
        <button
          type="button"
          className={`su-pill-btn su-hide-tablet ${railOpen ? 'active' : ''}`}
          onClick={onToggleRail}
          title="Toggle Lab Rail"
          aria-label="Toggle navigation rail"
        >
          <PanelLeft size={14} />
        </button>

        <button type="button" className="su-brand" onClick={onGoHome}>
          <div className="su-brand-mark">
            <Cpu size={17} />
          </div>
          <div style={{ minWidth: 0 }}>
            <div className="su-brand-title">
              Silicon <em style={{ color: '#d4a373', fontStyle: 'italic' }}>Universe</em>
            </div>
            <div className="su-brand-sub">{ARCHITECTURE_PROFILE.computeCapability} · AD102 Monograph</div>
          </div>
        </button>
      </div>

      {/* Nested Hierarchy Breadcrumb Drill-Down */}
      <nav aria-label="Component hierarchy breadcrumbs" className="su-breadcrumbs">
        {crumbs.map((node, idx) => (
          <div key={node.id} style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            {idx > 0 && <ChevronRight size={11} color="#52504a" />}
            <button
              type="button"
              className={`su-crumb ${idx === crumbs.length - 1 ? 'active' : ''}`}
              onClick={() => onNavigateComponent(node.id, node.sceneId)}
            >
              {node.shortLabel}
            </button>
          </div>
        ))}
      </nav>

      <div className="su-top-actions">
        <button
          type="button"
          id="su-search-trigger"
          className="su-pill-btn"
          onClick={onOpenSearch}
          title="Search components, physics, glossary (Ctrl+K)"
        >
          <Search size={13} />
          <span className="su-hide-sm">Search</span>
        </button>

        <div className="su-level-switch" role="group" aria-label="Explanation depth">
          <button
            type="button"
            className={explanationLevel === 'beginner' ? 'active' : ''}
            onClick={() => onChangeLevel('beginner')}
          >
            Plain
          </button>
          <button
            type="button"
            className={explanationLevel === 'engineering' ? 'active' : ''}
            onClick={() => onChangeLevel('engineering')}
          >
            Technical
          </button>
        </div>

        <button
          type="button"
          className={`su-pill-btn su-hide-tablet ${inspectorOpen ? 'active' : ''}`}
          onClick={onToggleInspector}
          title="Toggle Scientific Inspector"
          aria-label="Toggle scientific inspector"
        >
          <PanelRight size={14} />
        </button>
      </div>
    </header>
  );
}
