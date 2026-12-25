import type { SearchResultItem } from '../types/content';
import { TECH_ARTICLES } from './articles';
import { MEDIA_ASSETS } from './media';
import { LAB_PROJECTS } from './projects';
import { RESEARCH_ENTRIES } from './research';
import { ARCHITECTURE_BUS_NODES, NAV_ITEMS, SITE_CONFIG } from './site';
import { AI_TOOLS } from './tools';

export {
  AI_TOOLS,
  ARCHITECTURE_BUS_NODES,
  LAB_PROJECTS,
  MEDIA_ASSETS,
  NAV_ITEMS,
  RESEARCH_ENTRIES,
  SITE_CONFIG,
  TECH_ARTICLES,
};

/**
 * Unified CMS-style Query Helpers
 * ------------------------------------------------------------
 * Components read through these selectors rather than mutating
 * arrays directly, making future async CMS / API migration seamless.
 */

export const getFlagshipProject = () =>
  LAB_PROJECTS.find((p) => p.heroFlagship) ?? LAB_PROJECTS[0];

export const getFeaturedProjects = () =>
  LAB_PROJECTS.filter((p) => p.featured);

export const getProjectBySlug = (slug: string) =>
  LAB_PROJECTS.find((p) => p.slug === slug);

export const getFeaturedTools = () =>
  AI_TOOLS.filter((t) => t.featured);

export const getRecentlyAddedTools = () =>
  AI_TOOLS.filter((t) => t.recentlyAdded);

export const getToolBySlug = (slug: string) =>
  AI_TOOLS.find((t) => t.slug === slug);

export const getFeaturedArticles = () =>
  TECH_ARTICLES.filter((a) => a.featured);

export const getArticleBySlug = (slug: string) =>
  TECH_ARTICLES.find((a) => a.slug === slug);

export const getFeaturedResearch = () =>
  RESEARCH_ENTRIES.filter((r) => r.featured);

export const getResearchBySlug = (slug: string) =>
  RESEARCH_ENTRIES.find((r) => r.slug === slug);

export const searchPlatformContent = (query: string): SearchResultItem[] => {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const projectHits: SearchResultItem[] = LAB_PROJECTS.filter((p) =>
    [p.name, p.subtitle, p.summary, p.category, p.code, ...p.technologies]
      .join(' ')
      .toLowerCase()
      .includes(q),
  ).map((p) => ({
    id: p.id,
    kind: 'Project',
    title: p.name,
    subtitle: p.subtitle,
    category: p.category,
    code: p.code,
    route: `/lab/${p.slug}`,
  }));

  const toolHits: SearchResultItem[] = AI_TOOLS.filter((t) =>
    [t.name, t.tagline, t.description, t.category, t.code]
      .join(' ')
      .toLowerCase()
      .includes(q),
  ).map((t) => ({
    id: t.id,
    kind: 'AI Tool',
    title: t.name,
    subtitle: t.tagline,
    category: t.category,
    code: t.code,
    route: `/tools/${t.slug}`,
  }));

  const articleHits: SearchResultItem[] = TECH_ARTICLES.filter((a) =>
    [a.title, a.italicAccent ?? '', a.excerpt, a.category, a.issueNumber, ...a.tags]
      .join(' ')
      .toLowerCase()
      .includes(q),
  ).map((a) => ({
    id: a.id,
    kind: 'Tech Article',
    title: a.italicAccent ? `${a.title} ${a.italicAccent}` : a.title,
    subtitle: a.excerpt,
    category: a.category,
    code: a.issueNumber,
    route: `/explorer/${a.slug}`,
  }));

  const researchHits: SearchResultItem[] = RESEARCH_ENTRIES.filter((r) =>
    [r.title, r.abstract, r.category, r.type, r.referenceCode]
      .join(' ')
      .toLowerCase()
      .includes(q),
  ).map((r) => ({
    id: r.id,
    kind: 'Research',
    title: r.title,
    subtitle: r.abstract,
    category: `${r.type} · ${r.category}`,
    code: r.referenceCode,
    route: `/research/${r.slug}`,
  }));

  const rawBioEntries: SearchResultItem[] = [
    {
      id: 'tokamak-fusion',
      kind: 'Project',
      title: 'ITER-Grade 3D Tokamak Nuclear Fusion Reactor',
      subtitle: 'Interactive 9-subsystem WebGL/Three.js fusion reactor (Concept by Harsh · Built by Abhishek)',
      category: 'Nuclear Fusion & 3D Physics',
      code: 'TOKAMAK',
      route: '/lab',
    },
    {
      id: 'project-cosmos',
      kind: 'Project',
      title: 'PROJECT COSMOS — 3D N-Body Universe Simulator',
      subtitle: 'Custom Float64 orbital physics engine with Verlet/Leapfrog/RK4 & Black Hole shaders',
      category: 'Computational Physics',
      code: 'COSMOS',
      route: '/lab',
    },
    {
      id: 'project-mirror',
      kind: 'Project',
      title: 'PROJECT MIRROR',
      subtitle: 'Local-first Tauri 2 + Rust + SQLite AI analysis desktop app for 4 GB RAM Linux',
      category: 'Systems & Local AI',
      code: 'MIRROR',
      route: '/lab',
    },
    {
      id: 'bio-ai-lab',
      kind: 'Project',
      title: 'HELIX — AI in Biology & 3D DNA Lab',
      subtitle: 'Interactive 3D B-DNA helix, replication, transcription, translation & mutations (Built by Abhishek · Idea by Ved)',
      category: 'Use of AI in Biology',
      code: 'BIO-AI',
      route: '/bio-ai',
    },
    {
      id: 'bio-ai-mutations',
      kind: 'AI Tool',
      title: 'Genetic Mutation & Codon Simulator',
      subtitle: 'Live before-and-after DNA, mRNA, and amino acid translation analysis for substitutions and frameshifts',
      category: 'AI in Biology',
      code: 'MOD-07',
      route: '/bio-ai/mutations',
    },
  ];

  const bioAiEntries = rawBioEntries.filter((item) =>
    [item.title, item.subtitle, item.category, 'DNA', 'Biology', 'Helix', 'Tokamak', 'Fusion', 'Cosmos', 'Mirror', 'Harsh', 'Ved']
      .join(' ')
      .toLowerCase()
      .includes(q),
  );

  return [...bioAiEntries, ...projectHits, ...toolHits, ...articleHits, ...researchHits];
};
