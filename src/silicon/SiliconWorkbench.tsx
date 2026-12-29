import { ArrowUpLeft, ExternalLink } from 'lucide-react';
import { lazy, Suspense, useContext, useEffect, useMemo, useState } from 'react';
import { WorkspaceContext } from '../context/useWorkspace';
import { InspectorPanel } from './components/lab/InspectorPanel';
import { SearchModal } from './components/lab/SearchModal';
import { SectionRail } from './components/lab/SectionRail';
import { TopCommandBar } from './components/lab/TopCommandBar';
import { ViewErrorBoundary } from './components/lab/ViewErrorBoundary';
import { ViewportControlsBar } from './components/lab/ViewportControlsBar';
import { DataFlowView } from './components/views/DataFlowView';
import { FabricationLabView } from './components/views/FabricationLabView';
import { GlossaryView } from './components/views/GlossaryView';
import { PhysicsExplorerView } from './components/views/PhysicsExplorerView';
import { SimulatorsHubView } from './components/views/SimulatorsHubView';
import { getComponent, getDefaultComponentForScene } from './data/components';
import { LAB_SECTIONS, SCENE_META } from './data/navigation';
import './silicon.css';
import type { ExplanationLevel, ExplodeState, SceneId, SectionId, SimId } from './types/silicon';

const SiliconViewport3D = lazy(() =>
  import('./three/SiliconViewport3D').then((m) => ({ default: m.SiliconViewport3D })),
);

const SCENE_SHORT_LABELS: Record<SceneId, string> = {
  'gpu-card': 'GPU Card',
  'gpu-die': 'AD102 Die',
  gpc: 'GPC',
  tpc: 'TPC',
  sm: 'SM (sm_89)',
  'cuda-core': 'CUDA ALU',
  'logic-gate': 'Logic Gates',
  transistor: 'MOSFET',
  'memory-cell': 'SRAM / DRAM',
  'silicon-lattice': 'Si Lattice',
};

const DEFAULT_EXPLODE: ExplodeState = { cooler: 0, backplate: 0, pcb: 0, die: 0, memory: 0 };

