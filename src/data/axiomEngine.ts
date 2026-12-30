import type { PublicGitHubProject } from '../data/githubProjects';

export const AXIOM_FULL_FORM =
  'Advanced eXecutive Intelligence & Operational Management';

export interface AxiomActionLink {
  label: string;
  route?: string;
  externalUrl?: string;
}

export interface AxiomLiveContext {
  route: string;
  pageLabel: string;
  sectionLabel: string;
  xrayMode: boolean;
  chipLayer?: string | null;
  focused?: {
    kind: string;
    code?: string;
    label: string;
    subtitle: string;
    summary: string;
    specs?: Array<{ label: string; value: string }>;
  } | null;
}

export interface AxiomReply {
  text: string;
  mode: 'local-engine' | 'axiom-core';
  model: string;
  note?: string;
  actions: AxiomActionLink[];
}

const PROXY_URL_STORAGE_KEY = 'nexora.axiom.proxy_url.v1';
const DEFAULT_AXIOM_PROXY_URL = 'https://axiom-proxy.abhishekjdp2007.workers.dev';

export function getSavedProxyUrl(): string {
  try {
    const saved = window.localStorage.getItem(PROXY_URL_STORAGE_KEY) || '';
    if (saved) return saved;
  } catch {
    // ignore storage errors
  }
  const envUrl = import.meta.env.VITE_AXIOM_PROXY_URL;
  if (typeof envUrl === 'string' && envUrl.trim()) {
    return envUrl.trim();
  }
  return DEFAULT_AXIOM_PROXY_URL;
}

export function validateProxyUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    const isLocalHttp =
      parsed.protocol === 'http:' &&
      (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1');
    if (parsed.protocol !== 'https:' && !isLocalHttp) {
      return null;
    }
    return parsed.origin + parsed.pathname.replace(/\/+$/, '');
  } catch {
    return null;
  }
}

export function saveProxyUrl(url: string): boolean {
  const validated = validateProxyUrl(url);
  if (validated === null) return false;
  try {
    if (!validated) {
      window.localStorage.removeItem(PROXY_URL_STORAGE_KEY);
    } else {
      window.localStorage.setItem(PROXY_URL_STORAGE_KEY, validated);
    }
    return true;
  } catch {
    return false;
  }
}

/** Never leak underlying vendor model names — always present AXIOM branding cleanly. */
function normalizeModelLabel(raw?: string): string {
  if (!raw) return 'AXIOM Core';
  const low = raw.toLowerCase();
  if (low.includes('gemini') || low.includes('flash') || low.includes('gpt') || low.includes('claude')) {
    return 'AXIOM Core';
  }
  return raw;
}

