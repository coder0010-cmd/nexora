import { useEffect, useState } from 'react';

// 6. 6T SRAM Bitcell Simulator
export function SramSim() {
  const [stored, setStored] = useState<0 | 1>(1);
  const [mode, setMode] = useState<'HOLD' | 'READ' | 'WRITE 0' | 'WRITE 1'>('HOLD');

  const applyOp = (op: 'HOLD' | 'READ' | 'WRITE 0' | 'WRITE 1') => {
    setMode(op);
    if (op === 'WRITE 0') setStored(0);
    if (op === 'WRITE 1') setStored(1);
  };

  const q = stored;
  const qb = stored ? 0 : 1;

  return (
    <div className="su-sim-shell">
      <div className="su-sim-canvas">
        <div className="su-info-label">6T SRAM Cross-Coupled Latch State ({mode})</div>
        <svg viewBox="0 0 340 190" style={{ width: '100%' }}>
          <line x1="30" y1="30" x2="310" y2="30" stroke={mode === 'HOLD' ? '#475569' : '#d4af37'} strokeWidth="2.5" />
          <text x="170" y="20" textAnchor="middle" fill="#d4af37" fontSize="10" fontFamily="monospace">WORDLINE (WL) — {mode === 'HOLD' ? 'OFF (Isolated)' : 'ON (Access Pass-Gates Open)'}</text>

          {/* Left Access & Right Access */}
          <rect x="64" y="68" width="44" height="36" rx="5" fill={mode === 'HOLD' ? '#1e293b' : '#d4a373'} />
          <text x="86" y="90" textAnchor="middle" fill="#08090b" fontSize="9" fontWeight="bold" fontFamily="monospace">M5</text>
          <rect x="232" y="68" width="44" height="36" rx="5" fill={mode === 'HOLD' ? '#1e293b' : '#d4a373'} />
          <text x="254" y="90" textAnchor="middle" fill="#08090b" fontSize="9" fontWeight="bold" fontFamily="monospace">M6</text>

          {/* Cross-coupled inverter core */}
          <rect x="122" y="56" width="96" height="90" rx="10" fill="#15181e" stroke="#7da894" />
          <text x="148" y="104" textAnchor="middle" fill={q ? '#e8c9a5' : '#94a3b8'} fontSize="16" fontWeight="bold" fontFamily="monospace">Q={q}</text>
          <text x="192" y="104" textAnchor="middle" fill={qb ? '#e8c9a5' : '#94a3b8'} fontSize="16" fontWeight="bold" fontFamily="monospace">Q̅={qb}</text>
          <text x="170" y="132" textAnchor="middle" fill="#68665f" fontSize="9" fontFamily="monospace">M1–M4 Bistable Latch</text>

          <text x="86" y="156" textAnchor="middle" fill="#a3a097" fontSize="10" fontFamily="monospace">BL={q}</text>
          <text x="254" y="156" textAnchor="middle" fill="#a3a097" fontSize="10" fontFamily="monospace">BL̅={qb}</text>
        </svg>
      </div>
      <div>
        <div className="su-chip-list" style={{ marginBottom: 12 }}>
          {(['HOLD', 'READ', 'WRITE 0', 'WRITE 1'] as const).map((op) => (
            <button key={op} type="button" className={`su-pill-btn ${mode === op ? 'active' : ''}`} onClick={() => applyOp(op)}>
              {op}
            </button>
          ))}
        </div>
        <div className="su-metric-grid">
          <div className="su-metric"><div className="su-metric-label">Stored Bit (Q)</div><div className="su-metric-val">{stored}</div></div>
          <div className="su-metric"><div className="su-metric-label">Refresh Needed?</div><div className="su-metric-val" style={{ color: '#e8c9a5' }}>NO (Static)</div></div>
        </div>
        <p className="su-info-text" style={{ marginTop: 10 }}>
          Positive feedback locks Q and Q̅ indefinitely while VDD is powered. No destructive read, no refresh pause—why AD102 uses SRAM for Register Files, 128 KB L1/Shared, and 96 MB L2 Cache.
        </p>
      </div>
    </div>
  );
}

