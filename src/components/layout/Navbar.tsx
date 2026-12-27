import { Menu, Search, Sparkles, Volume2, VolumeX, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useRouter } from '../../context/useRouter';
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
    mobileMenuOpen,
    setMobileMenuOpen,
  } = useRouter();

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
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 sm:px-6 ${
          scrolled
            ? 'nx-nav-glass shadow-[0_24px_60px_-18px_rgba(0,0,0,0.85)]'
            : 'border border-[#9BCBB0]/12 bg-[#081A16]/65 backdrop-blur-md'
        }`}
      >
        {/* Left: Brand */}
        <button
          type="button"
          onClick={() => navigate('/')}
          aria-label="NEXORA Home"
          className="rounded-xl p-1 text-left transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C5AA78]"
        >
          <NexoraLogo />
        </button>

        {/* Center: Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = route.basePath === item.path;
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => navigate(item.path)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative whitespace-nowrap rounded-xl px-2.5 py-2 text-[12.5px] font-medium tracking-[0.01em] transition-colors duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C5AA78]/70 xl:px-3 xl:text-[13px] ${
                  isActive
                    ? 'text-[#F0F2E9]'
                    : 'text-[#A5B5AA] hover:bg-[#112D25]/60 hover:text-[#F0F2E9]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-2.5 bottom-1 h-[1.5px] rounded-full bg-gradient-to-r from-[#368363] via-[#C5AA78] to-[#368363]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Sound Toggle + AXIOM + Command Search + Mobile Drawer Trigger */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            data-nx-sound-toggle
            onClick={() => toggleSound()}
            aria-label={soundOn ? 'Mute interface audio' : 'Unmute interface audio'}
            aria-pressed={soundOn}
            title={soundOn ? 'Sci-Fi Audio: ON (click to mute)' : 'Sci-Fi Audio: OFF (click to enable)'}
            className={`relative inline-flex h-9 w-9 items-center justify-center rounded-xl border transition-all duration-200 ${
              soundOn
                ? 'border-[#368363]/55 bg-[#112D25]/85 text-[#9BCBB0] hover:border-[#C5AA78]/65 hover:text-[#F0F2E9]'
                : 'border-[#9BCBB0]/14 bg-[#0D211B]/70 text-[#A5B5AA]/65 hover:border-[#9BCBB0]/35 hover:text-[#F0F2E9]'
            }`}
          >
            {soundOn ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            {soundOn && (
              <span
                aria-hidden="true"
                className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-[#C5AA78] shadow-[0_0_8px_rgba(197,170,120,0.9)]"
              />
            )}
          </button>

          <button
            type="button"
            data-nx-magnetic
            onClick={() => {
              playModalOpen();
              openAxiom();
            }}
            aria-label="Ask AXIOM AI"
            className="hidden items-center gap-1.5 rounded-xl border border-[#C5AA78]/35 bg-[#112D25]/85 px-3 py-1.5 text-xs font-medium text-[#C5AA78] transition-all duration-200 hover:border-[#C5AA78] hover:bg-[#19382D] hover:text-[#F0F2E9] sm:inline-flex"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>AXIOM</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playModalOpen();
              setSearchOpen(true);
            }}
            aria-label="Search NEXORA"
            className="group flex items-center gap-2.5 rounded-xl border border-[#9BCBB0]/16 bg-[#112D25]/70 px-3 py-1.5 text-xs text-[#A5B5AA] transition-all duration-200 hover:border-[#C5AA78]/45 hover:bg-[#19382D] hover:text-[#F0F2E9]"
          >
            <Search className="h-3.5 w-3.5 text-[#9BCBB0] transition-colors group-hover:text-[#C5AA78]" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden rounded border border-[#9BCBB0]/20 bg-[#081A16]/80 px-1.5 py-0.5 font-mono-tech text-[10px] text-[#9BCBB0] md:inline-block">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#9BCBB0]/18 bg-[#112D25]/70 text-[#F0F2E9] transition-colors hover:border-[#C5AA78]/40 hover:bg-[#19382D] lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="mx-auto mt-2 max-w-7xl overflow-hidden rounded-2xl border border-[#9BCBB0]/20 bg-[#0D211B]/95 p-4 shadow-2xl backdrop-blur-xl lg:hidden">
          <div className="mb-3 flex items-center justify-between border-b border-[#9BCBB0]/12 pb-2.5">
            <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#C5AA78] uppercase">
              PLATFORM NAVIGATION
            </span>
            <span className="font-mono-tech text-[10px] text-[#A5B5AA]">
              EXPLORE · ENGINEER · EVOLVE
            </span>
          </div>
          <nav aria-label="Mobile navigation" className="grid gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = route.basePath === item.path;
              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => navigate(item.path)}
                  className={`flex items-center justify-between rounded-xl border px-3.5 py-3 text-left transition-all ${
                    isActive
                      ? 'border-[#C5AA78]/45 bg-[#19382D]/85 text-[#F0F2E9]'
                      : 'border-transparent bg-[#112D25]/45 text-[#A5B5AA] hover:border-[#9BCBB0]/20 hover:text-[#F0F2E9]'
                  }`}
                >
                  <div>
                    <div className="text-sm font-medium">{item.label}</div>
                    <div className="mt-0.5 text-[11px] text-[#A5B5AA]/80">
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