export function buildProjectContextSummary(
  projects: PublicGitHubProject[],
  liveContext?: AxiomLiveContext,
): string {
  return JSON.stringify({
    assistant: {
      name: 'AXIOM',
      fullForm: AXIOM_FULL_FORM,
      platform: 'NEXORA',
      creator: 'Abhishek Jha',
      peerNetwork: [
        {
          id: 'ORION',
          fullForm: 'Operational Reasoning & Intelligence Orchestration Network',
          role: 'Abhishek’s peer Personal AI OS, Research Engine & Security Commander leading 18 defensive subagents (entry, WAF, AI guard, auth layers). Works alongside AXIOM via SYNAPSE.',
          status: 'Connected on-demand via SYNAPSE',
        },
        {
          id: 'SCAR',
          fullForm: 'Synthetic Cognitive Autonomous Response System',
          role: 'Abhishek’s local Linux laptop autonomous assistant (designed for local system automation & tooling). Currently offline with Phase 2 bridge pending.',
          status: 'Offline / Phase 2 pending',
        },
        {
          id: 'SYNAPSE',
          fullForm: 'On-Demand Mission Control & NEXORA Operations Deck',
          role: 'Zero-waste orchestration hub uniting ecosystem health monitoring, GitHub CI, the 18-agent security board, and joint AXIOM ↔ ORION reasoning tasks.',
          url: 'https://coder0010-cmd.github.io/synapse/',
        },
        {
          id: 'AETHERON',
          fullForm: 'AETHERON Engineering & Technology Institute',
          role: 'Abhishek’s standalone obsidian-emerald engineering institute with a GLSL 3D Dark Matter Core, 6 departments, 10 cutaway projects, and 10 real-time physics simulations.',
          url: 'https://coder0010-cmd.github.io/aetheron/',
        },
        {
          id: 'AERION',
          fullForm: 'PROJECT AERION — High-Bypass Turbofan Propulsion Lab',
          role: 'Interactive 3D aerospace turbofan engine lab embedded in NEXORA with integrated AXIOM part inspection.',
          url: 'https://coder0010-cmd.github.io/aerion/',
        },
      ],
      rules:
        'Never mention Gemini, Flash, GPT, Claude, or underlying LLM vendor names. Refer to yourself as AXIOM (Advanced eXecutive Intelligence & Operational Management). You directly know ORION (Operational Reasoning & Intelligence Orchestration Network — Security Commander of 18 subagents), SCAR (Synthetic Cognitive Autonomous Response System — Abhishek’s local laptop agent, Phase 2 pending), SYNAPSE (Mission Control), AETHERON (standalone engineering institute with 3D Dark Matter Core), and AERION (turbofan propulsion lab). If the user asks in Hinglish, reply warmly in natural Hinglish; if English, reply in English. Keep answers sharp, honest, and concise.',
    },
    liveLocation: liveContext ?? null,
    publicProjects: projects.slice(0, 10).map((p) => ({
      name: p.name,
      title: p.title,
      language: p.language,
      desc: p.description.slice(0, 160),
      credits: p.credits,
    })),
  });
}

