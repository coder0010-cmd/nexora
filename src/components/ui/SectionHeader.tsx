import { ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  italicAccent?: string;
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
  rightSlot?: ReactNode;
  align?: 'left' | 'center';
}

export function SectionHeader({
  eyebrow,
  title,
  italicAccent,
  subtitle,
  actionLabel,
  onAction,
  rightSlot,
  align = 'left',
}: SectionHeaderProps) {
  const isCenter = align === 'center';

  return (
    <div
      className={`flex flex-col gap-5 ${
        isCenter
          ? 'items-center text-center max-w-3xl mx-auto'
          : 'md:flex-row md:items-end md:justify-between'
      }`}
    >
      <div className={isCenter ? 'space-y-3' : 'max-w-2xl space-y-3'}>
        <div
          className={`flex items-center gap-2.5 font-mono-tech text-[11px] tracking-[0.18em] text-[#C5AA78] uppercase ${
            isCenter ? 'justify-center' : ''
          }`}
        >
          <span className="h-px w-6 bg-[#C5AA78]/50" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>

        <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#F0F2E9] sm:text-4xl lg:text-[2.6rem] lg:leading-[1.12]">
          {title}{' '}
          {italicAccent && (
            <span className="font-editorial text-[1.14em] font-normal italic text-[#9BCBB0]">
              {italicAccent}
            </span>
          )}
        </h2>

        {subtitle && (
          <p className="text-sm leading-relaxed text-[#A5B5AA] sm:text-base">
            {subtitle}
          </p>
        )}
      </div>

      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#9BCBB0]/20 bg-[#112D25]/70 px-5 py-2.5 text-sm font-medium text-[#F0F2E9] transition-all duration-300 hover:border-[#C5AA78]/50 hover:bg-[#19382D] md:self-auto"
        >
          <span>{actionLabel}</span>
          <ArrowUpRight className="h-4 w-4 text-[#C5AA78] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      )}

      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </div>
  );
}
