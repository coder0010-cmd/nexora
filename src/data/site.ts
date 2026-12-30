import type { ArchitectureBusNode, NavItem } from '../types/content';

export const SITE_CONFIG = {
  brandName: 'NEXORA',
  creatorName: 'Abhishek',
  bioAiIdeaCredit: 'Ved',
  tagline: 'Explore. Engineer. Evolve.',
  descriptor: 'Independent AI Innovation & Technology Platform',
  heroEyebrow: 'INDEPENDENT AI & SEMICONDUCTOR PLATFORM',
  heroSupportingText:
    'An independent space for artificial intelligence, experimental technology and intelligent tools.',
  platformStatusItems: [
    { label: 'FOCUS', value: 'AI × SILICON × BIO' },
    { label: 'CREATOR', value: 'ABHISHEK' },
    { label: 'MODE', value: 'OPEN EXPLORATION' },
  ],
  aboutShort: {
    eyebrow: '09 // INDEPENDENT INITIATIVE',
    headline: 'Built outside corporate velocity.',
    italicAccent: 'Designed for depth.',
    paragraphs: [
      'NEXORA is an independent AI innovation and technology initiative created by Abhishek as a unified home for personal AI prototypes, modular tool interfaces, AI in molecular biology, semiconductor explorations, and original technical notes.',
      'Rather than separating research curiosities from engineering craft, NEXORA organizes experimental builds, quiet utility interfaces, interactive molecular visualizations, and long-form publications into one coherent, living architecture.',
    ],
    pillars: [
      {
        code: '01',
        title: 'AI Lab & Bio-AI',
        description:
          'Personal engineering experiments spanning edge inference, photonic concepts, and the integrated HELIX 3D DNA lab (Idea by Ved).',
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
    copyright: `© ${new Date().getFullYear()} NEXORA · Part of ANTHROX Group · Built by Abhishek Jha.`,
    editionNote:
      'Includes AXIOM AI · AERION · Silicon Universe · AETHER-X · HELIX (Idea by Ved) · ATLAS · QUANTUM · ALCHEMY · VITALIS · Tokamak (Concept by Harsh) · COSMOS',
    socialLinks: [
      { label: 'ANTHROX Group', href: 'https://coder0010-cmd.github.io/anthrox/', note: 'Parent Technology Group' },
      { label: 'AETHERON', href: 'https://coder0010-cmd.github.io/aetheron/', note: 'Engineering & Dark Matter Institute' },
      { label: 'Portfolio', href: 'https://coder0010-cmd.github.io/abhishek-jha-portfolio/', note: 'Abhishek Jha Developer Portfolio' },
      { label: 'GitHub', href: 'https://github.com/coder0010-cmd', note: 'Public Repositories (@coder0010-cmd)' },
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
    label: 'Tools',
    path: '/tools',
    code: '02',
    description: 'Modular frontend tool prototypes prepared for live AI runtimes',
  },
  {
    label: 'Silicon',
    path: '/silicon',
    code: '03',
    description: 'Interactive 3D AD102 GPU architecture, MOSFET & semiconductor lab',
  },
  {
    label: 'Bio-AI',
    path: '/bio-ai',
    code: '04',
    description: 'Computational biology & integrated HELIX 3D DNA Molecular Lab',
  },
  {
    label: 'Aether-X',
    path: '/aether-x',
    code: '05',
    description: 'Conceptual 3D aerospace modular design studio & pure-physics simulator',
  },
  {
    label: 'Aerion',
    path: '/aerion',
    code: '06',
    description: 'Interactive 3D high-bypass turbofan engine lab with live AXIOM integration',
  },
  {
    label: 'Explorer',
    path: '/explorer',
    code: '07',
    description: 'Editorial coverage across AI, semiconductors, robotics, and quantum',
  },
  {
    label: 'Research',
    path: '/research',
    code: '08',
    description: 'Technical notes, open experiments, and structured research entries',
  },
  {
    label: 'About',
    path: '/about',
    code: '09',
    description: 'Creator profile, independent purpose, and content architecture',
  },
];

export const ARCHITECTURE_BUS_NODES: ArchitectureBusNode[] = [
  {
    id: 'node-lab',
    code: 'BUS-01',
    label: 'AI Lab Projects',
    sector: 'left',
    slot: 0,
    subtitle: '6 Real Deployed Systems & Labs',
    detail:
      'Houses Abhishek’s real projects: AETHER-X, Silicon Universe, HELIX, Tokamak Reactor, COSMOS & SCAR/AXIOM.',
    targetPath: '/lab',
    specBadge: '6 REAL PROJECTS',
  },
  {
    id: 'node-bio-ai',
    code: 'BUS-02',
    label: 'AI in Biology (HELIX)',
    sector: 'left',
    slot: 1,
    subtitle: '3D DNA & Computational Molecular Lab',
    detail:
      'Integrates interactive B-DNA structural exploration, replication/transcription/translation timelines, and sequence mutation analysis.',
    targetPath: '/bio-ai',
    specBadge: '10 BIO MODULES',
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
      'Curated essays covering artificial intelligence, semiconductors, quantum hardware, robotics, and emergent computing.',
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