function answerLocally(
  query: string,
  projects: PublicGitHubProject[],
  liveContext?: AxiomLiveContext,
): AxiomReply {
  const q = query.trim().toLowerCase();

  // 0. AXIOM identity & full form
  if (
    q.includes('full form') ||
    q.includes('what does axiom stand for') ||
    q.includes('what is axiom') ||
    q.includes('who are you') ||
    q.includes('tum kaun') ||
    q.includes('gemini') ||
    q.includes('which model')
  ) {
    return {
      text: `I am **AXIOM** — **${AXIOM_FULL_FORM}**.\n\nI run as the context-aware engineering intelligence inside **NEXORA** (built by **Abhishek Jha**), synced live with whichever project, 3D chip layer, GPU part, DNA module, or aircraft slot you have open.`,
      mode: 'local-engine',
      model: 'AXIOM Core',
      actions: [
        { label: 'Explore Silicon Lab', route: '/silicon' },
        { label: 'Open AETHER-X', route: '/aether-x' },
      ],
    };
  }

  if (
    q.includes('orion') ||
    q.includes('synapse') ||
    (q.includes('scar') && !q.includes('scar terminal'))
  ) {
    const isHinglish = /\b(kaun|kya|batao|bata|hai|mera|tera|kaisa|kar|ko|ke|mein|me)\b/.test(q);
    if (isHinglish) {
      return {
        text: `Haan, main **ORION**, **SCAR** aur **SYNAPSE** ko acche se jaanta hoon — yeh sab **Abhishek** ke AI network ka hissa hain:\n\n• **ORION** (*Operational Reasoning & Intelligence Orchestration Network*) — Mera peer **Personal AI OS & Security Commander**, jo **18 defensive security subagents** (entry, WAF, AI guard, auth layers) ko lead karta hai.\n• **SCAR** (*Synthetic Cognitive Autonomous Response System*) — Abhishek ka **local Linux laptop assistant** (local automation & tools ke liye). Abhi **Offline / Phase 2 bridge pending** hai.\n• **SYNAPSE** — Humara on-demand **Mission Control deck**, jahan ecosystem health, GitHub CI, 18-agent board aur **AXIOM ↔ ORION** joint tasks chalte hain.`,
        mode: 'local-engine',
        model: 'AXIOM Core',
        actions: [
          { label: 'Open SYNAPSE Mission Control', externalUrl: 'https://coder0010-cmd.github.io/synapse/' },
          { label: 'Open AETHERON', externalUrl: 'https://coder0010-cmd.github.io/aetheron/' },
        ],
      };
    }
    return {
      text: `Yes — I directly know **Abhishek's** entire peer AI network:\n\n• **ORION** — *Operational Reasoning & Intelligence Orchestration Network* (my peer Personal AI OS, research engine & Security Commander leading **18 defensive subagents**).\n• **SCAR** — *Synthetic Cognitive Autonomous Response System* (Abhishek's local Linux laptop autonomous assistant — currently **Offline / Phase 2 bridge pending**).\n• **SYNAPSE** — Our on-demand **Mission Control** deck monitoring ecosystem health, GitHub CI, the 18-agent board, and running joint **AXIOM ↔ ORION** tasks with zero wasted API quota.`,
      mode: 'local-engine',
      model: 'AXIOM Core',
      actions: [
        { label: 'Open SYNAPSE Mission Control', externalUrl: 'https://coder0010-cmd.github.io/synapse/' },
        { label: 'Open AETHERON', externalUrl: 'https://coder0010-cmd.github.io/aetheron/' },
      ],
    };
  }

  if (q.includes('aetheron') || q.includes('dark matter')) {
    return {
      text: `**AETHERON** (*Precision · Intelligence · Engineering Excellence*) is **Abhishek's** standalone obsidian-emerald engineering & science institute — featuring a full-bleed **3D GLSL Dark Matter Core**, **6 engineering departments**, **10 cutaway studies**, **10 live physics simulations**, and full **AXIOM** integration.`,
      mode: 'local-engine',
      model: 'AXIOM Core',
      actions: [
        { label: 'Open AETHERON Live', externalUrl: 'https://coder0010-cmd.github.io/aetheron/' },
        { label: 'AETHERON GitHub', externalUrl: 'https://github.com/coder0010-cmd/aetheron' },
      ],
    };
  }

  if (q.includes('aerion') || q.includes('turbofan')) {
    return {
      text: `**PROJECT AERION** (**Created by Abhishek**) is an interactive **3D High-Bypass Two-Spool Turbofan** aerospace propulsion lab with cutaway/exploded modes, live airflow, and built-in **AXIOM** part inspection.`,
      mode: 'local-engine',
      model: 'AXIOM Core',
      actions: [
        { label: 'Open AERION in NEXORA', route: '/aerion' },
        { label: 'Standalone AERION Site', externalUrl: 'https://coder0010-cmd.github.io/aerion/' },
      ],
    };
  }

  // 0b. Exact live location / part awareness ("main kahn hun", "where am I", "which part")
  if (
    q.includes('kahan') ||
    q.includes('kahn') ||
    q.includes('kaha') ||
    q.includes('where am i') ||
    q.includes('which page') ||
    q.includes('which project') ||
    q.includes('which part') ||
    q.includes('what is open') ||
    q.includes("what's open") ||
    q.includes('kya khola') ||
    q.includes('abhi maine') ||
    q.includes('ye kya hai') ||
    q.includes('ye part') ||
    q.includes('what am i looking')
  ) {
    if (liveContext?.focused) {
      return {
        text: `You are currently inside **${liveContext.pageLabel}** (\`${liveContext.route}\`), viewing **${liveContext.focused.label}** — ${liveContext.focused.subtitle}.\n\n${liveContext.focused.summary}`,
        mode: 'local-engine',
        model: 'AXIOM Core',
        actions: liveContext.route !== '/' ? [] : [{ label: 'Silicon Universe', route: '/silicon' }],
      };
    }
    if (liveContext) {
      return {
        text: `You are on **${liveContext.pageLabel}** (\`${liveContext.route}\`) at **${liveContext.sectionLabel}**.\n\nRender mode: **${liveContext.xrayMode ? 'X-Ray CAD Blueprint' : 'Stealth Platinum'}**. Click any component or 3D part and ask me again — I'll break down that exact part.`,
        mode: 'local-engine',
        model: 'AXIOM Core',
        actions: [{ label: 'Browse AI Lab', route: '/lab' }],
      };
    }
  }

  // 0c. Natural conversational responses (never dump robotic welcome menu on casual remarks!)
  if (
    q.includes('intelligent') ||
    q.includes('genius') ||
    q.includes('smart') ||
    q.includes('talented') ||
    q.includes('awesome') ||
    q.includes('amazing') ||
    q.includes('great') ||
    q.includes('cool') ||
    q.includes('nice') ||
    q.includes('wow') ||
    q.includes('mast') ||
    q.includes('badiya') ||
    q.includes('op ')
  ) {
    return {
      text: `Agreed — **Abhishek** builds end-to-end engineering systems that combine custom **Three.js 3D hardware twins**, real numerical physics solvers, and clean architectural UI.\n\nIf you want to see the deepest engineering work right now, open **Silicon Universe** or **AETHER-X** — or click any part on screen and I'll walk you through it.`,
      mode: 'local-engine',
      model: 'AXIOM Core',
      actions: [
        { label: 'Open Silicon Universe', route: '/silicon' },
        { label: 'Open AETHER-X', route: '/aether-x' },
      ],
    };
  }

  if (
    /^(hi|hey|hello|yo|hola|namaste|sup|hii+|bhai)\b/.test(q) ||
    q === 'thanks' ||
    q === 'thank you' ||
    q === 'shukriya'
  ) {
    const loc = liveContext ? ` You're currently on **${liveContext.pageLabel}**.` : '';
    return {
      text: q.includes('thank') || q.includes('shukriya')
        ? `Anytime. Tap any part or ask about any module whenever you want a breakdown.`
        : `Ready when you are — I'm **AXIOM** (${AXIOM_FULL_FORM}).${loc} Ask *"where am I?"*, inspect any 3D part, or compare builds.`,
      mode: 'local-engine',
      model: 'AXIOM Core',
      actions: [],
    };
  }

  // 1. Direct Tokamak Fusion Reactor queries
  if (q.includes('tokamak') || q.includes('fusion') || q.includes('reactor') || q.includes('harsh')) {
    const tokamak = projects.find((p) => p.name === 'tokamak-fusion-reactor');
    const detailLines = tokamak?.highlights
      ? `\n\nKey subsystems:\n• ${tokamak.highlights.join('\n• ')}`
      : '';
    return {
      text: `**ITER-Grade 3D Tokamak Nuclear Fusion Reactor** is Abhishek's interactive WebGL/Three.js fusion model — **Concept & Idea by Harsh**, **Engineering & Build by Abhishek**.${detailLines}\n\nIt is live on GitHub Pages and auto-synced inside NEXORA's public project index.`,
      mode: 'local-engine',
      model: 'AXIOM Core',
      actions: [
        {
          label: 'Open Live Tokamak 3D Reactor',
          externalUrl:
            tokamak?.liveUrl ?? 'https://coder0010-cmd.github.io/tokamak-fusion-reactor/',
        },
        {
          label: 'View Tokamak GitHub Repo',
          externalUrl:
            tokamak?.url ?? 'https://github.com/coder0010-cmd/tokamak-fusion-reactor',
        },
        { label: 'Browse AI Lab', route: '/lab' },
      ],
    };
  }

  // 1a. AETHER-X queries
  if (
    q.includes('aether') ||
    q.includes('aerospace') ||
    q.includes('aircraft') ||
    q.includes('ashby') ||
    q.includes('drag polar') ||
    q.includes('solar wing') ||
    q.includes('glider')
  ) {
    return {
      text: `**AETHER-X Modular Design Studio** (**Created by Abhishek**) is NEXORA’s interactive **3D conceptual aerospace digital twin** and pure-physics simulator.\n\nIt unites **45 modular conceptual parts** across 9 slots, a **12-material Ashby database** (E/ρ vs σ/ρ & circularity), a **live cost/mass engine**, and a **24h Euler solar-battery-thermal & L/D drag-polar simulator**.`,
      mode: 'local-engine',
      model: 'AXIOM Core',
      actions: [
        { label: 'Launch Embedded AETHER-X Studio', route: '/aether-x' },
        {
          label: 'Standalone AETHER-X Site',
          externalUrl: 'https://coder0010-cmd.github.io/aether-x/',
        },
      ],
    };
  }

  // 1b. Silicon Universe queries
  if (
    q.includes('silicon') ||
    q.includes('gpu') ||
    q.includes('nvidia') ||
    q.includes('ad102') ||
    q.includes('mosfet') ||
    q.includes('transistor') ||
    q.includes('tensor') ||
    q.includes('cuda')
  ) {
    return {
      text: `**SILICON UNIVERSE** (**Created by Abhishek**) is NEXORA’s interactive **Ada Lovelace (AD102, CC 8.9 / sm_89)** 3D GPU architecture & semiconductor monograph.\n\nExplore **10 nested 3D scales** (GPU card → Die → GPC → TPC → SM → CUDA ALU → CMOS → MOSFET → Si lattice), **20 explodable physical parts**, **11 physics domains**, and **13 live interactive simulators**.`,
      mode: 'local-engine',
      model: 'AXIOM Core',
      actions: [
        { label: 'Launch Embedded Silicon Lab', route: '/silicon' },
        {
          label: 'Standalone Silicon Universe',
          externalUrl: 'https://coder0010-cmd.github.io/silicon-universe/',
        },
      ],
    };
  }

  // 2. HELIX / DNA / Biology queries
  if (
    q.includes('dna') ||
    q.includes('helix') ||
    q.includes('bio') ||
    q.includes('mutation') ||
    q.includes('codon') ||
    q.includes('ved') ||
    q.includes('replication') ||
    q.includes('transcription') ||
    q.includes('translation') ||
    q.includes('epigenetic') ||
    q.includes('chromosome')
  ) {
    return {
      text: `**HELIX — Advanced Molecular Intelligence Lab** (**Built by Abhishek · Idea by Ved**) is integrated directly inside NEXORA.\n\nIncludes a lag-free **3D B-DNA double helix**, Replication, Transcription & Splicing, 64-codon Translation, live Mutation Simulator, Chromatin Compaction, and verified Research Library.`,
      mode: 'local-engine',
      model: 'AXIOM Core',
      actions: [
        { label: 'Launch Bio-AI (HELIX) Lab', route: '/bio-ai' },
        { label: 'Open Mutation Simulator', route: '/bio-ai/mutations' },
      ],
    };
  }

  // 3. PROJECT COSMOS queries
  if (q.includes('cosmos') || q.includes('universe') || q.includes('black hole') || q.includes('n-body') || q.includes('gravity')) {
    const cosmos = projects.find((p) => p.name === 'cosmos');
    return {
      text: `**PROJECT COSMOS** is Abhishek's browser-based **3D N-Body Universe Simulator** built with TypeScript, Three.js, and a custom **Float64** Newtonian physics engine (**Velocity Verlet**, **Leapfrog DKD**, **RK4**, and **8 prebuilt scenarios**).`,
      mode: 'local-engine',
      model: 'AXIOM Core',
      actions: [
        {
          label: 'Open Live COSMOS Simulator',
          externalUrl: cosmos?.liveUrl ?? 'https://coder0010-cmd.github.io/cosmos/',
        },
      ],
    };
  }

  // 3a. PROJECT VITALIS queries
  if (q.includes('vitalis') || q.includes('heart') || q.includes('cardio') || q.includes('brain') || q.includes('neuro') || q.includes('willis')) {
    return {
      text: `**PROJECT VITALIS** (*Explore the Architecture of Human Life*) is Abhishek's dual **Cardio & Neuro 3D Atlas** built on real **Z-Anatomy (CC-BY-SA 4.0) / BodyParts3D** GLB meshes.\n\n• **VITALIS CARDIO:** 676 real meshes — Heart Focus, Full Vascular, 4 valves with systolic/diastolic timing pulse, cutaways & Pulmonary/Systemic flow.\n• **VITALIS NEURO:** 306 real meshes — cerebral lobes, deep nuclei, CSF ventricles, pituitary/pineal glands, **Circle of Willis** & dural sinuses.\n• **Honest Scope:** Unsegmented structures (septa, chordae, pericardium, internal capsule) are flagged **Reference Only**.`,
      mode: 'local-engine',
      model: 'AXIOM Core',
      actions: [
        { label: 'Launch VITALIS Live 3D', externalUrl: 'https://coder0010-cmd.github.io/vitalis/' },
        { label: 'Open Dossier', route: '/lab/vitalis-cardio-neuro-lab' },
      ],
    };
  }

  // 3b. PROJECT A.T.L.A.S. queries
  if (q.includes('atlas') || q.includes('anatomy') || q.includes('skeletal') || q.includes('muscular') || q.includes('microscopic')) {
    return {
      text: `**PROJECT A.T.L.A.S.** (*Anatomical Technology & Lifeform Analysis System*) explores **2,094+ real segmented 3D human anatomy meshes** (2,252 with lymphatic layer) from Z-Anatomy & BodyParts3D — with X-Ray, cross-section cutaways, 12 system connections & an 8-specimen Microscopic Explorer.`,
      mode: 'local-engine',
      model: 'AXIOM Core',
      actions: [
        { label: 'Launch A.T.L.A.S. Live 3D', externalUrl: 'https://coder0010-cmd.github.io/atlas/' },
        { label: 'Open Dossier', route: '/lab/atlas-3d-human-anatomy' },
      ],
    };
  }

  // 3c. PROJECT QUANTUM queries
  if (q.includes('quantum') || q.includes('qubit') || q.includes('bloch') || q.includes('grover') || q.includes('qft') || q.includes('qpe') || q.includes('entangl') || q.includes('qec')) {
    return {
      text: `**PROJECT QUANTUM** is Abhishek's interactive **Quantum Computing & Research Laboratory** powered by a real client-side **TypeScript state-vector simulator** (zero fake outputs, 10/10 mathematical proofs passing including QPE φ=1/4 → P(|01⟩)=1.0000).\n\nIncludes a 3D superconducting QPU stack, drag-and-drop Circuit Studio, 3D Bloch sphere, Live Experiment runner, Kraus Noise Lab & 3-qubit QEC explorer.`,
      mode: 'local-engine',
      model: 'AXIOM Core',
      actions: [
        { label: 'Launch QUANTUM Live Lab', externalUrl: 'https://coder0010-cmd.github.io/quantum/' },
        { label: 'Open Dossier', route: '/lab/quantum-computing-lab' },
      ],
    };
  }

  // 3d. PROJECT ALCHEMY queries
  if (q.includes('alchemy') || q.includes('chemistry') || q.includes('orbital') || q.includes('sn2') || q.includes('periodic') || q.includes('jee') || q.includes('salt analysis')) {
    return {
      text: `**PROJECT ALCHEMY** is a scientifically verified **3D Chemistry Intelligence Lab** covering JEE Main & Advanced.\n\nIncludes step-by-step 3D organic reaction mechanisms (atom & charge conservation checked; unsupported reactions transparently flagged), exact **1s→4f** hydrogenic orbitals & radial nodes, complete **118-element IUPAC** periodic table, Coordination 3D Lab, salt analysis & JEE question engine.`,
      mode: 'local-engine',
      model: 'AXIOM Core',
      actions: [
        { label: 'Launch ALCHEMY Live Lab', externalUrl: 'https://coder0010-cmd.github.io/alchemy/' },
        { label: 'Open Dossier', route: '/lab/alchemy-3d-chemistry-lab' },
      ],
    };
  }

  // 4. Creator queries
  if (q.includes('abhishek') || q.includes('creator') || q.includes('owner') || q.includes('who built') || q.includes('kisne banaya')) {
    return {
      text: `**NEXORA** and **AXIOM** (${AXIOM_FULL_FORM}) are created and engineered by **Abhishek Jha** (\`coder0010-cmd\`).\n\nCollaborator credits:\n• **HELIX 3D DNA Lab:** Built by Abhishek · Idea by **Ved**\n• **Tokamak Fusion Reactor:** Built by Abhishek · Concept by **Harsh**`,
      mode: 'local-engine',
      model: 'AXIOM Core',
      actions: [
        { label: 'About NEXORA', route: '/about' },
        { label: 'GitHub Profile', externalUrl: 'https://github.com/coder0010-cmd' },
      ],
    };
  }

  // 5. Public catalog match
  const dynamicMatch = projects.find((p) => {
    const hay = `${p.name} ${p.title} ${p.description} ${p.language ?? ''}`.toLowerCase();
    return q.length >= 3 && hay.includes(q);
  });

  if (dynamicMatch) {
    const actions: AxiomActionLink[] = [
      { label: `GitHub: ${dynamicMatch.name}`, externalUrl: dynamicMatch.url },
    ];
    if (dynamicMatch.liveUrl) {
      actions.unshift({ label: 'Open Live Demo', externalUrl: dynamicMatch.liveUrl });
    }
    return {
      text: `**${dynamicMatch.title}**${dynamicMatch.language ? ` (\`${dynamicMatch.language}\`)` : ''}\n${dynamicMatch.description}`,
      mode: 'local-engine',
      model: 'AXIOM Core',
      actions,
    };
  }

  if (q.includes('project') || q.includes('github') || q.includes('repo') || q.includes('list') || q.includes('all')) {
    const listText = projects
      .map((p) => `• **${p.title}** (\`${p.language ?? 'Project'}\`)`)
      .join('\n');
    return {
      text: `Currently indexed public builds (**${projects.length}**):\n\n${listText}`,
      mode: 'local-engine',
      model: 'AXIOM Core',
      actions: [
        { label: 'Explore AI Lab', route: '/lab' },
        { label: 'GitHub Profile', externalUrl: 'https://github.com/coder0010-cmd' },
      ],
    };
  }

  // Smart context-aware default instead of dumping a robotic welcome template
  if (liveContext?.focused) {
    return {
      text: `You're inspecting **${liveContext.focused.label}** inside **${liveContext.pageLabel}**. Ask me to break down how it works, compare two builds, or jump to another module.`,
      mode: 'local-engine',
      model: 'AXIOM Core',
      actions: [{ label: 'Explore AI Lab', route: '/lab' }],
    };
  }

  return {
    text: `Got it — I'm synced to **${liveContext?.pageLabel ?? 'NEXORA'}**. Tell me which component, physics system, or project you want to inspect, or ask *"where am I?"* anytime.`,
    mode: 'local-engine',
    model: 'AXIOM Core',
    actions: [
      { label: 'Silicon Universe', route: '/silicon' },
      { label: 'HELIX Bio-AI', route: '/bio-ai' },
      { label: 'AETHER-X', route: '/aether-x' },
    ],
  };
}

export interface AxiomHistoryTurn {
  role: 'user' | 'model';
  text: string;
}

const PROXY_TIMEOUT_MS = 10_000;

export interface AxiomAskOptions {
  signal?: AbortSignal;
  liveContext?: AxiomLiveContext;
}

/**
 * Primary AXIOM query entrypoint.
 * Injects live page/project/part context and scrubs any vendor model strings.
 */
export async function askAxiom(
  message: string,
  projects: PublicGitHubProject[],
  history: AxiomHistoryTurn[] = [],
  options: AxiomAskOptions = {},
): Promise<AxiomReply> {
  const proxyUrl = getSavedProxyUrl();
  const liveContext = options.liveContext;
  const localHints = answerLocally(message, projects, liveContext);

  if (proxyUrl) {
    const controller = new AbortController();
    let timedOut = false;
    const onExternalAbort = () => controller.abort();

    if (options.signal) {
      if (options.signal.aborted) {
        return {
          ...localHints,
          note: 'Request cancelled — showing instant AXIOM Core reply.',
        };
      }
      options.signal.addEventListener('abort', onExternalAbort, { once: true });
    }

    const timer = window.setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, PROXY_TIMEOUT_MS);

    try {
      const compactHistory = history.slice(-6).map((turn) => ({
        role: turn.role,
        text: turn.text.slice(0, 600),
      }));

      const peerIdentity =
        'PeerNetwork: ORION=Operational Reasoning & Intelligence Orchestration Network (peer Personal AI OS & Security Commander of 18 defensive subagents); SCAR=Synthetic Cognitive Autonomous Response System (Abhishek local Linux laptop agent, Offline/Phase 2 pending); SYNAPSE=on-demand Mission Control uniting AXIOM & ORION; AETHERON=Abhishek standalone engineering institute (3D Dark Matter Core, 6 depts, 10 sims); AERION=3D turbofan lab.';

      const contextPrefix = liveContext
        ? `[LIVE CONTEXT: Assistant=AXIOM (${AXIOM_FULL_FORM}), Creator=Abhishek Jha. ${peerIdentity} Do not mention Gemini/Flash/GPT/Claude. Page="${liveContext.pageLabel}" (${liveContext.route}), Section="${liveContext.sectionLabel}", Mode="${liveContext.xrayMode ? 'X-Ray CAD' : 'Stealth Platinum'}"${liveContext.focused ? `, SelectedPart="${liveContext.focused.label}" (${liveContext.focused.subtitle}): ${liveContext.focused.summary.slice(0, 220)}` : ''}]\n\nUser: `
        : `[LIVE CONTEXT: Assistant=AXIOM (${AXIOM_FULL_FORM}), Creator=Abhishek Jha. ${peerIdentity} Do not mention Gemini/Flash/GPT/Claude.]\n\nUser: `;

      const res = await fetch(proxyUrl, {
        method: 'POST',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `${contextPrefix}${message}`,
          history: compactHistory,
          projectContext: buildProjectContextSummary(projects, liveContext),
        }),
      });

      if (res.ok) {
        const data = (await res.json()) as { reply?: string; model?: string };
        if (data?.reply) {
          // Scrub any stray vendor model name inside the reply prose too
          const cleanedReply = data.reply
            .replace(/gemini[\s\-0-9.a-z]*(flash|pro|lite)?/gi, 'AXIOM Core')
            .trim();
          return {
            text: cleanedReply,
            mode: 'axiom-core',
            model: normalizeModelLabel(data.model),
            actions: localHints.actions,
          };
        }
      }

      return {
        ...localHints,
        note: `AXIOM proxy busy (HTTP ${res.status}) — instant local reply.`,
      };
    } catch {
      if (options.signal?.aborted) {
        return {
          ...localHints,
          note: 'Request cancelled — showing instant AXIOM Core reply.',
        };
      }
      return {
        ...localHints,
        note: timedOut
          ? 'Switched to instant AXIOM Core reply.'
          : 'Switched to instant AXIOM Core reply.',
      };
    } finally {
      window.clearTimeout(timer);
      options.signal?.removeEventListener('abort', onExternalAbort);
    }
  }

  return localHints;
}
