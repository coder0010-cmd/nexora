import { Eye, Focus, Layers, RotateCcw, Scissors, Tag, Zap } from 'lucide-react';
import type { ExplodeState, SceneId } from '../../types/silicon';

interface ViewportControlsBarProps {
  sceneId: SceneId;
  explode: ExplodeState;
  onChangeExplode: (next: ExplodeState) => void;
  cutaway: boolean;
  onToggleCutaway: () => void;
  xray: boolean;
  onToggleXray: () => void;
  isolated: boolean;
  onToggleIsolated: () => void;
  showLabels: boolean;
  onToggleLabels: () => void;
  onResetCamera: () => void;
  onFocusSelected: () => void;
  onRestoreHidden: () => void;
  hiddenCount: number;
  gateVoltage: number;
  onChangeGateVoltage: (v: number) => void;
  cmosInputA: number;
  cmosInputB: number;
  cmosGateType: 'NOT' | 'NAND';
  onToggleCmosA: () => void;
  onToggleCmosB: () => void;
  onChangeCmosGate: (g: 'NOT' | 'NAND') => void;
  dramCharge: number;
  onChangeDramCharge: (c: number) => void;
}

export function ViewportControlsBar({
  sceneId,
  explode,
  onChangeExplode,
  cutaway,
  onToggleCutaway,
  xray,
  onToggleXray,
  isolated,
  onToggleIsolated,
  showLabels,
  onToggleLabels,
  onResetCamera,
  onFocusSelected,
  onRestoreHidden,
  hiddenCount,
  gateVoltage,
  onChangeGateVoltage,
  cmosInputA,
  cmosInputB,
  cmosGateType,
  onToggleCmosA,
  onToggleCmosB,
  onChangeCmosGate,
  dramCharge,
  onChangeDramCharge,
}: ViewportControlsBarProps) {
  const allExploded = explode.cooler > 0.6 && explode.backplate > 0.6;

  return (
    <div className="su-controls-dock">
      {/* Context-specific live 3D physics controls */}
      {sceneId === 'gpu-card' && (
        <div className="su-ctrl-group">
          <button
            type="button"
            className={`su-pill-btn ${allExploded ? 'active' : ''}`}
            onClick={() =>
              onChangeExplode(
                allExploded
                  ? { cooler: 0, backplate: 0, pcb: 0, die: 0, memory: 0 }
                  : { cooler: 1, backplate: 1, pcb: 0.4, die: 0.85, memory: 0.6 },
              )
            }
          >
            <Layers size={13} />
            <span>{allExploded ? 'Assemble' : 'Explode All'}</span>
          </button>

          {(['cooler', 'die', 'memory', 'pcb', 'backplate'] as const).map((key) => (
            <label key={key} className="su-slider-item">
              <span style={{ textTransform: 'capitalize' }}>{key}</span>
              <input
                type="range"
                min="0"
                max="1"
                step="0.02"
                value={explode[key]}
                onChange={(e) => onChangeExplode({ ...explode, [key]: Number(e.target.value) })}
              />
            </label>
          ))}
        </div>
      )}

      {sceneId === 'transistor' && (
        <div className="su-ctrl-group">
          <label className="su-slider-item" style={{ borderColor: 'rgba(212,163,115,0.45)' }}>
            <Zap size={12} color="#d4a373" />
            <span>Gate V_GS: {gateVoltage.toFixed(2)} V ({gateVoltage > 0.45 ? 'ON · Channel Open' : 'OFF · Cutoff'})</span>
            <input
              type="range"
              min="0"
              max="1.2"
              step="0.02"
              style={{ width: 120 }}
              value={gateVoltage}
              onChange={(e) => onChangeGateVoltage(Number(e.target.value))}
            />
          </label>
        </div>
      )}

      {sceneId === 'logic-gate' && (
        <div className="su-ctrl-group">
          <button type="button" className={`su-pill-btn ${cmosGateType === 'NOT' ? 'active' : ''}`} onClick={() => onChangeCmosGate('NOT')}>NOT (Inverter)</button>
          <button type="button" className={`su-pill-btn ${cmosGateType === 'NAND' ? 'active' : ''}`} onClick={() => onChangeCmosGate('NAND')}>NAND Gate</button>
          <button type="button" className={`su-pill-btn ${cmosInputA ? 'active' : ''}`} onClick={onToggleCmosA}>Input A = {cmosInputA}</button>
          {cmosGateType === 'NAND' && (
            <button type="button" className={`su-pill-btn ${cmosInputB ? 'active' : ''}`} onClick={onToggleCmosB}>Input B = {cmosInputB}</button>
          )}
        </div>
      )}

      {sceneId === 'memory-cell' && (
        <div className="su-ctrl-group">
          <label className="su-slider-item">
            <span>DRAM Charge: {Math.round(dramCharge * 100)}%</span>
            <input type="range" min="0.05" max="1" step="0.02" style={{ width: 110 }} value={dramCharge} onChange={(e) => onChangeDramCharge(Number(e.target.value))} />
          </label>
        </div>
      )}

      {/* Common 3D view modifiers */}
      <div className="su-ctrl-group">
        {sceneId === 'gpu-card' && (
          <button type="button" className={`su-pill-btn ${cutaway ? 'active' : ''}`} onClick={onToggleCutaway}>
            <Scissors size={13} />
            <span>Cutaway</span>
          </button>
        )}
        <button type="button" className={`su-pill-btn ${xray ? 'active' : ''}`} onClick={onToggleXray}>
          <Eye size={13} />
          <span>X-Ray</span>
        </button>
        <button type="button" className={`su-pill-btn ${isolated ? 'active' : ''}`} onClick={onToggleIsolated}>
          <Focus size={13} />
          <span>Isolate</span>
        </button>
        <button type="button" className={`su-pill-btn ${showLabels ? 'active' : ''}`} onClick={onToggleLabels}>
          <Tag size={13} />
          <span>Labels</span>
        </button>
        <button type="button" className="su-pill-btn" onClick={onFocusSelected} title="Zoom smoothly to selected part">
          Focus
        </button>
        {hiddenCount > 0 && (
          <button type="button" className="su-pill-btn active" onClick={onRestoreHidden}>
            Show All ({hiddenCount})
          </button>
        )}
        <button type="button" className="su-pill-btn" onClick={onResetCamera} title="Reset 3D camera">
          <RotateCcw size={13} />
        </button>
      </div>
    </div>
  );
}
