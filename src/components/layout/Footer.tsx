import { ArrowUpRight } from 'lucide-react';
import { useRouter } from '../../context/useRouter';
import { LAB_PROJECTS, NAV_ITEMS, SITE_CONFIG } from '../../data';
import { NexoraLogo } from '../ui/NexoraLogo';

export function Footer() {
  const { navigate } = useRouter();

  return (
    <footer className="relative mt-14 border-t border-[#9BCBB0]/14 bg-[#061411]/92 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="space-y-4 md:col-span-5">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C5AA78]"
            >
              <NexoraLogo />
            </button>
            <p className="font-editorial text-xl italic text-[#9BCBB0]">
              {SITE_CONFIG.tagline}
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-[#A5B5AA]">
              An independent AI innovation and technology platform created by{' '}
              <strong className="font-medium text-[#F0F2E9]">Abhishek</strong>, uniting
              experimental intelligence systems, modular tools, AI in biology (HELIX — idea
              by <strong className="font-medium text-[#C5AA78]">Ved</strong>), and
              technical notes.
            </p>
          </div>

          {/* Platform Navigation */}
          <div className="md:col-span-2">
            <h3 className="font-mono-tech text-[11px] tracking-[0.16em] text-[#C5AA78] uppercase">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <button
                    type="button"
                    onClick={() => navigate(item.path)}
                    className="text-sm text-[#A5B5AA] transition-colors hover:text-[#F0F2E9]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Featured Lab Entries */}
          <div className="md:col-span-3">
            <h3 className="font-mono-tech text-[11px] tracking-[0.16em] text-[#C5AA78] uppercase">
              AI &amp; Bio-AI Modules
            </h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/bio-ai')}
                  className="group inline-flex items-center gap-1.5 text-left text-sm text-[#9BCBB0] transition-colors hover:text-[#F0F2E9]"
                >
                  <span>HELIX 3D Bio-AI Lab</span>
                  <ArrowUpRight className="h-3 w-3 text-[#C5AA78]" />
                </button>
              </li>
              {LAB_PROJECTS.slice(0, 4).map((project) => (
                <li key={project.id}>
                  <button
                    type="button"
                    onClick={() => navigate(`/lab/${project.slug}`)}
                    className="group inline-flex items-center gap-1.5 text-left text-sm text-[#A5B5AA] transition-colors hover:text-[#F0F2E9]"
                  >
                    <span>{project.name}</span>
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100 text-[#C5AA78]" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Channels (Placeholders) */}
          <div className="md:col-span-2">
            <h3 className="font-mono-tech text-[11px] tracking-[0.16em] text-[#C5AA78] uppercase">
              Channels
            </h3>
            <ul className="mt-4 space-y-2.5">
              {SITE_CONFIG.footer.socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/about');
                    }}
                    title={link.note}
                    className="inline-flex items-center gap-1 text-sm text-[#A5B5AA] transition-colors hover:text-[#9BCBB0]"
                  >
                    <span>{link.label}</span>
                    <span className="font-mono-tech text-[9px] text-[#368363]">
                      [SLOT]
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#9BCBB0]/10 pt-6 text-xs text-[#A5B5AA]/80 sm:flex-row sm:items-center sm:justify-between">
          <p>{SITE_CONFIG.footer.copyright}</p>
          <p className="font-mono-tech text-[11px] text-[#9BCBB0]/80">
            {SITE_CONFIG.footer.editionNote}
          </p>
        </div>
      </div>
    </footer>
  );
}
