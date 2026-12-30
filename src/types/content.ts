/**
 * NEXORA Content & CMS Architecture Types
 * ------------------------------------------------------------
 * All content schemas are decoupled from UI presentation so local
 * placeholder datasets can later be swapped with a headless CMS,
 * markdown pipeline, or live API with zero layout changes.
 */

export type RoutePath =
  | '/'
  | '/lab'
  | '/tools'
  | '/silicon'
  | '/bio-ai'
  | '/aether-x'
  | '/aerion'
  | '/explorer'
  | '/research'
  | '/about';

export interface MediaAsset {
  id: string;
  src: string;
  alt: string;
  aspect?: '16/9' | '4/3' | '16/10' | '1/1';
  focalPoint?: string;
  caption?: string;
}

export type ContentStatus =
  | 'Active Prototype'
  | 'Experimental'
  | 'Architecture Spec'
  | 'In Review'
  | 'Archived';

export type LabCategory =
  | 'Aerospace & Physics'
  | 'Silicon & Hardware'
  | 'AI in Biology'
  | 'Biomedical & Anatomy'
  | 'Quantum Computing'
  | 'Chemistry & Materials'
  | 'Fusion & Energy'
  | 'Astrophysics & Sim'
  | 'Local AI & Systems';

export interface ProjectSpecification {
  label: string;
  value: string;
}

export interface LabProject {
  id: string;
  slug: string;
  code: string;
  name: string;
  italicAccent?: string;
  subtitle: string;
  summary: string;
  description: string;
  category: LabCategory;
  status: ContentStatus;
  year: string;
  featured: boolean;
  heroFlagship?: boolean;
  credits?: string;
  internalRoute?: string;
  liveUrl?: string;
  repoUrl?: string;
  media: MediaAsset;
  gallery: MediaAsset[];
  technologies: string[];
  features: string[];
  specifications: ProjectSpecification[];
  architectureNotes: string;
  placeholderNotice: string;
}

export type ToolCategory =
  | 'Silicon & Analysis'
  | 'Code & Architecture'
  | 'Research Utilities'
  | 'Prompt & Synthesis'
  | 'Document & Knowledge';

export type ToolIconName =
  | 'Cpu'
  | 'Layers'
  | 'Activity'
  | 'FileText'
  | 'Terminal'
  | 'ScanSearch';

export type ToolStatus = 'UI Prototype' | 'Spec Ready' | 'Planned Module';

export interface ToolInputField {
  id: string;
  label: string;
  type: 'textarea' | 'select' | 'range';
  placeholder?: string;
  options?: string[];
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  defaultValue: string | number;
}

export interface ToolPreset {
  id: string;
  label: string;
  values: Record<string, string | number>;
  previewTitle: string;
  previewSummary: string;
  structuredLines: { key: string; value: string }[];
  notes: string;
}

export interface ToolIntegrationHook {
  adapterId: string;
  expectedEndpoint: string;
  runtimeStage: string;
  schemaHint: string;
}

export interface AITool {
  id: string;
  slug: string;
  code: string;
  name: string;
  tagline: string;
  description: string;
  category: ToolCategory;
  status: ToolStatus;
  iconName: ToolIconName;
  featured: boolean;
  recentlyAdded: boolean;
  addedDate: string;
  inputs: ToolInputField[];
  samplePresets: ToolPreset[];
  capabilities: string[];
  integrationHook: ToolIntegrationHook;
}

export type ExplorerCategory =
  | 'Artificial Intelligence'
  | 'Semiconductor & Chips'
  | 'Computer Architecture'
  | 'Robotics'
  | 'Quantum Computing'
  | 'Future Technologies';

export interface ArticleSection {
  heading: string;
  body: string[];
  pullQuote?: string;
}

export interface TechArticle {
  id: string;
  slug: string;
  issueNumber: string;
  title: string;
  italicAccent?: string;
  excerpt: string;
  category: ExplorerCategory;
  publishedAt: string;
  readTime: string;
  authorLabel: string;
  featured: boolean;
  coverImage: MediaAsset;
  tags: string[];
  keyTakeaways: string[];
  sections: ArticleSection[];
}

export type ResearchType =
  | 'Research Paper'
  | 'Technical Note'
  | 'Lab Experiment';

export type ResearchCategory =
  | 'Model Architectures'
  | 'Semiconductor Physics'
  | 'Photonic Interconnects'
  | 'Systems & Compilers'
  | 'Human-AI Interfaces';

export interface ResearchObservation {
  parameter: string;
  observation: string;
}

export interface ResearchEntry {
  id: string;
  slug: string;
  referenceCode: string;
  title: string;
  abstract: string;
  type: ResearchType;
  category: ResearchCategory;
  updatedAt: string;
  status: ContentStatus;
  featured: boolean;
  coverImage: MediaAsset;
  keyQuestions: string[];
  methodology: string[];
  observations: ResearchObservation[];
  openQuestions: string[];
}

export interface NavItem {
  label: string;
  path: RoutePath;
  code: string;
  description: string;
}

export interface ArchitectureBusNode {
  id: string;
  code: string;
  label: string;
  sector: 'left' | 'right';
  slot: 0 | 1 | 2;
  subtitle: string;
  detail: string;
  targetPath: RoutePath;
  specBadge: string;
}

export interface SearchResultItem {
  id: string;
  kind: 'Project' | 'AI Tool' | 'Tech Article' | 'Research';
  title: string;
  subtitle: string;
  category: string;
  code: string;
  route: string;
}
