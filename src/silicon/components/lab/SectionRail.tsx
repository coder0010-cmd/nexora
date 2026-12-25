import { ChevronRight, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { ALL_COMPONENTS } from '../../data/components';
import { LAB_SECTIONS } from '../../data/navigation';
import type { SceneId, SectionId } from '../../types/silicon';

interface SectionRailProps {
  activeSection: SectionId;
  activeSceneId: SceneId;
  selectedComponentId: string;
  hiddenIds: Set<string>;
  onSelectSection: (sectionId: SectionId) => void;
  onSelectComponent: (componentId: string, sceneId: SceneId) => void;
  onToggleHide: (componentId: string) => void;
  className?: string;
}

export function SectionRail({
  activeSection,
  activeSceneId,
  selectedComponentId,
  hiddenIds,
  onSelectSection,
  onSelectComponent,
  onToggleHide,
  className = '',
}: SectionRailProps) {
  const [tab, setTab] = useState<'sections' | 'tree'>('sections');

  const sceneComponents = ALL_COMPONENTS.filter((c) => c.sceneId === activeSceneId);
  const groupedCategories = ['Physical Assembly', 'Die Subsystem', 'Compute Cluster', 'SM Core Unit', 'Digital Logic', 'Semiconductor Device', 'Memory Cell'] as const;

  return (
    <aside className={`su-rail ${className}`} aria-label="Laboratory Navigation">
      <div className="su-rail-tabs">
        <button type="button" className={tab === 'sections' ? 'active' : ''} onClick={() => setTab('sections')}>
          Chapters
        </button>
        <button type="button" className={tab === 'tree' ? 'active' : ''} onClick={() => setTab('tree')}>
          Hardware
        </button>
      </div>

      {tab === 'sections' ? (
        <div className="su-rail-scroll">
          {LAB_SECTIONS.map((sec) => (
            <button
              key={sec.id}
              type="button"
              className={`su-nav-item ${activeSection === sec.id ? 'active' : ''}`}
              onClick={() => onSelectSection(sec.id)}
            >
              <span className="su-nav-idx">{sec.index}</span>
              <span style={{ flex: 1 }}>{sec.label}</span>
            </button>
          ))}
        </div>
      ) : (
        <div className="su-rail-scroll">
          {sceneComponents.length > 0 && (
            <div style={{ marginBottom: 14 }}>
              <div className="su-info-label" style={{ paddingLeft: 10 }}>In View · {sceneComponents.length}</div>
              {sceneComponents.map((node) => {
                const isHidden = hiddenIds.has(node.id);
                return (
                  <div key={node.id} style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                    <button
                      type="button"
                      className={`su-tree-btn ${selectedComponentId === node.id ? 'active' : ''}`}
                      onClick={() => onSelectComponent(node.id, node.sceneId)}
                    >
                      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{node.shortLabel}</span>
                      {node.enterSceneId && <ChevronRight size={12} color="#d4a373" />}
                    </button>
                    {activeSceneId === 'gpu-card' && node.id !== 'gpu-card' && (
                      <button
                        type="button"
                        onClick={() => onToggleHide(node.id)}
                        title={isHidden ? 'Show component' : 'Hide component'}
                        aria-label={isHidden ? `Show ${node.shortLabel}` : `Hide ${node.shortLabel}`}
                        style={{ background: 'none', border: 'none', padding: 5, color: isHidden ? '#c7756f' : '#68665f' }}
                      >
                        {isHidden ? <EyeOff size={12} /> : <Eye size={12} />}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {groupedCategories.map((cat) => {
            const list = ALL_COMPONENTS.filter((c) => c.category === cat && c.sceneId !== activeSceneId);
            if (list.length === 0) return null;
            return (
              <div key={cat} style={{ marginBottom: 14 }}>
                <div className="su-info-label" style={{ paddingLeft: 10, color: '#68665f' }}>{cat}</div>
                {list.map((node) => (
                  <button
                    key={node.id}
                    type="button"
                    className={`su-tree-btn ${selectedComponentId === node.id ? 'active' : ''}`}
                    onClick={() => onSelectComponent(node.id, node.sceneId)}
                  >
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{node.shortLabel}</span>
                    {node.specStatus === 'absent-on-ad102' && <span style={{ color: '#c7756f', fontSize: 9 }}>N/A</span>}
                  </button>
                ))}
              </div>
            );
          })}
        </div>
      )}
    </aside>
  );
}
