import { Plane } from 'lucide-react';
import type { AppViewMode, DesignEvaluation } from '../types/aether';

interface TopBarProps {
  mode: AppViewMode;
  onModeChange: (mode: AppViewMode) => void;
  evaluation: DesignEvaluation;
  presetName: string;
}

const MODE_TABS: { id: AppViewMode; label: string }[] = [
  { id: 'studio', label: '3D Studio' },
  { id: 'materials', label: 'Materials' },
  { id: 'energy', label: 'Physics' },
  { id: 'dashboard', label: 'Dashboard' },
];

export function TopBar({ mode, onModeChange, evaluation, presetName }: TopBarProps) {
  return (
    <header className="ax-topbar">
      <div className="ax-brand">
        <div className="ax-brand-mark" aria-hidden="true">
          <Plane size={15} strokeWidth={1.7} />
        </div>
        <div style={{ minWidth: 0 }}>
          <div className="ax-brand-title">
            AETHER-X <span style={{ fontStyle: 'italic', color: 'var(--accent-bronze)' }}>Studio</span>
          </div>
          <div className="ax-brand-sub">Conceptual Digital Twin · Created by Abhishek</div>
        </div>
      </div>

      <nav className="ax-mode-tabs" aria-label="Workspace views">
        {MODE_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`ax-mode-tab${mode === tab.id ? ' active' : ''}`}
            onClick={() => onModeChange(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <div className="ax-live-strip" aria-label="Live configuration totals">
        <div className="ax-kpi-mini">
          <span>Active Preset</span>
          <strong style={{ color: 'var(--accent-bronze)' }}>
            {presetName.replace(' Concept', '')}
          </strong>
        </div>
        <div className="ax-kpi-mini">
          <span>Est. Cost</span>
          <strong>${evaluation.totalCostUsd.toLocaleString()}</strong>
        </div>
        <div className="ax-kpi-mini">
          <span>Est. Mass</span>
          <strong>{evaluation.totalMassKg.toFixed(2)} kg</strong>
        </div>
        <div className="ax-kpi-mini">
          <span>Readiness</span>
          <strong
            style={{
              color:
                evaluation.feasibilityScore >= 80
                  ? '#b4d4c6'
                  : evaluation.feasibilityScore >= 60
                  ? '#ebcb9a'
                  : '#e3a7a2',
            }}
          >
            {evaluation.feasibilityScore}%
          </strong>
        </div>
      </div>
    </header>
  );
}
