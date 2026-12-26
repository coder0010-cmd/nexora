import type { MediaAsset } from '../types/content';

const mediaUrl = (filename: string) =>
  `${import.meta.env.BASE_URL}images/${filename}`;

/**
 * Centralized NEXORA Media Registry
 * ------------------------------------------------------------
 * To swap placeholder artwork with final studio photography or
 * external CMS URLs later, update the `src` values here or drop
 * updated assets into `/public/images/` using the same filenames.
 */
export const MEDIA_ASSETS = {
  heroChip: {
    id: 'media-hero-chip',
    src: mediaUrl('hero-chip.jpg'),
    alt: 'Custom dark obsidian and brushed gold semiconductor AI processor with glowing emerald wafer traces',
    aspect: '16/9',
    focalPoint: 'center center',
    caption: 'NEXORA conceptual silicon die package with dual-layer optical bus routing.',
  },
  waferHorizon: {
    id: 'media-wafer-horizon',
    src: mediaUrl('wafer-horizon.jpg'),
    alt: 'Curved monocrystalline silicon wafer horizon etched with fine gold and emerald lithographic paths',
    aspect: '4/3',
    focalPoint: 'center 60%',
    caption: 'Lithographic topology curvature across an experimental wafer substrate.',
  },
  edgeModule: {
    id: 'media-edge-module',
    src: mediaUrl('edge-module.jpg'),
    alt: 'Anodized forest-green aluminum and smoked glass architectural cutaway of an edge compute module',
    aspect: '16/9',
    focalPoint: 'center center',
    caption: 'Thermal-mechanical cutaway prototype for deterministic low-wattage edge compute.',
  },
  photonicStream: {
    id: 'media-photonic-stream',
    src: mediaUrl('photonic-stream.jpg'),
    alt: 'Luminous emerald and champagne-gold optical computing wave filaments converging across obsidian space',
    aspect: '16/9',
    focalPoint: 'center center',
    caption: 'Coherent wavelength-division optical data synthesis visualization.',
  },
  quantumResonator: {
    id: 'media-quantum-resonator',
    src: mediaUrl('quantum-resonator.jpg'),
    alt: 'Gold cryogenic quantum resonator coils and dark emerald optical mirrors in a vacuum chamber',
    aspect: '16/9',
    focalPoint: 'center center',
    caption: 'Cryogenic microwave-to-optical transducer cavity architecture study.',
  },
  actuatorCore: {
    id: 'media-actuator-core',
    src: mediaUrl('actuator-core.jpg'),
    alt: 'Precision deep-green carbon ceramic robotic micro-actuator with concentric gold encoder rings',
    aspect: '16/9',
    focalPoint: 'center center',
    caption: 'High-torque optical feedback joint designed for compact laboratory robotics.',
  },
  dieArchitecture: {
    id: 'media-die-architecture',
    src: mediaUrl('die-architecture.jpg'),
    alt: 'Top-down multi-chiplet semiconductor die floorplan showing emerald SRAM blocks and gold interconnects',
    aspect: '16/9',
    focalPoint: 'center center',
    caption: 'Tile-level chiplet floorplan balancing SRAM locality with high-density interposers.',
  },
  tensorOptics: {
    id: 'media-tensor-optics',
    src: mediaUrl('tensor-optics.jpg'),
    alt: 'Dark emerald optical glass prisms mounted in brushed brass kinematic fixtures casting soft laser caustics',
    aspect: '16/9',
    focalPoint: 'center center',
    caption: 'Benchtop free-space diffraction prism assembly for analog matrix experiments.',
  },
  labBench: {
    id: 'media-lab-bench',
    src: mediaUrl('lab-bench.jpg'),
    alt: 'Minimalist independent hardware research studio bench with brass precision instruments and silicon wafer tray',
    aspect: '16/9',
    focalPoint: 'center center',
    caption: 'Independent workbench space dedicated to quiet iterative engineering.',
  },
  bioAiHelix: {
    id: 'media-bio-ai-helix',
    src: mediaUrl('bio-ai-helix.jpg'),
    alt: 'Translucent obsidian-glass and brushed champagne-gold DNA double helix with soft mint hydrogen bond bridges',
    aspect: '16/9',
    focalPoint: 'center center',
    caption: 'AI-assisted molecular biology and 3D structural DNA simulation integrated via HELIX.',
  },
  aetherXStudio: {
    id: 'media-aether-x-studio',
    src: mediaUrl('aether-x-studio.jpg'),
    alt: 'Sleek dark carbon-fiber solar-assisted conceptual aerospace shell over concentric obsidian turntable markings',
    aspect: '16/9',
    focalPoint: 'center center',
    caption: 'AETHER-X conceptual modular aerospace digital twin and physics studio.',
  },
} as const satisfies Record<string, MediaAsset>;
