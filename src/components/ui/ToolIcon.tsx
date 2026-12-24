import {
  Activity,
  Cpu,
  FileText,
  Layers,
  ScanSearch,
  Terminal,
} from 'lucide-react';
import type { ToolIconName } from '../../types/content';

interface ToolIconProps {
  name: ToolIconName;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const ICONS = {
  Cpu,
  Layers,
  Activity,
  FileText,
  Terminal,
  ScanSearch,
} as const;

export function ToolIcon({ name, size = 'md', className = '' }: ToolIconProps) {
  const Icon = ICONS[name];

  const boxSize = {
    sm: 'h-9 w-9 rounded-lg',
    md: 'h-11 w-11 rounded-xl',
    lg: 'h-14 w-14 rounded-2xl',
  }[size];

  const iconSize = {
    sm: 'h-4 w-4',
    md: 'h-5 w-5',
    lg: 'h-6 w-6',
  }[size];

  return (
    <div
      className={`inline-flex shrink-0 items-center justify-center border border-[#C5AA78]/25 bg-gradient-to-br from-[#19382D] to-[#0D211B] text-[#9BCBB0] shadow-[inset_0_1px_0_rgba(240,242,233,0.08)] ${boxSize} ${className}`}
    >
      <Icon className={iconSize} strokeWidth={1.65} />
    </div>
  );
}
