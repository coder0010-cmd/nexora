export type PreviewEffect =
  | 'airflow'
  | 'wingflow'
  | 'bus'
  | 'helix'
  | 'plasma'
  | 'orbit'
  | 'neural'
  | 'bio'
  | 'quantum'
  | 'orbital'
  | 'cardio';

export interface PreviewHotspot {
  id: string;
  label: string;
  title: string;
  xPct: number;
  yPct: number;
  color: string;
  stats: [string, string, string];
  note: string;
}

export interface PreviewMode {
  label: string;
  badge: string;
  speed: number;
  glow: number;
}

export interface InteractivePreviewConfig {
  effect: PreviewEffect;
  accent: string;
  defaultHotspotId: string;
  defaultModeIdx: 0 | 1 | 2;
  overlayLabel: string;
  overlayActiveLabel: string;
  overlayAccent: string;
  overlayBackground: string;
  glowSpot: { xPct: number; yPct: number; color: string; radiusPct?: number };
  modes: [PreviewMode, PreviewMode, PreviewMode];
  hotspots: PreviewHotspot[];
}

/**
 * Pixel-calibrated interactive cutaway configs for ALL 11 NEXORA flagship projects.
 * Every hotspot coordinate matches the actual 16:9 dark-studio WebP render.
 */
