import type { ResearchEntry } from '../types/content';
import { MEDIA_ASSETS } from './media';

export const RESEARCH_ENTRIES: ResearchEntry[] = [
  {
    id: 'res-01',
    slug: 'sram-residency-thresholds-small-models',
    referenceCode: 'NX-RES-2601',
    title: 'SRAM Residency Thresholds for Sub-10B Quantized Transformer Inference',
    abstract:
      'A technical note examining how tile-level SRAM capacity alters arithmetic intensity when serving INT4 quantized weights alongside FP8 KV caches at batch size one.',
    type: 'Technical Note',
    category: 'Semiconductor Physics',
    updatedAt: 'December 2026',
    status: 'Active Prototype',
    featured: true,
    coverImage: MEDIA_ASSETS.waferHorizon,
    keyQuestions: [
      'At what on-die SRAM threshold does batch-1 autoregressive decode transition out of external DRAM pin saturation?',
      'How should attention state caching partition between shared L2 fabric and local core scratchpads?',
    ],
    methodology: [
      'Analytical roofline sweeps parameterized by memory bus width, wire energy per bit, and die interposer hop count.',
      'Layer-wise activation lifetime profiling across 4K to 64K token windows.',
    ],
    observations: [
      {
        parameter: 'Weight Residency',
        observation: 'Pinning hot attention projections in on-die SRAM sharply trims off-chip energy fluctuations.',
      },
      {
        parameter: 'KV Quantization',
        observation: 'Moving KV history from FP16 to calibrated FP8 extends effective local window headroom before bus saturation.',
      },
      {
        parameter: 'Compiler Tiling',
        observation: 'Static tile schedules degrade gracefully when cache lines remain aligned with head dimensions.',
      },
    ],
    openQuestions: [
      'Can dynamic sparsity masks pack irregular active neurons without inflating control-logic area?',
    ],
  },
  {
    id: 'res-02',
    slug: 'optical-mzi-phase-drift-compensation',
    referenceCode: 'NX-RES-2602',
    title: 'Thermal Phase-Drift Compensation Strategies in Silicon Photonic Meshes',
    abstract:
      'Experimental study mapping closed-loop phase correction intervals for Mach-Zehnder optical matrix tiles subjected to adjacent digital compute heat.',
    type: 'Lab Experiment',
    category: 'Photonic Interconnects',
    updatedAt: 'December 2026',
    status: 'Experimental',
    featured: true,
    coverImage: MEDIA_ASSETS.tensorOptics,
    keyQuestions: [
      'How frequently must thermal phase-shifters recalibrate when colocated near high-density CMOS drivers?',
    ],
    methodology: [
      'Simulated optical lattice perturbation model tracking refractive index sensitivity over localized thermal gradients.',
      'Interleaved calibration pilot tones evaluated against inference interruption overhead.',
    ],
    observations: [
      {
        parameter: 'Thermal Cross-Talk',
        observation: 'Physical trench isolation reduces phase drift slope substantially compared with dense waveguide packing.',
      },
      {
        parameter: 'Calibration Cadence',
        observation: 'Periodic micro-pilot recalibration maintains optical matrix fidelity without halting macro batch pipelines.',
      },
    ],
    openQuestions: [
      'What minimal DAC bit-depth achieves acceptable matrix-multiply precision across stacked photonic layers?',
    ],
  },
  {
    id: 'res-03',
    slug: 'constrained-grammar-speculative-verification',
    referenceCode: 'NX-RES-2603',
    title: 'Grammar-Constrained Tree Verification for Structured AI Outputs',
    abstract:
      'Investigating how finite-state schema masks integrate directly into speculative draft-tree pruning without adding host-to-device synchronization stalls.',
    type: 'Research Paper',
    category: 'Model Architectures',
    updatedAt: 'November 2026',
    status: 'In Review',
    featured: true,
    coverImage: MEDIA_ASSETS.photonicStream,
    keyQuestions: [
      'Can deterministic JSON schema state machines prune invalid speculative branches prior to target-model verification?',
    ],
    methodology: [
      'Bitmask transition table precomputation mapped over token vocabularies.',
      'Simulated speculative acceptance trace comparing unconstrained vs grammar-pruned draft trees.',
    ],
    observations: [
      {
        parameter: 'Draft Tree Pruning',
        observation: 'Pre-filtering invalid structural tokens concentrates verification compute exclusively on semantically valid branches.',
      },
      {
        parameter: 'Host Overhead',
        observation: 'Asynchronous bitmask generation avoids stalling device kernel dispatch loops.',
      },
    ],
    openQuestions: [
      'How do deeply nested union schemas impact incremental DFA transition cache memory?',
    ],
  },
  {
    id: 'res-04',
    slug: 'calm-instrumentation-contrast-ergonomics',
    referenceCode: 'NX-RES-2604',
    title: 'Low-Glare Obsidian Contrast Hierarchies for Engineering Workbenches',
    abstract:
      'A design systems note documenting luminance ratios, restrained metallic gold cues, and visual density rules for prolonged laboratory software interfaces.',
    type: 'Technical Note',
    category: 'Human-AI Interfaces',
    updatedAt: 'November 2026',
    status: 'Architecture Spec',
    featured: false,
    coverImage: MEDIA_ASSETS.labBench,
    keyQuestions: [
      'How can multi-surface dark interfaces preserve high readability without harsh pure-black / neon-white glare?',
    ],
    methodology: [
      'Perceptual contrast auditing across deep forest-emerald surfaces (#081A16 through #19382D) and warm alabaster ink (#F0F2E9).',
    ],
    observations: [
      {
        parameter: 'Chromatic Rest',
        observation: 'Deep forest undertones reduce halation artifacts compared with neutral #000000 backgrounds under dim studio lighting.',
      },
      {
        parameter: 'Accent Discipline',
        observation: 'Reserving champagne gold strictly for active boundaries preserves immediate focal orientation.',
      },
    ],
    openQuestions: [
      'How do high-density schematic diagrams scale gracefully across mobile and ultra-wide aspect ratios?',
    ],
  },
  {
    id: 'res-05',
    slug: 'compiler-layout-pass-for-ucie-tiles',
    referenceCode: 'NX-RES-2605',
    title: 'Interposer-Aware Tensor Placement Passes in Multi-Chiplet Compilers',
    abstract:
      'Exploring graph partitioning heuristics that minimize cross-die communication hops during tensor-parallel compilation.',
    type: 'Lab Experiment',
    category: 'Systems & Compilers',
    updatedAt: 'October 2026',
    status: 'Experimental',
    featured: false,
    coverImage: MEDIA_ASSETS.dieArchitecture,
    keyQuestions: [
      'How strongly does static graph placement impact communication stalls across 2.5D passive interposers?',
    ],
    methodology: [
      'Cost-annotated operator graph partitioning tested against synthetic 2D chiplet mesh latencies.',
    ],
    observations: [
      {
        parameter: 'Locality Clustering',
        observation: 'Grouping producer-consumer reduction operators onto adjacent chiplets cuts cross-edge traffic sharply.',
      },
      {
        parameter: 'Bridge Balance',
        observation: 'Routing high-fanout residuals evenly avoids saturating central interposer channels.',
      },
    ],
    openQuestions: [
      'Can compiler telemetry feed back directly into physical chiplet floorplan iterations?',
    ],
  },
];
