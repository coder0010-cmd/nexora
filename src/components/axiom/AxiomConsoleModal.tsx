import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Compass,
  FolderGit2,
  GitCompare,
  Layers,
  Play,
  RefreshCw,
  ScanLine,
  Send,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from '../../context/useRouter';
import { useWorkspace, type FocusedEntity } from '../../context/useWorkspace';
import {
  AXIOM_FULL_FORM,
  askAxiom,
  type AxiomActionLink,
  type AxiomLiveContext,
} from '../../data/axiomEngine';
import {
  CURATED_PUBLIC_PROJECTS,
  GITHUB_OWNER,
  syncPublicGitHubProjects,
  type PublicGitHubProject,
} from '../../data/githubProjects';
import { CHIP_LAYERS, GUIDED_TOUR_STEPS } from '../../lib/chipSpecs';
import { playClick } from '../../lib/soundEngine';

interface InspectorEntry {
  id: string;
  role: 'user' | 'axiom';
  text: string;
  title?: string;
  meta?: string;
  card?: {
    eyebrow: string;
    heading: string;
    summary: string;
    specs?: Array<{ label: string; value: string }>;
    tags?: string[];
  };
  comparePair?: [PublicGitHubProject, PublicGitHubProject];
  stateChanges?: string[];
  actions?: AxiomActionLink[];
}

function renderFormattedText(text: string) {
  return text.split('\n').map((line, lineIdx) => {
    const parts = line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
    return (
      <p key={lineIdx} className={lineIdx > 0 ? 'mt-1.5' : ''}>
        {parts.map((part, pIdx) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return (
              <strong key={pIdx} className="font-semibold text-[#f5f6f8]">
                {part.slice(2, -2)}
              </strong>
            );
          }
          if (part.startsWith('`') && part.endsWith('`')) {
            return (
              <code
                key={pIdx}
                className="rounded bg-[#060608] px-1.5 py-0.5 font-mono-tech text-[10.5px] text-[#c8ced8]"
              >
                {part.slice(1, -1)}
              </code>
            );
          }
          return <span key={pIdx}>{part}</span>;
        })}
      </p>
    );
  });
}

function formatPageLabel(basePath: string): string {
  switch (basePath) {
    case '/':
      return 'NEXORA Home';
    case '/silicon':
      return 'Silicon Universe (AD102 GPU Lab)';
    case '/bio-ai':
      return 'HELIX Bio-AI Lab';
    case '/aether-x':
      return 'AETHER-X Aerospace Studio';
    case '/lab':
      return 'AI Lab Archive';
    case '/tools':
      return 'Modular AI Tools';
    case '/explorer':
      return 'Tech Explorer';
    case '/research':
      return 'Research Archive';
    case '/about':
      return 'About NEXORA';
    default:
      return basePath.slice(1).toUpperCase();
  }
}

function formatSectionLabel(sectionId: string): string {
  switch (sectionId) {
    case 'hero-core':
      return 'Hero · N1 3D Processor';
    case 'platform-topology':
      return 'Platform Bus Topology';
    case 'knowledge-constellation':
      return '3D Knowledge Constellation';
    case 'featured-builds':
      return 'Live Lab Showcase';
    case 'lab-index':
      return 'Lab Directory & Philosophy';
    default:
      return sectionId.replace(/-/g, ' ');
  }
}

