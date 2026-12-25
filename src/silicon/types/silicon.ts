export type ExplanationLevel = 'beginner' | 'engineering';

export type SceneId =
  | 'gpu-card'
  | 'gpu-die'
  | 'gpc'
  | 'tpc'
  | 'sm'
  | 'cuda-core'
  | 'logic-gate'
  | 'transistor'
  | 'memory-cell'
  | 'silicon-lattice';

export type SectionId =
  | 'overview'
  | 'assembly'
  | 'architecture'
  | 'sm-lab'
  | 'cuda-lab'
  | 'tensor-lab'
  | 'rt-lab'
  | 'memory-arch'
  | 'physics'
  | 'transistor-lab'
  | 'digital-lab'
  | 'thermal-lab'
  | 'fabrication'
  | 'data-flow'
  | 'glossary';

export type SimId =
  | 'mosfet'
  | 'cmos-inverter'
  | 'logic-gates'
  | 'bandgap'
  | 'pn-junction'
  | 'sram'
  | 'dram'
  | 'thermal'
  | 'power'
  | 'memory-hierarchy'
  | 'parallel-processing'
  | 'ray-tracing'
  | 'tensor-mma';

export type ComponentKind =
  | 'physical'
  | 'architectural'
  | 'logical'
  | 'microscopic'
  | 'not-present';

export type SpecStatus =
  | 'confirmed-ada-spec'
  | 'illustrative-model'
  | 'conceptual-schematic'
  | 'absent-on-ad102';

export type ExplodeGroup = 'cooler' | 'backplate' | 'pcb' | 'die' | 'memory' | 'none';

export interface ComponentEquation {
  label: string;
  formula: string;
  meaning: string;
}

export interface ComponentReference {
  title: string;
  source: string;
  url: string;
}

export interface ComponentNode {
  id: string;
  name: string;
  shortLabel: string;
  sceneId: SceneId;
  parentId: string | null;
  enterSceneId?: SceneId;
  kind: ComponentKind;
  specStatus: SpecStatus;
  specTag: string;
  category:
    | 'Physical Assembly'
    | 'Die Subsystem'
    | 'Compute Cluster'
    | 'SM Core Unit'
    | 'Digital Logic'
    | 'Semiconductor Device'
    | 'Memory Cell';
  explodeGroup: ExplodeGroup;
  beginnerDefinition: string;
  engineeringExplanation: string;
  primaryFunction: string;
  whyItExists: string;
  internalStructure: string;
  subcomponentIds: string[];
  operatingPrinciple: string;
  relevantPhysics: string[];
  equations: ComponentEquation[];
  applications: string[];
  relatedIds: string[];
  relatedSimId?: SimId;
  relatedPhysicsDomainId?: string;
  references: ComponentReference[];
}

export interface PhysicsDomain {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  summary: string;
  concepts: {
    name: string;
    explanation: string;
    formula?: string;
    gpuApplication: string;
  }[];
  relatedSimId?: SimId;
  references: ComponentReference[];
}

export interface FabricationStage {
  step: number;
  title: string;
  kicker: string;
  description: string;
  physicsBasis: string;
  scaleNote: string;
  activeLayer: 'substrate' | 'oxide' | 'photoresist' | 'etch' | 'implant' | 'gate' | 'cmp' | 'metal';
}

export interface GlossaryEntry {
  term: string;
  category: string;
  definition: string;
  relatedComponentId?: string;
  relatedSimId?: SimId;
}

export interface ExplodeState {
  cooler: number;
  backplate: number;
  pcb: number;
  die: number;
  memory: number;
}
