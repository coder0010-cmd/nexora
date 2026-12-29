import { createContext, useContext } from 'react';
import type { ChipLayerId } from '../lib/chipSpecs';

export type FocusedEntityKind =
  | 'page'
  | 'section'
  | 'chip-layer'
  | 'architecture-node'
  | 'project'
  | 'tool';

export interface FocusedEntity {
  kind: FocusedEntityKind;
  id: string;
  label: string;
  subtitle: string;
  summary: string;
  code?: string;
  specs?: Array<{ label: string; value: string }>;
  tags?: string[];
  route?: string;
  externalUrl?: string;
}

export interface WorkspaceContextValue {
  xrayMode: boolean;
  setXrayMode: (next: boolean) => void;
  toggleXrayMode: () => void;

  chipExplodeOverride: number | null;
  setChipExplodeOverride: (val: number | null) => void;
  toggleChipExplode: () => void;

  activeChipLayer: ChipLayerId | null;
  selectChipLayer: (layer: ChipLayerId | null, focus?: boolean) => void;

  activeSection: string;
  setActiveSection: (id: string) => void;

  focusedEntity: FocusedEntity | null;
  setFocusedEntity: (entity: FocusedEntity | null) => void;

  scrollProgress: number;

  tourActive: boolean;
  tourStep: number;
  startTour: () => void;
  stopTour: () => void;
  goToTourStep: (index: number) => void;
}

export const WorkspaceContext = createContext<WorkspaceContextValue | null>(null);

export function useWorkspace() {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) {
    throw new Error('useWorkspace must be used inside WorkspaceProvider');
  }
  return ctx;
}
