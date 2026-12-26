import type { DesignPreset } from '../types/aether';

export const BUILTIN_PRESETS: DesignPreset[] = [
  {
    id: 'preset-budget',
    name: 'Budget-Oriented Concept',
    tagline: 'Recycled polymers + entry-tier conceptual hardware',
    description:
      'Minimizes conceptual component expenditure using recycled PET/HDPE enclosures, sheet-aluminum interfaces, and standard energy storage. Higher structural mass penalty.',
    moduleIds: [
      'af-rpet-pod',
      'wg-al5052-straight',
      'tl-conv-rpet',
      'lg-skid-hdpe',
      'sl-thinfilm-std',
      'bt-lfp-mod',
      'el-petg-box',
      'pl-basic-bay',
      'th-passive-fins',
    ],
  },
  {
    id: 'preset-lightweight',
    name: 'Lightweight Research Concept',
    tagline: 'Composite sandwich airframe + high specific energy',
    description:
      'Prioritizes minimal estimated component mass and high specific stiffness using carbon/epoxy and aramid-core conceptual modules with high-energy cells.',
    moduleIds: [
      'af-carbon-mono',
      'wg-ha-carbon',
      'tl-vtail-carbon',
      'lg-retract-light',
      'sl-tandem-flex',
      'bt-solidstate-exp',
      'el-peek-shield',
      'pl-sensor-cf',
      'th-vapor-plate',
    ],
  },
  {
    id: 'preset-solar',
    name: 'Solar-Assisted Concept',
    tagline: 'High-area photovoltaic wings + dual battery reserve',
    description:
      'Maximizes conceptual solar harvest surface area and energy storage headroom with thermal buffering for extended-duration daylight/night balance simulations.',
    moduleIds: [
      'af-hybrid-shell',
      'wg-solar-wide',
      'tl-ttail-composite',
      'lg-tricycle-al',
      'sl-mono-wing',
      'sl-tail-aux',
      'bt-nmc-dual',
      'bt-nmc-aux',
      'el-al-emi',
      'pl-atmos-bay',
      'th-pcm-buffer',
    ],
  },
  {
    id: 'preset-custom',
    name: 'Custom Concept',
    tagline: 'Your live editable configuration',
    description:
      'Freeform conceptual workspace. Add, remove, swap, or clone any modules across all 9 categories and save named snapshots for side-by-side comparison.',
    moduleIds: [
      'af-hybrid-shell',
      'wg-swept-comp',
      'tl-vtail-carbon',
      'lg-tricycle-al',
      'sl-mono-wing',
      'bt-nmc-dual',
      'el-al-emi',
      'pl-gimbal-shell',
      'th-passive-fins',
    ],
    isCustom: true,
  },
];
