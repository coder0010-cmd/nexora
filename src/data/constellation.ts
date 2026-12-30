export type ConstellationGroup = 'project' | 'tech' | 'domain';

export interface ConstellationNode {
  id: string;
  label: string;
  code: string;
  group: ConstellationGroup;
  position: [number, number, number];
  summary: string;
  specs: Array<{ label: string; value: string }>;
  route?: string;
  externalUrl?: string;
  connections: string[];
}

export const CONSTELLATION_NODES: ConstellationNode[] = [
  {
    id: 'nexora-core',
    label: 'NEXORA Core N1',
    code: 'HUB-00',
    group: 'domain',
    position: [0, 0.15, 0],
    summary:
      'Central engineering platform uniting live WebGL digital twins, modular AI workbenches, and the context-aware AXIOM inspector.',
    specs: [
      { label: 'Role', value: 'Central Platform Hub' },
      { label: 'Render', value: 'Three.js + X-Ray CAD' },
    ],
    route: '/',
    connections: ['aether-x', 'aerion', 'silicon-universe', 'helix', 'tokamak', 'cosmos', 'atlas', 'quantum', 'alchemy', 'vitalis', 'webgl-glsl'],
  },
  {
    id: 'atlas',
    label: 'PROJECT A.T.L.A.S.',
    code: 'LAB-06',
    group: 'project',
    position: [-1.45, 1.55, 1.85],
    summary:
      'Interactive 3D human anatomy platform on 2,094+ real Z-Anatomy GLB meshes with cross-sections, X-Ray, Microscopic Explorer & AXIOM.',
    specs: [
      { label: 'Meshes', value: '2,094+ Segmented GLB' },
      { label: 'AI Guide', value: 'AXIOM Integrated' },
    ],
    externalUrl: 'https://coder0010-cmd.github.io/atlas/',
    connections: ['nexora-core', 'webgl-glsl', 'vitalis'],
  },
  {
    id: 'quantum',
    label: 'PROJECT QUANTUM',
    code: 'LAB-07',
    group: 'project',
    position: [1.55, 1.65, -1.65],
    summary:
      'Real TypeScript state-vector quantum simulator, 3D QPU stack, Circuit Studio, Bloch sphere, Kraus noise lab & QEC explorer.',
    specs: [
      { label: 'Proofs', value: '10/10 Verified Math' },
      { label: 'AI Guide', value: 'AXIOM Integrated' },
    ],
    externalUrl: 'https://coder0010-cmd.github.io/quantum/',
    connections: ['nexora-core', 'physics-sim', 'webgl-glsl'],
  },
  {
    id: 'alchemy',
    label: 'PROJECT ALCHEMY',
    code: 'LAB-08',
    group: 'project',
    position: [-1.65, -0.35, 2.35],
    summary:
      'JEE Main & Advanced 3D chemistry lab: organic reaction mechanisms, exact 1s→4f hydrogenic orbitals, 118-element table & salt lab.',
    specs: [
      { label: 'Elements', value: '118 IUPAC Verified' },
      { label: 'AI Guide', value: 'AXIOM Integrated' },
    ],
    externalUrl: 'https://coder0010-cmd.github.io/alchemy/',
    connections: ['nexora-core', 'physics-sim', 'webgl-glsl'],
  },
  {
    id: 'vitalis',
    label: 'PROJECT VITALIS',
    code: 'LAB-09',
    group: 'project',
    position: [1.65, -0.45, 2.25],
    summary:
      'Cardio & Neuro 3D atlas: 676 cardiovascular meshes with Pulmonary/Systemic blood flow + 306 brain, deep nuclei & Circle of Willis meshes.',
    specs: [
      { label: 'Assets', value: '676 Cardio · 306 Neuro' },
      { label: 'AI Guide', value: 'AXIOM Integrated' },
    ],
    externalUrl: 'https://coder0010-cmd.github.io/vitalis/',
    connections: ['nexora-core', 'atlas', 'molecular-ai', 'webgl-glsl'],
  },
  {
    id: 'aerion',
    label: 'PROJECT AERION',
    code: 'LAB-10',
    group: 'project',
    position: [-1.45, 1.55, -0.85],
    summary:
      'Interactive 3D high-bypass two-spool turbofan laboratory with cutaway/slicer, airflow, Brayton diagrams, and live AXIOM part sync.',
    specs: [
      { label: 'Anatomy', value: '37 Parts · 10 Systems' },
      { label: 'AI Sync', value: 'Built-in + NEXORA AXIOM' },
    ],
    route: '/aerion',
    externalUrl: 'https://coder0010-cmd.github.io/aerion/',
    connections: ['nexora-core', 'aether-x', 'webgl-glsl', 'physics-sim'],
  },
  {
    id: 'aether-x',
    label: 'AETHER-X',
    code: 'LAB-01',
    group: 'project',
    position: [-2.6, 0.95, 0.9],
    summary:
      'Modular 3D conceptual aerospace digital twin with 45 swappable parts, 12-material Ashby lab, and 24h Euler solar-battery physics.',
    specs: [
      { label: 'Parts Catalog', value: '45 Modules / 9 Slots' },
      { label: 'Physics', value: '24h Solar + L/D Polar' },
    ],
    route: '/aether-x',
    externalUrl: 'https://coder0010-cmd.github.io/aether-x/',
    connections: ['nexora-core', 'ashby-materials', 'webgl-glsl', 'physics-sim'],
  },
  {
    id: 'silicon-universe',
    label: 'Silicon Universe',
    code: 'LAB-02',
    group: 'project',
    position: [2.55, 0.75, 1.05],
    summary:
      'Interactive Ada Lovelace (AD102) 3D GPU architecture lab spanning 10 nested scales from card down to silicon crystal lattice.',
    specs: [
      { label: 'Reference', value: 'AD102 / sm_89' },
      { label: 'Simulators', value: '13 Live Physics Labs' },
    ],
    route: '/silicon',
    externalUrl: 'https://coder0010-cmd.github.io/silicon-universe/',
    connections: ['nexora-core', 'chiplets-3nm', 'webgl-glsl', 'physics-sim'],
  },
  {
    id: 'helix',
    label: 'HELIX Bio-AI',
    code: 'LAB-03',
    group: 'project',
    position: [0.35, -1.65, 2.15],
    summary:
      'Interactive 3D B-DNA molecular intelligence workbench with 64-codon translation, replication, splicing, and mutation simulator (Idea: Ved).',
    specs: [
      { label: 'Structure', value: 'B-DNA · 10.5 bp/turn' },
      { label: 'Tools', value: 'Mutation + Codon Lab' },
    ],
    route: '/bio-ai',
    externalUrl: 'https://coder0010-cmd.github.io/helix/',
    connections: ['nexora-core', 'molecular-ai', 'webgl-glsl'],
  },
  {
    id: 'tokamak',
    label: 'Tokamak Reactor',
    code: 'LAB-04',
    group: 'project',
    position: [-2.15, -1.25, -1.45],
    summary:
      'ITER-grade 3D D–T nuclear fusion reactor model featuring superconducting CS/TF/PF coils, cutaway vessel, and helical plasma lines (Concept: Harsh).',
    specs: [
      { label: 'Coils', value: '18 TF · 6 PF · 6 CS' },
      { label: 'Plasma', value: 'Helical B-Field Lines' },
    ],
    externalUrl: 'https://coder0010-cmd.github.io/tokamak-fusion-reactor/',
    connections: ['nexora-core', 'physics-sim', 'webgl-glsl'],
  },
  {
    id: 'cosmos',
    label: 'PROJECT COSMOS',
    code: 'LAB-05',
    group: 'project',
    position: [2.25, -1.35, -1.35],
    summary:
      'Browser-based 3D N-body universe simulator powered by a double-precision Float64 Newtonian engine with Velocity Verlet & RK4 integrators.',
    specs: [
      { label: 'Precision', value: 'Float64 Custom Engine' },
      { label: 'Scenarios', value: '8 Orbital Systems' },
    ],
    externalUrl: 'https://coder0010-cmd.github.io/cosmos/',
    connections: ['nexora-core', 'physics-sim', 'webgl-glsl'],
  },
  {
    id: 'webgl-glsl',
    label: 'Three.js & GLSL',
    code: 'TECH-01',
    group: 'tech',
    position: [0.1, 1.95, 0.2],
    summary:
      'Hardware-accelerated WebGL scene architecture, instanced geometry, custom shader materials, and adaptive DPR rendering across desktop and mobile.',
    specs: [
      { label: 'Pipeline', value: 'WebGL2 + ACES Filmic' },
      { label: 'Targets', value: 'Desktop + Touch Mobile' },
    ],
    route: '/explorer',
    connections: ['nexora-core', 'aether-x', 'silicon-universe', 'helix', 'tokamak', 'cosmos'],
  },
  {
    id: 'chiplets-3nm',
    label: '3nm Chiplets',
    code: 'DOM-01',
    group: 'domain',
    position: [3.6, 0.15, -0.3],
    summary:
      'Multi-die packaging, HBM3E interposers, neural fabric crossbars, and thermal spread mechanics explored across NEXORA Core and Silicon Universe.',
    specs: [
      { label: 'Focus', value: 'HBM3E + Coherent Bus' },
      { label: 'Module', value: 'Silicon Lab' },
    ],
    route: '/silicon',
    connections: ['silicon-universe', 'nexora-core'],
  },
  {
    id: 'ashby-materials',
    label: 'Ashby Materials',
    code: 'DOM-02',
    group: 'domain',
    position: [-3.65, 0.25, -0.15],
    summary:
      'Specific stiffness (E/ρ) vs strength (σ/ρ) engineering selection database paired with thermal and mass-budget calculations.',
    specs: [
      { label: 'Database', value: '12 Aerospace Alloys' },
      { label: 'Module', value: 'AETHER-X Studio' },
    ],
    route: '/aether-x',
    connections: ['aether-x', 'physics-sim'],
  },
  {
    id: 'physics-sim',
    label: 'Pure-Physics Sim',
    code: 'TECH-02',
    group: 'tech',
    position: [-0.25, -0.35, -2.5],
    summary:
      'Zero-hardcoded client-side numerical solvers: Euler thermal/battery loops, drag polars, RK4 orbital integration, and magnetic field tracing.',
    specs: [
      { label: 'Solvers', value: 'RK4 · Verlet · Euler' },
      { label: 'Runtime', value: '100% Client-Side' },
    ],
    route: '/tools',
    connections: ['aether-x', 'silicon-universe', 'tokamak', 'cosmos', 'ashby-materials'],
  },
  {
    id: 'molecular-ai',
    label: 'Molecular AI',
    code: 'DOM-03',
    group: 'domain',
    position: [1.95, -2.1, 1.35],
    summary:
      'Computational biology curriculum connecting base-pair geometry, codon translation, epigenetic regulation, and verified research notes.',
    specs: [
      { label: 'Curriculum', value: 'Foundation → Research' },
      { label: 'Module', value: 'HELIX Bio-AI' },
    ],
    route: '/bio-ai',
    connections: ['helix', 'nexora-core'],
  },
];
