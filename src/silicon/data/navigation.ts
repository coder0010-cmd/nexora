import type { SceneId, SectionId, SimId } from '../types/silicon';

export interface LabSection {
  id: SectionId;
  index: string;
  label: string;
  shortLabel: string;
  mode: '3d' | 'physics' | 'simulators' | 'fabrication' | 'data-flow' | 'glossary';
  sceneId?: SceneId;
  defaultComponentId?: string;
  simId?: SimId;
  physicsDomainId?: string;
}

export const LAB_SECTIONS: LabSection[] = [
  { id: 'overview', index: '01', label: 'GPU Overview', shortLabel: 'Overview', mode: '3d', sceneId: 'gpu-card', defaultComponentId: 'gpu-card' },
  { id: 'assembly', index: '02', label: 'Physical Assembly', shortLabel: 'Assembly', mode: '3d', sceneId: 'gpu-card', defaultComponentId: 'cooler-shroud' },
  { id: 'architecture', index: '03', label: 'Internal Architecture', shortLabel: 'Die Arch', mode: '3d', sceneId: 'gpu-die', defaultComponentId: 'gpu-die' },
  { id: 'sm-lab', index: '04', label: 'Streaming Multiprocessor Lab', shortLabel: 'SM Lab', mode: '3d', sceneId: 'sm', defaultComponentId: 'sm' },
  { id: 'cuda-lab', index: '05', label: 'CUDA Core Lab', shortLabel: 'CUDA Lab', mode: '3d', sceneId: 'cuda-core', defaultComponentId: 'cuda-core' },
  { id: 'tensor-lab', index: '06', label: 'Tensor Core Lab', shortLabel: 'Tensor', mode: 'simulators', simId: 'tensor-mma' },
  { id: 'rt-lab', index: '07', label: 'Ray Tracing Lab', shortLabel: 'Ray Trace', mode: 'simulators', simId: 'ray-tracing' },
  { id: 'memory-arch', index: '08', label: 'Memory Architecture', shortLabel: 'Memory', mode: '3d', sceneId: 'memory-cell', defaultComponentId: 'sram-cell' },
  { id: 'physics', index: '09', label: 'Semiconductor Physics', shortLabel: 'Physics', mode: 'physics', physicsDomainId: 'semiconductor' },
  { id: 'transistor-lab', index: '10', label: 'Transistor Laboratory', shortLabel: 'MOSFET', mode: '3d', sceneId: 'transistor', defaultComponentId: 'nmos-transistor' },
  { id: 'digital-lab', index: '11', label: 'Digital Electronics Lab', shortLabel: 'Logic Lab', mode: '3d', sceneId: 'logic-gate', defaultComponentId: 'cmos-inverter' },
  { id: 'thermal-lab', index: '12', label: 'Cooling & Thermal Physics', shortLabel: 'Thermal', mode: 'simulators', simId: 'thermal' },
  { id: 'fabrication', index: '13', label: 'Chip Fabrication', shortLabel: 'Fab Lab', mode: 'fabrication' },
  { id: 'data-flow', index: '14', label: 'GPU Data Flow', shortLabel: 'Data Flow', mode: 'data-flow' },
  { id: 'glossary', index: '15', label: 'Technical Glossary', shortLabel: 'Glossary', mode: 'glossary' },
];

export const SCENE_META: Record<
  SceneId,
  { scaleLabel: string; title: string; subtitle: string; parentScene?: SceneId; parentComponentId?: string }
> = {
  'gpu-card': {
    scaleLabel: 'LEVEL 0 · ~304 mm MACRO ASSEMBLY',
    title: 'GeForce RTX-Class GPU Assembly',
    subtitle: '20 independently selectable physical parts · Explode, cutaway, or click the Silicon Die to enter',
  },
  'gpu-die': {
    scaleLabel: 'LEVEL 1 · ~24.7 mm × 24.6 mm (608.4 mm²) SILICON',
    title: 'AD102 Full-Chip Reference Die',
    subtitle: '12 GPCs · 72 TPCs · 144 SMs · 96 MB L2 Crossbar · 12 Memory Controllers (Illustrative Layout)',
    parentScene: 'gpu-card',
    parentComponentId: 'silicon-die',
  },
  gpc: {
    scaleLabel: 'LEVEL 2 · ~5 mm GRAPHICS PROCESSING CLUSTER',
    title: 'Graphics Processing Cluster (GPC)',
    subtitle: '1 Raster Engine + 6 Texture Processing Clusters (TPCs) sharing local crossbar',
    parentScene: 'gpu-die',
    parentComponentId: 'gpc-0',
  },
  tpc: {
    scaleLabel: 'LEVEL 3 · ~2 mm TEXTURE PROCESSING CLUSTER',
    title: 'Texture Processing Cluster (TPC)',
    subtitle: '2 Streaming Multiprocessors (SMs) + PolyMorph Engine pipeline',
    parentScene: 'gpc',
    parentComponentId: 'tpc-0',
  },
  sm: {
    scaleLabel: 'LEVEL 4 · SUB-MILLIMETER MULTIPROCESSOR',
    title: 'Streaming Multiprocessor (SM — sm_89)',
    subtitle: '4 Processing Blocks · 128 FP32 CUDA Cores · 4 Tensor Cores · 1 RT Core · 128 KB L1/Shared',
    parentScene: 'tpc',
    parentComponentId: 'sm-0',
  },
  'cuda-core': {
    scaleLabel: 'LEVEL 5 · MICROMETER EXECUTION DATAPATH',
    title: 'CUDA Core / FMA Execution Unit',
    subtitle: 'Logical pipeline: D = A × B + C (FP32 Fused Multiply-Add + INT32 ALU schematic)',
    parentScene: 'sm',
    parentComponentId: 'cuda-cores',
  },
  'logic-gate': {
    scaleLabel: 'LEVEL 6 · SUB-MICRON STANDARD CELLS',
    title: 'CMOS Logic Gates (PMOS + NMOS)',
    subtitle: 'Interactive pull-up & pull-down networks forming NOT / NAND logic gates',
    parentScene: 'cuda-core',
    parentComponentId: 'alu-fma',
  },
  transistor: {
    scaleLabel: 'LEVEL 7 · NANOMETER DEVICE PHYSICS',
    title: 'MOSFET Cross-Section (NMOS & PMOS)',
    subtitle: 'Adjustable gate voltage reveals dynamic depletion width, inversion channel & charge carriers',
    parentScene: 'logic-gate',
    parentComponentId: 'cmos-inverter',
  },
  'memory-cell': {
    scaleLabel: 'LEVEL 8 · NANOMETER STORAGE ARRAYS',
    title: 'SRAM (6T) & DRAM (1T1C) Cells',
    subtitle: 'Cross-coupled CMOS latch vs. charge-storage capacitor bitcell architecture',
    parentScene: 'sm',
    parentComponentId: 'l1-shared',
  },
  'silicon-lattice': {
    scaleLabel: 'LEVEL 9 · ~0.543 nm ATOMIC CRYSTAL',
    title: 'Diamond-Cubic Silicon Lattice & Dopants',
    subtitle: 'Covalent Si–Si bonds with Phosphorus (n-type) & Boron (p-type) substitutional atoms',
    parentScene: 'transistor',
    parentComponentId: 'silicon-substrate',
  },
};
