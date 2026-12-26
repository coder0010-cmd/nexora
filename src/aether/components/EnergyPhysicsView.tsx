import { useMemo } from 'react';
import { RotateCcw } from 'lucide-react';
import { DEFAULT_ENERGY_PARAMS, computePolarCurve } from '../engine/energyPhysicsEngine';
import type { DesignEvaluation, EnergyPhysicsResult, EnergySimParams } from '../types/aether';

interface EnergyPhysicsViewProps {
  evaluation: DesignEvaluation;
  params: EnergySimParams;
  result: EnergyPhysicsResult;
  onChangeParams: (next: EnergySimParams) => void;
}

const STATUS_BADGE: Record<EnergyPhysicsResult['energyStatus'], { label: string; cls: string }> = {
  surplus: { label: '24h Positive Balance', cls: 'sage' },
  marginal: { label: 'Marginal Reserve', cls: 'amber' },
  deficit: { label: 'Energy Deficit', cls: 'rose' },
  'no-battery': { label: 'No Storage Installed', cls: 'rose' },
};

export function EnergyPhysicsView({
  evaluation,
  params,
  result,
  onChangeParams,
}: EnergyPhysicsViewProps) {
  const polarPts = useMemo(
    () =>
      computePolarCurve(
        result.conceptualCd0,
        result.effectiveAspectRatio,
        params.oswaldFactor
      ),
    [result.conceptualCd0, result.effectiveAspectRatio, params.oswaldFactor]
  );

  const set = <K extends keyof EnergySimParams>(key: K, val: number) => {
    onChangeParams({ ...params, [key]: val });
  };

  // 24h Solar / Demand / SOC SVG geometry
  const cw = 680;
  const ch = 260;
  const pad = { l: 48, r: 44, t: 20, b: 36 };
  const iw = cw - pad.l - pad.r;
  const ih = ch - pad.t - pad.b;

  const maxPower = Math.max(
    40,
    ...result.hourly.map((p) => Math.max(p.solarW, p.demandW))
  );
  const px = (hr: number) => pad.l + (hr / 23) * iw;
  const pyW = (w: number) => pad.t + (1 - w / (maxPower * 1.12)) * ih;
  const pySoc = (soc: number) => pad.t + (1 - soc / 100) * ih;

  const solarPath = result.hourly
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${px(p.hour).toFixed(1)} ${pyW(p.solarW).toFixed(1)}`)
    .join(' ');
  const solarArea = `${solarPath} L ${px(23).toFixed(1)} ${(ch - pad.b).toFixed(1)} L ${px(0).toFixed(1)} ${(ch - pad.b).toFixed(1)} Z`;
  const demandPath = result.hourly
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${px(p.hour).toFixed(1)} ${pyW(p.demandW).toFixed(1)}`)
    .join(' ');
  const socPath = result.hourly
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${px(p.hour).toFixed(1)} ${pySoc(p.socPct).toFixed(1)}`)
    .join(' ');

  // Drag polar L/D curve SVG geometry
  const dw = 500;
  const dh = 230;
  const dp = { l: 44, r: 18, t: 16, b: 34 };
  const diw = dw - dp.l - dp.r;
  const dih = dh - dp.t - dp.b;
  const maxLD = Math.max(20, result.maxLiftToDragRatio * 1.18);
  const dx = (cl: number) => dp.l + (cl / 1.4) * diw;
  const dy = (ld: number) => dp.t + (1 - ld / maxLD) * dih;
  const ldPath = polarPts
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${dx(pt.cl).toFixed(1)} ${dy(pt.ld).toFixed(1)}`)
    .join(' ');

  return (
    <main className="ax-page">
      <div className="ax-page-inner">
        <div className="ax-page-head">
          <div>
            <span className="ax-kicker">Pure Physics Simulation Studio</span>
            <h1 className="ax-page-title">Solar, Battery, Thermal &amp; Drag Polar</h1>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className={`ax-badge ${STATUS_BADGE[result.energyStatus].cls}`}>
              {STATUS_BADGE[result.energyStatus].label}
            </span>
            <button
              type="button"
              className="ax-btn"
              onClick={() => onChangeParams(DEFAULT_ENERGY_PARAMS)}
            >
              <RotateCcw size={12} /> Reset Inputs
            </button>
          </div>
        </div>

        {/* Live KPI Strip */}
        <div className="ax-grid-4" style={{ marginBottom: 18 }}>
          <div className="ax-surface">
            <span className="ax-kicker">24h Solar Harvest</span>
            <div className="ax-metric-val">{result.dailySolarWh.toFixed(0)} Wh</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>
              Area {evaluation.totalSolarAreaM2.toFixed(2)} m² · η={Math.round(evaluation.weightedSolarEff * 100)}%
            </div>
          </div>
          <div className="ax-surface">
            <span className="ax-kicker">24h Bus Demand</span>
            <div className="ax-metric-val">{result.dailyDemandWh.toFixed(0)} Wh</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>
              Net: {result.netDailyWh >= 0 ? '+' : ''}{result.netDailyWh.toFixed(0)} Wh (non-propulsive)
            </div>
          </div>
          <div className="ax-surface">
            <span className="ax-kicker">Battery SOC Floor</span>
            <div className="ax-metric-val">{result.minSocPct.toFixed(0)}%</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>
              End 24h: {result.endSocPct.toFixed(0)}% · Cap: {evaluation.totalBatteryWh} Wh
            </div>
          </div>
          <div className="ax-surface">
            <span className="ax-kicker">Peak Thermal Node</span>
            <div className="ax-metric-val">{result.peakTempC.toFixed(1)} °C</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>
              R_th = {evaluation.effectiveThermalResistanceKW.toFixed(2)} K/W · Loss {result.equilibriumLossW.toFixed(1)} W
            </div>
          </div>
        </div>

        {/* Main Charts + Parameter Controls */}
        <div className="ax-grid-2" style={{ gridTemplateColumns: 'minmax(0, 1.5fr) minmax(0, 1fr)', marginBottom: 18 }}>
          <div className="ax-surface">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <div>
                <span className="ax-kicker">24-Hour Euler Integration</span>
                <div style={{ fontSize: 14, color: 'var(--text-primary)', marginTop: 2 }}>
                  Irradiance Harvest, Bus Load &amp; Battery SOC
                </div>
              </div>
              <div style={{ display: 'flex', gap: 10, fontFamily: 'var(--font-mono)', fontSize: 9.5, color: 'var(--text-secondary)' }}>
                <span style={{ color: '#c9986b' }}>■ Solar (W)</span>
                <span style={{ color: '#c7756f' }}>— Load (W)</span>
                <span style={{ color: '#78a290' }}>— SOC (%)</span>
              </div>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <svg viewBox={`0 0 ${cw} ${ch}`} style={{ width: '100%', minWidth: 460, height: 'auto', display: 'block' }}>
                {[0, 0.25, 0.5, 0.75, 1].map((f) => {
                  const y = pad.t + f * ih;
                  return (
                    <g key={f}>
                      <line x1={pad.l} y1={y} x2={cw - pad.r} y2={y} stroke="rgba(234,230,223,0.07)" />
                      <text x={pad.l - 8} y={y + 3} fill="#7e7a72" fontSize={9.5} textAnchor="end" fontFamily="JetBrains Mono">
                        {Math.round(maxPower * 1.12 * (1 - f))}W
                      </text>
                      <text x={cw - pad.r + 8} y={y + 3} fill="#78a290" fontSize={9.5} fontFamily="JetBrains Mono">
                        {Math.round(100 * (1 - f))}%
                      </text>
                    </g>
                  );
                })}
                {[0, 6, 12, 18, 23].map((hr) => (
                  <text key={hr} x={px(hr)} y={ch - 12} fill="#7e7a72" fontSize={9.5} textAnchor="middle" fontFamily="JetBrains Mono">
                    {String(hr).padStart(2, '0')}h
                  </text>
                ))}
                <path d={solarArea} fill="rgba(201,152,107,0.16)" />
                <path d={solarPath} fill="none" stroke="#c9986b" strokeWidth={2} />
                <path d={demandPath} fill="none" stroke="#c7756f" strokeWidth={1.6} strokeDasharray="5 4" />
                {evaluation.totalBatteryWh > 0 && (
                  <path d={socPath} fill="none" stroke="#78a290" strokeWidth={2} />
                )}
              </svg>
            </div>

            <div className="ax-eq">
              P_solar(t) = G₀ · sin(π·(t−t_rise)/t_day) · τ_cloud · A · cos(θ) · η_cell · η_mppt
            </div>
            <div className="ax-eq">
              T_node(t) = T_amb + [P_mppt_loss + P_dist_loss + P_batt_loss + 0.25·P_load] · R_th_eff
            </div>
          </div>

          <div className="ax-surface">
            <span className="ax-kicker">Environment &amp; Efficiency Parameters</span>
            <div style={{ marginTop: 12 }}>
              <div className="ax-range-row">
                <label><span>Peak Irradiance G₀</span><span>{params.peakIrradianceWm2} W/m²</span></label>
                <input type="range" min={250} max={1150} step={25} value={params.peakIrradianceWm2} onChange={(e) => set('peakIrradianceWm2', Number(e.target.value))} />
              </div>
              <div className="ax-range-row">
                <label><span>Cloud Transmittance τ</span><span>{params.cloudTransmittance.toFixed(2)}</span></label>
                <input type="range" min={0.15} max={1} step={0.01} value={params.cloudTransmittance} onChange={(e) => set('cloudTransmittance', Number(e.target.value))} />
              </div>
              <div className="ax-range-row">
                <label><span>Daylight Duration</span><span>{params.daylightHours.toFixed(1)} h</span></label>
                <input type="range" min={5} max={16} step={0.5} value={params.daylightHours} onChange={(e) => set('daylightHours', Number(e.target.value))} />
              </div>
              <div className="ax-range-row">
                <label><span>Solar Incidence Tilt θ</span><span>{params.incidenceAngleDeg}°</span></label>
                <input type="range" min={0} max={75} step={1} value={params.incidenceAngleDeg} onChange={(e) => set('incidenceAngleDeg', Number(e.target.value))} />
              </div>
              <div className="ax-range-row">
                <label><span>MPPT / DC-DC Eff.</span><span>{Math.round(params.mpptEfficiency * 100)}% / {Math.round(params.systemEfficiency * 100)}%</span></label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  <input type="range" min={0.7} max={0.99} step={0.01} value={params.mpptEfficiency} onChange={(e) => set('mpptEfficiency', Number(e.target.value))} />
                  <input type="range" min={0.65} max={0.98} step={0.01} value={params.systemEfficiency} onChange={(e) => set('systemEfficiency', Number(e.target.value))} />
                </div>
              </div>
              <div className="ax-range-row">
                <label><span>Auxiliary Bus Load</span><span>{params.auxiliaryLoadW.toFixed(1)} W</span></label>
                <input type="range" min={0} max={35} step={0.5} value={params.auxiliaryLoadW} onChange={(e) => set('auxiliaryLoadW', Number(e.target.value))} />
              </div>
              <div className="ax-range-row">
                <label><span>Ambient Temp T_amb</span><span>{params.ambientTempC} °C</span></label>
                <input type="range" min={-35} max={50} step={1} value={params.ambientTempC} onChange={(e) => set('ambientTempC', Number(e.target.value))} />
              </div>
              <div className="ax-range-row" style={{ marginBottom: 0 }}>
                <label><span>Initial Battery SOC</span><span>{params.initialSocPct}%</span></label>
                <input type="range" min={5} max={100} step={1} value={params.initialSocPct} onChange={(e) => set('initialSocPct', Number(e.target.value))} />
              </div>
            </div>
          </div>
        </div>

        {/* Dimensionless Aerodynamic Drag Polar */}
        <div className="ax-grid-2">
          <div className="ax-surface">
            <span className="ax-kicker">Dimensionless Conceptual Drag Polar</span>
            <div style={{ fontSize: 14, color: 'var(--text-primary)', marginTop: 2, marginBottom: 10 }}>
              Lift-to-Drag Ratio (L/D) vs. Lift Coefficient (C_L)
            </div>
            <svg viewBox={`0 0 ${dw} ${dh}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
              {[0, 0.25, 0.5, 0.75, 1].map((f) => {
                const y = dp.t + f * dih;
                return (
                  <g key={f}>
                    <line x1={dp.l} y1={y} x2={dw - dp.r} y2={y} stroke="rgba(234,230,223,0.07)" />
                    <text x={dp.l - 6} y={y + 3} fill="#7e7a72" fontSize={9} textAnchor="end" fontFamily="JetBrains Mono">
                      {Math.round(maxLD * (1 - f))}
                    </text>
                  </g>
                );
              })}
              {[0, 0.35, 0.7, 1.05, 1.4].map((cl) => (
                <text key={cl} x={dx(cl)} y={dh - 10} fill="#7e7a72" fontSize={9} textAnchor="middle" fontFamily="JetBrains Mono">
                  {cl.toFixed(2)}
                </text>
              ))}
              <path d={ldPath} fill="none" stroke="#7ea0b8" strokeWidth={2} />
              <circle
                cx={dx(params.targetLiftCoeff)}
                cy={dy(result.liftToDragRatio)}
                r={5.5}
                fill="#c9986b"
                stroke="#07090c"
                strokeWidth={1.5}
              />
              <text
                x={dx(params.targetLiftCoeff)}
                y={dy(result.liftToDragRatio) - 12}
                textAnchor="middle"
                fill="#f1eee8"
                stroke="#0c0f13"
                strokeWidth={3}
                paintOrder="stroke"
                fontSize={10}
                fontFamily="JetBrains Mono"
              >
                L/D = {result.liftToDragRatio}
              </text>
            </svg>
          </div>

          <div className="ax-surface">
            <span className="ax-kicker">Aero Polar Controls &amp; Equations</span>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginTop: 12, marginBottom: 14 }}>
              <div style={{ padding: 10, borderRadius: 8, border: '1px solid var(--hairline)' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 8.5, color: 'var(--text-muted)' }}>CONCEPT AR</div>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: 22 }}>{result.effectiveAspectRatio}</div>
              </div>
              <div style={{ padding: 10, borderRadius: 8, border: '1px solid var(--hairline)' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 8.5, color: 'var(--text-muted)' }}>C_D0 EST.</div>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: 22 }}>{result.conceptualCd0.toFixed(4)}</div>
              </div>
              <div style={{ padding: 10, borderRadius: 8, border: '1px solid var(--hairline)' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 8.5, color: 'var(--text-muted)' }}>MAX (L/D)</div>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: 22, color: 'var(--accent-slate)' }}>{result.maxLiftToDragRatio}</div>
              </div>
            </div>

            <div className="ax-range-row">
              <label><span>Target Lift Coefficient C_L</span><span>{params.targetLiftCoeff.toFixed(2)}</span></label>
              <input type="range" min={0.1} max={1.35} step={0.02} value={params.targetLiftCoeff} onChange={(e) => set('targetLiftCoeff', Number(e.target.value))} />
            </div>
            <div className="ax-range-row">
              <label><span>Oswald Efficiency Factor e</span><span>{params.oswaldFactor.toFixed(2)}</span></label>
              <input type="range" min={0.55} max={0.96} step={0.01} value={params.oswaldFactor} onChange={(e) => set('oswaldFactor', Number(e.target.value))} />
            </div>

            <div className="ax-eq">C_D = C_D0 + C_L² / (π · AR · e) &nbsp;|&nbsp; C_D = {result.conceptualCd.toFixed(4)}</div>
            <div className="ax-eq">Pack Avg Specific Energy: {result.specificEnergyAvgWhKg.toFixed(0)} Wh/kg</div>
          </div>
        </div>

        <p style={{ marginTop: 16, fontSize: 11.5, color: 'var(--text-muted)', lineHeight: 1.6 }}>
          Theoretical Estimate Disclaimer: All curves represent simplified educational models (Euler hourly energy balance,
          single-node thermal resistance, and incompressible parabolic drag polar with dimensionless aspect-ratio presets).
          Propulsion sizing, flight endurance claims, battery safety ratings, and physical test procedures are intentionally omitted.
        </p>
      </div>
    </main>
  );
}
