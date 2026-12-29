import { Dna, ExternalLink } from 'lucide-react';
import { useContext, useEffect, useState } from 'react';
import { WorkspaceContext } from '../context/useWorkspace';
import { ComponentInspectorPanel } from './components/lab/ComponentInspectorPanel';
import { LabErrorBoundary } from './components/lab/LabErrorBoundary';
import { SimulationTimelineBar } from './components/lab/SimulationTimelineBar';
import { StructureExplorerPanel } from './components/lab/StructureExplorerPanel';
import { ChromosomeModuleView } from './components/modules/ChromosomeModuleView';
import { EpigeneticsModuleView } from './components/modules/EpigeneticsModuleView';
import { ExplorerOverviewStage } from './components/modules/ExplorerOverviewStage';
import { MutationsModuleView } from './components/modules/MutationsModuleView';
import { ReplicationModuleView } from './components/modules/ReplicationModuleView';
import { ResearchLibraryView } from './components/modules/ResearchLibraryView';
import { TranscriptionModuleView } from './components/modules/TranscriptionModuleView';
import { TranslationModuleView } from './components/modules/TranslationModuleView';
import { HELIX_MODULES, getModuleById } from './data';
import type {
  EducationLayer,
  ModuleId,
  MolecularComponentId,
  VisualizationMode,
} from './types/helix';

interface HelixWorkbenchProps {
  initialModule?: ModuleId;
}

/**
 * Embedded HELIX Molecular Intelligence Workbench inside NEXORA.
 * Preserves full 10-module scientific depth, 60fps Three.js DNA model,
 * 3-layer curriculum, and simulation timeline cleanly inside an embeddable shell.
 */
