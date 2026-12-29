interface NexoraLogoProps {
  compact?: boolean;
  className?: string;
}

export function NexoraLogo({ compact = false, className = '' }: NexoraLogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width="28"
        height="28"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1.25"
          y="1.25"
          width="33.5"
          height="33.5"
          rx="8"
          fill="#0a1222"
          stroke="rgba(143, 184, 232, 0.25)"
          strokeWidth="1.25"
        />
        <rect
          x="9.5"
          y="9.5"
          width="17"
          height="17"
          rx="3"
          fill="#0f1a30"
          stroke="#C5AA78"
          strokeWidth="1.35"
        />
        <rect
          x="13.5"
          y="13.5"
          width="9"
          height="9"
          rx="1.5"
          fill="#060b16"
          stroke="#8fb8e8"
          strokeWidth="1"
        />
        <circle cx="18" cy="18" r="1.75" fill="#C5AA78" />
        <path
          d="M14 4.5V9.5M18 4.5V9.5M22 4.5V9.5M14 26.5V31.5M18 26.5V31.5M22 26.5V31.5M4.5 14H9.5M4.5 18H9.5M4.5 22H9.5M26.5 14H31.5M26.5 18H31.5M26.5 22H31.5"
          stroke="#2563eb"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
      </svg>
      {!compact && (
        <span className="font-display text-[17px] font-bold tracking-[0.2em] text-[#f1f5fb] uppercase">
          NEXORA<span className="text-[#C5AA78]">.</span>
        </span>
      )}
    </span>
  );
}
