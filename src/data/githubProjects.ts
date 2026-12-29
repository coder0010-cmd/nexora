export interface PublicGitHubProject {
  name: string;
  title: string;
  description: string;
  language: string | null;
  url: string;
  liveUrl: string | null;
  thumbnail?: string;
  updatedAt: string;
  credits?: string;
  highlights?: string[];
  source: 'curated-snapshot' | 'live-github-sync';
}

export const GITHUB_OWNER = 'coder0010-cmd';
const CACHE_KEY = 'nexora.axiom.github_projects.v4';
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes to respect GitHub public API limits

const HIDDEN_PUBLIC_REPOS = new Set([
  'project-mirror',
  'abhishek-jha-portfolio',
  'orion-brain',
  'orion-security-subagents',
  'orion-web',
  'scar-ctf-lab',
]);

/**
 * Curated offline fallback snapshot of PUBLIC repositories only.
 * Private repositories are NEVER included here or synced.
 * New public repos added to GitHub automatically merge in via live sync.
 */
export const CURATED_PUBLIC_PROJECTS: PublicGitHubProject[] = [
  {
    name: 'vitalis',
    title: 'PROJECT VITALIS — 3D Cardio & Neuro Anatomy Atlas',
    description:
      'Dual interactive 3D biomedical labs on real Z-Anatomy GLB assets: 676 cardiovascular meshes with Pulmonary/Systemic blood flow + 306 brain, deep nuclei & Circle of Willis meshes.',
    language: 'TypeScript',
    url: 'https://github.com/coder0010-cmd/vitalis',
    liveUrl: 'https://coder0010-cmd.github.io/vitalis/',
    thumbnail: 'images/vitalis-cardio.webp',
    updatedAt: '2026-12-29T18:35:00Z',
    credits: 'Built by Abhishek · Z-Anatomy & BodyParts3D',
    highlights: [
      'VITALIS CARDIO: Heart Focus, Full Vascular, 4 valves & Pulmonary/Systemic circulation flow',
      'VITALIS NEURO: Cerebral lobes, deep nuclei, ventricles, Circle of Willis & dural sinuses',
      'Embedded AXIOM companion with live structure context',
    ],
    source: 'curated-snapshot',
  },
  {
    name: 'alchemy',
    title: 'PROJECT ALCHEMY — 3D Chemistry Intelligence Lab',
    description:
      'Interactive 3D JEE Main & Advanced chemistry lab with organic reaction mechanisms, exact 1s→4f hydrogenic orbitals & radial nodes, 118-element table & salt analysis.',
    language: 'TypeScript',
    url: 'https://github.com/coder0010-cmd/alchemy',
    liveUrl: 'https://coder0010-cmd.github.io/alchemy/',
    thumbnail: 'images/alchemy-lab.webp',
    updatedAt: '2026-12-29T17:50:00Z',
    credits: 'Created & Engineered by Abhishek',
    highlights: [
      'Step-by-step 3D organic mechanisms with curved electron arrows & conservation validation',
      'Exact 1s→4f hydrogenic wavefunctions & 7/7 verified radial node roots',
      '118-element IUPAC periodic table, coordination 3D lab & AXIOM companion',
    ],
    source: 'curated-snapshot',
  },
  {
    name: 'quantum',
    title: 'PROJECT QUANTUM — Computing & Research Laboratory',
    description:
      'Real client-side TypeScript quantum state-vector simulator, 3D QPU dilution stack, drag-and-drop Circuit Studio, Bloch sphere, Kraus noise lab & QEC explorer.',
    language: 'TypeScript',
    url: 'https://github.com/coder0010-cmd/quantum',
    liveUrl: 'https://coder0010-cmd.github.io/quantum/',
    thumbnail: 'images/quantum-lab.webp',
    updatedAt: '2026-12-29T16:10:00Z',
    credits: 'Created & Engineered by Abhishek',
    highlights: [
      '10/10 mathematical proofs including verified QPE φ=1/4 → P(|01⟩)=1.0000',
      'Synchronized Circuit Studio, Live Experiment playback & histograms',
      'Deutsch-Jozsa, Grover, QFT, Teleportation, Noise Lab & AXIOM companion',
    ],
    source: 'curated-snapshot',
  },
  {
    name: 'atlas',
    title: 'PROJECT A.T.L.A.S. — 3D Human Anatomy System',
    description:
      'Interactive obsidian biomedical 3D human atlas built on 2,094+ real segmented Z-Anatomy & BodyParts3D meshes with X-Ray, cross-sections & Microscopic Explorer.',
    language: 'TypeScript',
    url: 'https://github.com/coder0010-cmd/atlas',
    liveUrl: 'https://coder0010-cmd.github.io/atlas/',
    thumbnail: 'images/atlas-anatomy.webp',
    updatedAt: '2026-12-29T15:37:00Z',
    credits: 'Built by Abhishek · Z-Anatomy & BodyParts3D',
    highlights: [
      '2,094+ real human anatomy meshes (2,252 with lymphatic layer)',
      'Independent layer visibility, X-Ray mode & cutaway planes',
      'Microscopic Explorer + embedded AXIOM companion',
    ],
    source: 'curated-snapshot',
  },
  {
    name: 'aether-x',
    title: 'AETHER-X — Modular Aerospace Design Studio',
    description:
      'Interactive conceptual 3D aerospace digital twin, 45-module catalog (9 slots), 12-material Ashby lab, live cost/mass engine, and pure-physics 24h solar-battery-thermal & drag-polar simulator.',
    language: 'TypeScript',
    url: 'https://github.com/coder0010-cmd/aether-x',
    liveUrl: 'https://coder0010-cmd.github.io/aether-x/',
    updatedAt: '2026-12-26T03:16:15Z',
    credits: 'Created & Engineered by Abhishek',
    highlights: [
      '45 modular conceptual parts across 9 aerospace slots with dynamic Three.js CAD swapping',
      '12-material Ashby chart (E/ρ vs σ/ρ, circularity, sourced typical ranges)',
      'Pure-physics 24h Euler solar-battery SOC balance, lumped thermal node & L/D drag polar',
    ],
    source: 'curated-snapshot',
  },
  {
    name: 'silicon-universe',
    title: 'SILICON UNIVERSE — 3D GPU & Semiconductor Lab',
    description:
      'Interactive Ada Lovelace (AD102) educational digital twin spanning 10 nested 3D scales (GPU card → die → GPC → TPC → SM → CUDA ALU → CMOS → MOSFET → Si lattice), 11 physics domains, and 13 live simulators.',
    language: 'TypeScript',
    url: 'https://github.com/coder0010-cmd/silicon-universe',
    liveUrl: 'https://coder0010-cmd.github.io/silicon-universe/',
    updatedAt: '2026-12-25T17:26:49Z',
    credits: 'Created & Engineered by Abhishek',
    highlights: [
      '20 independently selectable & explodable physical GPU assembly parts',
      'AD102 full-die reference: 12 GPCs, 72 TPCs, 144 SMs, 96 MB L2 crossbar',
      '13 live physics simulators: MOSFET, CMOS, Bandgap, DRAM, Thermal, Warps, BVH & Tensor MMA',
    ],
    source: 'curated-snapshot',
  },
  {
    name: 'tokamak-fusion-reactor',
    title: 'ITER-Grade 3D Tokamak Nuclear Fusion Reactor',
    description:
      'Interactive WebGL / Three.js scientific model of an ITER-class D–T Tokamak Nuclear Fusion Reactor with 9 subsystems optimized for desktop and mobile browsers.',
    language: 'JavaScript',
    url: 'https://github.com/coder0010-cmd/tokamak-fusion-reactor',
    liveUrl: 'https://coder0010-cmd.github.io/tokamak-fusion-reactor/',
    updatedAt: '2026-12-25T12:52:49Z',
    credits: 'Concept & Idea: Harsh · Engineering & Build: Abhishek',
    highlights: [
      'Central Solenoid (CS) — 6 superconducting modules',
      'Plasma Core — 360° D-shaped plasma with helical field lines (B_T, B_P, B_net) & 14.1 MeV neutron bursts',
      'First Wall, Tritium Breeding Blanket & 54 tungsten Divertor cassettes',
      'Double-Walled Vacuum Vessel with live cutaway end-caps',
      '18 Princeton D-shaped TF coils, 6 PF coils, Neutral Beam Injector (#15 port) & Cryostat',
    ],
    source: 'curated-snapshot',
  },
  {
    name: 'nexora',
    title: 'NEXORA — AI Innovation & Technology Platform',
    description:
      'Independent AI innovation and technology platform uniting AI Lab, modular AI Tools, AI in Biology (HELIX), Tech Explorer, Research Archive, and AXIOM AI.',
    language: 'TypeScript',
    url: 'https://github.com/coder0010-cmd/nexora',
    liveUrl: 'https://coder0010-cmd.github.io/nexora/',
    updatedAt: '2026-12-25T07:17:53Z',
    credits: 'Created & Engineered by Abhishek',
    highlights: [
      'Floating obsidian-emerald × champagne-gold design system',
      'Embedded HELIX 3D Bio-AI DNA workbench',
      'AXIOM AI assistant with live GitHub auto-sync & secure proxy architecture',
    ],
    source: 'curated-snapshot',
  },
  {
    name: 'helix',
    title: 'HELIX — Advanced Molecular Intelligence Lab',
    description:
      'Standalone interactive 3D DNA education and visualization workbench covering B-DNA architecture, replication, transcription, translation, chromosomes, mutations, and epigenetics.',
    language: 'TypeScript',
    url: 'https://github.com/coder0010-cmd/helix',
    liveUrl: 'https://coder0010-cmd.github.io/helix/',
    updatedAt: '2026-12-24T17:25:27Z',
    credits: 'Built by Abhishek · Idea by Ved',
    highlights: [
      'Lag-free Three.js B-DNA model with major/minor grooves & H-bonds',
      'Interactive 64-codon translator and live mutation simulator',
      'Three-layer curriculum (Foundation / Advanced / Research) with verified literature',
    ],
    source: 'curated-snapshot',
  },
  {
    name: 'cosmos',
    title: 'PROJECT COSMOS — 3D N-Body Universe Simulator',
    description:
      'Browser-based 3D N-body Universe Simulator with Three.js and a custom double-precision (Float64) Newtonian & pseudo-Newtonian physics engine.',
    language: 'TypeScript',
    url: 'https://github.com/coder0010-cmd/cosmos',
    liveUrl: 'https://coder0010-cmd.github.io/cosmos/',
    updatedAt: '2026-12-24T07:55:19Z',
    credits: 'Built by Abhishek',
    highlights: [
      'Velocity Verlet, Leapfrog DKD & RK4 integrators with live Keplerian diagnostics',
      '8 scenarios: Solar System, Binary Stars, Three-Body Figure-8, Black Hole (Sgr A* analog)',
      'Custom GLSL shaders for accretion disk, lensing halo & planetary atmospheres',
    ],
    source: 'curated-snapshot',
  },
];