// 7. 1T1C DRAM Memory Simulator (with real decay & refresh!)
export function DramSim({ charge, onChargeChange }: { charge: number; onChargeChange: (c: number) => void }) {
  const [leaking, setLeaking] = useState(true);
  const [status, setStatus] = useState('Capacitor slowly leaking charge — refresh before threshold!');

  useEffect(() => {
    if (!leaking) return;
    const id = window.setInterval(() => {
      onChargeChange(Math.max(0, charge - 0.02));
    }, 350);
    return () => window.clearInterval(id);
  }, [leaking, charge, onChargeChange]);

  const bitRead = charge >= 0.45 ? 1 : 0;

  return (
    <div className="su-sim-shell">
      <div className="su-sim-canvas">
        <div className="su-info-label">1T1C DRAM Capacitor Charge &amp; Refresh Cycle</div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 28, padding: 14 }}>
          <div style={{ width: 96, height: 170, borderRadius: 10, border: '2px solid #94a3b8', background: '#111317', position: 'relative', overflow: 'hidden' }}>
            <div
              style={{
                position: 'absolute',
                insetInline: 0,
                bottom: 0,
                height: `${Math.round(charge * 100)}%`,
                background: charge >= 0.45 ? 'linear-gradient(180deg, #7da894, #557b91)' : 'linear-gradient(180deg, #c7756f, #881337)',
                transition: 'height 0.25s linear',
              }}
            />
            <div style={{ position: 'absolute', insetInline: 0, bottom: '45%', borderTop: '1px dashed #d4af37' }} />
          </div>
          <div style={{ maxWidth: 200 }}>
            <div className="su-metric-label">Charge Stored</div>
            <div style={{ fontSize: 30, fontWeight: 700, fontFamily: 'monospace', color: charge >= 0.45 ? '#7da894' : '#d99893' }}>
              {(charge * 100).toFixed(0)}%
            </div>
            <div style={{ fontSize: 12, fontFamily: 'monospace', color: '#a3a097', marginTop: 4 }}>
              Sense Amp Reads: <strong>{bitRead}</strong>
            </div>
            <div style={{ fontSize: 11, color: '#68665f', marginTop: 6 }}>
              Dashed gold line = Sense threshold (45%)
            </div>
          </div>
        </div>
        <p style={{ fontSize: 11, color: '#d4af37', fontFamily: 'monospace', textAlign: 'center', margin: 0 }}>{status}</p>
      </div>
      <div>
        <div className="su-chip-list" style={{ marginBottom: 10 }}>
          <button type="button" className="su-pill-btn active" onClick={() => { onChargeChange(1); setStatus('Written Logic 1 (full charge bucket).'); }}>Write 1</button>
          <button type="button" className="su-pill-btn" onClick={() => { onChargeChange(0.05); setStatus('Written Logic 0 (empty capacitor).'); }}>Write 0</button>
          <button type="button" className="su-primary-btn" onClick={() => {
            const restored = charge >= 0.45 ? 1 : 0.05;
            onChargeChange(restored);
            setStatus(`Sense Amp detected ${restored ? 1 : 0} and refreshed capacitor!`);
          }}>
            Read &amp; Refresh Cycle
          </button>
          <button type="button" className="su-pill-btn" onClick={() => setLeaking((l) => !l)}>
            Leakage: {leaking ? 'ON' : 'PAUSED'}
          </button>
        </div>
        <p className="su-info-text">
          Real GDDR6X DRAM holds ~tens of femtofarrads per bitcell. Subthreshold transistor leakage drains stored charge continuously—forcing the Memory Controller to issue refresh commands every ~64 ms (or tighter at elevated temperatures!).
        </p>
      </div>
    </div>
  );
}

// 8. GPU Thermal Resistance Network Simulator
export function ThermalSim() {
  const [powerW, setPowerW] = useState(420);
  const [fanPct, setFanPct] = useState(55);
  const [ambC, setAmbC] = useState(25);
  const [timQuality, setTimQuality] = useState<'Fresh Paste' | 'Aged Paste' | 'Dry/Bad'>('Fresh Paste');

  const rTim = timQuality === 'Fresh Paste' ? 0.018 : timQuality === 'Aged Paste' ? 0.042 : 0.085;
  const rDieToVc = 0.012;
  const rVcToFin = 0.025;
  const rFinToAir = 0.095 - (fanPct / 100) * 0.058;

  const tFin = ambC + powerW * rFinToAir;
  const tVc = tFin + powerW * rVcToFin;
  const tDie = tVc + powerW * (rTim + rDieToVc);
  const throttled = tDie >= 83;

  const tempColor = (t: number) => (t < 55 ? '#7da894' : t < 75 ? '#d4a373' : t < 84 ? '#d9a05b' : '#c7756f');

  return (
    <div className="su-sim-shell">
      <div className="su-sim-canvas">
        <div className="su-info-label">Steady-State Thermal Resistance Chain (T_j = T_amb + P · ΣR_th)</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, margin: '12px 0' }}>
          {[
            ['Silicon Die', tDie],
            ['Vapor Chamber', tVc],
            ['Fin Stack', tFin],
            ['Exhaust Air', ambC + powerW * 0.025],
          ].map(([label, val]) => (
            <div key={String(label)} style={{ borderRadius: 10, padding: '14px 8px', textAlign: 'center', background: '#111317', border: `1px solid ${tempColor(Number(val))}` }}>
              <div style={{ fontSize: 10, color: '#a3a097', fontFamily: 'monospace' }}>{label}</div>
              <div style={{ fontSize: 22, fontWeight: 700, fontFamily: 'monospace', color: tempColor(Number(val)), marginTop: 4 }}>
                {Number(val).toFixed(1)}°C
              </div>
            </div>
          ))}
        </div>
        <div style={{ height: 14, borderRadius: 99, background: 'linear-gradient(90deg, #c7756f, #d9a05b, #d4a373, #7da894)', opacity: 0.78 }} />
        <p style={{ fontSize: 11, fontFamily: 'monospace', color: throttled ? '#d99893' : '#e8c9a5', marginTop: 10 }}>
          {throttled ? 'THERMAL THROTTLING LIKELY (>83 °C illustrative ceiling)' : 'Within safe boost thermal headroom'}
        </p>
      </div>
      <div>
        <div className="su-control-row">
          <label><span>GPU Power (TGP)</span><span>{powerW} W</span></label>
          <input type="range" min="60" max="450" step="10" value={powerW} onChange={(e) => setPowerW(Number(e.target.value))} />
        </div>
        <div className="su-control-row">
          <label><span>Axial Fan Speed</span><span>{fanPct}%</span></label>
          <input type="range" min="20" max="100" step="1" value={fanPct} onChange={(e) => setFanPct(Number(e.target.value))} />
        </div>
        <div className="su-control-row">
          <label><span>Room Ambient</span><span>{ambC} °C</span></label>
          <input type="range" min="15" max="40" step="1" value={ambC} onChange={(e) => setAmbC(Number(e.target.value))} />
        </div>
        <div className="su-chip-list">
          {(['Fresh Paste', 'Aged Paste', 'Dry/Bad'] as const).map((tq) => (
            <button key={tq} type="button" className={`su-pill-btn ${timQuality === tq ? 'active' : ''}`} onClick={() => setTimQuality(tq)}>{tq}</button>
          ))}
        </div>
      </div>
    </div>
  );
}