export function HelixWorkbench({ initialModule = 'overview' }: HelixWorkbenchProps) {
  const [activeModuleId, setActiveModuleId] = useState<ModuleId>(initialModule);
  const [selectedComponent, setSelectedComponent] =
    useState<MolecularComponentId>('double-helix');
  const [activeLayer, setActiveLayer] = useState<EducationLayer>('foundation');
  const [visualizationMode, setVisualizationMode] =
    useState<VisualizationMode>('structural');
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [resetToken, setResetToken] = useState(0);
  const [mobilePane, setMobilePane] = useState<'center' | 'explorer' | 'inspector'>(
    'center',
  );

  const workspace = useContext(WorkspaceContext);
  const activeModule = getModuleById(activeModuleId);
  const steps = activeModule.simulationSteps;

  useEffect(() => {
    if (!workspace) return;
    const compLabel = selectedComponent.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    workspace.setFocusedEntity({
      kind: 'project',
      id: `helix-${activeModuleId}-${selectedComponent}`,
      code: `HELIX // ${activeModule.code}`,
      label: `${activeModule.title} · ${compLabel}`,
      subtitle: `HELIX Bio-AI Lab · ${activeLayer.toUpperCase()} layer`,
      summary: activeModule.subtitle,
      specs: [
        { label: 'Module', value: activeModule.navLabel },
        { label: 'Focused Part', value: compLabel },
        { label: 'Depth', value: activeLayer },
        { label: 'Mode', value: visualizationMode },
      ],
      tags: ['HELIX Bio-AI', activeModule.navLabel, compLabel],
      route: '/bio-ai',
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeModuleId, selectedComponent, activeLayer, visualizationMode]);

  const handleSelectModule = (id: ModuleId) => {
    const nextMod = getModuleById(id);
    setActiveModuleId(id);
    setSelectedComponent(nextMod.defaultComponentId);
    setActiveStepIndex(0);
    setIsPlaying(false);
    setMobilePane('center');
  };

  const handleSelectStep = (idx: number) => {
    setActiveStepIndex(idx);
    const step = steps[idx];
    if (step) {
      setSelectedComponent(step.focusComponentId);
    }
  };

  const handleReset = () => {
    setIsPlaying(false);
    setActiveStepIndex(0);
    setSelectedComponent(activeModule.defaultComponentId);
    setResetToken((n) => n + 1);
  };

  useEffect(() => {
    if (!isPlaying || steps.length === 0 || activeModule.usesThreeViewport) {
      return;
    }

    const intervalMs = Math.round(2800 / playbackSpeed);
    const timer = window.setInterval(() => {
      setActiveStepIndex((prev) => {
        const next = (prev + 1) % steps.length;
        const step = steps[next];
        if (step) setSelectedComponent(step.focusComponentId);
        return next;
      });
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [isPlaying, playbackSpeed, steps, activeModule.usesThreeViewport]);

  const renderCenterModule = () => {
    switch (activeModuleId) {
      case 'overview':
      case 'architecture':
      case 'explorer':
        return (
          <ExplorerOverviewStage
            module={activeModule}
            selectedComponent={selectedComponent}
            onSelectComponent={setSelectedComponent}
            visualizationMode={visualizationMode}
            onChangeMode={setVisualizationMode}
            isPlaying={isPlaying}
            playbackSpeed={playbackSpeed}
            activeStepIndex={activeStepIndex}
            resetToken={resetToken}
            activeLayer={activeLayer}
            onChangeLayer={setActiveLayer}
          />
        );
      case 'replication':
        return (
          <ReplicationModuleView
            module={activeModule}
            activeStepIndex={activeStepIndex}
            onSelectStep={handleSelectStep}
            activeLayer={activeLayer}
            onChangeLayer={setActiveLayer}
          />
        );
      case 'transcription':
        return (
          <TranscriptionModuleView
            module={activeModule}
            activeStepIndex={activeStepIndex}
            activeLayer={activeLayer}
            onChangeLayer={setActiveLayer}
          />
        );
      case 'translation':
        return (
          <TranslationModuleView
            module={activeModule}
            activeStepIndex={activeStepIndex}
            activeLayer={activeLayer}
            onChangeLayer={setActiveLayer}
          />
        );
      case 'chromosomes':
        return (
          <ChromosomeModuleView
            module={activeModule}
            activeStepIndex={activeStepIndex}
            onSelectStep={handleSelectStep}
            activeLayer={activeLayer}
            onChangeLayer={setActiveLayer}
          />
        );
      case 'mutations':
        return (
          <MutationsModuleView
            module={activeModule}
            activeLayer={activeLayer}
            onChangeLayer={setActiveLayer}
          />
        );
      case 'epigenetics':
        return (
          <EpigeneticsModuleView
            module={activeModule}
            activeStepIndex={activeStepIndex}
            activeLayer={activeLayer}
            onChangeLayer={setActiveLayer}
          />
        );
      case 'library':
        return <ResearchLibraryView onOpenModule={handleSelectModule} />;
    }
  };

  return (
    <section
      aria-label="Embedded HELIX Molecular Intelligence Lab"
      className="overflow-hidden rounded-[28px] border border-[#9BCBB0]/20 bg-[#081A16] shadow-[0_32px_90px_-24px_rgba(0,0,0,0.9)]"
    >
      {/* Embedded Lab Sub-Toolbar */}
      <div className="border-b border-[#9BCBB0]/14 bg-[#0D211B]/95 px-4 py-3 sm:px-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#C5AA78]/40 bg-[#112D25]">
              <Dna className="h-4 w-4 text-[#9BCBB0]" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-display text-sm font-bold tracking-[0.16em] text-[#F0F2E9] uppercase">
                  HELIX LAB MODULE
                </span>
                <span className="rounded border border-[#368363]/45 bg-[#112D25] px-2 py-0.5 font-mono-tech text-[10px] text-[#9BCBB0]">
                  Built by Abhishek · Idea by Ved
                </span>
              </div>
              <p className="text-[11px] text-[#A5B5AA]">
                Interactive 3D DNA architecture, molecular mechanisms & 3-layer curriculum
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Global 3-Layer Depth Switcher */}
            <div className="flex items-center gap-1 rounded-xl border border-[#9BCBB0]/16 bg-[#081A16] p-1">
              <span className="px-2 font-mono-tech text-[10px] text-[#A5B5AA] uppercase">
                Depth:
              </span>
              {(
                [
                  ['foundation', 'L1 Foundation'],
                  ['advanced', 'L2 Advanced'],
                  ['research', 'L3 Research'],
                ] as const
              ).map(([layerId, label]) => (
                <button
                  key={layerId}
                  type="button"
                  onClick={() => setActiveLayer(layerId)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition-colors ${
                    activeLayer === layerId
                      ? layerId === 'research'
                        ? 'bg-[#19382D] text-[#C5AA78]'
                        : 'bg-[#19382D] text-[#F0F2E9]'
                      : 'text-[#A5B5AA] hover:text-[#F0F2E9]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <a
              href="https://coder0010-cmd.github.io/helix/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#C5AA78]/35 bg-[#112D25] px-3 py-1.5 text-[11px] font-medium text-[#C5AA78] transition-colors hover:border-[#C5AA78] hover:text-[#F0F2E9]"
            >
              <span>Standalone View</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>

        {/* 10-Module Navigation Strip */}
        <nav
          aria-label="HELIX Scientific Modules"
          className="mt-3 flex flex-wrap gap-1 border-t border-[#9BCBB0]/10 pt-3"
        >
          {HELIX_MODULES.map((mod) => {
            const active = mod.id === activeModuleId;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => handleSelectModule(mod.id)}
                className={`rounded-lg border px-2.5 py-1.5 text-[11.5px] font-medium transition-colors ${
                  active
                    ? 'border-[#C5AA78]/55 bg-[#19382D] text-[#F0F2E9]'
                    : 'border-transparent bg-[#081A16]/75 text-[#A5B5AA] hover:border-[#9BCBB0]/25 hover:text-[#F0F2E9]'
                }`}
              >
                <span className="mr-1 font-mono-tech text-[10px] text-[#C5AA78]/85">
                  {mod.code.replace('MOD-', '').replace('LAB-', '')}
                </span>
                <span>{mod.navLabel}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Mobile / Tablet Pane Switcher */}
      <div className="px-3 pt-3 sm:px-5 lg:hidden">
        <div className="grid grid-cols-3 gap-1 rounded-xl border border-[#9BCBB0]/16 bg-[#0D211B] p-1">
          {(
            [
              ['center', 'Lab Viewport'],
              ['explorer', 'Structure Tree'],
              ['inspector', 'Inspector'],
            ] as const
          ).map(([paneId, label]) => (
            <button
              key={paneId}
              type="button"
              onClick={() => setMobilePane(paneId)}
              className={`rounded-lg px-2 py-2 text-xs font-medium ${
                mobilePane === paneId
                  ? 'bg-[#19382D] text-[#F0F2E9]'
                  : 'text-[#A5B5AA]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* 3-Column Laboratory Workbench */}
      <div className="flex flex-col gap-3 p-3 sm:p-5">
        <div className="grid gap-3 lg:grid-cols-12">
          <div
            className={`min-w-0 lg:col-span-3 xl:col-span-2 ${
              mobilePane === 'explorer' ? 'block' : 'hidden lg:block'
            } lg:max-h-[840px]`}
          >
            <StructureExplorerPanel
              selectedComponent={selectedComponent}
              onSelectComponent={(id) => {
                setSelectedComponent(id);
                setMobilePane('inspector');
              }}
            />
          </div>

          <div
            className={`min-w-0 lg:col-span-6 xl:col-span-7 ${
              mobilePane === 'center' ? 'block' : 'hidden lg:block'
            }`}
          >
            <LabErrorBoundary key={activeModuleId}>
              {renderCenterModule()}
            </LabErrorBoundary>
          </div>

          <div
            className={`min-w-0 lg:col-span-3 xl:col-span-3 ${
              mobilePane === 'inspector' ? 'block' : 'hidden lg:block'
            } lg:max-h-[840px]`}
          >
            <ComponentInspectorPanel
              selectedComponentId={selectedComponent}
              onSelectComponent={setSelectedComponent}
              activeModule={activeModule}
              activeLayer={activeLayer}
              onChangeLayer={setActiveLayer}
            />
          </div>
        </div>

        <SimulationTimelineBar
          steps={steps}
          activeStepIndex={activeStepIndex}
          onSelectStep={handleSelectStep}
          isPlaying={isPlaying}
          onTogglePlay={() => setIsPlaying((p) => !p)}
          onReset={handleReset}
          playbackSpeed={playbackSpeed}
          onChangeSpeed={setPlaybackSpeed}
          modeLabel={
            activeModule.usesThreeViewport
              ? '3D HELIX ROTATION & PITCH INSPECTION'
              : `${activeModule.code} INTERACTIVE MODULE`
          }
        />
      </div>
    </section>
  );
}
