import { useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { WorkspaceContext } from '../context/useWorkspace';
import { BoxSelect, Eye, Layers, RotateCcw, Tag } from 'lucide-react';
import { BUILTIN_PRESETS } from './data/presets';
import { getModule } from './data/modules';
import { evaluateConfiguration } from './engine/designEngine';
import { DEFAULT_ENERGY_PARAMS, runEnergyPhysics } from './engine/energyPhysicsEngine';
import { AetherViewport3D } from './three/AetherViewport3D';
import { TopBar } from './components/TopBar';
import { LibraryPanel } from './components/LibraryPanel';
import { InspectorPanel } from './components/InspectorPanel';
import { MaterialLabView } from './components/MaterialLabView';
import { EnergyPhysicsView } from './components/EnergyPhysicsView';
import { DashboardView } from './components/DashboardView';
import { ViewErrorBoundary } from './components/ViewErrorBoundary';
import type {
  AppViewMode,
  DesignPreset,
  EnergySimParams,
  ModuleCategoryId,
} from './types/aether';
import './aether.css';

const STORAGE_KEY = 'aether-x-saved-snapshots-v1';

function loadSavedSnapshots(): DesignPreset[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (p) =>
        p &&
        typeof p.id === 'string' &&
        typeof p.name === 'string' &&
        Array.isArray(p.moduleIds)
    );
  } catch {
    return [];
  }
}

