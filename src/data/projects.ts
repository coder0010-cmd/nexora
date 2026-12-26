import type { LabProject } from '../types/content';
import { MEDIA_ASSETS } from './media';

/**
 * NEXORA Real Flagship Project Archive
 * ------------------------------------------------------------
 * Every entry maps directly to an actual built & deployed project
 * owned by Abhishek (with explicit collaborator idea credits where applicable).
 * Zero dummy/placeholder projects remain.
 */
export const LAB_PROJECTS: LabProject[] = [
  {
    id: 'proj-aether-x',
    slug: 'aether-x-modular-studio',
    code: 'REAL-01',
    name: 'AETHER-X',
    italicAccent: 'Modular Aerospace Studio',
    subtitle: 'Conceptual 3D aircraft configurator, Ashby material lab & pure-physics energy engine',
    summary:
      'Assemble conceptual aerospace configurations from 45 modules across 9 slots with real-time cost/mass calculations, a 12-material Ashby lab, and 24-hour solar-battery-thermal physics.',
    description:
      'AETHER-X is a standalone educational digital twin designed to study aerospace system tradeoffs purely from first principles—without build-ready dimensions, wiring schematics, or propulsion sizing. Every component swap updates the live Three.js CAD mesh, material expenditure, missing-data audit, readiness score, 24h Euler solar-battery SOC simulation, lumped thermal node equilibrium, and dimensionless parabolic drag polar (L/D vs C_L).',
    category: 'Aerospace & Physics',
    status: 'Active Prototype',
    year: '2026',
    featured: true,
    heroFlagship: true,
    credits: 'Created & Engineered by Abhishek',
    internalRoute: '/aether-x',
    liveUrl: 'https://coder0010-cmd.github.io/aether-x/',
    repoUrl: 'https://github.com/coder0010-cmd/aether-x',
    media: MEDIA_ASSETS.aetherXStudio,
    gallery: [MEDIA_ASSETS.aetherXStudio, MEDIA_ASSETS.labBench],
    technologies: ['Three.js CAD', 'TypeScript', 'Pure Physics Engine', 'Ashby Material Lab', 'AXIOM Co-Pilot'],
    features: [
      '45 conceptual modules across 9 slots with dynamic Three.js geometry swapping',
      'Exploded view, Isolate, X-Ray transparency, hide/show layers & direct-DOM 3D labels',
      '12-material database (Aluminium, Composites, Reinforced, Engineering & Recycled Polymers)',
      'Zero hardcoded totals — live preset comparison & localStorage snapshots',
    ],
    specifications: [
      { label: 'Catalog Scale', value: '45 Modules · 9 Slots' },
      { label: 'Material Science', value: '12 Materials · E/ρ vs σ/ρ' },
      { label: 'Physics Model', value: '24h Solar-SOC · Thermal · L/D' },
      { label: 'Creator', value: 'Abhishek' },
    ],
    architectureNotes:
      'Built strictly as an educational conceptual simulator separating typed datasets (materials, modules, presets) from pure calculation engines (designEngine & energyPhysicsEngine) so new modules require zero UI rewrites.',
    placeholderNotice: 'Live deployed project · Built & maintained by Abhishek.',
  },
  {
    id: 'proj-silicon-universe',
    slug: 'silicon-universe-gpu-lab',
    code: 'REAL-02',
    name: 'SILICON UNIVERSE',
    italicAccent: 'AD102 GPU Monograph',
    subtitle: '10 nested 3D scales from triple-slot cooler down to CMOS MOSFETs & silicon lattices',
    summary:
      'An interactive Ada Lovelace (AD102, sm_89) semiconductor digital twin with 20 explodable physical GPU parts, 11 physics domains, and 13 live simulators.',
    description:
      'Silicon Universe turns a modern GPU into an interactive research museum. Users inspect and explode the physical card assembly (fans, vapor chamber, heat pipes, GDDR6X ring, VRM, PCB planes), enter the AD102 die floorplan (12 GPCs, 72 TPCs, 144 SMs, 96 MB L2), and drill all the way down through CUDA cores, CMOS gates, dynamic V_GS MOSFET inversion channels, 6T SRAM / 1T1C DRAM bitcells, and diamond-cubic silicon lattices.',
    category: 'Silicon & Hardware',
    status: 'Active Prototype',
    year: '2026',
    featured: true,
    credits: 'Created & Engineered by Abhishek',
    internalRoute: '/silicon',
    liveUrl: 'https://coder0010-cmd.github.io/silicon-universe/',
    repoUrl: 'https://github.com/coder0010-cmd/silicon-universe',
    media: MEDIA_ASSETS.dieArchitecture,
    gallery: [MEDIA_ASSETS.dieArchitecture, MEDIA_ASSETS.heroChip, MEDIA_ASSETS.waferHorizon],
    technologies: ['Three.js WebGL', 'AD102 / sm_89', '13 Physics Simulators', 'Swiss Monograph UI', 'AXIOM Co-Pilot'],
    features: [
      '10 nested 3D drill-down scales from physical cooler down to atomic Si lattice',
      '20 independently selectable & explodable GPU assembly parts with cutaway/X-ray',
      '13 live simulators: MOSFET I_D–V_DS, CMOS VTC, Bandgap, PN junction, SRAM/DRAM, BVH & Tensor MMA',
      'Beginner & Engineering explanation modes grounded in official NVIDIA Ada documentation',
    ],
    specifications: [
      { label: 'Reference Die', value: 'AD102 (CC 8.9 / sm_89)' },
      { label: 'Transistor Ref.', value: '76.3B · 144 SMs · 96 MB L2' },
      { label: 'Interactive Labs', value: '15 Chapters · 13 Simulators' },
      { label: 'Creator', value: 'Abhishek' },
    ],
    architectureNotes:
      'Designed in an uncluttered Swiss Industrial Monograph aesthetic with portrait mobile camera auto-scaling, instanced CUDA cores, lazy-disposed WebGL scenes, and strict separation between verified specs and illustrative schematics.',
    placeholderNotice: 'Live deployed project · Built & maintained by Abhishek.',
  },
  {
    id: 'proj-helix',
    slug: 'helix-molecular-lab',
    code: 'REAL-03',
    name: 'HELIX',
    italicAccent: 'Molecular Intelligence Lab',
    subtitle: 'Lag-free 3D B-DNA double helix, replication, translation & mutation simulator',
    summary:
      'A scientifically grounded 3D DNA education lab featuring canonical B-DNA geometry, 64-codon translation, mutation analysis, and a 3-layer curriculum.',
    description:
      'HELIX explores molecular biology inside a calm emerald laboratory built to stay smooth even on 4 GB RAM laptops. It models canonical B-DNA geometry (~2.0 nm diameter, ~3.4 nm pitch, ~10.5 bp/turn, asymmetric Major/Minor grooves), Replication, Transcription & Splicing, live 64-codon Translation, Chromatin compaction, Epigenetics, and an interactive Mutation Simulator comparing Silent, Missense, Nonsense, and Frameshift sequences.',
    category: 'AI in Biology',
    status: 'Active Prototype',
    year: '2026',
    featured: true,
    credits: 'Built by Abhishek · Idea by Ved',
    internalRoute: '/bio-ai',
    liveUrl: 'https://coder0010-cmd.github.io/helix/',
    repoUrl: 'https://github.com/coder0010-cmd/helix',
    media: MEDIA_ASSETS.bioAiHelix,
    gallery: [MEDIA_ASSETS.bioAiHelix, MEDIA_ASSETS.tensorOptics],
    technologies: ['Three.js On-Demand', '64-Codon Engine', '3-Layer Curriculum', 'TypeScript', 'AXIOM Co-Pilot'],
    features: [
      'On-demand Three.js rendering loop that pauses automatically when idle (4 GB RAM friendly)',
      '13 selectable canonical DNA structures with H-bond bridges & groove markers',
      'Interactive Substitution & Indel Mutation Simulator with live amino acid translation',
      'Foundation / Advanced / Research explanations with verified literature references',
    ],
    specifications: [
      { label: 'B-DNA Geometry', value: '~2.0 nm Ø · ~3.4 nm Pitch' },
      { label: 'Modules', value: 'Modules 01–09 + Glossary' },
      { label: 'Collaboration', value: 'Abhishek (Build) · Ved (Idea)' },
      { label: 'Performance', value: '4 GB RAM Optimized' },
    ],
    architectureNotes:
      'Uses direct GPU-composited DOM label transforms, shared MeshLambertMaterial buckets, capped DPR, and full WebGL resource disposal so the lab integrates seamlessly inside NEXORA (/bio-ai) or runs standalone.',
    placeholderNotice: 'Live deployed project · Built by Abhishek · Idea by Ved.',
  },
  {
    id: 'proj-tokamak',
    slug: 'tokamak-fusion-reactor',
    code: 'REAL-04',
    name: 'Tokamak Reactor',
    italicAccent: 'ITER-Grade 3D Fusion',
    subtitle: 'Interactive 9-subsystem D–T nuclear fusion reactor with helical plasma & coils',
    summary:
      'A WebGL / Three.js scientific cutaway of an ITER-class D–T Tokamak featuring 18 Princeton D-shaped TF coils, 6 PF coils, divertor cassettes & neutral beam injection.',
    description:
      'Built for smooth desktop and mobile exploration, the Tokamak Fusion Reactor lets users peel back 9 concentric subsystems from the outer frosted-glass Cryostat down to the Central Solenoid and D-shaped deuterium-tritium plasma core. Features toggleable toroidal (B_T), poloidal (B_P), and helical net (B_net) magnetic field lines, 14.1 MeV escaping neutron bursts, and live-rotating Vacuum Vessel cutaway caps.',
    category: 'Fusion & Energy',
    status: 'Active Prototype',
    year: '2026',
    featured: true,
    credits: 'Concept & Idea: Harsh · Built by Abhishek',
    liveUrl: 'https://coder0010-cmd.github.io/tokamak-fusion-reactor/',
    repoUrl: 'https://github.com/coder0010-cmd/tokamak-fusion-reactor',
    media: MEDIA_ASSETS.tokamakReactor,
    gallery: [MEDIA_ASSETS.tokamakReactor, MEDIA_ASSETS.quantumResonator],
    technologies: ['Three.js WebGL', 'Helical Field Curves', 'Cutaway Shaders', 'Mobile Touch', 'AXIOM Co-Pilot'],
    features: [
      'Central Solenoid (6 Cu superconducting modules) & 18 Princeton D-shaped TF coils',
      '6 staggered PF coils, Neutral Beam Injector (Port #15 at 310°) & frosted Cryostat',
      '360° single-null D-shaped plasma core with X-point & 54 tungsten Divertor cassettes',
      'First Wall & Lithium-6 Tritium Breeding Blanket (⁶Li + ¹n → ⁴He + ³H)',
    ],
    specifications: [
      { label: 'Subsystems', value: '9 Concentric Reactor Layers' },
      { label: 'TF / PF Coils', value: '18 D-Coils · 6 Outer Rings' },
      { label: 'Divertor', value: '54 Tungsten W-Cassettes' },
      { label: 'Collaboration', value: 'Harsh (Idea) · Abhishek (Build)' },
    ],
    architectureNotes:
      'Engineered with lightweight procedural Three.js geometry and responsive touch camera framing so complex cutaway end-caps and glowing plasma trajectories run smoothly on mobile phones.',
    placeholderNotice: 'Live deployed project · Concept by Harsh · Built by Abhishek.',
  },
  {
    id: 'proj-cosmos',
    slug: 'cosmos-universe-simulator',
    code: 'REAL-05',
    name: 'PROJECT COSMOS',
    italicAccent: '3D N-Body Universe',
    subtitle: 'Double-precision (Float64) Newtonian & black hole astrophysics simulator PWA',
    summary:
      'Simulate our Solar System, Binary Stars, Three-Body Figure-8 choreography, Planetary Collisions, and a 4.3M M☉ Sgr A* Black Hole with real-time lensing shaders.',
    description:
      'PROJECT COSMOS runs a custom Float64 heliocentric physics engine directly inside the browser with zero external backend APIs. Switch live between Velocity Verlet, Leapfrog DKD, and RK4 integrators, inspect osculating Keplerian elements (a, e, i, T, Hill sphere), scrub snapshot history backward, or spawn custom planets inside an installable offline-capable mobile PWA.',
    category: 'Astrophysics & Sim',
    status: 'Active Prototype',
    year: '2026',
    featured: false,
    credits: 'Created & Engineered by Abhishek',
    liveUrl: 'https://coder0010-cmd.github.io/cosmos/',
    repoUrl: 'https://github.com/coder0010-cmd/cosmos',
    media: MEDIA_ASSETS.cosmosUniverse,
    gallery: [MEDIA_ASSETS.cosmosUniverse, MEDIA_ASSETS.photonicStream],
    technologies: ['Float64 Physics', 'Three.js + GLSL', 'Verlet / Leapfrog / RK4', 'Offline PWA', 'AXIOM Co-Pilot'],
    features: [
      '8 prebuilt scenarios: Solar System, Binary Stars, Figure-8 Three-Body, TRAPPIST-1 & SMBH',
      'Custom GLSL shaders for Doppler-beamed accretion disk, Einstein lensing halo & potential well',
      'Live collision modes (Inelastic Merge, Elastic Bounce) & energy/momentum diagnostics',
      'Installable mobile PWA with localStorage/IndexedDB persistence & JSON import/export',
    ],
    specifications: [
      { label: 'Precision', value: 'Float64 AU · M☉ · Julian Days' },
      { label: 'Integrators', value: 'Verlet · Leapfrog DKD · RK4' },
      { label: 'Scenarios', value: '8 Prebuilt + Open Sandbox' },
      { label: 'Creator', value: 'Abhishek' },
    ],
    architectureNotes:
      'Zero CDN or runtime API dependencies beyond Three.js, using procedural Canvas PBR planet textures and adaptive Low/Balanced/High quality presets that auto-tune for mobile viewports.',
    placeholderNotice: 'Live deployed PWA · Built & maintained by Abhishek.',
  },
  {
    id: 'proj-scar-axiom',
    slug: 'scar-terminal-axiom-ai',
    code: 'REAL-06',
    name: 'SCAR Terminal × AXIOM',
    italicAccent: 'Unified AI Co-Pilot',
    subtitle: 'Secure Cloudflare-proxied multi-project AI brain shared across every live lab',
    summary:
      'A zero-key-leak AI intelligence layer embedded across NEXORA, AETHER-X, SILICON UNIVERSE, HELIX, Tokamak & COSMOS—context-aware of every project’s internals.',
    description:
      'AXIOM connects the public web labs directly to Abhishek’s SCAR Terminal intelligence architecture through a hardened Cloudflare Worker proxy. API keys live strictly inside Cloudflare Secrets—never inside browser bundles or GitHub. Each embedded AXIOM widget injects its host project’s exact technical dossier, equations, controls, and credits so visitors can ask anything they do not understand and get instant answers online or offline.',
    category: 'Local AI & Systems',
    status: 'Active Prototype',
    year: '2026',
    featured: false,
    credits: 'Created & Engineered by Abhishek',
    internalRoute: '/tools',
    liveUrl: 'https://coder0010-cmd.github.io/nexora/',
    repoUrl: 'https://github.com/coder0010-cmd/nexora',
    media: MEDIA_ASSETS.heroChip,
    gallery: [MEDIA_ASSETS.heroChip, MEDIA_ASSETS.actuatorCore],
    technologies: ['Cloudflare Workers', 'Context Injection', 'CORS + Rate Limit', 'Zero-Key Client', 'Offline Fallback'],
    features: [
      'API credentials locked exclusively in Cloudflare Secrets with origin allowlisting',
      'Project-specific knowledge packs across 6 web platforms (formulas, controls, FAQs)',
      'Fast ~1.2s response path with 9s/10s timeout guards & smart local fallback',
      'Consistent calm SCAR Terminal identity across desktop and mobile viewports',
    ],
    specifications: [
      { label: 'Security Layer', value: 'Cloudflare Worker + CORS + Rate Cap' },
      { label: 'Connected Labs', value: 'NEXORA + 5 Standalone 3D Sites' },
      { label: 'Key Exposure', value: 'Zero Client / Zero Repo Secrets' },
      { label: 'Creator', value: 'Abhishek' },
    ],
    architectureNotes:
      'Every standalone lab sends a compact, trusted project dossier inside `projectContext` (bounded to <4.5 KB) with prompt-injection delimiters, paired with a deterministic local responder so users always get help.',
    placeholderNotice: 'Live across NEXORA & connected standalone labs · Created by Abhishek.',
  },
];
