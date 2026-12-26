import type { PublicGitHubProject } from '../data/githubProjects';

export interface AxiomActionLink {
  label: string;
  route?: string;
  externalUrl?: string;
}

export interface AxiomReply {
  text: string;
  mode: 'local-engine' | 'gemini-proxy';
  model?: string;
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

export function buildProjectContextSummary(projects: PublicGitHubProject[]): string {
  return JSON.stringify(
    projects.slice(0, 10).map((p) => ({
      name: p.name,
      title: p.title,
      language: p.language,
      desc: p.description.slice(0, 160),
      credits: p.credits,
    })),
  );
}

/**
 * Local deterministic intelligence for AXIOM when no Cloudflare Worker
 * proxy is attached yet. Zero API keys required, zero secret exposure.
 * Also handles instant navigation actions and live-synced GitHub projects.
 */
function answerLocally(
  query: string,
  projects: PublicGitHubProject[],
): AxiomReply {
  const q = query.trim().toLowerCase();

  // 1. Direct Tokamak Fusion Reactor queries
  if (q.includes('tokamak') || q.includes('fusion') || q.includes('reactor') || q.includes('harsh')) {
    const tokamak = projects.find((p) => p.name === 'tokamak-fusion-reactor');
    const detailLines = tokamak?.highlights
      ? `\n\nKey subsystems:\n• ${tokamak.highlights.join('\n• ')}`
      : '';
    return {
      text: `**ITER-Grade 3D Tokamak Nuclear Fusion Reactor** is Abhishek's interactive WebGL/Three.js fusion model — **Concept & Idea by Harsh**, **Engineering & Build by Abhishek**.${detailLines}\n\nIt is live on GitHub Pages and auto-synced inside NEXORA's GitHub Project Index.`,
      mode: 'local-engine',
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

  // 1a. AETHER-X / Aerospace / Solar Aircraft / Ashby queries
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
      text: `**AETHER-X Modular Design Studio** (**Created by Abhishek**) is NEXORA’s educational **3D conceptual aerospace digital twin** and pure-physics simulator.\n\nIt unites **45 modular conceptual parts** across 9 slots, a **12-material Ashby database** (E/ρ vs σ/ρ & circularity), a **zero-hardcoded live cost/mass engine**, and a **24h Euler solar-battery-thermal & dimensionless L/D drag-polar simulator**.`,
      mode: 'local-engine',
      actions: [
        { label: 'Launch Embedded AETHER-X Studio', route: '/aether-x' },
        {
          label: 'Standalone AETHER-X Site',
          externalUrl: 'https://coder0010-cmd.github.io/aether-x/',
        },
        {
          label: 'GitHub Repo',
          externalUrl: 'https://github.com/coder0010-cmd/aether-x',
        },
      ],
    };
  }

  // 1b. Silicon Universe / GPU / Chip / MOSFET queries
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
      text: `**SILICON UNIVERSE** (**Created by Abhishek**) is NEXORA’s interactive **Ada Lovelace (AD102, CC 8.9 / sm_89)** 3D GPU architecture & semiconductor monograph.\n\nExplore **10 nested 3D scales** (GPU card → Die → GPC → TPC → SM → CUDA ALU → CMOS → MOSFET → Si lattice), **20 explodable physical parts**, **11 physics domains (A–K)**, and **13 live interactive simulators**.`,
      mode: 'local-engine',
      actions: [
        { label: 'Launch Embedded Silicon Lab', route: '/silicon' },
        {
          label: 'Standalone Silicon Universe',
          externalUrl: 'https://coder0010-cmd.github.io/silicon-universe/',
        },
        {
          label: 'GitHub Repo',
          externalUrl: 'https://github.com/coder0010-cmd/silicon-universe',
        },
      ],
    };
  }

  // 2. HELIX / DNA / Biology / Mutation queries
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
    q.includes('chromosome') ||
    q.includes('adenine') ||
    q.includes('guanine') ||
    q.includes('thymine') ||
    q.includes('cytosine') ||
    q.includes('groove')
  ) {
    if (q.includes('mutation') || q.includes('nonsense') || q.includes('frameshift') || q.includes('missense')) {
      return {
        text: `The **Genetic Mutation Simulator** inside NEXORA's integrated **HELIX Bio-AI Lab** lets you test **Substitutions** (Silent, Missense, Nonsense) and **Indels** (Frameshift Insertion/Deletion) with live DNA → mRNA → amino acid before/after comparison.\n\nRemember: mutations are biologically diverse — many are neutral, some adaptive, and some harmful depending on context.`,
        mode: 'local-engine',
        actions: [
          { label: 'Open Mutation Simulator', route: '/bio-ai/mutations' },
          { label: 'Open Full Bio-AI Lab', route: '/bio-ai' },
        ],
      };
    }

    return {
      text: `**HELIX — Advanced Molecular Intelligence Lab** (**Built by Abhishek · Idea by Ved**) is integrated directly under NEXORA's **Use of AI in Biology** section.\n\nIt includes a lag-free **3D B-DNA double helix** (~2.0 nm diameter, ~3.4 nm pitch, ~10.5 bp/turn, asymmetric Major ~2.2 nm & Minor ~1.2 nm grooves), 2D ring schematics, DNA Replication, Transcription & Splicing, 64-codon Translation, Chromatin Compaction, Epigenetics, and a verified Research Library.`,
      mode: 'local-engine',
      actions: [
        { label: 'Launch Bio-AI (HELIX) Lab', route: '/bio-ai' },
        { label: 'Open Mutation Simulator', route: '/bio-ai/mutations' },
        {
          label: 'Standalone HELIX Site',
          externalUrl: 'https://coder0010-cmd.github.io/helix/',
        },
      ],
    };
  }

  // 3. PROJECT COSMOS queries
  if (q.includes('cosmos') || q.includes('universe') || q.includes('black hole') || q.includes('n-body') || q.includes('gravity')) {
    const cosmos = projects.find((p) => p.name === 'cosmos');
    return {
      text: `**PROJECT COSMOS** is Abhishek's browser-based **3D N-Body Universe Simulator** built with TypeScript, Three.js, and a custom **Float64** Newtonian & pseudo-Newtonian physics engine.\n\nFeatures include **Velocity Verlet**, **Leapfrog DKD**, and **RK4** integrators, **8 prebuilt scenarios** (including Solar System, Three-Body Figure-8, and Sgr A* Black Hole with lensing & accretion shaders), and zero external runtime APIs.`,
      mode: 'local-engine',
      actions: [
        {
          label: 'Open Live COSMOS Simulator',
          externalUrl: cosmos?.liveUrl ?? 'https://coder0010-cmd.github.io/cosmos/',
        },
        {
          label: 'View COSMOS GitHub Repo',
          externalUrl: cosmos?.url ?? 'https://github.com/coder0010-cmd/cosmos',
        },
      ],
    };
  }

  // 4. PROJECT MIRROR queries
  if (q.includes('mirror') || q.includes('tauri') || q.includes('rust') || q.includes('sqlite')) {
    const mirror = projects.find((p) => p.name === 'project-mirror');
    return {
      text: `**PROJECT MIRROR** is Abhishek's lightweight, local-first AI-assisted personality and behavioural evidence desktop app engineered specifically for **4 GB RAM Linux systems** using **Tauri 2 + React + Rust + SQLite** (~4 MB page cache cap), offline PII redaction, pure-Rust PDF export, and OS Secret Service key storage.`,
      mode: 'local-engine',
      actions: [
        {
          label: 'View PROJECT MIRROR Repo',
          externalUrl:
            mirror?.url ?? 'https://github.com/coder0010-cmd/project-mirror',
        },
      ],
    };
  }

  // 5. Security / API Key / SCAR queries
  if (q.includes('security') || q.includes('hack') || q.includes('api') || q.includes('key') || q.includes('gemini') || q.includes('scar')) {
    return {
      text: `**Security-First Architecture:**\n• Your **Gemini API key is NEVER placed** in React code, browser storage, or GitHub.\n• Live AI mode connects only to your **Cloudflare Worker Proxy** (\`axiom-proxy/\`), where the key stays encrypted inside Cloudflare Secrets with strict CORS allowlisting and rate limiting.\n• Your personal **SCAR** system and laptop remain completely isolated.\n• NEXORA also enforces a strict **Content Security Policy (CSP)**, HTTPS on GitHub Pages, and **Dependabot** vulnerability alerts.`,
      mode: 'local-engine',
      actions: [{ label: 'Inspect AI Tools', route: '/tools' }],
    };
  }

  // 6. Creator / Owner / Abhishek queries
  if (q.includes('abhishek') || q.includes('creator') || q.includes('owner') || q.includes('who built') || q.includes('kisne banaya') || q.includes('kaun')) {
    return {
      text: `**NEXORA** (and **AXIOM**) is created, engineered, and owned by **Abhishek Jha** (\`coder0010-cmd\`).\n\nCollaborator idea credits across integrated/linked projects:\n• **HELIX 3D DNA Lab:** Built by Abhishek · Idea by **Ved**\n• **Tokamak Fusion Reactor:** Built by Abhishek · Concept by **Harsh**`,
      mode: 'local-engine',
      actions: [
        { label: 'About NEXORA', route: '/about' },
        {
          label: 'GitHub Profile',
          externalUrl: 'https://github.com/coder0010-cmd',
        },
      ],
    };
  }

  // 7. Tools / Explorer / Research navigation commands
  if (q.includes('tool')) {
    return {
      text: 'Opening **AI Tools** — modular frontend workbenches (Silicon Die Budgeter, Architecture Spec Studio, Paper Distiller, Bottleneck Modeler) architected with clean runtime hooks.',
      mode: 'local-engine',
      actions: [{ label: 'Open AI Tools', route: '/tools' }],
    };
  }
  if (q.includes('research') || q.includes('paper') || q.includes('note')) {
    return {
      text: 'NEXORA’s **Research Archive** organizes technical notes, hypotheses, methodology logs, and open hardware-software questions.',
      mode: 'local-engine',
      actions: [{ label: 'Open Research Archive', route: '/research' }],
    };
  }
  if (q.includes('semiconductor') || q.includes('chip') || q.includes('photonic') || q.includes('quantum') || q.includes('explorer')) {
    return {
      text: 'Explore **Tech Explorer** for editorial dispatches across AI, Semiconductors & Chips, Computer Architecture, Robotics, Quantum Computing, and Future Technologies.',
      mode: 'local-engine',
      actions: [{ label: 'Open Tech Explorer', route: '/explorer' }],
    };
  }

  // 8. General Project List / Auto-Sync Match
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
      text: `**${dynamicMatch.title}**${dynamicMatch.language ? ` (\`${dynamicMatch.language}\`)` : ''}\n${dynamicMatch.description}${dynamicMatch.credits ? `\n\nCredits: ${dynamicMatch.credits}` : ''}`,
      mode: 'local-engine',
      actions,
    };
  }

  if (q.includes('project') || q.includes('github') || q.includes('repo') || q.includes('list') || q.includes('all')) {
    const listText = projects
      .map((p) => `• **${p.title}** (\`${p.language ?? 'Project'}\`)`)
      .join('\n');
    return {
      text: `Here are the **${projects.length} public GitHub projects** currently indexed by AXIOM (auto-synced from \`coder0010-cmd\`):\n\n${listText}\n\nAny new public repository Abhishek publishes on GitHub appears here automatically.`,
      mode: 'local-engine',
      actions: [
        { label: 'Explore AI Lab', route: '/lab' },
        { label: 'GitHub Profile', externalUrl: 'https://github.com/coder0010-cmd' },
      ],
    };
  }

  // Default intelligent overview
  return {
    text: `I am **AXIOM**, the intelligence layer inside **NEXORA** (created by **Abhishek**).\n\nRight now I am running in **Zero-Key Local Mode** with **${projects.length} live-synced public GitHub projects** (including **Tokamak Fusion Reactor**, **HELIX 3D DNA Lab**, **PROJECT COSMOS**, and **PROJECT MIRROR**).\n\nTry asking:\n• "Tell me about Tokamak Fusion Reactor"\n• "Open DNA mutation simulator"\n• "Show all GitHub projects"\n• "Who built NEXORA?"`,
    mode: 'local-engine',
    actions: [
      { label: 'Open AI in Biology (HELIX)', route: '/bio-ai' },
      { label: 'Explore AI Lab', route: '/lab' },
      {
        label: 'Live Tokamak Reactor',
        externalUrl: 'https://coder0010-cmd.github.io/tokamak-fusion-reactor/',
      },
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
}

/**
 * Primary AXIOM query entrypoint.
 * If a secure HTTPS Cloudflare Worker Proxy URL is configured,
 * requests route through the worker (where Gemini API key stays encrypted)
 * with a hard 10s timeout so the UI never stalls on "AXIOM is thinking...".
 * Otherwise (or on timeout/failure) responds immediately with local intelligence.
 */
export async function askAxiom(
  message: string,
  projects: PublicGitHubProject[],
  history: AxiomHistoryTurn[] = [],
  options: AxiomAskOptions = {},
): Promise<AxiomReply> {
  const proxyUrl = getSavedProxyUrl();
  const localHints = answerLocally(message, projects);

  if (proxyUrl) {
    const controller = new AbortController();
    let timedOut = false;
    const onExternalAbort = () => controller.abort();

    if (options.signal) {
      if (options.signal.aborted) {
        return {
          ...localHints,
          note: 'Request cancelled — showing instant local response.',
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

      const res = await fetch(proxyUrl, {
        method: 'POST',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message,
          history: compactHistory,
          projectContext: buildProjectContextSummary(projects),
        }),
      });

      if (res.ok) {
        const data = (await res.json()) as { reply?: string; model?: string };
        if (data?.reply) {
          return {
            text: data.reply,
            mode: 'gemini-proxy',
            model: data.model,
            actions: localHints.actions,
          };
        }
      }

      return {
        ...localHints,
        note: `Proxy busy (HTTP ${res.status}) — showing instant verified local answer.`,
      };
    } catch {
      if (options.signal?.aborted) {
        return {
          ...localHints,
          note: 'Request cancelled — showing instant local response.',
        };
      }
      return {
        ...localHints,
        note: timedOut
          ? 'SCAR Terminal took over 10s — switched to instant verified local answer.'
          : 'Could not reach proxy — switched to instant verified local answer.',
      };
    } finally {
      window.clearTimeout(timer);
      options.signal?.removeEventListener('abort', onExternalAbort);
    }
  }

  return localHints;
}
