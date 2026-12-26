import type { MediaAsset } from '../types/content';

const mediaUrl = (filename: string) =>
  `${import.meta.env.BASE_URL}images/${filename}`;

/**
 * Centralized NEXORA Media Registry (WebP Optimized — ~90% smaller)
 * ------------------------------------------------------------
 * All assets are compressed WebP images for instant mobile & desktop loading.
 */
export const MEDIA_ASSETS = {
  heroChip: {
    id: 'media-hero-chip',
    src: mediaUrl('hero-chip.webp'),
    alt: 'Custom dark obsidian and brushed gold semiconductor AI processor with glowing emerald wafer traces',
    aspect: '16/9',
    focalPoint: 'center center',
    caption: 'NEXORA conceptual silicon die package with dual-layer optical bus routing.',
  },
  waferHorizon: {
    id: 'media-wafer-horizon',
    src: mediaUrl('wafer-horizon.webp'),
    alt: 'Curved monocrystalline silicon wafer horizon etched with fine gold and emerald lithographic paths',
    aspect: '4/3',
    focalPoint: 'center 60%',
    caption: 'Lithographic topology curvature across an experimental wafer substrate.',
  },
  edgeModule: {
    id: 'media-edge-module',
    src: mediaUrl('edge-module.webp'),
    alt: 'Anodized forest-green aluminum and smoked glass architectural cutaway of an edge compute module',
    aspect: '16/9',
    focalPoint: 'center center',
    caption: 'Thermal-mechanical cutaway prototype for deterministic low-wattage edge compute.',
  },
  photonicStream: {
    id: 'media-photonic-stream',
    src: mediaUrl('photonic-stream.webp'),
    alt: 'Luminous emerald and champagne-gold optical computing wave filaments converging across obsidian space',
    aspect: '16/9',
    focalPoint: 'center center',
    caption: 'Coherent wavelength-division optical data synthesis visualization.',
  },
  quantumResonator: {
    id: 'media-quantum-resonator',
    src: mediaUrl('quantum-resonator.webp'),
    alt: 'Gold cryogenic quantum resonator coils and dark emerald optical mirrors in a vacuum chamber',
    aspect: '16/9',
    focalPoint: 'center center',
    caption: 'Cryogenic microwave-to-optical transducer cavity architecture study.',
  },
  actuatorCore: {
    id: 'media-actuator-core',
    src: mediaUrl('actuator-core.webp'),
    alt: 'Precision deep-green carbon ceramic robotic micro-actuator with concentric gold encoder rings',
    aspect: '16/9',
    focalPoint: 'center center',
    caption: 'High-torque optical feedback joint designed for compact laboratory robotics.',
  },
  dieArchitecture: {
    id: 'media-die-architecture',
    src: mediaUrl('die-architecture.webp'),
    alt: 'Top-down multi-chiplet semiconductor die floorplan showing emerald SRAM blocks and gold interconnects',
    aspect: '16/9',
    focalPoint: 'center center',
    caption: 'AD102-class GPU floorplan and chiplet interconnect architecture.',
  },
  tensorOptics: {
    id: 'media-tensor-optics',
    src: mediaUrl('tensor-optics.webp'),
    alt: 'Dark emerald optical glass prisms mounted in brushed brass kinematic fixtures casting soft laser caustics',
    aspect: '16/9',
    focalPoint: 'center center',
    caption: 'Benchtop free-space diffraction prism assembly for analog matrix experiments.',
  },
  labBench: {
    id: 'media-lab-bench',
    src: mediaUrl('lab-bench.webp'),
    alt: 'Minimalist independent hardware research studio bench with brass precision instruments and silicon wafer tray',
    aspect: '16/9',
    focalPoint: 'center center',
    caption: 'Independent workbench space dedicated to quiet iterative engineering.',
  },
  bioAiHelix: {
    id: 'media-bio-ai-helix',
    src: mediaUrl('bio-ai-helix.webp'),
    alt: 'Translucent obsidian-glass and brushed champagne-gold DNA double helix with soft mint hydrogen bond bridges',
    aspect: '16/9',
    focalPoint: 'center center',
    caption: 'HELIX — 3D B-DNA molecular intelligence & structural visualization lab.',
  },
  aetherXStudio: {
    id: 'media-aether-x-studio',
    src: mediaUrl('aether-x-studio.webp'),
    alt: 'Sleek dark carbon-fiber solar-assisted conceptual aerospace shell over concentric obsidian turntable markings',
    aspect: '16/9',
    focalPoint: 'center center',
    caption: 'AETHER-X conceptual modular aerospace digital twin and physics studio.',
  },
  tokamakReactor: {
    id: 'media-tokamak-reactor',
    src: mediaUrl('tokamak-reactor.webp'),
    alt: 'Cutaway ITER-grade tokamak nuclear fusion reactor with glowing D-shaped plasma core and copper toroidal coils',
    aspect: '16/9',
    focalPoint: 'center center',
    caption: 'ITER-grade D–T Tokamak nuclear fusion reactor cutaway (Concept by Harsh, Built by Abhishek).',
  },
  cosmosUniverse: {
    id: 'media-cosmos-universe',
    src: mediaUrl('cosmos-universe.webp'),
    alt: 'Supermassive black hole analog with champagne-gold gravitational lensing ring and accretion disk in obsidian space',
    aspect: '16/9',
    focalPoint: 'center center',
    caption: 'PROJECT COSMOS — Float64 N-body universe and Sgr A*-analog black hole simulator.',
  },
  mirrorTerminal: {
    id: 'media-mirror-terminal',
    src: mediaUrl('mirror-terminal.webp'),
    alt: 'Matte forest-green anodized local workstation enclosure beside a smoked glass prism with gold waveform lines',
    aspect: '16/9',
    focalPoint: 'center center',
    caption: 'PROJECT MIRROR — Local-first Rust, Tauri 2 & SQLite desktop intelligence app.',
  },
} as const satisfies Record<string, MediaAsset>;
