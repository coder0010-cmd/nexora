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
      'border-[#cfd5de]/45 bg-[#cfd5de]/14 text-[#c8ced8]',
    gold:
      'border-[#d8dce3]/40 bg-[#d8dce3]/10 text-[#d8dce3]',
    neutral:
      'border-[#c8ced8]/18 bg-[#1a1c22]/60 text-[#9399a6]',
  }[tone];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-[0.06em] uppercase ${toneClasses} ${className}`}
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full ${
          tone === 'gold'
            ? 'bg-[#d8dce3]'
            : tone === 'emerald'
              ? 'bg-[#c8ced8]'
              : 'bg-[#9399a6]'
        }`}
      />
      {label}
    </span>
  );
}