// 9. Electrical Power & VRM Simulator
export function PowerSim() {
  const [voltage, setVoltage] = useState(1.0);
  const [clockGhz, setClockGhz] = useState(2.52);
  const [activity, setActivity] = useState(0.8);
  const phases = 16;

  // Illustrative capacitance constant scaled so 1.0V / 2.52GHz / 0.8 ≈ ~380W dynamic + ~40W leakage
  const cEff = 188; // arbitrary nF-equivalent lumped constant
  const pDyn = activity * cEff * voltage * voltage * clockGhz;
  const pLeak = 18 * Math.exp((voltage - 0.8) * 3.8);
  const pTotal = pDyn + pLeak;
  const coreCurrentA = pTotal / voltage;
  const perPhaseA = coreCurrentA / phases;
  const vrmLossW = coreCurrentA * coreCurrentA * 0.00018;

  return (
    <div className="su-sim-shell">
      <div className="su-sim-canvas">
        <div className="su-info-label">Quadratic Voltage Scaling (P_dyn = α · C · V² · f)</div>
        <div className="su-metric-grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
          <div className="su-metric"><div className="su-metric-label">Dynamic Power</div><div className="su-metric-val" style={{ color: '#7da894' }}>{pDyn.toFixed(0)} W</div></div>
          <div className="su-metric"><div className="su-metric-label">Leakage Power</div><div className="su-metric-val" style={{ color: '#d9a05b' }}>{pLeak.toFixed(0)} W</div></div>
          <div className="su-metric"><div className="su-metric-label">Total Core Power</div><div className="su-metric-val" style={{ color: '#e8c9a5', fontSize: 20 }}>{pTotal.toFixed(0)} W</div></div>
          <div className="su-metric"><div className="su-metric-label">Core Rail Current</div><div className="su-metric-val">{coreCurrentA.toFixed(0)} A</div></div>
        </div>
        <div style={{ marginTop: 14, fontFamily: 'monospace', fontSize: 11, color: '#a3a097' }}>
          Across {phases} VRM Phases: <strong>{perPhaseA.toFixed(1)} A / phase</strong> · Est. PCB/MOSFET Loss: <strong>{vrmLossW.toFixed(1)} W</strong>
        </div>
      </div>
      <div>
        <div className="su-control-row">
          <label><span>Core Voltage V_DD</span><span>{voltage.toFixed(2)} V</span></label>
          <input type="range" min="0.75" max="1.15" step="0.01" value={voltage} onChange={(e) => setVoltage(Number(e.target.value))} />
        </div>
        <div className="su-control-row">
          <label><span>Boost Clock f</span><span>{clockGhz.toFixed(2)} GHz</span></label>
          <input type="range" min="0.8" max="3.0" step="0.02" value={clockGhz} onChange={(e) => setClockGhz(Number(e.target.value))} />
        </div>
        <div className="su-control-row">
          <label><span>Workload Activity α</span><span>{Math.round(activity * 100)}%</span></label>
          <input type="range" min="0.1" max="1.0" step="0.05" value={activity} onChange={(e) => setActivity(Number(e.target.value))} />
        </div>
        <p className="su-info-text">
          Because voltage is <strong>squared</strong> in P = αCV²f, even a 10% undervolt (1.00 V → 0.90 V) cuts dynamic power by ~19% at identical clock speed—the exact physics behind GPU efficiency tuning!
        </p>
      </div>
    </div>
  );
}