export function AxiomConsoleModal() {
  const { axiomOpen, axiomInitialPrompt, closeAxiom, navigate, route } = useRouter();
  const {
    xrayMode,
    setXrayMode,
    toggleXrayMode,
    chipExplodeOverride,
    setChipExplodeOverride,
    activeChipLayer,
    selectChipLayer,
    activeSection,
    focusedEntity,
    tourActive,
    tourStep,
    startTour,
    stopTour,
    goToTourStep,
  } = useWorkspace();

  const [tab, setTab] = useState<'inspector' | 'context' | 'github'>('inspector');
  const [projects, setProjects] = useState<PublicGitHubProject[]>(CURATED_PUBLIC_PROJECTS);
  const [isLiveSynced, setIsLiveSynced] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [entries, setEntries] = useState<InspectorEntry[]>([
    {
      id: 'welcome',
      role: 'axiom',
      title: 'AXIOM · Live Inspector',
      meta: 'AXIOM Core',
      text: `**${AXIOM_FULL_FORM}**.\n\nI track whichever project, 3D chip layer, GPU part, DNA module, or aircraft slot you open. Ask **"Main kahan hun?"** / **"What's open?"** anytime, or trigger a live view below.`,
      actions: [
        { label: 'Silicon Universe', route: '/silicon' },
        { label: 'HELIX Bio-AI', route: '/bio-ai' },
        { label: 'AETHER-X Studio', route: '/aether-x' },
      ],
    },
  ]);

  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const handledPromptRef = useRef('');
  const requestControllerRef = useRef<AbortController | null>(null);

  const liveContextTitle = useMemo(() => {
    if (focusedEntity) return focusedEntity.label;
    const pageName =
      route.basePath === '/'
        ? 'Home'
        : route.basePath.slice(1).replace(/-/g, ' ').toUpperCase();
    return `${pageName} · ${formatSectionLabel(activeSection)}`;
  }, [activeSection, focusedEntity, route.basePath]);

  const runSync = async (force = false) => {
    setSyncing(true);
    const result = await syncPublicGitHubProjects(force);
    setProjects(result.projects);
    setIsLiveSynced(result.isLive);
    setSyncing(false);
  };

  useEffect(() => {
    if (!axiomOpen) {
      requestControllerRef.current?.abort();
      return;
    }
    let active = true;
    syncPublicGitHubProjects(false).then((result) => {
      if (!active) return;
      setProjects(result.projects);
      setIsLiveSynced(result.isLive);
    });
    return () => {
      active = false;
    };
  }, [axiomOpen]);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [entries, sending, tab]);

  const buildCurrentEntityCard = (entity: FocusedEntity | null) => {
    if (entity) {
      return {
        eyebrow: entity.code ?? entity.kind.toUpperCase(),
        heading: entity.label,
        summary: entity.summary,
        specs: entity.specs,
        tags: entity.tags,
      };
    }
    const pageLabel =
      route.basePath === '/' ? 'Home Stage' : route.basePath.slice(1).toUpperCase();
    return {
      eyebrow: `ACTIVE VIEW · ${xrayMode ? 'X-RAY CAD' : 'OBSIDIAN'}`,
      heading: `${pageLabel} — ${formatSectionLabel(activeSection)}`,
      summary:
        activeSection === 'hero-core'
          ? 'You are viewing the interactive Three.js exploded N1 processor. Drag to orbit, click any layer badge (IHS LID, N1 DIE, BUS, BGA), or switch to X-Ray Blueprint.'
          : activeSection === 'platform-topology'
            ? 'You are viewing the NEXORA Core Bus schematic linking AI Lab, Silicon Universe, HELIX Bio-AI, AETHER-X, Tools, and Research.'
            : activeSection === 'featured-builds'
              ? 'You are viewing the curated live interactive labs showcase. Click Ask AXIOM on any card to inspect its architecture.'
              : 'You are viewing the compact Lab Directory & Philosophy strip.',
      specs: [
        { label: 'Route', value: route.fullPath },
        { label: 'Render Mode', value: xrayMode ? 'X-Ray CAD' : 'Obsidian Glass' },
        {
          label: 'Chip Layer',
          value: activeChipLayer ? activeChipLayer.toUpperCase() : 'None selected',
        },
        { label: 'Synced Repos', value: `${projects.length} public` },
      ],
    };
  };

  const handleLocalControlOrContext = (raw: string): InspectorEntry | null => {
    const q = raw.trim().toLowerCase();
    const id = `ax-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

    // 1. Live Context Query ("what's open", "main kahn hun", "which part", "explain this")
    if (
      q.includes('what is open') ||
      q.includes("what's open") ||
      q.includes('kya khola') ||
      q.includes('abhi maine') ||
      q.includes('kahan') ||
      q.includes('kahn') ||
      q.includes('kaha') ||
      q.includes('where am i') ||
      q.includes('which page') ||
      q.includes('which project') ||
      q.includes('which part') ||
      q.includes('ye kya hai') ||
      q.includes('ye part') ||
      q.includes('this view') ||
      q.includes('explain this') ||
      q.includes('current view') ||
      q.includes('selected')
    ) {
      const card = buildCurrentEntityCard(focusedEntity);
      const pageLabel = formatPageLabel(route.basePath);
      return {
        id,
        role: 'axiom',
        title: 'Live Context Snapshot',
        meta: 'AXIOM Core',
        text: focusedEntity
          ? `You are inside **${pageLabel}** viewing **${focusedEntity.label}**. Here is its live engineering breakdown:`
          : `You are on **${pageLabel}** (\`${route.fullPath}\`) at **${formatSectionLabel(activeSection)}**.`,
        card,
        actions: focusedEntity?.route
          ? [{ label: 'Open Module', route: focusedEntity.route }]
          : [{ label: 'Start Guided Tour', route: '/' }],
      };
    }

    // 2. X-Ray Blueprint toggle
    if (q.includes('x-ray') || q.includes('xray') || q.includes('blueprint') || q.includes('wireframe')) {
      const turnOff = q.includes('off') || q.includes('disable') || q.includes('band') || q.includes('exit');
      const turnOn = q.includes('on') || q.includes('enable') || q.includes('chalu') || q.includes('activate');
      const next = turnOff ? false : turnOn ? true : !xrayMode;
      setXrayMode(next);
      return {
        id,
        role: 'axiom',
        title: next ? 'X-Ray CAD Blueprint Active' : 'Obsidian Render Restored',
        meta: 'Live View Updated',
        text: next
          ? 'Switched the entire platform and the **3D N1 Processor** into CAD wireframe blueprint mode with live module tags.'
          : 'Returned the platform and **3D N1 Processor** to the obsidian & champagne-gold finish.',
        stateChanges: [`X-Ray Mode → ${next ? 'ON' : 'OFF'}`],
      };
    }

    // 3. Chip Layer Inspection (IHS, Die, Bus, BGA)
    const matchedLayer = CHIP_LAYERS.find(
      (l) =>
        q.includes(l.id) ||
        q.includes(l.name.toLowerCase()) ||
        (l.id === 'die' && (q.includes('hbm') || q.includes('chiplet'))) ||
        (l.id === 'bga' && (q.includes('pin') || q.includes('substrate'))) ||
        (l.id === 'ihs' && (q.includes('lid') || q.includes('heatspreader'))),
    );
    if (matchedLayer && (q.includes('inspect') || q.includes('show') || q.includes('layer') || q.includes('dikhao') || q.includes('explain') || q.length < 22)) {
      if (route.basePath !== '/') navigate('/');
      setChipExplodeOverride(matchedLayer.explodeTarget);
      selectChipLayer(matchedLayer.id, true);
      return {
        id,
        role: 'axiom',
        title: `Layer ${matchedLayer.code} · ${matchedLayer.name}`,
        meta: '3D Focus Synced',
        text: `Separated the **N1 Core** and highlighted **${matchedLayer.name}**.`,
        card: {
          eyebrow: `N1 // LAYER ${matchedLayer.code}`,
          heading: `${matchedLayer.name} — ${matchedLayer.role}`,
          summary: matchedLayer.summary,
          specs: matchedLayer.specs,
          tags: ['3D Silicon', matchedLayer.name],
        },
        stateChanges: [
          `N1 Explode → ${Math.round(matchedLayer.explodeTarget * 100)}%`,
          `Active Layer → ${matchedLayer.name}`,
        ],
        actions: [{ label: matchedLayer.linkedLabel, route: matchedLayer.linkedRoute }],
      };
    }

    // 4. Explode / Assemble Chip
    if (q.includes('explode') || q.includes('assemble') || q.includes('open chip') || q.includes('separate layer')) {
      const assemble = q.includes('assemble') || q.includes('close') || q.includes('band');
      if (route.basePath !== '/') navigate('/');
      setChipExplodeOverride(assemble ? 0 : 0.96);
      return {
        id,
        role: 'axiom',
        title: assemble ? 'N1 Core Assembled' : 'N1 Core Exploded',
        meta: '3D Synced',
        text: assemble
          ? 'Collapsed all 4 physical layers back into the sealed **N1 Titanium Package**.'
          : 'Separated **IHS Lid**, **N1 Die**, **RDL Bus**, and **BGA Substrate** for inspection.',
        stateChanges: [`N1 Explode → ${assemble ? '0%' : '96%'}`],
      };
    }

    // 5. Guided Tour
    if (q.includes('tour') || q.includes('walkthrough') || q.includes('walk me through')) {
      startTour();
      return {
        id,
        role: 'axiom',
        title: 'Guided Tour Started',
        meta: '01 / 04',
        text: 'Use the **Tour bar** above to step through the Exploded N1 Chip, X-Ray Blueprint, Bus Topology, and Live Builds.',
        stateChanges: ['Tour → Step 01 / 04'],
      };
    }

    // 6. Compare Projects (structured side-by-side card)
    if (q.includes('compare')) {
      const pick = (needle: string) =>
        projects.find(
          (p) =>
            p.name.toLowerCase().includes(needle) ||
            p.title.toLowerCase().includes(needle),
        );
      const first =
        (q.includes('tokamak') && pick('tokamak')) ||
        (q.includes('helix') && pick('helix')) ||
        (q.includes('cosmos') && pick('cosmos')) ||
        pick('aether') ||
        projects[0];
      const second =
        (q.includes('silicon') && pick('silicon')) ||
        (q.includes('cosmos') && first.name !== 'cosmos' && pick('cosmos')) ||
        (q.includes('helix') && first.name !== 'helix' && pick('helix')) ||
        (q.includes('tokamak') && first.name !== 'tokamak' && pick('tokamak')) ||
        projects.find((p) => p.name !== first.name) ||
        projects[1];

      if (first && second) {
        return {
          id,
          role: 'axiom',
          title: 'Architecture Comparison',
          meta: 'Public GitHub Index',
          text: `Side-by-side comparison synced from \`${GITHUB_OWNER}\`:`,
          comparePair: [first, second],
          actions: [
            ...(first.liveUrl ? [{ label: `Open ${first.name}`, externalUrl: first.liveUrl }] : []),
            ...(second.liveUrl ? [{ label: `Open ${second.name}`, externalUrl: second.liveUrl }] : []),
          ],
        };
      }
    }

    return null;
  };

  const handleSend = async (rawMessage: string) => {
    const text = rawMessage.trim();
    if (!text || sending) return;
    playClick();

    setTab('inspector');
    setInput('');

    const userEntry: InspectorEntry = {
      id: `u-${Date.now()}`,
      role: 'user',
      text,
    };
    setEntries((prev) => [...prev, userEntry]);

    // First handle live site control / context inspection / comparison cards instantaneously
    const instant = handleLocalControlOrContext(text);
    if (instant) {
      setEntries((prev) => [...prev, instant]);
      return;
    }

    setSending(true);
    const controller = new AbortController();
    requestControllerRef.current = controller;

    try {
      const history = entries.slice(-6).map((e) => ({
        role: e.role === 'user' ? ('user' as const) : ('model' as const),
        text: e.text,
      }));
      const liveContext: AxiomLiveContext = {
        route: route.fullPath,
        pageLabel: formatPageLabel(route.basePath),
        sectionLabel: formatSectionLabel(activeSection),
        xrayMode,
        chipLayer: activeChipLayer,
        focused: focusedEntity
          ? {
              kind: focusedEntity.kind,
              code: focusedEntity.code,
              label: focusedEntity.label,
              subtitle: focusedEntity.subtitle,
              summary: focusedEntity.summary,
              specs: focusedEntity.specs,
            }
          : null,
      };
      const reply = await askAxiom(text, projects, history, {
        signal: controller.signal,
        liveContext,
      });
      setEntries((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'axiom',
          title: reply.mode === 'axiom-core' ? 'AXIOM Analysis' : 'AXIOM Core',
          meta: 'AXIOM Core',
          text: reply.text,
          actions: reply.actions,
        },
      ]);
    } finally {
      if (requestControllerRef.current === controller) {
        requestControllerRef.current = null;
      }
      setSending(false);
    }
  };

  useEffect(() => {
    if (!axiomOpen) {
      handledPromptRef.current = '';
      return;
    }
    const prompt = axiomInitialPrompt.trim();
    if (prompt && handledPromptRef.current !== prompt) {
      handledPromptRef.current = prompt;
      const t = window.setTimeout(() => {
        void handleSend(prompt);
      }, 60);
      return () => window.clearTimeout(t);
    }
  });

  if (!axiomOpen) return null;

  const currentTour = GUIDED_TOUR_STEPS[tourStep];

  return (
    <aside
      role="complementary"
      aria-label="AXIOM Live Engineering Inspector"
      className="fixed inset-y-0 right-0 z-50 flex w-full max-w-[430px] flex-col border-l border-[#c8ced8]/20 bg-[#040406]/90 shadow-[-32px_0_90px_-20px_rgba(0,0,0,0.88)] backdrop-blur-2xl"
    >
      {/* Header with minimal Living Core Ring */}
      <div className="flex items-center justify-between gap-3 border-b border-[#c8ced8]/14 px-5 py-4">
        <div className="flex items-center gap-3">
          {/* Quiet precision Living Core Ring */}
          <div className="relative flex h-9 w-9 shrink-0 items-center justify-center">
            <span
              className={`absolute inset-0 rounded-full border border-[#d8dce3]/55 border-t-transparent ${
                sending ? 'nx-core-spin-fast' : 'nx-core-spin'
              }`}
            />
            <span className="nx-core-breath h-3.5 w-3.5 rounded-full bg-[radial-gradient(circle,#d8dce3_0%,#cfd5de_62%,transparent_100%)] shadow-[0_0_14px_rgba(232,236,242,0.55)]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-sm font-semibold tracking-[0.06em] text-[#f5f6f8]">
                AXIOM
              </span>
              <span className="rounded border border-[#d8dce3]/30 bg-[#111216]/80 px-1.5 py-0.5 font-mono-tech text-[8.5px] tracking-[0.14em] text-[#d8dce3] uppercase">
                Live Inspector
              </span>
            </div>
            <p className="max-w-[250px] truncate font-mono-tech text-[8.5px] text-[#c8ced8]/80" title={AXIOM_FULL_FORM}>
              {sending ? 'Analyzing live context...' : 'Executive Intelligence & Op. Mgmt'}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={closeAxiom}
          aria-label="Close AXIOM Inspector"
          className="rounded-lg border border-[#c8ced8]/16 bg-[#0c0d10]/70 p-1.5 text-[#9399a6] transition hover:border-[#d8dce3]/45 hover:text-[#f5f6f8]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Live Context Strip */}
      <div className="border-b border-[#c8ced8]/12 bg-[#060608]/72 px-5 py-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="font-mono-tech text-[8.5px] tracking-[0.16em] text-[#d8dce3] uppercase">
              Live Context
            </div>
            <div className="truncate text-xs font-medium text-[#f5f6f8]">
              {liveContextTitle}
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={toggleXrayMode}
              title="Toggle X-Ray CAD Blueprint"
              className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 font-mono-tech text-[9px] uppercase transition ${
                xrayMode
                  ? 'border-[#d8dce3]/65 bg-[#d8dce3]/15 text-[#d8dce3]'
                  : 'border-[#c8ced8]/16 text-[#9399a6] hover:border-[#d8dce3]/40 hover:text-[#f5f6f8]'
              }`}
            >
              <ScanLine className="h-3 w-3" />
              CAD
            </button>
            <button
              type="button"
              onClick={() => handleSend("What's open right now?")}
              className="rounded-md border border-[#c8ced8]/18 bg-[#111216]/70 px-2 py-1 font-mono-tech text-[9px] text-[#c8ced8] uppercase transition hover:border-[#d8dce3]/45 hover:text-[#f5f6f8]"
            >
              Inspect
            </button>
          </div>
        </div>
      </div>

      {/* Guided Tour Active Banner */}
      {tourActive && currentTour && (
        <div className="border-b border-[#d8dce3]/30 bg-[#111216]/85 px-5 py-3">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono-tech text-[9.5px] tracking-[0.16em] text-[#d8dce3]">
              GUIDED TOUR · {currentTour.code}
            </span>
            <button
              type="button"
              onClick={stopTour}
              className="font-mono-tech text-[9.5px] text-[#9399a6] hover:text-[#f5f6f8]"
            >
              Exit
            </button>
          </div>
          <div className="mt-1 font-display text-sm font-semibold text-[#f5f6f8]">
            {currentTour.title}
          </div>
          <p className="mt-1 text-[11.5px] leading-relaxed text-[#9399a6]">
            {currentTour.summary}
          </p>
          <div className="mt-2.5 flex items-center justify-between gap-2">
            <div className="flex gap-1">
              {GUIDED_TOUR_STEPS.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => goToTourStep(idx)}
                  aria-label={`Tour step ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === tourStep ? 'w-6 bg-[#d8dce3]' : 'w-2 bg-[#c8ced8]/25'
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={tourStep === 0}
                onClick={() => goToTourStep(tourStep - 1)}
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#c8ced8]/18 text-[#f5f6f8] disabled:opacity-35"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  tourStep < GUIDED_TOUR_STEPS.length - 1
                    ? goToTourStep(tourStep + 1)
                    : stopTour()
                }
                className="inline-flex h-7 items-center gap-1 rounded-lg bg-[#cfd5de] px-2.5 text-[11px] font-medium text-[#050507] hover:bg-[#e4e8ee]"
              >
                <span>{tourStep < GUIDED_TOUR_STEPS.length - 1 ? 'Next' : 'Finish'}</span>
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Segmented Tabs */}
      <div className="grid grid-cols-3 gap-1 border-b border-[#c8ced8]/12 px-5 py-2">
        {(
          [
            { id: 'inspector', label: 'Inspector' },
            { id: 'context', label: 'Layers' },
            { id: 'github', label: 'GitHub' },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`rounded-lg py-1.5 font-mono-tech text-[10px] tracking-[0.12em] uppercase transition ${
              tab === t.id
                ? 'border border-[#d8dce3]/35 bg-[#1a1c22]/85 text-[#f5f6f8]'
                : 'border border-transparent text-[#9399a6] hover:text-[#f5f6f8]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto px-5 py-4">
        {tab === 'inspector' && (
          <div className="space-y-4">
            {/* Natural English Action Chips */}
            <div className="flex flex-wrap gap-1.5">
              {[
                { label: "What's open?", icon: Compass, q: "What's open right now?" },
                { label: 'Explode N1', icon: Layers, q: 'Explode the N1 chip' },
                { label: 'X-Ray CAD', icon: ScanLine, q: 'Toggle X-Ray Blueprint mode' },
                { label: 'Compare builds', icon: GitCompare, q: 'Compare AETHER-X vs SILICON' },
                { label: 'Guided tour', icon: Play, q: 'Start guided tour' },
              ].map((chip) => {
                const Icon = chip.icon;
                return (
                  <button
                    key={chip.label}
                    type="button"
                    onClick={() => void handleSend(chip.q)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#c8ced8]/18 bg-[#0c0d10]/75 px-2.5 py-1 text-[10.5px] text-[#9399a6] transition hover:border-[#d8dce3]/45 hover:text-[#f5f6f8]"
                  >
                    <Icon className="h-3 w-3 text-[#d8dce3]" />
                    <span>{chip.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Structured Engineering Feed */}
            <div className="space-y-3.5">
              {entries.map((entry) =>
                entry.role === 'user' ? (
                  <div key={entry.id} className="flex justify-end">
                    <div className="max-w-[85%] rounded-2xl border border-[#d8dce3]/28 bg-[#1a1c22]/78 px-3.5 py-2 text-[12.5px] text-[#f5f6f8]">
                      {entry.text}
                    </div>
                  </div>
                ) : (
                  <div
                    key={entry.id}
                    className="rounded-2xl border border-[#c8ced8]/15 bg-[#090a0d]/88 p-3.5 shadow-[0_14px_34px_-22px_rgba(0,0,0,0.85)]"
                  >
                    {(entry.title || entry.meta) && (
                      <div className="mb-2 flex items-center justify-between gap-2 border-b border-[#c8ced8]/10 pb-1.5">
                        <span className="font-mono-tech text-[9.5px] tracking-[0.14em] text-[#d8dce3] uppercase">
                          {entry.title ?? 'AXIOM'}
                        </span>
                        {entry.meta && (
                          <span className="font-mono-tech text-[9px] text-[#c8ced8]/75">
                            {entry.meta}
                          </span>
                        )}
                      </div>
                    )}

                    <div className="text-[12.5px] leading-relaxed text-[#9399a6]">
                      {renderFormattedText(entry.text)}
                    </div>

                    {/* Live State Changes Pills */}
                    {entry.stateChanges && entry.stateChanges.length > 0 && (
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {entry.stateChanges.map((sc) => (
                          <span
                            key={sc}
                            className="inline-flex items-center gap-1 rounded-md border border-[#cfd5de]/45 bg-[#111216]/85 px-2 py-0.5 font-mono-tech text-[9.5px] text-[#c8ced8]"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-[#d8dce3]" />
                            {sc}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Structured Inspector Card */}
                    {entry.card && (
                      <div className="mt-3 rounded-xl border border-[#d8dce3]/26 bg-[#050507]/90 p-3">
                        <div className="font-mono-tech text-[9px] tracking-[0.15em] text-[#d8dce3] uppercase">
                          {entry.card.eyebrow}
                        </div>
                        <div className="mt-0.5 font-display text-sm font-semibold text-[#f5f6f8]">
                          {entry.card.heading}
                        </div>
                        <p className="mt-1.5 text-[11.5px] leading-relaxed text-[#9399a6]">
                          {entry.card.summary}
                        </p>
                        {entry.card.specs && entry.card.specs.length > 0 && (
                          <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                            {entry.card.specs.map((s) => (
                              <div
                                key={s.label}
                                className="rounded-lg border border-[#c8ced8]/12 bg-[#0c0d10]/70 px-2.5 py-1.5"
                              >
                                <div className="font-mono-tech text-[8px] text-[#9399a6] uppercase">
                                  {s.label}
                                </div>
                                <div className="mt-0.5 truncate font-mono-tech text-[10px] text-[#f5f6f8]">
                                  {s.value}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Structured Side-by-Side Comparison Card */}
                    {entry.comparePair && (
                      <div className="mt-3 grid grid-cols-2 gap-2">
                        {entry.comparePair.map((proj) => (
                          <div
                            key={proj.name}
                            className="flex flex-col justify-between rounded-xl border border-[#c8ced8]/16 bg-[#050507]/90 p-2.5"
                          >
                            <div>
                              <div className="font-mono-tech text-[8.5px] text-[#d8dce3] uppercase">
                                {proj.language ?? 'Project'}
                              </div>
                              <div className="mt-0.5 truncate font-display text-xs font-semibold text-[#f5f6f8]">
                                {proj.name}
                              </div>
                              <p className="mt-1 line-clamp-3 text-[10.5px] leading-relaxed text-[#9399a6]">
                                {proj.description}
                              </p>
                            </div>
                            <div className="mt-2 border-t border-[#c8ced8]/10 pt-1.5 font-mono-tech text-[8.5px] text-[#c8ced8]/80">
                              Updated {proj.updatedAt.slice(0, 10)}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Action Links */}
                    {entry.actions && entry.actions.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {entry.actions.map((act) =>
                          act.externalUrl ? (
                            <a
                              key={act.label}
                              href={act.externalUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 rounded-full border border-[#d8dce3]/35 bg-[#111216]/80 px-2.5 py-1 text-[10.5px] font-medium text-[#f5f6f8] transition hover:border-[#d8dce3]"
                            >
                              <span>{act.label}</span>
                              <ArrowUpRight className="h-3 w-3 text-[#d8dce3]" />
                            </a>
                          ) : (
                            <button
                              key={act.label}
                              type="button"
                              onClick={() => act.route && navigate(act.route)}
                              className="inline-flex items-center gap-1 rounded-full border border-[#c8ced8]/22 bg-[#111216]/80 px-2.5 py-1 text-[10.5px] font-medium text-[#c8ced8] transition hover:border-[#d8dce3]/50 hover:text-[#f5f6f8]"
                            >
                              <span>{act.label}</span>
                              <ArrowUpRight className="h-3 w-3 text-[#d8dce3]" />
                            </button>
                          ),
                        )}
                      </div>
                    )}
                  </div>
                ),
              )}

              {sending && (
                <div className="rounded-2xl border border-[#c8ced8]/14 bg-[#090a0d]/75 px-3.5 py-2.5 font-mono-tech text-[10.5px] text-[#c8ced8]">
                  Inspecting live index...
                </div>
              )}
              <div ref={scrollEndRef} />
            </div>
          </div>
        )}

        {tab === 'context' && (
          <div className="space-y-4">
            <div className="rounded-2xl border border-[#d8dce3]/26 bg-[#090a0d]/85 p-4">
              <div className="font-mono-tech text-[9.5px] tracking-[0.16em] text-[#d8dce3] uppercase">
                Active Viewport State
              </div>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                <div className="rounded-lg border border-[#c8ced8]/12 bg-[#050507] px-3 py-2">
                  <div className="font-mono-tech text-[8.5px] text-[#9399a6] uppercase">
                    Route
                  </div>
                  <div className="mt-0.5 font-mono-tech text-xs text-[#f5f6f8]">
                    {route.fullPath}
                  </div>
                </div>
                <div className="rounded-lg border border-[#c8ced8]/12 bg-[#050507] px-3 py-2">
                  <div className="font-mono-tech text-[8.5px] text-[#9399a6] uppercase">
                    Blueprint
                  </div>
                  <div className="mt-0.5 font-mono-tech text-xs text-[#d8dce3]">
                    {xrayMode ? 'X-RAY ON' : 'OFF'}
                  </div>
                </div>
                <div className="col-span-2 rounded-lg border border-[#c8ced8]/12 bg-[#050507] px-3 py-2">
                  <div className="font-mono-tech text-[8.5px] text-[#9399a6] uppercase">
                    Section In View
                  </div>
                  <div className="mt-0.5 text-xs text-[#f5f6f8]">
                    {formatSectionLabel(activeSection)}
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="font-mono-tech text-[10px] tracking-[0.15em] text-[#d8dce3] uppercase">
                  N1 Core Layers
                </span>
                {chipExplodeOverride !== null && (
                  <button
                    type="button"
                    onClick={() => {
                      setChipExplodeOverride(null);
                      selectChipLayer(null, false);
                    }}
                    className="font-mono-tech text-[9.5px] text-[#c8ced8] hover:text-[#f5f6f8]"
                  >
                    Reset scroll sync
                  </button>
                )}
              </div>
              <div className="space-y-2">
                {CHIP_LAYERS.map((layer) => {
                  const active = activeChipLayer === layer.id;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => {
                        if (route.basePath !== '/') navigate('/');
                        setChipExplodeOverride(layer.explodeTarget);
                        selectChipLayer(layer.id, true);
                        setTab('inspector');
                        void handleSend(`Inspect ${layer.name} layer`);
                      }}
                      className={`w-full rounded-xl border p-3 text-left transition ${
                        active
                          ? 'border-[#d8dce3]/55 bg-[#1a1c22]/85'
                          : 'border-[#c8ced8]/14 bg-[#090a0d]/75 hover:border-[#d8dce3]/40'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono-tech text-[10px] text-[#d8dce3]">
                          {layer.code} · {layer.name}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#9399a6]" />
                      </div>
                      <div className="mt-0.5 text-xs font-medium text-[#f5f6f8]">
                        {layer.role}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {tab === 'github' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.14em] text-[#c8ced8] uppercase">
                <FolderGit2 className="h-3.5 w-3.5 text-[#d8dce3]" />
                <span>
                  {GITHUB_OWNER} · {isLiveSynced ? 'Live Sync' : 'Snapshot'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => void runSync(true)}
                disabled={syncing}
                className="inline-flex items-center gap-1 rounded-lg border border-[#c8ced8]/18 px-2 py-1 font-mono-tech text-[9.5px] text-[#9399a6] hover:border-[#d8dce3]/45 hover:text-[#f5f6f8]"
              >
                <RefreshCw className={`h-3 w-3 ${syncing ? 'animate-spin' : ''}`} />
                Sync
              </button>
            </div>

            {projects.map((p) => (
              <div
                key={p.name}
                className="rounded-xl border border-[#c8ced8]/14 bg-[#090a0d]/80 p-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-xs font-semibold text-[#f5f6f8]">
                    {p.name}
                  </span>
                  <span className="font-mono-tech text-[9px] text-[#d8dce3]">
                    {p.language ?? 'Project'}
                  </span>
                </div>
                <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-[#9399a6]">
                  {p.description}
                </p>
                <div className="mt-2 flex items-center justify-between border-t border-[#c8ced8]/10 pt-2">
                  <span className="font-mono-tech text-[9px] text-[#c8ced8]/75">
                    {p.updatedAt.slice(0, 10)}
                  </span>
                  <div className="flex items-center gap-2">
                    {p.liveUrl && (
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-0.5 font-mono-tech text-[9.5px] text-[#d8dce3] hover:underline"
                      >
                        Live <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-0.5 font-mono-tech text-[9.5px] text-[#c8ced8] hover:underline"
                    >
                      Repo <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Clean Input Footer */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void handleSend(input);
        }}
        className="border-t border-[#c8ced8]/14 bg-[#040406]/92 p-4"
      >
        <div className="flex items-center gap-2 rounded-xl border border-[#c8ced8]/20 bg-[#0b0c10]/90 px-3 py-2 focus-within:border-[#d8dce3]/55">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about what's open, toggle X-Ray, compare..."
            className="w-full bg-transparent text-xs text-[#f5f6f8] placeholder-[#9399a6]/60 focus:outline-none sm:text-[13px]"
          />
          <button
            type="submit"
            disabled={!input.trim() || sending}
            aria-label="Send query to AXIOM"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#cfd5de] text-[#050507] transition hover:bg-[#e4e8ee] disabled:opacity-40"
          >
            <Send className="h-3.5 w-3.5" />
          </button>
        </div>
      </form>
    </aside>
  );
}
