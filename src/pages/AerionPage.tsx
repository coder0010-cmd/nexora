import { ArrowLeft, ExternalLink, Sparkles, Wind } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useRouter } from '../context/useRouter';
import { useWorkspace } from '../context/useWorkspace';

const AERION_ORIGIN = 'https://coder0010-cmd.github.io';
const AERION_URL = 'https://coder0010-cmd.github.io/aerion/';

interface AerionPartPayload {
  id: string;
  code: string;
  name: string;
  category: string;
  station: string;
  summary: string;
  material: string;
  tempLimitK: number;
  spool: string;
  specs?: Array<{ label: string; value: string }>;
}

export function AerionPage() {
  const { navigate, openAxiom } = useRouter();
  const { setFocusedEntity } = useWorkspace();
  const [selectedPart, setSelectedPart] = useState<AerionPartPayload | null>(null);

  // Sync whichever 3D turbofan component the user clicks inside AERION straight into NEXORA's global AXIOM!
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== AERION_ORIGIN) return;
      const data = event.data as
        | { source?: string; type?: string; payload?: AerionPartPayload }
        | undefined;
      if (!data || data.source !== 'aerion-lab' || !data.payload) return;

      const p = data.payload;
      setSelectedPart(p);
      setFocusedEntity({
        kind: 'architecture-node',
        id: `aerion-${p.id}`,
        code: `AERION // ${p.code}`,
        label: p.name,
        subtitle: `${p.category} · ${p.station} · ${p.spool.toUpperCase()} spool`,
        summary: p.summary,
        specs: p.specs ?? [
          { label: 'Station', value: p.station },
          { label: 'Material', value: p.material },
          { label: 'Temp Limit', value: `~${p.tempLimitK} K` },
        ],
        tags: ['PROJECT AERION', 'Turbofan', p.category, p.code],
        route: '/aerion',
        externalUrl: AERION_URL,
      });

      if (data.type === 'open-axiom') {
        openAxiom();
      }
    };

    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [setFocusedEntity, openAxiom]);

  return (
    <div className="nx-page-enter pt-24 pb-10 sm:pt-28">
      <div className="mx-auto max-w-[1680px] px-3 sm:px-6 lg:px-8">
        {/* Compact Top Bar */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="inline-flex items-center gap-2 rounded-full border border-[#c8ced8]/20 bg-[#111216]/75 px-3.5 py-1.5 text-xs font-medium text-[#9399a6] transition-colors hover:border-[#d8dce3]/45 hover:text-[#f5f6f8]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>NEXORA Home</span>
            </button>
            <div className="flex items-center gap-2 font-mono-tech text-[10.5px] tracking-[0.16em] text-[#d8dce3] uppercase">
              <Wind className="h-3.5 w-3.5 text-[#00D5FF]" />
              <span>NEXORA × AERION // HIGH-BYPASS TURBOFAN LAB</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {selectedPart && (
              <span className="hidden rounded-full border border-[#00D5FF]/40 bg-[#00D5FF]/10 px-3 py-1 font-mono-tech text-[10px] text-[#00D5FF] md:inline-flex">
                AXIOM SYNCED: {selectedPart.code} · {selectedPart.name}
              </span>
            )}
            <button
              type="button"
              onClick={() => openAxiom()}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#00D5FF]/45 bg-[#00D5FF]/12 px-3.5 py-1.5 text-xs font-medium text-[#00D5FF] transition-colors hover:bg-[#00D5FF]/20"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Ask AXIOM</span>
            </button>
            <a
              href={AERION_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#d8dce3]/35 bg-[#111216]/80 px-3.5 py-1.5 text-xs font-medium text-[#f5f6f8] transition-colors hover:border-[#d8dce3]"
            >
              <span>Fullscreen Lab</span>
              <ExternalLink className="h-3.5 w-3.5 text-[#d8dce3]" />
            </a>
          </div>
        </div>

        {/* Embedded Interactive 3D Turbofan Laboratory (Origin-verified postMessage → NEXORA AXIOM!) */}
        <div className="overflow-hidden rounded-[22px] border border-[#c8ced8]/20 bg-[#080D13] shadow-[0_32px_90px_-24px_rgba(0,0,0,0.92)]">
          <iframe
            src={AERION_URL}
            title="PROJECT AERION — Interactive 3D High-Bypass Turbofan Laboratory"
            className="block h-[76vh] min-h-[560px] w-full border-0 sm:h-[82vh] sm:min-h-[680px]"
            allow="fullscreen; autoplay"
            loading="lazy"
          />
        </div>

        <p className="mt-3 text-center font-mono-tech text-[10px] tracking-[0.08em] text-[#9399a6]">
          Click any 3D turbofan component inside AERION — both the built-in AXIOM panel and NEXORA’s global AXIOM console auto-sync to explain it live.
        </p>
      </div>
    </div>
  );
}