export function AetherWorkbench({ initialMode = 'studio' }: { initialMode?: AppViewMode }) {
  const [mode, setMode] = useState<AppViewMode>(initialMode);
  const [savedSnapshots, setSavedSnapshots] = useState<DesignPreset[]>(() =>
    loadSavedSnapshots()
  );
  const allPresets = useMemo(
    () => [...BUILTIN_PRESETS, ...savedSnapshots],
    [savedSnapshots]
  );

  const [activePresetId, setActivePresetId] = useState<string>('preset-solar');
  const [moduleIds, setModuleIds] = useState<string[]>(() => {
    const initial =
      BUILTIN_PRESETS.find((p) => p.id === 'preset-solar') ?? BUILTIN_PRESETS[0];
    return [...initial.moduleIds];
  });

  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [selectedModuleId, setSelectedModuleId] = useState<string | null>(null);
  const [hiddenSlots, setHiddenSlots] = useState<Set<string>>(() => new Set());
  const [explodeAmount, setExplodeAmount] = useState<number>(0);
  const [isolateSelected, setIsolateSelected] = useState<boolean>(false);
  const [xrayMode, setXrayMode] = useState<boolean>(false);
  const [showLabels, setShowLabels] = useState<boolean>(true);
  const [resetToken, setResetToken] = useState<number>(0);
  const [mobilePane, setMobilePane] = useState<'library' | 'viewport' | 'inspector'>('viewport');
  const [energyParams, setEnergyParams] = useState<EnergySimParams>(DEFAULT_ENERGY_PARAMS);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedSnapshots));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, [savedSnapshots]);

  const evaluation = useMemo(() => evaluateConfiguration(moduleIds), [moduleIds]);
  const energyResult = useMemo(
    () => runEnergyPhysics(evaluation, energyParams),
    [evaluation, energyParams]
  );

  const activeMaterialIds = useMemo(
    () => new Set(evaluation.selectedModules.map((m) => m.materialId)),
    [evaluation.selectedModules]
  );

  const workspace = useContext(WorkspaceContext);
  const activePresetName = useMemo(
    () => allPresets.find((p) => p.id === activePresetId)?.name ?? 'Custom Concept',
    [allPresets, activePresetId]
  );

  useEffect(() => {
    if (!workspace) return;
    const mod = selectedModuleId ? getModule(selectedModuleId) : null;
    const modeLabel = mode.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    workspace.setFocusedEntity({
      kind: 'project',
      id: `aether-${mode}-${selectedModuleId ?? activePresetId}`,
      code: mod ? `AETHER-X // ${mod.code}` : `AETHER-X // ${modeLabel.toUpperCase()}`,
      label: mod ? mod.name : `${activePresetName} (${modeLabel})`,
      subtitle: mod ? `Aircraft Slot: ${mod.slot} · AETHER-X Studio` : `AETHER-X Aerospace Studio · ${modeLabel}`,
      summary: mod?.description ?? `Designing ${activePresetName} with live Ashby materials and 24h Euler solar-battery physics.`,
      specs: [
        { label: 'View Mode', value: modeLabel },
        { label: 'Preset', value: activePresetName },
        { label: 'Mass Est.', value: `${evaluation.totalMassKg.toFixed(1)} kg` },
        { label: 'Active Part', value: mod ? mod.shortName : 'Full Airframe' },
      ],
      tags: ['AETHER-X', modeLabel, mod?.slot ?? 'Studio'],
      route: '/aether-x',
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, activePresetId, activePresetName, selectedModuleId, evaluation.totalMassKg]);

  const handleApplyPreset = useCallback(
    (presetId: string) => {
      const target = allPresets.find((p) => p.id === presetId);
      if (!target) return;
      setActivePresetId(presetId);
      setModuleIds([...target.moduleIds]);
      setSelectedKey(null);
      setSelectedModuleId(null);
      setIsolateSelected(false);
    },
    [allPresets]
  );

  const handleAddOrSwapModule = useCallback((moduleId: string) => {
    const mod = getModule(moduleId);
    if (!mod) return;
    setActivePresetId('preset-custom');
    setModuleIds((prev) => {
      if (mod.multiAllowed) return [...prev, moduleId];
      const filtered = prev.filter((id) => {
        const existing = getModule(id);
        return existing ? existing.slot !== mod.slot : true;
      });
      return [...filtered, moduleId];
    });
    setSelectedModuleId(moduleId);
  }, []);

  const handleRemoveOneModule = useCallback((moduleId: string) => {
    setActivePresetId('preset-custom');
    setModuleIds((prev) => {
      const idx = prev.lastIndexOf(moduleId);
      if (idx === -1) return prev;
      const next = [...prev];
      next.splice(idx, 1);
      return next;
    });
    setSelectedKey(null);
  }, []);

  const handleToggleHideSlot = useCallback((slot: ModuleCategoryId) => {
    setHiddenSlots((prev) => {
      const next = new Set(prev);
      if (next.has(slot)) next.delete(slot);
      else next.add(slot);
      return next;
    });
  }, []);

  const handleSelectKey = useCallback((key: string | null, modId: string | null) => {
    setSelectedKey(key);
    setSelectedModuleId(modId);
    if (key && window.innerWidth <= 1140) setMobilePane('inspector');
    if (!key) setIsolateSelected(false);
  }, []);

  const handleSelectCatalogModule = useCallback(
    (moduleId: string) => {
      setSelectedModuleId(moduleId);
      const firstIdx = moduleIds.indexOf(moduleId);
      setSelectedKey(firstIdx >= 0 ? `${moduleId}#${firstIdx}` : null);
      if (window.innerWidth <= 1140) setMobilePane('inspector');
    },
    [moduleIds]
  );

  const handleSaveSnapshot = useCallback(
    (name: string) => {
      const id = `snap-${Date.now()}`;
      const newPreset: DesignPreset = {
        id,
        name,
        tagline: `${moduleIds.length} modules · $${evaluation.totalCostUsd.toLocaleString()} · ${evaluation.totalMassKg.toFixed(2)} kg`,
        description: 'User-saved conceptual configuration snapshot.',
        moduleIds: [...moduleIds],
        isCustom: true,
        createdByUser: true,
      };
      setSavedSnapshots((prev) => [...prev, newPreset]);
      setActivePresetId(id);
    },
    [moduleIds, evaluation.totalCostUsd, evaluation.totalMassKg]
  );

  const handleDeleteSnapshot = useCallback((id: string) => {
    setSavedSnapshots((prev) => prev.filter((p) => p.id !== id));
    setActivePresetId((curr) => (curr === id ? 'preset-custom' : curr));
  }, []);

  const handleResetView = useCallback(() => {
    setExplodeAmount(0);
    setIsolateSelected(false);
    setXrayMode(false);
    setHiddenSlots(new Set());
    setResetToken((n) => n + 1);
  }, []);

  return (
    <div className="aether-embed">
      <div className="ax-shell">
        <TopBar
          mode={mode}
          onModeChange={setMode}
          evaluation={evaluation}
          presetName={activePresetName}
        />

        {mode === 'studio' && (
          <>
            <div className="ax-mobile-tabs" role="tablist" aria-label="Studio panel switcher">
              <button
                type="button"
                className={`ax-btn${mobilePane === 'library' ? ' active' : ''}`}
                onClick={() => setMobilePane('library')}
              >
                Library ({evaluation.moduleCount})
              </button>
              <button
                type="button"
                className={`ax-btn${mobilePane === 'viewport' ? ' active' : ''}`}
                onClick={() => setMobilePane('viewport')}
              >
                3D View
              </button>
              <button
                type="button"
                className={`ax-btn${mobilePane === 'inspector' ? ' active' : ''}`}
                onClick={() => setMobilePane('inspector')}
              >
                Inspector
              </button>
            </div>

            <div className="ax-workspace">
              <div
                className={mobilePane === 'library' ? undefined : 'ax-hidden-mobile'}
                style={{ display: 'flex', minWidth: 0, minHeight: 0 }}
              >
                <LibraryPanel
                  moduleIds={moduleIds}
                  presets={allPresets}
                  activePresetId={activePresetId}
                  selectedModuleId={selectedModuleId}
                  hiddenSlots={hiddenSlots}
                  onApplyPreset={handleApplyPreset}
                  onAddOrSwapModule={handleAddOrSwapModule}
                  onRemoveOneModule={handleRemoveOneModule}
                  onSelectCatalogModule={handleSelectCatalogModule}
                  onToggleHideSlot={handleToggleHideSlot}
                />
              </div>

              <section
                className={`ax-stage${mobilePane === 'viewport' ? '' : ' ax-hidden-mobile'}`}
                aria-label="3D aerospace CAD viewport"
              >
                <div className="ax-stage-hud">
                  <div>
                    <div className="ax-kicker">Conceptual Aerospace Digital Twin</div>
                    <h2 className="ax-hud-title">{activePresetName}</h2>
                    <p className="ax-hud-sub">
                      {evaluation.moduleCount} modules · {evaluation.totalSolarAreaM2.toFixed(2)} m² solar eq. ·{' '}
                      {evaluation.totalBatteryWh} Wh reserve · Max L/D {energyResult.maxLiftToDragRatio}
                    </p>
                  </div>
                  <span className="ax-badge amber">Educational Simulator Only</span>
                </div>

                <ViewErrorBoundary fallbackTitle="3D CAD Viewport Recovery">
                  <AetherViewport3D
                    moduleIds={moduleIds}
                    selectedKey={selectedKey}
                    hiddenSlots={hiddenSlots}
                    explodeAmount={explodeAmount}
                    isolateSelected={isolateSelected}
                    xrayMode={xrayMode}
                    showLabels={showLabels}
                    resetToken={resetToken}
                    onSelectKey={handleSelectKey}
                  />
                </ViewErrorBoundary>

                <div className="ax-dock" aria-label="3D CAD controls">
                  <div className="ax-dock-group">
                    <div className="ax-slider-pill">
                      <Layers size={12} />
                      <span>Explode</span>
                      <input
                        type="range"
                        aria-label="Exploded view amount"
                        min={0}
                        max={1}
                        step={0.02}
                        value={explodeAmount}
                        onChange={(e) => setExplodeAmount(Number(e.target.value))}
                      />
                      <span>{Math.round(explodeAmount * 100)}%</span>
                    </div>
                    <button
                      type="button"
                      className={`ax-btn${isolateSelected ? ' active' : ''}`}
                      disabled={!selectedKey}
                      style={{ opacity: selectedKey ? 1 : 0.45 }}
                      onClick={() => setIsolateSelected((v) => !v)}
                    >
                      <BoxSelect size={12} /> Isolate
                    </button>
                    <button
                      type="button"
                      className={`ax-btn${xrayMode ? ' active' : ''}`}
                      onClick={() => setXrayMode((v) => !v)}
                    >
                      <Eye size={12} /> X-Ray
                    </button>
                    <button
                      type="button"
                      className={`ax-btn${showLabels ? ' active' : ''}`}
                      onClick={() => setShowLabels((v) => !v)}
                    >
                      <Tag size={12} /> Labels
                    </button>
                  </div>
                  <div className="ax-dock-group">
                    <button type="button" className="ax-btn" onClick={handleResetView}>
                      <RotateCcw size={12} /> Reset View
                    </button>
                  </div>
                </div>
              </section>

              <div
                className={mobilePane === 'inspector' ? undefined : 'ax-hidden-mobile'}
                style={{ display: 'flex', minWidth: 0, minHeight: 0 }}
              >
                <InspectorPanel
                  selectedModuleId={selectedModuleId}
                  moduleIds={moduleIds}
                  evaluation={evaluation}
                  hiddenSlots={hiddenSlots}
                  onAddOrSwapModule={handleAddOrSwapModule}
                  onRemoveOneModule={handleRemoveOneModule}
                  onToggleHideSlot={handleToggleHideSlot}
                  onJumpToView={(view) => setMode(view)}
                />
              </div>
            </div>
          </>
        )}

        {mode === 'materials' && (
          <ViewErrorBoundary fallbackTitle="Material Lab Recovery">
            <MaterialLabView activeMaterialIds={activeMaterialIds} />
          </ViewErrorBoundary>
        )}

        {mode === 'energy' && (
          <ViewErrorBoundary fallbackTitle="Energy Physics Recovery">
            <EnergyPhysicsView
              evaluation={evaluation}
              params={energyParams}
              result={energyResult}
              onChangeParams={setEnergyParams}
            />
          </ViewErrorBoundary>
        )}

        {mode === 'dashboard' && (
          <ViewErrorBoundary fallbackTitle="Dashboard Recovery">
            <DashboardView
              evaluation={evaluation}
              energyResult={energyResult}
              energyParams={energyParams}
              presets={allPresets}
              activePresetId={activePresetId}
              onApplyPreset={handleApplyPreset}
              onSaveSnapshot={handleSaveSnapshot}
              onDeleteSnapshot={handleDeleteSnapshot}
            />
          </ViewErrorBoundary>
        )}
      </div>
    </div>
  );
}
