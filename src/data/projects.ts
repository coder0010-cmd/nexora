import type { LabProject } from '../types/content';
import { MEDIA_ASSETS } from './media';

export const LAB_PROJECTS: LabProject[] = [
  {
    id: 'proj-kestrel-edge',
    slug: 'kestrel-edge-inference-module',
    code: 'NEX-LAB-01',
    name: 'Kestrel Edge Node',
    italicAccent: 'Deterministic Silicon',
    subtitle: 'Ultra-low-wattage quantized inference enclosure & thermal layout study',
    summary:
      'An experimental edge-compute hardware and scheduler prototype designed to run compact state-space and quantized transformer workloads silently within a 14W thermal envelope.',
    description:
      'Kestrel Edge Node investigates how localized intelligence behaves when freed from round-trip cloud latency. Combining a compact anodized chassis concept with memory-pinned quantization schedules, the project models predictable frame-by-frame inference budgets for acoustic, vision, and local automation pipelines.',
    category: 'Silicon & Hardware',
    status: 'Active Prototype',
    year: '2026',
    featured: true,
    heroFlagship: true,
    media: MEDIA_ASSETS.edgeModule,
    gallery: [MEDIA_ASSETS.edgeModule, MEDIA_ASSETS.heroChip, MEDIA_ASSETS.dieArchitecture],
    technologies: ['INT4 / FP8 Quantization', 'Custom Thermal Enclosure', 'Deterministic Scheduler', 'PCIe Gen5 Interconnect'],
    features: [
      'Zero-fan passive copper micro-fin dissipation architecture',
      'Pinned SRAM weight residency for sub-12ms token generation bursts',
      'Modular daughterboard slot concept for swapping neural accelerators',
      'Clean hardware telemetry bridge designed for browser inspection',
    ],
    specifications: [
      { label: 'Thermal Envelope', value: '14W Passive Target' },
      { label: 'Memory Topology', value: 'Unified LPDDR5X + On-Die SRAM' },
      { label: 'Precision Profile', value: 'Mixed INT4 / FP8' },
      { label: 'Interface Stage', value: 'Architecture & Frontend Spec' },
    ],
    architectureNotes:
      'Designed around strict locality: rather than scaling raw FLOPS, Kestrel prioritizes bandwidth per watt across short interconnect traces between local DRAM and compute tiles.',
    placeholderNotice:
      'Representative hardware concept & specification placeholder — final project media and benchmark logs can be dropped directly into src/data/projects.ts.',
  },
  {
    id: 'proj-helio-photonic',
    slug: 'helios-photonic-matrix-bridge',
    code: 'NEX-LAB-02',
    name: 'Helios Optical Matrix',
    italicAccent: 'Light-Speed Multiply',
    subtitle: 'Coherent silicon-photonic matrix-vector propagation simulator',
    summary:
      'A conceptual visualization and architecture workbench exploring wavelength-division multiplexing for analog optical neural inference.',
    description:
      'As copper interconnects hit thermal and capacitive walls, light emerges as an alternative medium for dense linear algebra. Helios models Mach-Zehnder interferometer meshes and optical phase-shifter routing to examine how multi-wavelength laser channels execute matrix multiplications concurrently.',
    category: 'Photonic Computing',
    status: 'Experimental',
    year: '2026',
    featured: true,
    media: MEDIA_ASSETS.photonicStream,
    gallery: [MEDIA_ASSETS.photonicStream, MEDIA_ASSETS.tensorOptics, MEDIA_ASSETS.waferHorizon],
    technologies: ['Silicon Photonics', 'WDM Channels', 'MZI Mesh Modeling', 'Phase Calibration UI'],
    features: [
      'Multi-wavelength optical carrier channel allocation blueprint',
      'Phase-drift calibration window modeling for thermal stability',
      'Hybrid photonic-electronic DAC/ADC boundary analysis',
    ],
    specifications: [
      { label: 'Carrier Domain', value: 'C-Band Optical Waveguide' },
      { label: 'Architecture', value: '4×4 MZI Interferometer Lattice' },
      { label: 'Control Plane', value: 'Electronic DAC Feedback' },
      { label: 'Development Stage', value: 'Simulation Concept' },
    ],
    architectureNotes:
      'Focuses on minimizing optoelectronic conversion overhead by keeping intermediate tensor activations inside coherent waveguide paths across consecutive layer tiles.',
    placeholderNotice:
      'Frontend conceptual project card — ready to link live WebGL/WebGPU simulation traces or external photonic telemetry.',
  },
  {
    id: 'proj-veritas-wafer',
    slug: 'obsidian-chiplet-interposer',
    code: 'NEX-LAB-03',
    name: 'Obsidian Chiplet Mesh',
    italicAccent: 'Tiled Compute',
    subtitle: '2.5D silicon interposer floorplanning & die-to-die routing study',
    summary:
      'An architectural exploration of modular multi-chiplet packaging that separates dense SRAM caches, tensor compute dies, and high-speed optical I/O.',
    description:
      'Monolithic reticles have reached yield and cost ceilings. Obsidian Chiplet Mesh maps out a balanced tile grammar where specialized compute, high-bandwidth memory, and coherent die-to-die fabrics snap onto a common passive silicon interposer.',
    category: 'Silicon & Hardware',
    status: 'Architecture Spec',
    year: '2026',
    featured: true,
    media: MEDIA_ASSETS.dieArchitecture,
    gallery: [MEDIA_ASSETS.dieArchitecture, MEDIA_ASSETS.waferHorizon, MEDIA_ASSETS.heroChip],
    technologies: ['UCIe Die-to-Die', '2.5D Interposer', 'SRAM Tile Fabric', 'Thermal Gradient Mapping'],
    features: [
      'Symmetric 4-quadrant compute tile and cache ring layout',
      'Short-reach high-density vertical signaling pads',
      'Thermal hotspot isolation between high-power logic and memory banks',
    ],
    specifications: [
      { label: 'Fabric Protocol', value: 'UCIe-Inspired Die Link' },
      { label: 'Tile Granularity', value: '12 Compute + 4 I/O Chiplets' },
      { label: 'Substrate', value: 'Passive Silicon Interposer' },
      { label: 'Status', value: 'Specification Blueprint' },
    ],
    architectureNotes:
      'Separating high-defect analog I/O from dense logic lithography reduces theoretical wafer waste while enabling scalable core configurations.',
    placeholderNotice:
      'Placeholder specification dossier prepared for custom die diagrams and interactive floorplan datasets.',
  },
  {
    id: 'proj-tactile-kinematic',
    slug: 'aegis-micro-actuator-loop',
    code: 'NEX-LAB-04',
    name: 'Aegis Optical Actuator',
    italicAccent: 'Embodied Precision',
    subtitle: 'Closed-loop optical encoder control architecture for compact robotics',
    summary:
      'Integrating zero-backlash carbon-ceramic mechanical joints with optical phase encoders and sub-millisecond torque reflex policies.',
    description:
      'Modern embodied intelligence bottlenecks often live in mechanical latency and noisy proprioception rather than high-level reasoning models. Aegis prototypes an actuator telemetry architecture pairing optical ring encoders with deterministic local PD control loops supervised by lightweight vision-language planners.',
    category: 'Autonomous Systems',
    status: 'Experimental',
    year: '2026',
    featured: true,
    media: MEDIA_ASSETS.actuatorCore,
    gallery: [MEDIA_ASSETS.actuatorCore, MEDIA_ASSETS.labBench],
    technologies: ['Optical Encoders', 'Reflex Control Loops', 'CAN-FD Telemetry', 'Embodied Policies'],
    features: [
      'Dual-frequency control split: 2kHz local reflex + 20Hz semantic planner',
      'Optical ring angle feedback immune to electromagnetic coil noise',
      'Hardware-enforced torque ceiling guards independent of AI weights',
    ],
    specifications: [
      { label: 'Inner Loop Rate', value: '2,000 Hz Deterministic' },
      { label: 'Sensing Medium', value: 'Dual-Track Optical Ring' },
      { label: 'Housing Concept', value: 'Carbon-Ceramic & Brass' },
      { label: 'Project State', value: 'Mechatronic Study' },
    ],
    architectureNotes:
      'Decouples safety-critical physical reflexes from stochastic model outputs by anchoring compliance limits in deterministic firmware.',
    placeholderNotice:
      'Placeholder robotics prototype entry — replace with live CAD renders, hardware logs, or field clips later.',
  },
  {
    id: 'proj-strata-scheduler',
    slug: 'strata-speculative-runtime',
    code: 'NEX-LAB-05',
    name: 'Strata Speculative Runtime',
    italicAccent: 'Draft & Verify',
    subtitle: 'Hierarchical token-tree verification engine for local inference pipelines',
    summary:
      'A runtime systems concept maximizing memory-bandwidth utilization on workstation silicon via dynamic speculative draft trees.',
    description:
      'Autoregressive decoding leaves modern compute units severely memory-bandwidth bound. Strata examines tree-structured speculative verification paired with adaptive KV-cache eviction so small draft models keep tensor pipes saturated without degrading deterministic output equivalence.',
    category: 'Inference Engines',
    status: 'Active Prototype',
    year: '2026',
    featured: false,
    media: MEDIA_ASSETS.waferHorizon,
    gallery: [MEDIA_ASSETS.waferHorizon, MEDIA_ASSETS.dieArchitecture],
    technologies: ['Speculative Decoding', 'Paged KV Cache', 'CUDA / Metal Kernels', 'Token Tree Verification'],
    features: [
      'Adaptive draft depth modulated by live entropy confidence',
      'Zero-copy KV-page compaction across long-context sessions',
      'Unified diagnostic trace model for hardware bottleneck profiling',
    ],
    specifications: [
      { label: 'Target Bottleneck', value: 'HBM / LPDDR Memory Bandwidth' },
      { label: 'Verification Guarantee', value: 'Exact Lossless Sampling' },
      { label: 'Draft Horizon', value: 'Adaptive 3–7 Tokens' },
      { label: 'Module State', value: 'Frontend Architecture Ready' },
    ],
    architectureNotes:
      'Built to inspect where arithmetic intensity transitions from memory-bound to compute-bound across batch sizes and sequence lengths.',
    placeholderNotice:
      'Ready to integrate live kernel trace JSON logs and interactive sequence visualizers.',
  },
  {
    id: 'proj-lumen-spatial',
    slug: 'lumen-bench-telemetry-console',
    code: 'NEX-LAB-06',
    name: 'Lumen Spatial Bench',
    italicAccent: 'Instrument Interface',
    subtitle: 'High-contrast instrumentation workspace for hardware-in-the-loop experiments',
    summary:
      'An editorial dark-surface spatial interface exploring how laboratory instruments, oscilloscope streams, and AI diagnostics share one calm visual grammar.',
    description:
      'Technical tools frequently suffer from cluttered visual fatigue. Lumen Spatial Bench reimagines laboratory telemetry around obsidian surfaces, typographic restraint, and calm emerald-gold status hierarchies designed for hours of deep engineering focus.',
    category: 'Spatial Interfaces',
    status: 'In Review',
    year: '2026',
    featured: false,
    media: MEDIA_ASSETS.labBench,
    gallery: [MEDIA_ASSETS.labBench, MEDIA_ASSETS.tensorOptics],
    technologies: ['Design Systems', 'Canvas Waveform Views', 'Keyboard-First Navigation', 'Low-Glare Contrast'],
    features: [
      'Calibrated dark-emerald luminance hierarchy for low-fatigue sessions',
      'Unified command palette for switching probes, runs, and annotations',
      'Clean component primitives engineered for real WebSocket streams',
    ],
    specifications: [
      { label: 'Color Calibration', value: 'Obsidian Forest Palette' },
      { label: 'Interaction Model', value: 'Command-Driven Keyboard UI' },
      { label: 'Integration Ready', value: 'WebSocket / Serial Bridge' },
      { label: 'Phase', value: 'Interface Architecture' },
    ],
    architectureNotes:
      'Demonstrates NEXORA’s overarching UI discipline: every control earns its space and leaves visual breathing room around critical signals.',
    placeholderNotice:
      'Interface architecture specimen — ready to bind to real hardware lab telemetry streams.',
  },
];
