import type { ArchitectureBusNode, NavItem } from '../types/content';

export const SITE_CONFIG = {
  brandName: 'NEXORA',
  tagline: 'Explore. Engineer. Evolve.',
  descriptor: 'Independent AI Innovation & Technology Platform',
  heroEyebrow: 'INDEPENDENT AI & SEMICONDUCTOR PLATFORM',
  heroSupportingText:
    'An independent space for artificial intelligence, experimental technology and intelligent tools.',
  platformStatusItems: [
    { label: 'FOCUS', value: 'AI × SILICON' },
    { label: 'SYSTEM', value: 'MODULAR FRONTEND' },
    { label: 'MODE', value: 'OPEN EXPLORATION' },
  ],
  aboutShort: {
    eyebrow: '06 // INDEPENDENT INITIATIVE',
    headline: 'Built outside corporate velocity.',
    italicAccent: 'Designed for depth.',
    paragraphs: [
      'NEXORA is an independent AI innovation and technology initiative created as a unified home for personal AI prototypes, modular tool interfaces, semiconductor explorations, and original technical notes.',
      'Rather than separating research curiosities from engineering craft, NEXORA organizes experimental builds, quiet utility interfaces, and long-form hardware-software publications into one coherent, living architecture.',
    ],
    pillars: [
      {
        code: '01',
        title: 'AI Lab',
        description:
          'Personal engineering experiments spanning edge inference, photonic concepts, and spatial interfaces.',
      },
      {
        code: '02',
        title: 'AI Tools',
        description:
          'Clean, focused utility interfaces engineered today so real inference runtimes can attach cleanly tomorrow.',
      },
      {
        code: '03',
        title: 'Tech Explorer & Research',
        description:
          'Editorial analysis and structured research notes on semiconductors, architecture, robotics, and computing.',
      },
    ],
  },
  footer: {
    copyright: `© ${new Date().getFullYear()} NEXORA. Independent AI & Technology Platform.`,
    editionNote: 'Frontend Architecture Phase · Content & Runtime Modules Ready for Integration',
    socialLinks: [
      { label: 'GitHub', href: '#github-placeholder', note: 'Repository link slot' },
      { label: 'X / Dispatch', href: '#x-placeholder', note: 'Editorial feed slot' },
      { label: 'Research RSS', href: '#rss-placeholder', note: 'Feed endpoint slot' },
      { label: 'Contact', href: '#contact-placeholder', note: 'Direct channel slot' },
    ],
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  {
    label: 'Home',
    path: '/',
    code: '00',
    description: 'Platform overview, flagship chip vision, and curated highlights',
  },
  {
    label: 'AI Lab',
    path: '/lab',
    code: '01',
    description: 'Experimental projects, hardware-software concepts, and lab specs',
  },
  {
    label: 'AI Tools',
    path: '/tools',
    code: '02',
    description: 'Modular frontend tool prototypes prepared for live AI runtimes',
  },
  {
    label: 'Tech Explorer',
    path: '/explorer',
    code: '03',
    description: 'Editorial coverage across AI, semiconductors, robotics, and quantum',
  },
  {
    label: 'Research',
    path: '/research',
    code: '04',
    description: 'Technical notes, open experiments, and structured research entries',
  },
  {
    label: 'About',
    path: '/about',
    code: '05',
    description: 'Independent purpose, platform principles, and content architecture',
  },
];

export const ARCHITECTURE_BUS_NODES: ArchitectureBusNode[] = [
  {
    id: 'node-lab',
    code: 'BUS-01',
    label: 'AI Lab Prototypes',
    sector: 'left',
    slot: 0,
    subtitle: 'Experimental Systems & Edge Compute',
    detail:
      'Houses personal hardware-software builds, optical computing concepts, and spatial laboratory prototypes.',
    targetPath: '/lab',
    specBadge: '6 ACTIVE SPECS',
  },
  {
    id: 'node-silicon',
    code: 'BUS-02',
    label: 'Semiconductor Core',
    sector: 'left',
    slot: 1,
    subtitle: 'Chiplet & Die Topology',
    detail:
      'Explores 3D packaging, wafer-scale interconnects, SRAM-near-compute layouts, and thermal efficiency.',
    targetPath: '/explorer',
    specBadge: 'SILICON DISPATCH',
  },
  {
    id: 'node-research',
    code: 'BUS-03',
    label: 'Research Archive',
    sector: 'left',
    slot: 2,
    subtitle: 'Technical Notes & Inquiries',
    detail:
      'Longitudinal engineering notes, methodology logs, and open hardware-algorithm co-design questions.',
    targetPath: '/research',
    specBadge: 'FIELD DOSSIERS',
  },
  {
    id: 'node-tools',
    code: 'BUS-04',
    label: 'AI Tools Runtime',
    sector: 'right',
    slot: 0,
    subtitle: 'Decoupled Interface Layer',
    detail:
      'Pre-architected utility workbenches with typed input schemas ready for future model endpoints.',
    targetPath: '/tools',
    specBadge: 'UI PROTOTYPES',
  },
  {
    id: 'node-explorer',
    code: 'BUS-05',
    label: 'Tech Explorer',
    sector: 'right',
    slot: 1,
    subtitle: 'Editorial Technology Publication',
    detail:
      'Curated essays covering artificial intelligence, quantum hardware, robotics, and emergent computing.',
    targetPath: '/explorer',
    specBadge: '6 DISCIPLINES',
  },
  {
    id: 'node-schema',
    code: 'BUS-06',
    label: 'Modular Content Bus',
    sector: 'right',
    slot: 2,
    subtitle: 'Zero-Rewrite CMS Readiness',
    detail:
      'Strongly typed datasets separating imagery, prose, and telemetry from every presentation component.',
    targetPath: '/about',
    specBadge: 'TYPED SCHEMAS',
  },
];