export const INTERACTIVE_PREVIEWS: Record<string, InteractivePreviewConfig> = {
  // 1. PROJECT AERION — High-Bypass Turbofan
  'media-aerion-turbofan': {
    effect: 'airflow',
    accent: '#00D5FF',
    defaultHotspotId: 'cmb',
    defaultModeIdx: 1,
    overlayLabel: 'Thermal',
    overlayActiveLabel: 'Thermal ON',
    overlayAccent: '#FF8733',
    overlayBackground:
      'linear-gradient(90deg, rgba(0,213,255,0.82) 0%, rgba(45,123,255,0.7) 35%, rgba(255,135,51,0.92) 60%, rgba(255,220,90,0.95) 68%, rgba(255,90,34,0.88) 90%)',
    glowSpot: { xPct: 61, yPct: 39, color: 'rgba(255,140,42,0.58)', radiusPct: 38 },
    modes: [
      { label: 'IDLE', badge: '22% N1', speed: 0.45, glow: 0.28 },
      { label: 'CRUISE', badge: '82% N1', speed: 1.0, glow: 0.62 },
      { label: 'TOGA', badge: '101% N1', speed: 1.75, glow: 0.96 },
    ],
    hotspots: [
      { id: 'fan', label: 'FAN', title: 'Wide-Chord Fan & Spinner', xPct: 24, yPct: 48, color: '#00D5FF', stats: ['N1 22% · Cold', 'N1 82% · ~82% Thrust', 'N1 101% · Max Mass'], note: '22 swept CFRP/Ti blades accelerate cold bypass air around the core.' },
      { id: 'lpc', label: 'LPC', title: 'Low-Pressure Booster', xPct: 44, yPct: 43, color: '#35A7FF', stats: ['1.6 bar · 325 K', '3.6 bar · 400 K', '4.6 bar · 438 K'], note: '3 tapered booster stages on the inner LP shaft (N1).' },
      { id: 'hpc', label: 'HPC', title: 'High-Pressure Compressor', xPct: 53, yPct: 44, color: '#6C9BFF', stats: ['6.8 bar · 520 K', '28 bar · 785 K', '44.5 bar · 910 K'], note: 'Fast N2 spool compresses core air before fuel injection.' },
      { id: 'cmb', label: 'CMB', title: 'Annular Combustor', xPct: 61, yPct: 34, color: '#FF8733', stats: ['TIT ~900 K', 'TIT ~1,480 K', 'TIT ~1,820 K'], note: '18 swirl injectors burn Jet-A continuously inside TBC liners.' },
      { id: 'hpt', label: 'HPT', title: 'Single-Crystal Turbine', xPct: 71, yPct: 44, color: '#FFB04D', stats: ['N2 61%', 'N2 91%', 'N2 100%'], note: 'Film-cooled Ni-superalloy blades drive N2 & N1 shafts.' },
      { id: 'exh', label: 'EXH', title: 'Chevron Exhaust Nozzle', xPct: 84, yPct: 45, color: '#FF6A2E', stats: ['EGT ~372 °C', 'EGT ~760 °C', 'EGT ~925 °C'], note: 'Serrated chevrons smooth exhaust shear mixing to cut noise.' },
    ],
  },

  // 2. AETHER-X — Solar Aerospace Modular Studio
  'media-aether-x-studio': {
    effect: 'wingflow',
    accent: '#00D5FF',
    defaultHotspotId: 'wing',
    defaultModeIdx: 1,
    overlayLabel: 'X-Ray',
    overlayActiveLabel: 'X-Ray ON',
    overlayAccent: '#00D5FF',
    overlayBackground:
      'radial-gradient(ellipse at 50% 48%, rgba(0,213,255,0.55) 0%, rgba(16,80,120,0.4) 52%, transparent 80%)',
    glowSpot: { xPct: 46, yPct: 43, color: 'rgba(120,210,255,0.34)', radiusPct: 44 },
    modes: [
      { label: 'DAWN', badge: '220 W/m²', speed: 0.55, glow: 0.3 },
      { label: 'NOON', badge: '980 W/m²', speed: 1.0, glow: 0.65 },
      { label: 'GLIDE', badge: 'L/D 28:1', speed: 1.45, glow: 0.48 },
    ],
    hotspots: [
      { id: 'nose', label: 'AVN', title: 'Avionics & Telemetry Bay', xPct: 36, yPct: 50, color: '#00D5FF', stats: ['Standby 18 W', 'Active 42 W', 'Passive Glide'], note: 'Conceptual flight controller, IMU & optical payload slot.' },
      { id: 'wing', label: 'SOLAR', title: 'Thin-Film Solar Wing Skin', xPct: 32, yPct: 31, color: '#FFD166', stats: ['SOC 38% ↑', 'Peak Charge', 'Net Discharge'], note: 'High-aspect carbon wing harvests 24h solar-battery energy.' },
      { id: 'fuse', label: 'CORE', title: 'Carbon Airframe Spine', xPct: 52, yPct: 44, color: '#C8CED8', stats: ['CFRP Monocoque', 'Balanced CG', 'Low Drag'], note: '12-material Ashby database evaluates E/ρ vs σ/ρ tradeoffs.' },
      { id: 'starb', label: 'BATT', title: 'Starboard Energy Wing', xPct: 68, yPct: 56, color: '#45E6B0', stats: ['Reserve 6.2h', '98% Health', 'Thermal 29°C'], note: 'Distributed cell bays lower bending moment across wing root.' },
      { id: 'tail', label: 'TAIL', title: 'V-Tail Stabilizer', xPct: 66, yPct: 24, color: '#6CA8FF', stats: ['Trim +1.2°', 'Trim 0.0°', 'Trim -0.8°'], note: 'Combined pitch/yaw authority with minimal wetted drag.' },
    ],
  },

  // 3. SILICON UNIVERSE — AD102 Multi-Chiplet GPU Lab
  'media-die-architecture': {
    effect: 'bus',
    accent: '#45E6B0',
    defaultHotspotId: 'core',
    defaultModeIdx: 1,
    overlayLabel: 'Thermal',
    overlayActiveLabel: 'Thermal ON',
    overlayAccent: '#FF8733',
    overlayBackground:
      'radial-gradient(circle at 50% 50%, rgba(255,110,40,0.85) 0%, rgba(255,190,60,0.58) 34%, rgba(0,180,255,0.6) 76%)',
    glowSpot: { xPct: 50, yPct: 50, color: 'rgba(69,230,176,0.44)', radiusPct: 42 },
    modes: [
      { label: 'IDLE', badge: '210 MHz', speed: 0.4, glow: 0.22 },
      { label: 'BOOST', badge: '2.52 GHz', speed: 1.0, glow: 0.58 },
      { label: 'MAX OC', badge: '2.95 GHz', speed: 1.85, glow: 0.94 },
    ],
    hotspots: [
      { id: 'gpc1', label: 'GPC', title: 'Graphics Processing Cluster', xPct: 28, yPct: 22, color: '#45E6B0', stats: ['12 GPC Active', 'sm_89 Full', '450 W Peak'], note: 'Houses TPCs, SMs, CUDA cores & ray-tracing units.' },
      { id: 'l2', label: 'L2', title: '96 MB Shared L2 Cache', xPct: 50, yPct: 22, color: '#FFD166', stats: ['10 TB/s Int.', 'Coherent Bus', 'Low Latency'], note: 'Reduces off-die GDDR6X memory bandwidth bottlenecks.' },
      { id: 'core', label: 'DIE', title: 'AD102 Compute Crossbar', xPct: 50, yPct: 50, color: '#00D5FF', stats: ['4N Process', '76.3B Trans.', '1.05 V Core'], note: 'Central switching fabric routing data between 12 clusters.' },
      { id: 'io', label: 'PCIe', title: 'Host I/O & Display Hub', xPct: 50, yPct: 78, color: '#6CA8FF', stats: ['PCIe Gen4', 'x16 Lanes', '31.5 GB/s'], note: 'Connects GPU chiplets cleanly to CPU memory & monitors.' },
      { id: 'vram', label: 'MEM', title: 'Memory Controller Tile', xPct: 86, yPct: 50, color: '#A879FF', stats: ['384-bit Bus', '1,008 GB/s', 'GDDR6X Ring'], note: 'Drives high-speed external VRAM stacks around the die.' },
    ],
  },

  // 4. HELIX — 3D DNA Molecular Lab
  'media-bio-ai-helix': {
    effect: 'helix',
    accent: '#45E6B0',
    defaultHotspotId: 'hbond',
    defaultModeIdx: 1,
    overlayLabel: 'UV Map',
    overlayActiveLabel: 'UV ON',
    overlayAccent: '#A879FF',
    overlayBackground:
      'linear-gradient(125deg, rgba(69,230,176,0.55) 0%, rgba(168,121,255,0.62) 52%, rgba(0,213,255,0.55) 100%)',
    glowSpot: { xPct: 49, yPct: 49, color: 'rgba(120,255,205,0.38)', radiusPct: 40 },
    modes: [
      { label: 'B-DNA', badge: '3.4 Å/bp', speed: 0.65, glow: 0.35 },
      { label: 'UNZIP', badge: 'Helicase', speed: 1.15, glow: 0.65 },
      { label: 'MUTATE', badge: 'SNP Edit', speed: 1.65, glow: 0.9 },
    ],
    hotspots: [
      { id: 'backbone', label: '5′→3′', title: 'Sugar-Phosphate Backbone', xPct: 24, yPct: 37, color: '#FFD166', stats: ['Deoxyribose', 'Antiparallel', 'Neg. Charge'], note: 'Strong phosphodiester bonds shield genetic code inside.' },
      { id: 'hbond', label: 'A–T', title: 'Hydrogen Bond Bridges', xPct: 46, yPct: 50, color: '#45E6B0', stats: ['2 H-Bonds', 'Unzips First', 'TATA Rich'], note: 'Weak reversible bonds allow rapid replication & transcription.' },
      { id: 'gc', label: 'G–C', title: 'Guanine–Cytosine Pair', xPct: 62, yPct: 44, color: '#00D5FF', stats: ['3 H-Bonds', 'High Tm', 'Stable Core'], note: 'Triple hydrogen bond stabilizes high-temp helix segments.' },
      { id: 'major', label: 'GROOVE', title: 'Major Binding Groove', xPct: 50, yPct: 24, color: '#A879FF', stats: ['22 Å Wide', 'TF Access', 'Gene Read'], note: 'Transcription factors recognize base sequences directly here.' },
      { id: 'strand2', label: '3′→5′', title: 'Complementary Strand', xPct: 79, yPct: 66, color: '#D8DCE3', stats: ['Template', 'mRNA Copy', 'RNA Pol II'], note: 'Antiparallel strand read during transcription & repair.' },
    ],
  },

  // 5. TOKAMAK REACTOR — ITER-Grade Nuclear Fusion Cutaway
  'media-tokamak-reactor': {
    effect: 'plasma',
    accent: '#FFD166',
    defaultHotspotId: 'plasma',
    defaultModeIdx: 1,
    overlayLabel: 'B-Field',
    overlayActiveLabel: 'Field ON',
    overlayAccent: '#00D5FF',
    overlayBackground:
      'radial-gradient(ellipse at 50% 54%, rgba(255,210,100,0.85) 0%, rgba(255,100,40,0.5) 28%, rgba(0,213,255,0.65) 58%, transparent 80%)',
    glowSpot: { xPct: 50, yPct: 55, color: 'rgba(255,214,110,0.62)', radiusPct: 36 },
    modes: [
      { label: 'PULSE', badge: '2 MA', speed: 0.55, glow: 0.32 },
      { label: 'H-MODE', badge: '15 MA', speed: 1.05, glow: 0.68 },
      { label: 'D–T', badge: '150M °C', speed: 1.85, glow: 1.0 },
    ],
    hotspots: [
      { id: 'solenoid', label: 'CS', title: 'Central Solenoid Magnet', xPct: 50, yPct: 41, color: '#FF8733', stats: ['13 Tesla', 'Nb₃Sn Coil', 'Plasma Kick'], note: 'Induces mega-amp current inside the toroidal plasma ring.' },
      { id: 'plasma', label: 'D–T', title: 'Toroidal Fusion Plasma', xPct: 42, yPct: 55, color: '#FFE066', stats: ['15M K', '150M K', 'Q ≈ 10 Goal'], note: 'Deuterium–Tritium nuclei fuse releasing 17.6 MeV per event.' },
      { id: 'tf', label: 'TF', title: 'Toroidal Field Coils (18)', xPct: 30, yPct: 44, color: '#00D5FF', stats: ['4.5 K Cryo', '5.3 T Axis', 'Zero Resist'], note: 'Superconducting D-coils bend charged plasma in a tight torus.' },
      { id: 'blanket', label: 'WALL', title: 'First Wall & Breeding Blanket', xPct: 67, yPct: 51, color: '#C8CED8', stats: ['Be / W Armor', 'Neutron Trap', 'Heat Capture'], note: 'Absorbs 14.1 MeV fusion neutrons to convert heat to steam.' },
      { id: 'divertor', label: 'DIV', title: 'Tungsten Divertor Exhaust', xPct: 50, yPct: 73, color: '#FF6A2E', stats: ['Heat Exhaust', 'Helium Ash', '10 MW/m²'], note: 'Extracts helium waste & protects inner chamber walls.' },
    ],
  },

  // 6. PROJECT COSMOS — N-Body & Black Hole Simulator
  'media-cosmos-universe': {
    effect: 'orbit',
    accent: '#FFD166',
    defaultHotspotId: 'horizon',
    defaultModeIdx: 1,
    overlayLabel: 'Gravity',
    overlayActiveLabel: 'Lens ON',
    overlayAccent: '#A879FF',
    overlayBackground:
      'radial-gradient(circle at 49% 46%, rgba(0,0,0,0.4) 14%, rgba(168,121,255,0.65) 36%, rgba(255,165,80,0.55) 56%, transparent 82%)',
    glowSpot: { xPct: 49, yPct: 46, color: 'rgba(255,204,120,0.45)', radiusPct: 42 },
    modes: [
      { label: 'CALM', badge: '0.5× c', speed: 0.45, glow: 0.35 },
      { label: 'LENS', badge: '1.0× Kerr', speed: 1.0, glow: 0.65 },
      { label: 'QUASAR', badge: 'Relativ.', speed: 1.9, glow: 0.96 },
    ],
    hotspots: [
      { id: 'horizon', label: 'EH', title: 'Event Horizon (r_s)', xPct: 49, yPct: 46, color: '#E8F0F6', stats: ['v_esc = c', 'No Return', 'Sgr A* Analog'], note: 'Spacetime curvature traps even light inside Schwarzschild radius.' },
      { id: 'photon', label: 'RING', title: 'Photon Sphere Lensing', xPct: 50, yPct: 26, color: '#FFD166', stats: ['1.5 r_s Orbit', 'Bent Light', 'Unstable'], note: 'Light from behind the disk wraps over the poles via GR lensing.' },
      { id: 'disk', label: 'DISK', title: 'Relativistic Accretion Disk', xPct: 28, yPct: 56, color: '#FF9A47', stats: ['10⁷ K Gas', 'Doppler Beam', 'Keplerian'], note: 'Superheated matter approaching you glows brighter (beaming).' },
      { id: 'outer', label: 'ISCO', title: 'Innermost Stable Orbit', xPct: 71, yPct: 52, color: '#00D5FF', stats: ['3.0 r_s (Schw.)', 'Shear Heat', 'Plunge Zone'], note: 'Closest circular orbit before matter spirals inward.' },
      { id: 'halo', label: 'F64', title: 'Float64 N-Body Field', xPct: 50, yPct: 74, color: '#A879FF', stats: ['High Precision', 'Symplectic', 'Orbital Decay'], note: 'Custom double-precision integrator keeps long orbits stable.' },
    ],
  },

  // 7. SCAR Terminal × AXIOM — Neural Hardware Core
  'media-hero-chip': {
    effect: 'neural',
    accent: '#00D5FF',
    defaultHotspotId: 'core',
    defaultModeIdx: 1,
    overlayLabel: 'Trace',
    overlayActiveLabel: 'Trace ON',
    overlayAccent: '#45E6B0',
    overlayBackground:
      'linear-gradient(135deg, rgba(0,213,255,0.48) 0%, rgba(69,230,176,0.52) 50%, rgba(255,190,80,0.45) 100%)',
    glowSpot: { xPct: 49, yPct: 47, color: 'rgba(69,230,176,0.36)', radiusPct: 38 },
    modes: [
      { label: 'AUDIT', badge: '18 Agents', speed: 0.55, glow: 0.35 },
      { label: 'OBSERVE', badge: 'Live Logs', speed: 1.0, glow: 0.65 },
      { label: 'CTF', badge: 'Sandbox', speed: 1.75, glow: 0.92 },
    ],
    hotspots: [
      { id: 'core', label: 'AXIOM', title: 'AXIOM Reasoning Core', xPct: 49, yPct: 46, color: '#00D5FF', stats: ['Context Sync', 'Zero Leak', 'Local + Edge'], note: 'Routes live telemetry & tool context across all NEXORA labs.' },
      { id: 'frame', label: 'SHIELD', title: 'Hardened Security Ring', xPct: 34, yPct: 33, color: '#FFD166', stats: ['18 Checks', 'CSP Strict', 'Edge Safe'], note: 'Isolated policy sandbox guarding secrets & origin boundaries.' },
      { id: 'pins', label: 'BUS', title: 'Low-Latency Proxy Bus', xPct: 62, yPct: 62, color: '#45E6B0', stats: ['Worker Edge', 'JSON RPC', 'Fallback OK'], note: 'Connects browser UI cleanly to Cloudflare Worker backend.' },
      { id: 'trace', label: 'TRACE', title: 'Observability Matrix', xPct: 24, yPct: 62, color: '#6CA8FF', stats: ['SQLite Local', 'Step Replay', 'Zero Track'], note: 'Logs agent decisions, tool calls & CTF arena telemetry.' },
      { id: 'sec', label: 'SCAR', title: 'CTF Sandbox Node', xPct: 74, yPct: 34, color: '#FF8733', stats: ['Offline Lab', 'Safe Test', 'Flask Core'], note: 'Lightweight single-agent security lab for safe experiments.' },
    ],
  },

  // 8. PROJECT A.T.L.A.S. — 3D Human Anatomy
  'media-atlas-anatomy': {
    effect: 'bio',
    accent: '#00D5FF',
    defaultHotspotId: 'thorax',
    defaultModeIdx: 1,
    overlayLabel: 'X-Ray',
    overlayActiveLabel: 'X-Ray ON',
    overlayAccent: '#00D5FF',
    overlayBackground:
      'radial-gradient(ellipse at 50% 48%, rgba(0,213,255,0.52) 0%, rgba(16,80,120,0.45) 55%, transparent 80%)',
    glowSpot: { xPct: 50, yPct: 28, color: 'rgba(0,213,255,0.34)', radiusPct: 30 },
    modes: [
      { label: 'SKEL', badge: '575 Bones', speed: 0.5, glow: 0.3 },
      { label: 'MULTI', badge: '2,094 Mesh', speed: 1.0, glow: 0.6 },
      { label: 'NEURO', badge: '705 Nerves', speed: 1.55, glow: 0.88 },
    ],
    hotspots: [
      { id: 'cranium', label: 'CNS', title: 'Cranium & Brain', xPct: 50, yPct: 12, color: '#00D5FF', stats: ['Cranial Vault', 'Cortical Map', 'Sub-Nuclei'], note: 'Encases brain, brainstem & major cranial nerve exits.' },
      { id: 'thorax', label: 'THOR', title: 'Thoracic Cage & Heart', xPct: 50, yPct: 28, color: '#FF6B6B', stats: ['12 Rib Pairs', 'Cardio Core', 'Lungs'], note: 'Protects heart & lungs while flexing during respiration.' },
      { id: 'spine', label: 'SPINE', title: 'Vertebral Column', xPct: 50, yPct: 40, color: '#FFD166', stats: ['33 Vertebrae', 'Spinal Cord', 'Load Axis'], note: 'Central structural axis housing peripheral nerve roots.' },
      { id: 'pelvis', label: 'PELV', title: 'Pelvic Girdle', xPct: 50, yPct: 49, color: '#C8CED8', stats: ['Hip Joints', 'Load Transfer', 'Skeletal Ring'], note: 'Transfers upper-body weight cleanly to lower limbs.' },
      { id: 'limb', label: 'LIMB', title: 'Femur & Nerve Trunks', xPct: 46, yPct: 67, color: '#45E6B0', stats: ['Long Bone', 'Sciatic Path', 'Joint Axis'], note: 'Segmented Z-Anatomy meshes support isolate & cross-section.' },
    ],
  },

  // 9. PROJECT QUANTUM — Superconducting Dilution QPU
  'media-quantum-lab': {
    effect: 'quantum',
    accent: '#00D5FF',
    defaultHotspotId: 'qpu',
    defaultModeIdx: 1,
    overlayLabel: 'Coherence',
    overlayActiveLabel: 'Phase ON',
    overlayAccent: '#A879FF',
    overlayBackground:
      'linear-gradient(180deg, rgba(255,150,60,0.45) 0%, rgba(168,121,255,0.5) 55%, rgba(0,213,255,0.85) 95%)',
    glowSpot: { xPct: 50, yPct: 80, color: 'rgba(0,213,255,0.68)', radiusPct: 28 },
    modes: [
      { label: '|0⟩', badge: '50 K→10 mK', speed: 0.45, glow: 0.35 },
      { label: 'BELL', badge: 'Entangled', speed: 1.0, glow: 0.7 },
      { label: 'NOISE', badge: 'Kraus QEC', speed: 1.75, glow: 0.95 },
    ],
    hotspots: [
      { id: 's50', label: '4K', title: 'Thermal Shield Flange', xPct: 50, yPct: 16, color: '#FF9A47', stats: ['~50 K → 4 K', 'Gold Plated', 'IR Block'], note: 'Upper gold plates reject ambient room thermal radiation.' },
      { id: 'coax', label: 'COAX', title: 'Microwave Attenuators', xPct: 58, yPct: 37, color: '#FFD166', stats: ['~5 GHz Pulse', 'Low Noise', 'Copper Lines'], note: 'Carries calibrated control pulses downward without heat leak.' },
      { id: 'still', label: 'STILL', title: 'Mixing Chamber Stage', xPct: 41, yPct: 53, color: '#A879FF', stats: ['~100 mK', 'He-3 / He-4', 'Dilution'], note: 'Helium isotope dilution removes final thermal vibrations.' },
      { id: 'qpu', label: 'QPU', title: 'Superconducting Qubit Die', xPct: 50, yPct: 81, color: '#00D5FF', stats: ['~15 mK', 'State-Vector', 'Transmon'], note: 'Local TypeScript simulator computes exact density matrices.' },
      { id: 'shield', label: 'COLD', title: '10 mK Cold Plate', xPct: 39, yPct: 68, color: '#6CA8FF', stats: ['Colder Space', 'T₁ / T₂ Track', 'Readout'], note: 'Shields qubits from decoherence during gate operations.' },
    ],
  },

  // 10. PROJECT ALCHEMY — 3D Molecular & Orbitals Lab
  'media-alchemy-lab': {
    effect: 'orbital',
    accent: '#45E6B0',
    defaultHotspotId: 'porb',
    defaultModeIdx: 1,
    overlayLabel: 'Density',
    overlayActiveLabel: 'Wave ψ²',
    overlayAccent: '#00D5FF',
    overlayBackground:
      'radial-gradient(circle at 67% 34%, rgba(0,213,255,0.72) 0%, rgba(168,121,255,0.52) 40%, rgba(255,190,80,0.4) 75%)',
    glowSpot: { xPct: 67, yPct: 34, color: 'rgba(0,213,255,0.42)', radiusPct: 36 },
    modes: [
      { label: '1s→2p', badge: 'Hybrid sp³', speed: 0.55, glow: 0.35 },
      { label: 'SN2', badge: 'Backside', speed: 1.05, glow: 0.65 },
      { label: '3d/4f', badge: 'Complex', speed: 1.7, glow: 0.92 },
    ],
    hotspots: [
      { id: 'ring', label: 'π-RING', title: 'Aromatic Carbon Core', xPct: 36, yPct: 50, color: '#45E6B0', stats: ['sp² Planar', 'Delocalized', 'Resonance'], note: 'Delocalized π-electron ring stabilizes molecular geometry.' },
      { id: 'lobe', label: '2p', title: 'Hydrogenic p-Orbital Lobe', xPct: 26, yPct: 29, color: '#00D5FF', stats: ['l = 1', 'Nodal Plane', 'Opposite ψ'], note: 'Exact spherical harmonic probability lobes rendered in glass.' },
      { id: 'porb', label: '3d', title: 'Hybrid Orbital Density', xPct: 67, yPct: 33, color: '#FFD166', stats: ['n = 3, l = 2', '90% Shell', 'Phase Color'], note: 'Shows angular nodes and radial probability distribution.' },
      { id: 'chiral', label: 'C*', title: 'Stereogenic Center', xPct: 52, yPct: 49, color: '#A879FF', stats: ['R / S Config', 'Tetrahedral', '109.5°'], note: 'Tracks Walden inversion during concerted SN2 reactions.' },
      { id: 'dnode', label: '4-LOBE', title: 'Ligand Coordination Site', xPct: 76, yPct: 69, color: '#FF9A47', stats: ['CFT Split', 'High/Low Spin', '118 Elements'], note: 'Illustrates d-orbital splitting and crystal field theory.' },
    ],
  },

  // 11. PROJECT VITALIS — 3D Cardio & Neuro Atlas
  'media-vitalis-cardio': {
    effect: 'cardio',
    accent: '#FF5E6C',
    defaultHotspotId: 'aorta',
    defaultModeIdx: 1,
    overlayLabel: 'O₂ Flow',
    overlayActiveLabel: 'O₂ Map ON',
    overlayAccent: '#FF5E6C',
    overlayBackground:
      'linear-gradient(90deg, rgba(0,150,255,0.68) 0%, rgba(168,90,255,0.45) 48%, rgba(255,70,85,0.82) 100%)',
    glowSpot: { xPct: 50, yPct: 52, color: 'rgba(255,90,100,0.42)', radiusPct: 38 },
    modes: [
      { label: 'REST', badge: '60 BPM', speed: 0.65, glow: 0.35 },
      { label: 'ACTIVE', badge: '110 BPM', speed: 1.15, glow: 0.68 },
      { label: 'PEAK', badge: '165 BPM', speed: 1.85, glow: 0.96 },
    ],
    hotspots: [
      { id: 'svc', label: 'SVC', title: 'Superior Vena Cava', xPct: 38, yPct: 26, color: '#45A7FF', stats: ['Deoxy. In', 'Venous Return', 'Low Press.'], note: 'Returns oxygen-poor systemic blood directly to right atrium.' },
      { id: 'aorta', label: 'AORTA', title: 'Aortic Arch', xPct: 49, yPct: 21, color: '#FF5E6C', stats: ['120/80 mmHg', 'O₂-Rich Out', 'Systemic'], note: 'Primary elastic artery distributing oxygenated blood to body.' },
      { id: 'ra', label: 'RV/TV', title: 'Right Chambers & Tricuspid', xPct: 43, yPct: 55, color: '#5CB8FF', stats: ['25 mmHg', 'To Lungs', '3 Leaflets'], note: 'Pumps venous blood through pulmonary valve toward lungs.' },
      { id: 'lv', label: 'LV', title: 'Left Ventricle Myocardium', xPct: 59, yPct: 60, color: '#FF707E', stats: ['Thick Wall', 'EF ~60%', 'High Press.'], note: 'Thickest chamber driving full systemic arterial circulation.' },
      { id: 'pulm', label: 'PA', title: 'Pulmonary Trunk', xPct: 57, yPct: 36, color: '#7D9EFF', stats: ['Dual Loop', 'Gas Exchange', 'AV Sync'], note: 'Bridges right ventricle to left/right pulmonary arteries.' },
    ],
  },
};
