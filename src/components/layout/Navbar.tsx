import { Menu, ScanLine, Search, Sparkles, Volume2, VolumeX, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useRouter } from '../../context/useRouter';
import { useWorkspace } from '../../context/useWorkspace';
import { NAV_ITEMS } from '../../data';
import {
  isSoundEnabled,
  playModalOpen,
  subscribeSoundState,
  toggleSound,
} from '../../lib/soundEngine';
import { NexoraLogo } from '../ui/NexoraLogo';

export function Navbar() {
  const {
    route,
    navigate,
    setSearchOpen,
    openAxiom,
    axiomOpen,
    mobileMenuOpen,
    setMobileMenuOpen,
  } = useRouter();
  const { xrayMode, toggleXrayMode } = useWorkspace();

  const [scrolled, setScrolled] = useState(false);
  const [soundOn, setSoundOn] = useState<boolean>(() => isSoundEnabled());

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => subscribeSoundState(setSoundOn), []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-3.5">
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-3.5 py-2 transition-all duration-300 sm:px-5 ${
          scrolled
            ? 'nx-nav-glass shadow-[0_24px_60px_-18px_rgba(0,0,0,0.85)]'
            : 'border border-[#8fb8e8]/12 bg-[#050914]/62 backdrop-blur-lg'
        }`}
      >
        {/* Left: Brand + Tiny Technical Status Dot */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate('/')}
            aria-label="NEXORA Home"
            className="rounded-xl p-0.5 text-left transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C5AA78]"
          >
            <NexoraLogo />
          </button>
          <span
            title={xrayMode ? 'X-Ray CAD Blueprint active' : 'System nominal'}
            className="hidden items-center gap-1.5 rounded-full border border-[#8fb8e8]/14 bg-[#060b16]/70 px-2 py-0.5 font-mono-tech text-[9px] tracking-[0.14em] text-[#8fb8e8]/85 uppercase xl:inline-flex"
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                xrayMode ? 'bg-[#C5AA78]' : 'bg-[#2563eb]'
              }`}
            />
            {xrayMode ? 'CAD' : 'SYS'}
          </span>
        </div>

        {/* Center: Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-0.5 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = route.basePath === item.path;
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => navigate(item.path)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[12px] font-medium tracking-[0.01em] transition-colors duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C5AA78]/70 xl:px-3 xl:text-[12.5px] ${
                  isActive
                    ? 'text-[#f1f5fb]'
                    : 'text-[#94a5bd] hover:bg-[#0f1a30]/55 hover:text-[#f1f5fb]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-2.5 bottom-0.5 h-[1.5px] rounded-full bg-gradient-to-r from-[#2563eb] via-[#C5AA78] to-[#2563eb]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Refined compact utility controls */}
        <div className="flex items-center gap-1.5">
          {/* X-Ray CAD Blueprint Toggle */}
          <button
            type="button"
            onClick={toggleXrayMode}
            aria-label={xrayMode ? 'Disable X-Ray Blueprint Mode' : 'Enable X-Ray Blueprint Mode'}
            aria-pressed={xrayMode}
            title="Toggle X-Ray Blueprint Mode (shortcut: X)"
            className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 font-mono-tech text-[10px] tracking-[0.12em] uppercase transition-all duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C5AA78]/70 ${
              xrayMode
                ? 'border-[#C5AA78]/65 bg-[#C5AA78]/14 text-[#C5AA78] shadow-[0_0_20px_-8px_rgba(197,170,120,0.65)]'
                : 'border-[#8fb8e8]/14 bg-[#0a1222]/65 text-[#94a5bd] hover:border-[#8fb8e8]/35 hover:text-[#f1f5fb]'
            }`}
          >
            <ScanLine className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">X-Ray</span>
          </button>

          {/* Audio Toggle */}
          <button
            type="button"
            data-nx-sound-toggle
            onClick={() => toggleSound()}
            aria-label={soundOn ? 'Mute interface audio' : 'Unmute interface audio'}
            aria-pressed={soundOn}
            title={soundOn ? 'Interface audio ON' : 'Interface audio OFF'}
            className={`relative inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-all duration-200 ${
              soundOn
                ? 'border-[#2563eb]/50 bg-[#0f1a30]/75 text-[#8fb8e8] hover:border-[#C5AA78]/55 hover:text-[#f1f5fb]'
                : 'border-[#8fb8e8]/14 bg-[#0a1222]/65 text-[#94a5bd]/65 hover:border-[#8fb8e8]/35 hover:text-[#f1f5fb]'
            }`}
          >
            {soundOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
          </button>

          {/* AXIOM Inspector Trigger */}
          <button
            type="button"
            onClick={() => {
              playModalOpen();
              openAxiom();
            }}
            aria-label="Open AXIOM Inspector"
            aria-pressed={axiomOpen}
            title="Open AXIOM Inspector (shortcut: Ctrl+.)"
            className={`hidden h-8 items-center gap-1.5 rounded-lg border px-2.5 text-[11px] font-medium transition-all duration-200 sm:inline-flex ${
              axiomOpen
                ? 'border-[#C5AA78] bg-[#162542] text-[#f1f5fb]'
                : 'border-[#C5AA78]/32 bg-[#0f1a30]/75 text-[#C5AA78] hover:border-[#C5AA78] hover:bg-[#162542] hover:text-[#f1f5fb]'
            }`}
          >
            <Sparkles className="h-3 w-3" />
            <span>AXIOM</span>
          </button>

          {/* Command Palette Trigger */}
          <button
            type="button"
            onClick={() => {
              playModalOpen();
              setSearchOpen(true);
            }}
            aria-label="Open Command Palette"
            className="group flex h-8 items-center gap-2 rounded-lg border border-[#8fb8e8]/16 bg-[#0f1a30]/65 px-2.5 text-[11px] text-[#94a5bd] transition-all duration-200 hover:border-[#C5AA78]/45 hover:bg-[#162542] hover:text-[#f1f5fb]"
          >
            <Search className="h-3.5 w-3.5 text-[#8fb8e8] transition-colors group-hover:text-[#C5AA78]" />
            <kbd className="hidden rounded border border-[#8fb8e8]/20 bg-[#060b16]/85 px-1 py-0.5 font-mono-tech text-[9px] text-[#8fb8e8] md:inline-block">
              ⌘K
            </kbd>
          </button>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#8fb8e8]/18 bg-[#0f1a30]/70 text-[#f1f5fb] transition-colors hover:border-[#C5AA78]/40 hover:bg-[#162542] lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="mx-auto mt-2 max-w-7xl overflow-hidden rounded-2xl border border-[#8fb8e8]/20 bg-[#081020]/96 p-4 shadow-2xl backdrop-blur-xl lg:hidden">
          <div className="mb-3 flex items-center justify-between border-b border-[#8fb8e8]/12 pb-2.5">
            <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#C5AA78] uppercase">
              PLATFORM NAVIGATION
            </span>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                openAxiom();
              }}
              className="inline-flex items-center gap-1 rounded-full border border-[#C5AA78]/35 px-2.5 py-1 text-[10px] font-medium text-[#C5AA78]"
            >
              <Sparkles className="h-3 w-3" />
              <span>AXIOM Inspector</span>
            </button>
          </div>
          <nav aria-label="Mobile navigation" className="grid gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = route.basePath === item.path;
              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => navigate(item.path)}
                  className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                    isActive
                      ? 'border-[#C5AA78]/45 bg-[#162542]/85 text-[#f1f5fb]'
                      : 'border-transparent bg-[#0f1a30]/45 text-[#94a5bd] hover:border-[#8fb8e8]/20 hover:text-[#f1f5fb]'
                  }`}
                >
                  <div>
                    <div className="text-sm font-medium">{item.label}</div>
                    <div className="mt-0.5 text-[11px] text-[#94a5bd]/80">
                      {item.description}
                    </div>
                  </div>
                  <span className="font-mono-tech text-[11px] text-[#C5AA78]">
                    {item.code}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
