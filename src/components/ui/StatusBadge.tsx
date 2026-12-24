interface StatusBadgeProps {
  label: string;
  tone?: 'emerald' | 'gold' | 'neutral';
  className?: string;
}

export function StatusBadge({
  label,
  tone = 'emerald',
  className = '',
}: StatusBadgeProps) {
  const toneClasses = {
    emerald:
      'border-[#368363]/45 bg-[#368363]/14 text-[#9BCBB0]',
    gold:
      'border-[#C5AA78]/40 bg-[#C5AA78]/10 text-[#C5AA78]',
    neutral:
      'border-[#9BCBB0]/18 bg-[#19382D]/60 text-[#A5B5AA]',
  }[tone];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-[0.06em] uppercase ${toneClasses} ${className}`}
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full ${
          tone === 'gold'
            ? 'bg-[#C5AA78]'
            : tone === 'emerald'
              ? 'bg-[#9BCBB0]'
              : 'bg-[#A5B5AA]'
        }`}
      />
      {label}
    </span>
  );
}