export function SiliconWorkbench({ initialSection = 'overview' }: { initialSection?: SectionId }) {
  const [activeSection, setActiveSection] = useState<SectionId>(initialSection);
  const [activeSceneId, setActiveSceneId] = useState<SceneId>(() => {
    const match = LAB_SECTIONS.find((s) => s.id === initialSection);
    return match?.sceneId ?? 'gpu-card';
  });
  const [selectedComponentId, setSelectedComponentId] = useState<string>(() => {
    const match = LAB_SECTIONS.find((s) => s.id === initialSection);
    return match?.defaultComponentId ?? 'gpu-card';
  });
  const [explanationLevel, setExplanationLevel] = useState<ExplanationLevel>('beginner');
  const [activePhysicsDomainId, setActivePhysicsDomainId] = useState<string>('semiconductor');
  const [activeSimId, setActiveSimId] = useState<SimId>('mosfet');

  const [railOpen, setRailOpen] = useState(true);
  const [inspectorOpen, setInspectorOpen] = useState(true);
  const [mobilePane, setMobilePane] = useState<'center' | 'rail' | 'inspector'>('center');
  const [searchOpen, setSearchOpen] = useState(false);

  const [explode, setExplode] = useState<ExplodeState>(DEFAULT_EXPLODE);
  const [cutaway, setCutaway] = useState(false);
  const [xray, setXray] = useState(false);
  const [isolated, setIsolated] = useState(false);
  const [showLabels, setShowLabels] = useState(true);
  const [hiddenIds, setHiddenIds] = useState<Set<string>>(() => new Set());
  const [resetToken, setResetToken] = useState(0);
  const [focusToken, setFocusToken] = useState(0);

  const [gateVoltage, setGateVoltage] = useState(0.85);
  const [cmosInputA, setCmosInputA] = useState(0);
  const [cmosInputB, setCmosInputB] = useState(1);
  const [cmosGateType, setCmosGateType] = useState<'NOT' | 'NAND'>('NOT');
  const [dramCharge, setDramCharge] = useState(0.82);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const workspace = useContext(WorkspaceContext);
  const currentSectionMeta = LAB_SECTIONS.find((s) => s.id === activeSection) ?? LAB_SECTIONS[0];
  const sceneMeta = SCENE_META[activeSceneId];

  useEffect(() => {
    if (!workspace) return;
    const comp = getComponent(selectedComponentId);
    const sceneLabel = SCENE_SHORT_LABELS[activeSceneId] ?? activeSceneId;
    workspace.setFocusedEntity({
      kind: 'project',
      id: `silicon-${activeSceneId}-${selectedComponentId}`,
      code: `SILICON // ${sceneLabel.toUpperCase()}`,
      label: comp ? comp.name : `${currentSectionMeta.label}`,
      subtitle: comp ? `${comp.category} · ${sceneLabel}` : `Silicon Universe · ${currentSectionMeta.label}`,
      summary: comp?.operatingPrinciple || comp?.whyItExists || 'Exploring the Ada Lovelace (AD102) 3D GPU architecture digital twin.',
      specs: [
        { label: 'Section', value: currentSectionMeta.label },
        { label: '3D Scale', value: sceneLabel },
        { label: 'Status', value: comp?.specTag ?? 'AD102 Ref' },
        { label: 'Level', value: explanationLevel },
      ],
      tags: ['Silicon Universe', sceneLabel, comp?.shortLabel ?? 'AD102'],
      route: '/silicon',
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeSection, activeSceneId, selectedComponentId, explanationLevel]);

  const sceneState = useMemo(
    () => ({
      explode,
      cutaway,
      xray,
      selectedId: selectedComponentId,
      isolated,
      hiddenIds,
      gateVoltage,
      cmosInputA,
      cmosInputB,
      cmosGateType,
      dramCharge,
    }),
    [explode, cutaway, xray, selectedComponentId, isolated, hiddenIds, gateVoltage, cmosInputA, cmosInputB, cmosGateType, dramCharge],
  );

  const handleSelectSection = (secId: SectionId) => {
    const sec = LAB_SECTIONS.find((s) => s.id === secId);
    if (!sec) return;
    setActiveSection(secId);
    if (sec.mode === '3d' && sec.sceneId) {
      setActiveSceneId(sec.sceneId);
      setSelectedComponentId(sec.defaultComponentId ?? getDefaultComponentForScene(sec.sceneId));
      setIsolated(false);
      setResetToken((n) => n + 1);
      if (sec.id === 'assembly') {
        setExplode({ cooler: 0.72, backplate: 0.55, pcb: 0.25, die: 0.45, memory: 0.3 });
      } else if (sec.id === 'overview') {
        setExplode(DEFAULT_EXPLODE);
        setCutaway(false);
      }
    }
    if (sec.simId) setActiveSimId(sec.simId);
    if (sec.physicsDomainId) setActivePhysicsDomainId(sec.physicsDomainId);
    setMobilePane('center');
  };

  const handleEnterScene = (targetScene: SceneId, defaultCompId?: string) => {
    setActiveSceneId(targetScene);
    const matchingSection = LAB_SECTIONS.find((s) => s.mode === '3d' && s.sceneId === targetScene);
    if (matchingSection) setActiveSection(matchingSection.id);
    const validComp = defaultCompId && getComponent(defaultCompId)?.sceneId === targetScene
      ? defaultCompId
      : getDefaultComponentForScene(targetScene);
    setSelectedComponentId(validComp);
    setIsolated(false);
    setResetToken((n) => n + 1);
    setMobilePane('center');
  };

  const handleSelectComponent = (id: string, jumpScene?: SceneId) => {
    const comp = getComponent(id);
    if (!comp) return;
    const targetScene = jumpScene ?? comp.sceneId;
    if (currentSectionMeta.mode !== '3d' || targetScene !== activeSceneId) {
      setActiveSceneId(targetScene);
      const sec = LAB_SECTIONS.find((s) => s.mode === '3d' && s.sceneId === targetScene);
      setActiveSection(sec ? sec.id : 'architecture');
      setIsolated(false);
    }
    setSelectedComponentId(id);
    setFocusToken((n) => n + 1);
    setMobilePane('center');
  };

  const handleGoParentScene = () => {
    if (!sceneMeta.parentScene) return;
    handleEnterScene(sceneMeta.parentScene, sceneMeta.parentComponentId);
  };

  const handleOpenSim = (simId: SimId) => {
    setActiveSimId(simId);
    const matchingSec = LAB_SECTIONS.find((s) => s.simId === simId);
    setActiveSection(matchingSec ? matchingSec.id : 'tensor-lab');
    setMobilePane('center');
  };

  const handleOpenPhysics = (domainId: string) => {
    setActivePhysicsDomainId(domainId);
    setActiveSection('physics');
    setMobilePane('center');
  };

  const handleToggleHide = (id: string) => {
    setHiddenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const workspaceClass = `su-workspace ${!railOpen ? 'rail-collapsed' : ''} ${!inspectorOpen ? 'inspector-collapsed' : ''}`;

  return (
    <div className="su-embed">
      <div className="su-shell">
        <TopCommandBar
          selectedComponentId={selectedComponentId}
          explanationLevel={explanationLevel}
          railOpen={railOpen}
          inspectorOpen={inspectorOpen}
          onToggleRail={() => setRailOpen((v) => !v)}
          onToggleInspector={() => setInspectorOpen((v) => !v)}
          onChangeLevel={setExplanationLevel}
          onOpenSearch={() => setSearchOpen(true)}
          onNavigateComponent={(id, sId) => handleSelectComponent(id, sId)}
          onGoHome={() => handleSelectSection('overview')}
        />

        {/* Mobile / Tablet Pane Switcher */}
        <div className="su-mobile-tabs">
          <button type="button" className={`su-pill-btn ${mobilePane === 'rail' ? 'active' : ''}`} style={{ justifyContent: 'center' }} onClick={() => setMobilePane('rail')}>
            Chapters
          </button>
          <button type="button" className={`su-pill-btn ${mobilePane === 'center' ? 'active' : ''}`} style={{ justifyContent: 'center' }} onClick={() => setMobilePane('center')}>
            3D / Lab
          </button>
          <button type="button" className={`su-pill-btn ${mobilePane === 'inspector' ? 'active' : ''}`} style={{ justifyContent: 'center' }} onClick={() => setMobilePane('inspector')}>
            Inspector
          </button>
        </div>

        <div className={workspaceClass}>
          <SectionRail
            activeSection={activeSection}
            activeSceneId={activeSceneId}
            selectedComponentId={selectedComponentId}
            hiddenIds={hiddenIds}
            onSelectSection={handleSelectSection}
            onSelectComponent={handleSelectComponent}
            onToggleHide={handleToggleHide}
            className={mobilePane !== 'rail' ? 'su-hidden-mobile' : ''}
          />

          <main className={`su-stage ${mobilePane !== 'center' ? 'su-hidden-mobile' : ''}`}>
            {currentSectionMeta.mode === '3d' ? (
              <>
                <div className="su-stage-hud-top">
                  <div className="su-scale-badge">
                    <div className="su-scale-kicker">{sceneMeta.scaleLabel}</div>
                    <h2 className="su-scale-title">{sceneMeta.title}</h2>
                    <p className="su-scale-sub">{sceneMeta.subtitle}</p>
                  </div>

                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                    {sceneMeta.parentScene && (
                      <button type="button" className="su-pill-btn active" onClick={handleGoParentScene}>
                        <ArrowUpLeft size={14} />
                        <span>Back to {SCENE_SHORT_LABELS[sceneMeta.parentScene]}</span>
                      </button>
                    )}
                    <a
                      href="https://coder0010-cmd.github.io/silicon-universe/"
                      target="_blank"
                      rel="noreferrer"
                      className="su-pill-btn"
                      title="Open fullscreen standalone app"
                    >
                      <ExternalLink size={12} />
                      <span className="su-hide-sm">Standalone</span>
                    </a>
                  </div>
                </div>

                <ViewErrorBoundary fallbackTitle="The 3D WebGL stage encountered a loading error. Tap Retry to restore.">
                  <Suspense
                    fallback={
                      <div className="su-canvas-wrap" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#a3a097', fontFamily: 'monospace', fontSize: 12 }}>
                        Initializing 3D Silicon Universe...
                      </div>
                    }
                  >
                    <SiliconViewport3D
                      sceneId={activeSceneId}
                      sceneState={sceneState}
                      showLabels={showLabels}
                      resetToken={resetToken}
                      focusRequestToken={focusToken}
                      onSelectComponent={(id) => {
                        setSelectedComponentId(id);
                        setFocusToken((n) => n + 1);
                      }}
                      onEnterScene={handleEnterScene}
                    />
                  </Suspense>
                </ViewErrorBoundary>

                <ViewportControlsBar
                  sceneId={activeSceneId}
                  explode={explode}
                  onChangeExplode={setExplode}
                  cutaway={cutaway}
                  onToggleCutaway={() => setCutaway((c) => !c)}
                  xray={xray}
                  onToggleXray={() => setXray((x) => !x)}
                  isolated={isolated}
                  onToggleIsolated={() => setIsolated((i) => !i)}
                  showLabels={showLabels}
                  onToggleLabels={() => setShowLabels((l) => !l)}
                  onResetCamera={() => setResetToken((n) => n + 1)}
                  onFocusSelected={() => setFocusToken((n) => n + 1)}
                  onRestoreHidden={() => setHiddenIds(new Set())}
                  hiddenCount={hiddenIds.size}
                  gateVoltage={gateVoltage}
                  onChangeGateVoltage={setGateVoltage}
                  cmosInputA={cmosInputA}
                  cmosInputB={cmosInputB}
                  cmosGateType={cmosGateType}
                  onToggleCmosA={() => setCmosInputA((v) => (v ? 0 : 1))}
                  onToggleCmosB={() => setCmosInputB((v) => (v ? 0 : 1))}
                  onChangeCmosGate={setCmosGateType}
                  dramCharge={dramCharge}
                  onChangeDramCharge={setDramCharge}
                />
              </>
            ) : (
              <ViewErrorBoundary key={activeSection}>
                {currentSectionMeta.mode === 'physics' && (
                  <PhysicsExplorerView
                    activeDomainId={activePhysicsDomainId}
                    onSelectDomain={setActivePhysicsDomainId}
                    onOpenSim={handleOpenSim}
                  />
                )}
                {currentSectionMeta.mode === 'simulators' && (
                  <SimulatorsHubView
                    activeSimId={activeSimId}
                    onSelectSim={setActiveSimId}
                    dramCharge={dramCharge}
                    onChangeDramCharge={setDramCharge}
                  />
                )}
                {currentSectionMeta.mode === 'fabrication' && <FabricationLabView />}
                {currentSectionMeta.mode === 'data-flow' && (
                  <DataFlowView onJumpComponent={handleSelectComponent} />
                )}
                {currentSectionMeta.mode === 'glossary' && (
                  <GlossaryView onJumpComponent={handleSelectComponent} onOpenSim={handleOpenSim} />
                )}
              </ViewErrorBoundary>
            )}
          </main>

          <InspectorPanel
            componentId={selectedComponentId}
            explanationLevel={explanationLevel}
            onEnterScene={handleEnterScene}
            onGoParentScene={handleGoParentScene}
            canGoUp={Boolean(sceneMeta.parentScene)}
            onSelectComponent={handleSelectComponent}
            onOpenSim={handleOpenSim}
            onOpenPhysics={handleOpenPhysics}
            className={mobilePane !== 'inspector' ? 'su-hidden-mobile' : ''}
          />
        </div>

        {searchOpen && (
          <SearchModal
            onClose={() => setSearchOpen(false)}
            onJumpComponent={handleSelectComponent}
            onJumpPhysics={handleOpenPhysics}
            onJumpSim={handleOpenSim}
          />
        )}
      </div>
    </div>
  );
}
