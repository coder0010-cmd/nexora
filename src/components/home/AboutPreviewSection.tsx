import { ArrowUpRight, Compass, Cpu, Dna, FlaskConical, Wrench } from 'lucide-react';
import { useRouter } from '../../context/useRouter';
import { useWorkspace } from '../../context/useWorkspace';
import { SITE_CONFIG } from '../../data';

const LAB_DIRECTORY = [
  { label: 'Silicon Universe', code: 'AD102', route: '/silicon', icon: Cpu },
  { label: 'HELIX Bio-AI', code: 'B-DNA', route: '/bio-ai', icon: Dna },
  { label: 'AETHER-X Studio', code: 'AERO', route: '/aether-x', icon: Compass },
  { label: 'AI Workbenches', code: 'TOOLS', route: '/tools', icon: Wrench },
  { label: 'Research Archive', code: 'NOTES', route: '/research', icon: FlaskConical },
];

export function AboutPreviewSection() {
  const { navigate, openAxiom } = useRouter();
  const { startTour } = useWorkspace();
  const { aboutShort } = SITE_CONFIG;

  return (
    <section
      id="lab-index"
      data-nx-section="lab-index"
      data-nx-module="MOD_05 // MODULE_INDEX"
      className="nx-section-bp relative py-14 sm:py-18"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="nx-surface-elevated overflow-hidden rounded-[26px] p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl space-y-2.5">
              <div className="flex items-center gap-2.5 font-mono-tech text-[10.5px] tracking-[0.18em] text-[#C5AA78] uppercase">
                <span className="h-px w-6 bg-[#C5AA78]/50" aria-hidden="true" />
                <span>04 // LAB DIRECTORY &amp; PHILOSOPHY</span>
              </div>
              <h2 className="font-display text-2xl font-semibold tracking-tight text-[#F0F2E9] sm:text-3xl">
                {aboutShort.headline}{' '}
                <span className="font-editorial text-[1.12em] font-normal italic text-[#9BCBB0]">
                  {aboutShort.italicAccent}
                </span>
              </h2>
              <p className="text-sm leading-relaxed text-[#A5B5AA]">
                An independent engineering platform by{' '}
                <span className="text-[#F0F2E9]">Abhishek</span>. New interactive modules
                slot directly into this index as they are built.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => startTour()}
                className="inline-flex items-center gap-2 rounded-full bg-[#368363] px-4 py-2 text-xs font-semibold text-[#F0F2E9] transition hover:bg-[#3e9671]"
              >
                <span>Start Guided Tour</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => openAxiom()}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#C5AA78]/35 bg-[#081A16]/75 px-4 py-2 text-xs font-medium text-[#C5AA78] transition hover:border-[#C5AA78] hover:text-[#F0F2E9]"
              >
                <span>Open AXIOM Inspector</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('/about')}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#9BCBB0]/18 bg-[#081A16]/55 px-4 py-2 text-xs font-medium text-[#A5B5AA] transition hover:border-[#9BCBB0]/40 hover:text-[#F0F2E9]"
              >
                <span>About</span>
              </button>
            </div>
          </div>

          <div className="mt-7 grid gap-2.5 border-t border-[#9BCBB0]/12 pt-6 sm:grid-cols-2 lg:grid-cols-5">
            {LAB_DIRECTORY.map((entry) => {
              const Icon = entry.icon;
              return (
                <button
                  key={entry.route}
                  type="button"
                  onClick={() => navigate(entry.route)}
                  className="group flex items-center justify-between rounded-xl border border-[#9BCBB0]/12 bg-[#081A16]/65 px-3.5 py-3 text-left transition-all hover:border-[#C5AA78]/40 hover:bg-[#112D25]/80"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <Icon className="h-3.5 w-3.5 shrink-0 text-[#9BCBB0] transition-colors group-hover:text-[#C5AA78]" />
                    <div className="min-w-0">
                      <div className="truncate text-xs font-medium text-[#F0F2E9]">
                        {entry.label}
                      </div>
                      <div className="font-mono-tech text-[9.5px] text-[#A5B5AA]/75">
                        {entry.code}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#A5B5AA]/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C5AA78]" />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