interface GitHubApiRepo {
  name: string;
  description: string | null;
  language: string | null;
  html_url: string;
  homepage: string | null;
  updated_at: string;
  private: boolean;
  fork: boolean;
}

function prettifyRepoName(repoName: string): string {
  return repoName
    .split(/[-_]+/)
    .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : ''))
    .join(' ');
}

function readCachedProjects(): { projects: PublicGitHubProject[]; syncedAt: number } | null {
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as {
      projects?: PublicGitHubProject[];
      syncedAt?: number;
    };
    if (!Array.isArray(parsed.projects) || typeof parsed.syncedAt !== 'number') {
      return null;
    }
    return { projects: parsed.projects, syncedAt: parsed.syncedAt };
  } catch {
    return null;
  }
}

function writeCachedProjects(projects: PublicGitHubProject[]) {
  try {
    window.localStorage.setItem(
      CACHE_KEY,
      JSON.stringify({ projects, syncedAt: Date.now() }),
    );
  } catch {
    // Ignore storage quota errors
  }
}

/**
 * Fetches live PUBLIC repositories from GitHub for `coder0010-cmd`
 * and merges them cleanly with curated deep highlights so any newly
 * added public repository automatically appears in NEXORA & AXIOM.
 */
export async function syncPublicGitHubProjects(
  force = false,
): Promise<{
  projects: PublicGitHubProject[];
  syncedAt: number | null;
  isLive: boolean;
}> {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem('nexora.axiom.github_projects.v2');
    } catch {
      // Ignore storage restrictions
    }
  }

  if (!force && typeof window !== 'undefined') {
    const cached = readCachedProjects();
    if (cached && Date.now() - cached.syncedAt < CACHE_TTL_MS) {
      return { projects: cached.projects, syncedAt: cached.syncedAt, isLive: true };
    }
  }

  try {
    const res = await fetch(
      `https://api.github.com/users/${GITHUB_OWNER}/repos?sort=updated&per_page=30`,
      { headers: { Accept: 'application/vnd.github+json' } },
    );

    if (!res.ok) {
      throw new Error(`GitHub API ${res.status}`);
    }

    const apiRepos = (await res.json()) as GitHubApiRepo[];
    const curatedByName = new Map(CURATED_PUBLIC_PROJECTS.map((p) => [p.name, p]));

    const merged: PublicGitHubProject[] = apiRepos
      .filter((r) => {
        const lower = r.name.toLowerCase();
        return (
          !r.private &&
          !r.fork &&
          !HIDDEN_PUBLIC_REPOS.has(lower) &&
          !lower.startsWith('orion') &&
          !lower.startsWith('scar')
        );
      })
      .map((repo) => {
        const curated = curatedByName.get(repo.name);
        const safeLiveUrl =
          repo.homepage && repo.homepage.startsWith('https://')
            ? repo.homepage
            : curated?.liveUrl ?? null;

        return {
          name: repo.name,
          title: curated?.title ?? prettifyRepoName(repo.name),
          description:
            repo.description?.trim() ||
            curated?.description ||
            'Public engineering repository synced automatically from GitHub.',
          language: repo.language ?? curated?.language ?? null,
          url: repo.html_url,
          liveUrl: safeLiveUrl,
          thumbnail: curated?.thumbnail,
          updatedAt: repo.updated_at,
          credits: curated?.credits,
          highlights: curated?.highlights,
          source: 'live-github-sync',
        };
      });

    if (merged.length > 0) {
      writeCachedProjects(merged);
      return { projects: merged, syncedAt: Date.now(), isLive: true };
    }
  } catch {
    // Graceful rate-limit / offline fallback to curated snapshot
  }

  return { projects: CURATED_PUBLIC_PROJECTS, syncedAt: null, isLive: false };
}
