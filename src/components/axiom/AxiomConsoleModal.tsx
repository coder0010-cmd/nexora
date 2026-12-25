import {
  ArrowUpRight,
  Bot,
  CheckCircle2,
  FolderGit2,
  Lock,
  RefreshCw,
  Send,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from '../../context/useRouter';
import {
  askAxiom,
  getSavedProxyUrl,
  saveProxyUrl,
  validateProxyUrl,
  type AxiomActionLink,
} from '../../data/axiomEngine';
import {
  CURATED_PUBLIC_PROJECTS,
  GITHUB_OWNER,
  syncPublicGitHubProjects,
  type PublicGitHubProject,
} from '../../data/githubProjects';

interface ChatMessage {
  id: string;
  role: 'user' | 'axiom';
  text: string;
  mode?: 'local-engine' | 'gemini-proxy';
  model?: string;
  note?: string;
  actions?: AxiomActionLink[];
}

const SUGGESTED_PROMPTS = [
  'Tell me about Tokamak Fusion Reactor',
  'Open DNA mutation simulator',
  'Show all GitHub projects',
  'How is AXIOM secured?',
  'Who built NEXORA & HELIX?',
];

function renderFormattedText(text: string) {
  // Safe React JSX rendering (zero dangerouslySetInnerHTML to prevent XSS)
  return text.split('\n').map((line, lineIdx) => {
    const parts = line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
    return (
      <p key={lineIdx} className={lineIdx > 0 ? 'mt-1.5' : ''}>
        {parts.map((part, pIdx) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return (
              <strong key={pIdx} className="font-semibold text-[#F0F2E9]">
                {part.slice(2, -2)}
              </strong>
            );
          }
          if (part.startsWith('`') && part.endsWith('`')) {
            return (
              <code
                key={pIdx}
                className="rounded bg-[#081A16] px-1.5 py-0.5 font-mono-tech text-[11px] text-[#9BCBB0]"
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

export function AxiomConsoleModal() {
  const { axiomOpen, axiomInitialPrompt, openAxiom, closeAxiom, navigate } = useRouter();
  const [tab, setTab] = useState<'chat' | 'github' | 'security'>('chat');
  const [projects, setProjects] = useState<PublicGitHubProject[]>(CURATED_PUBLIC_PROJECTS);
  const [isLiveSynced, setIsLiveSynced] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'axiom',
      mode: 'local-engine',
      text: 'Welcome to **AXIOM**, the lab intelligence inside **NEXORA** (created by **Abhishek**).\n\nI stay synced with Abhishek’s public GitHub projects — including the **Tokamak Fusion Reactor** (Concept by Harsh), **HELIX 3D DNA Lab** (Idea by Ved), **PROJECT COSMOS**, and **PROJECT MIRROR**. Ask anything or jump directly to a module.',
      actions: [
        {
          label: 'Live Tokamak Reactor',
          externalUrl: 'https://coder0010-cmd.github.io/tokamak-fusion-reactor/',
        },
        { label: 'AI in Biology (HELIX)', route: '/bio-ai' },
      ],
    },
  ]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [proxyInput, setProxyInput] = useState(() => getSavedProxyUrl());
  const [proxyStatus, setProxyStatus] = useState<string | null>(null);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const handledPromptRef = useRef('');
  const requestControllerRef = useRef<AbortController | null>(null);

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
    if (!sending) return;
    const id = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [sending]);

  const sendMessage = async (rawPrompt: string) => {
    const prompt = rawPrompt.trim();
    if (!prompt || sending) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: prompt,
    };

    const historyTurns = messages
      .filter((m) => m.id !== 'welcome')
      .slice(-6)
      .map((m) => ({
        role: (m.role === 'user' ? 'user' : 'model') as 'user' | 'model',
        text: m.text.slice(0, 600),
      }));

    requestControllerRef.current?.abort();
    const controller = new AbortController();
    requestControllerRef.current = controller;

    setTab('chat');
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setElapsedSeconds(0);
    setSending(true);

    const reply = await askAxiom(prompt, projects, historyTurns, {
      signal: controller.signal,
    });

    if (requestControllerRef.current === controller) {
      requestControllerRef.current = null;
    }

    const botMsg: ChatMessage = {
      id: `a-${Date.now()}`,
      role: 'axiom',
      text: reply.text,
      mode: reply.mode,
      model: reply.model,
      note: reply.note,
      actions: reply.actions,
    };

    setMessages((prev) => [...prev, botMsg]);
    setSending(false);
  };

  useEffect(() => {
    if (
      axiomOpen &&
      axiomInitialPrompt &&
      axiomInitialPrompt !== handledPromptRef.current
    ) {
      handledPromptRef.current = axiomInitialPrompt;
      void sendMessage(axiomInitialPrompt);
    }
    if (!axiomOpen) {
      handledPromptRef.current = '';
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [axiomOpen, axiomInitialPrompt]);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, sending]);

  const handleSaveProxy = () => {
    const validated = validateProxyUrl(proxyInput);
    if (validated === null) {
      setProxyStatus('Only HTTPS Worker URLs (or localhost for dev) are allowed. Do NOT paste an API key.');
      return;
    }
    saveProxyUrl(validated);
    setProxyInput(validated);
    setProxyStatus(
      validated
        ? 'Secure Worker URL saved locally in this browser. No API key is stored here.'
        : 'Disconnected proxy. AXIOM is running in Zero-Key Local Mode.',
    );
  };

  const activeProxyUrl = getSavedProxyUrl();

  return (
    <>
      {/* Persistent Sleek Floating Launcher Button */}
      {!axiomOpen && (
        <button
          type="button"
          onClick={() => openAxiom()}
          aria-label="Open AXIOM AI Assistant"
          className="group fixed right-4 bottom-4 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#C5AA78]/50 bg-[#0D211B]/95 px-4 py-2.5 text-xs font-semibold text-[#F0F2E9] shadow-[0_18px_45px_-12px_rgba(0,0,0,0.9)] backdrop-blur-md transition-all hover:scale-[1.03] hover:border-[#C5AA78] hover:bg-[#19382D] sm:right-6 sm:bottom-6"
        >
          <span className="relative flex h-2 w-2">
            <span className="h-2 w-2 rounded-full bg-[#9BCBB0]" />
          </span>
          <Sparkles className="h-3.5 w-3.5 text-[#C5AA78]" />
          <span className="tracking-[0.06em]">ASK AXIOM</span>
        </button>
      )}

      {/* Modal Console */}
      {axiomOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="AXIOM AI Intelligence Console"
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#040D0B]/80 p-2 backdrop-blur-md sm:items-center sm:p-5"
          onClick={closeAxiom}
        >
          <div
            className="flex h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-[#9BCBB0]/25 bg-[#0D211B] shadow-[0_40px_110px_-20px_rgba(0,0,0,0.95)] sm:h-[82vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#9BCBB0]/14 bg-[#081A16]/90 px-4 py-3.5 sm:px-6">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#C5AA78]/45 bg-[#112D25]">
                  <Bot className="h-4 w-4 text-[#C5AA78]" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-display text-sm font-bold tracking-[0.16em] text-[#F0F2E9] uppercase">
                      AXIOM
                    </h2>
                    <span className="rounded-full border border-[#368363]/45 bg-[#112D25] px-2 py-0.5 font-mono-tech text-[9px] text-[#9BCBB0]">
                      {activeProxyUrl ? 'SECURE GEMINI PROXY' : 'ZERO-KEY LOCAL MODE'}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#A5B5AA]">
                    NEXORA Lab Intelligence · Auto-synced with {projects.length} public GitHub repos
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => void runSync(true)}
                  title="Sync public GitHub projects"
                  className="inline-flex items-center gap-1 rounded-xl border border-[#9BCBB0]/18 bg-[#112D25] px-2.5 py-1.5 font-mono-tech text-[10px] text-[#9BCBB0] hover:border-[#C5AA78]/45 hover:text-[#F0F2E9]"
                >
                  <RefreshCw className={`h-3 w-3 ${syncing ? 'animate-spin' : ''}`} />
                  <span className="hidden sm:inline">
                    {isLiveSynced ? 'Live' : 'Sync'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={closeAxiom}
                  aria-label="Close AXIOM console"
                  className="rounded-xl border border-[#9BCBB0]/18 bg-[#112D25] p-1.5 text-[#A5B5AA] hover:border-[#C5AA78]/45 hover:text-[#F0F2E9]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Tab Bar */}
            <div className="flex gap-1 border-b border-[#9BCBB0]/12 bg-[#081A16]/55 px-4 py-2 sm:px-6">
              {(
                [
                  ['chat', 'Ask AXIOM', Sparkles],
                  ['github', `GitHub Projects (${projects.length})`, FolderGit2],
                  ['security', 'Security & Endpoint', ShieldCheck],
                ] as const
              ).map(([id, label, Icon]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    tab === id
                      ? 'bg-[#19382D] text-[#F0F2E9] border border-[#C5AA78]/40'
                      : 'text-[#A5B5AA] hover:text-[#F0F2E9]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 text-[#C5AA78]" />
                  <span>{label}</span>
                </button>
              ))}
            </div>

            {/* Tab Content */}
            {tab === 'chat' && (
              <>
                <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4 sm:px-6">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[90%] rounded-2xl border px-4 py-3 text-xs leading-relaxed sm:max-w-[82%] sm:text-[13px] ${
                          msg.role === 'user'
                            ? 'border-[#368363]/55 bg-[#19382D] text-[#F0F2E9]'
                            : 'border-[#9BCBB0]/14 bg-[#081A16]/85 text-[#A5B5AA]'
                        }`}
                      >
                        {msg.role === 'axiom' && (
                          <div className="mb-1.5 flex items-center justify-between gap-2 font-mono-tech text-[9px] tracking-[0.14em] text-[#C5AA78] uppercase">
                            <span>AXIOM</span>
                            <span className="text-[#9BCBB0]/80">
                              {msg.mode === 'gemini-proxy'
                                ? msg.model
                                  ? `GEMINI · ${msg.model.replace(/^gemini-/, '').toUpperCase()}`
                                  : 'GEMINI VIA SECURE PROXY'
                                : 'LOCAL VERIFIED ENGINE'}
                            </span>
                          </div>
                        )}
                        {msg.note && (
                          <div className="mb-2 rounded-lg border border-[#C5AA78]/25 bg-[#112D25]/70 px-2.5 py-1 font-mono-tech text-[10px] text-[#C5AA78]">
                            {msg.note}
                          </div>
                        )}
                        {renderFormattedText(msg.text)}

                        {msg.actions && msg.actions.length > 0 && (
                          <div className="mt-3 flex flex-wrap gap-2 border-t border-[#9BCBB0]/12 pt-2.5">
                            {msg.actions.map((act) =>
                              act.externalUrl ? (
                                <a
                                  key={act.label}
                                  href={act.externalUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-1 rounded-full border border-[#C5AA78]/40 bg-[#112D25] px-3 py-1 text-[11px] font-medium text-[#C5AA78] hover:border-[#C5AA78] hover:text-[#F0F2E9]"
                                >
                                  <span>{act.label}</span>
                                  <ArrowUpRight className="h-3 w-3" />
                                </a>
                              ) : (
                                <button
                                  key={act.label}
                                  type="button"
                                  onClick={() => act.route && navigate(act.route)}
                                  className="inline-flex items-center gap-1 rounded-full border border-[#368363]/50 bg-[#112D25] px-3 py-1 text-[11px] font-medium text-[#9BCBB0] hover:bg-[#19382D] hover:text-[#F0F2E9]"
                                >
                                  <span>{act.label}</span>
                                  <ArrowUpRight className="h-3 w-3" />
                                </button>
                              ),
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                  {sending && (
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#9BCBB0]/14 bg-[#081A16]/75 px-4 py-2.5 text-xs font-mono-tech text-[#9BCBB0]">
                      <div className="flex items-center gap-2.5">
                        <span className="inline-flex items-center gap-1">
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#C5AA78]" />
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#9BCBB0] [animation-delay:150ms]" />
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#368363] [animation-delay:300ms]" />
                        </span>
                        <span>
                          AXIOM is thinking{elapsedSeconds > 0 ? ` (${elapsedSeconds}s)` : '...'}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => requestControllerRef.current?.abort()}
                        className="rounded-lg border border-[#9BCBB0]/20 bg-[#112D25] px-2 py-0.5 text-[10px] text-[#A5B5AA] hover:border-[#C5AA78]/45 hover:text-[#F0F2E9]"
                      >
                        Instant Local
                      </button>
                    </div>
                  )}
                  <div ref={scrollEndRef} />
                </div>

                {/* Suggested Quick Chips */}
                <div className="flex gap-1.5 overflow-x-auto border-t border-[#9BCBB0]/10 bg-[#081A16]/55 px-4 py-2 sm:px-6">
                  {SUGGESTED_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      className="shrink-0 rounded-full border border-[#9BCBB0]/16 bg-[#112D25]/70 px-3 py-1 text-[11px] text-[#A5B5AA] transition-colors hover:border-[#C5AA78]/45 hover:text-[#F0F2E9]"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>

                {/* Composer */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    void sendMessage(input);
                  }}
                  className="flex items-center gap-2 border-t border-[#9BCBB0]/14 bg-[#081A16]/90 px-4 py-3 sm:px-6"
                >
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about Tokamak, DNA/HELIX, COSMOS, or navigate..."
                    className="flex-1 rounded-xl border border-[#9BCBB0]/20 bg-[#0D211B] px-3.5 py-2.5 text-xs text-[#F0F2E9] placeholder-[#A5B5AA]/60 focus:border-[#C5AA78] focus:outline-none sm:text-sm"
                  />
                  <button
                    type="submit"
                    disabled={sending || !input.trim()}
                    aria-label="Send message to AXIOM"
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-[#368363] px-4 text-xs font-semibold text-[#F0F2E9] transition-colors hover:bg-[#3f9672] disabled:opacity-45"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Send</span>
                  </button>
                </form>
              </>
            )}

            {tab === 'github' && (
              <div className="flex-1 space-y-3 overflow-y-auto p-4 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#368363]/35 bg-[#081A16]/80 px-3.5 py-2.5 text-xs">
                  <span className="text-[#A5B5AA]">
                    Source: <code className="text-[#9BCBB0]">github.com/{GITHUB_OWNER}</code> (public repositories only — private repos are never read).
                  </span>
                  <button
                    type="button"
                    onClick={() => void runSync(true)}
                    className="font-mono-tech text-[11px] text-[#C5AA78] hover:underline"
                  >
                    {syncing ? 'Syncing...' : 'Refresh Now'}
                  </button>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {projects.map((proj) => (
                    <div
                      key={proj.name}
                      className="flex flex-col justify-between rounded-2xl border border-[#9BCBB0]/14 bg-[#081A16]/85 p-4"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono-tech text-[10px] text-[#C5AA78]">
                            {proj.language ?? 'Project'}
                          </span>
                          <span className="rounded border border-[#9BCBB0]/16 bg-[#112D25] px-1.5 py-0.5 font-mono-tech text-[9px] text-[#9BCBB0]">
                            {proj.source === 'live-github-sync' ? 'LIVE SYNC' : 'INDEXED'}
                          </span>
                        </div>
                        <h3 className="mt-1.5 font-display text-sm font-semibold text-[#F0F2E9]">
                          {proj.title}
                        </h3>
                        <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-[#A5B5AA]">
                          {proj.description}
                        </p>
                        {proj.credits && (
                          <p className="mt-2 font-mono-tech text-[10px] text-[#9BCBB0]">
                            {proj.credits}
                          </p>
                        )}
                      </div>

                      <div className="mt-4 flex flex-wrap gap-2 border-t border-[#9BCBB0]/10 pt-3">
                        {proj.liveUrl && (
                          <a
                            href={proj.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 rounded-full bg-[#368363] px-3 py-1 text-[11px] font-semibold text-[#F0F2E9] hover:bg-[#3f9672]"
                          >
                            <span>Live Demo</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        )}
                        <a
                          href={proj.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-full border border-[#9BCBB0]/20 bg-[#112D25] px-3 py-1 text-[11px] text-[#F0F2E9] hover:border-[#C5AA78]"
                        >
                          <span>Repo</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'security' && (
              <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-6">
                <div className="rounded-2xl border border-[#C5AA78]/35 bg-[#C5AA78]/8 p-4 text-xs leading-relaxed text-[#F0F2E9]">
                  <div className="mb-1 flex items-center gap-2 font-mono-tech text-[11px] text-[#C5AA78] uppercase">
                    <Lock className="h-3.5 w-3.5" />
                    <span>Zero-Key Exposure Policy</span>
                  </div>
                  <p>
                    <strong>NEVER paste your Gemini API key into this website, React code, or GitHub.</strong>{' '}
                    Deploy the included <code className="rounded bg-[#081A16] px-1.5 py-0.5 text-[#9BCBB0]">axiom-proxy/</code> Cloudflare Worker, store your key inside Cloudflare Secrets, and connect only its public HTTPS URL below.
                  </p>
                </div>

                {/* Worker Endpoint Input */}
                <div className="space-y-2.5 rounded-2xl border border-[#9BCBB0]/16 bg-[#081A16]/85 p-4">
                  <label
                    htmlFor="axiom-proxy-url"
                    className="block font-mono-tech text-[11px] tracking-[0.12em] text-[#9BCBB0] uppercase"
                  >
                    Optional Secure Cloudflare Worker Proxy URL
                  </label>
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <input
                      id="axiom-proxy-url"
                      type="url"
                      value={proxyInput}
                      onChange={(e) => setProxyInput(e.target.value)}
                      placeholder="https://axiom-proxy.<your-subdomain>.workers.dev"
                      className="flex-1 rounded-xl border border-[#9BCBB0]/20 bg-[#0D211B] px-3 py-2 text-xs text-[#F0F2E9] placeholder-[#A5B5AA]/55 focus:border-[#C5AA78] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleSaveProxy}
                      className="rounded-xl bg-[#368363] px-4 py-2 text-xs font-semibold text-[#F0F2E9] hover:bg-[#3f9672]"
                    >
                      Save Endpoint
                    </button>
                  </div>
                  {proxyStatus && (
                    <p className="text-[11px] text-[#C5AA78]">{proxyStatus}</p>
                  )}
                </div>

                {/* Active Security Posture Checklist */}
                <div className="space-y-2 rounded-2xl border border-[#9BCBB0]/14 bg-[#081A16]/75 p-4">
                  <div className="font-mono-tech text-[11px] tracking-[0.14em] text-[#C5AA78] uppercase">
                    Active Hardening Checklist
                  </div>
                  {[
                    'Strict Content Security Policy (CSP) & Referrer-Policy headers enabled in index.html',
                    'Zero API keys or credentials committed in code, localStorage, or build bundle',
                    'XSS-safe text rendering (no raw HTML injection in AXIOM responses)',
                    'GitHub Pages HTTPS enforced & weekly Dependabot security config added',
                    'Live GitHub sync strictly reads public non-fork repos only (private repos excluded)',
                    'Cloudflare Worker proxy enforces CORS allowlist, 20 req/min rate limit & payload caps',
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-2 text-xs text-[#A5B5AA]">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#368363]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
