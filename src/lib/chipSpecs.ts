export type ChipLayerId = 'ihs' | 'die' | 'bus' | 'bga';

export interface ChipLayerSpec {
  id: ChipLayerId;
  code: string;
  name: string;
  role: string;
  summary: string;
  specs: Array<{ label: string; value: string }>;
  linkedRoute: string;
  linkedLabel: string;
  explodeTarget: number;
}

export const CHIP_LAYERS: ChipLayerSpec[] = [
  {
    id: 'ihs',
    code: '01',
    name: 'IHS LID',
    role: 'Titanium Spreader',
    summary:
      'CNC-machined obsidian titanium heatspreader with micro-brushed contact geometry and laser-etched calibration framing. Spreads peak die flux evenly before liquid or vapor-chamber dissipation.',
    specs: [
      { label: 'Material', value: 'Ti-6Al-4V / Vapor Base' },
      { label: 'Finish', value: 'Brushed Obsidian + Au Etch' },
      { label: 'Thermal Budget', value: '320 W Sustained' },
      { label: 'Flatness', value: '≤ 12 µm Coplanarity' },
    ],
    linkedRoute: '/silicon',
    linkedLabel: 'Open Silicon Universe',
    explodeTarget: 0.92,
  },
  {
    id: 'die',
    code: '02',
    name: 'N1 DIE',
    role: '3nm Quad Chiplets',
    summary:
      'Four symmetric 3nm compute chiplets flanking a champagne-gold neural fabric crossbar, paired directly with quad HBM3E memory stacks on a shared silicon interposer for ultra-low latency tensor flow.',
    specs: [
      { label: 'Process Node', value: '3nm GAA Quad-Chiplet' },
      { label: 'Memory Fabric', value: '4× HBM3E · 1.2 TB/s' },
      { label: 'Interconnect', value: 'Coherent Neural Crossbar' },
      { label: 'Related Lab', value: 'AD102 / sm_89 Reference' },
    ],
    linkedRoute: '/silicon',
    linkedLabel: 'Inspect AD102 3D Lab',
    explodeTarget: 0.95,
  },
  {
    id: 'bus',
    code: '03',
    name: 'BUS',
    role: 'Power & Trace Plane',
    summary:
      'Redistribution power and signal plane routing low-jitter differential lanes radially from the perimeter package into the interposer core with animated timing reference pulses.',
    specs: [
      { label: 'Plane Stack', value: '12-Layer Low-Loss RDL' },
      { label: 'Pulse Timing', value: 'Edge-Synced Differential' },
      { label: 'Shielding', value: 'Dual Ground Reference' },
      { label: 'Impedance', value: '85 Ω Differential Target' },
    ],
    linkedRoute: '/explorer',
    linkedLabel: 'Read Architecture Notes',
    explodeTarget: 0.85,
  },
  {
    id: 'bga',
    code: '04',
    name: 'BGA',
    role: 'Gold Pin Substrate',
    summary:
      'High-density organic interposer substrate carrying a 14×14 instanced gold BGA solder-ball array (196 modeled contacts) designed for mechanical stability and balanced current delivery.',
    specs: [
      { label: 'Contact Array', value: '14 × 14 (196 Gold Balls)' },
      { label: 'Dielectric', value: 'Low-Dk ABF Substrate' },
      { label: 'Trace Routing', value: 'Radial Star Fan-Out' },
      { label: 'Package Size', value: '42 × 42 mm Concept' },
    ],
    linkedRoute: '/lab',
    linkedLabel: 'Explore AI Lab',
    explodeTarget: 0.9,
  },
];

export interface GuidedTourStep {
  id: string;
  code: string;
  title: string;
  summary: string;
  sectionId: string;
  route: string;
  xray: boolean;
  chipExplode: number | null;
  chipLayer: ChipLayerId | null;
}

export const GUIDED_TOUR_STEPS: GuidedTourStep[] = [
  {
    id: 'tour-chip',
    code: '01 / 05',
    title: 'N1 Core — Exploded Silicon',
    summary:
      'The hero houses a live Three.js exploded processor with 4 interactive layers. Click any layer badge to inspect its specs or drag directly to orbit.',
    sectionId: 'hero-core',
    route: '/',
    xray: false,
    chipExplode: 0.92,
    chipLayer: 'die',
  },
  {
    id: 'tour-xray',
    code: '02 / 05',
    title: 'X-Ray Blueprint Mode',
    summary:
      'Press X anytime (or toggle in the navbar) to convert the entire platform into an engineering CAD blueprint with live 3D wireframe geometry.',
    sectionId: 'hero-core',
    route: '/',
    xray: true,
    chipExplode: 1,
    chipLayer: 'bus',
  },
  {
    id: 'tour-topology',
    code: '03 / 05',
    title: 'Platform Bus Topology',
    summary:
      'Every NEXORA module — AI Lab, Silicon Universe, HELIX Bio-AI, AETHER-X, Tools, and Research — interlocks cleanly through this central bus schematic.',
    sectionId: 'platform-topology',
    route: '/',
    xray: false,
    chipExplode: null,
    chipLayer: null,
  },
  {
    id: 'tour-constellation',
    code: '04 / 05',
    title: '3D Knowledge Constellation',
    summary:
      'Click any orbiting node to illuminate connected projects, physics solvers, and engineering domains with live AXIOM context sync.',
    sectionId: 'knowledge-constellation',
    route: '/',
    xray: false,
    chipExplode: null,
    chipLayer: null,
  },
  {
    id: 'tour-projects',
    code: '05 / 05',
    title: 'Live Builds & Index',
    summary:
      'Only real, interactive builds live on the home stage. Ask AXIOM to compare projects or inspect whichever module or chip layer you select.',
    sectionId: 'featured-builds',
    route: '/',
    xray: false,
    chipExplode: null,
    chipLayer: null,
  },
];

export const BUILD_HASH = 'NX-5.0';
