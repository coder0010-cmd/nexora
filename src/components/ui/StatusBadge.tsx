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
      'border-[#2563eb]/45 bg-[#2563eb]/14 text-[#8fb8e8]',
    gold:
      'border-[#C5AA78]/40 bg-[#C5AA78]/10 text-[#C5AA78]',
    neutral:
      'border-[#8fb8e8]/18 bg-[#162542]/60 text-[#94a5bd]',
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
              ? 'bg-[#8fb8e8]'
              : 'bg-[#94a5bd]'
        }`}
      />
      {label}
    </span>
  );
}
