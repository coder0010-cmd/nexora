import { ArrowUpRight } from 'lucide-react';
import { useRouter } from '../../context/useRouter';
import { NAV_ITEMS, SITE_CONFIG } from '../../data';
import { NexoraLogo } from '../ui/NexoraLogo';

export function Footer() {
  const { navigate } = useRouter();

  return (
    <footer className="relative mt-14 border-t border-[#c8ced8]/14 bg-[#040406]/92 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="space-y-4 md:col-span-5">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#d8dce3]"
            >
              <NexoraLogo />
            </button>
            <p className="font-editorial text-xl italic text-[#c8ced8]">
              {SITE_CONFIG.tagline}
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-[#9399a6]">
              An independent AI innovation and technology platform created by{' '}
              <strong className="font-medium text-[#f5f6f8]">Abhishek</strong>, uniting
              experimental intelligence systems, modular tools, AI in biology (HELIX — idea
              by <strong className="font-medium text-[#d8dce3]">Ved</strong>), and
              technical notes.
            </p>
          </div>

          {/* Platform Navigation */}
          <div className="md:col-span-2">
            <h3 className="font-mono-tech text-[11px] tracking-[0.16em] text-[#d8dce3] uppercase">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <button
                    type="button"
                    onClick={() => navigate(item.path)}
                    className="text-sm text-[#9399a6] transition-colors hover:text-[#f5f6f8]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Featured Lab Entries */}
          <div className="md:col-span-3">
            <h3 className="font-mono-tech text-[11px] tracking-[0.16em] text-[#d8dce3] uppercase">
              Live 3D Labs &amp; Modules
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {[
                { label: 'AERION', href: 'https://coder0010-cmd.github.io/aerion/' },
                { label: 'Silicon', href: 'https://coder0010-cmd.github.io/silicon-universe/' },
                { label: 'AETHER-X', href: 'https://coder0010-cmd.github.io/aether-x/' },
                { label: 'HELIX Bio', href: 'https://coder0010-cmd.github.io/helix/' },
                { label: 'A.T.L.A.S.', href: 'https://coder0010-cmd.github.io/atlas/' },
                { label: 'QUANTUM', href: 'https://coder0010-cmd.github.io/quantum/' },
                { label: 'ALCHEMY', href: 'https://coder0010-cmd.github.io/alchemy/' },
                { label: 'VITALIS', href: 'https://coder0010-cmd.github.io/vitalis/' },
                { label: 'Tokamak', href: 'https://coder0010-cmd.github.io/tokamak-fusion-reactor/' },
                { label: 'COSMOS', href: 'https://coder0010-cmd.github.io/cosmos/' },
              ].map((lab) => (
                <li key={lab.label}>
                  <a
                    href={lab.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 text-left text-sm text-[#9399a6] transition-colors hover:text-[#f5f6f8]"
                  >
                    <span>{lab.label}</span>
                    <ArrowUpRight className="h-3 w-3 opacity-40 transition-opacity group-hover:opacity-100 text-[#d8dce3]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Ecosystem & Channels */}
          <div className="md:col-span-2">
            <h3 className="font-mono-tech text-[11px] tracking-[0.16em] text-[#d8dce3] uppercase">
              Ecosystem
            </h3>
            <ul className="mt-4 space-y-2.5">
              {SITE_CONFIG.footer.socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={link.note}
                    className="group inline-flex items-center gap-1.5 text-sm text-[#9399a6] transition-colors hover:text-[#f5f6f8]"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3 w-3 opacity-50 transition-opacity group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#c8ced8]/10 pt-6 text-xs text-[#9399a6]/80 sm:flex-row sm:items-center sm:justify-between">
          <p>{SITE_CONFIG.footer.copyright}</p>
          <p className="font-mono-tech text-[11px] text-[#c8ced8]/80">
            {SITE_CONFIG.footer.editionNote}
          </p>
        </div>
      </div>
    </footer>
  );
}
