import { useState } from 'react';

// 1. MOSFET Operation Simulator (Shichman-Hodges long-channel educational model)
export function MosfetSim() {
  const [vgs, setVgs] = useState(0.85);
  const [vds, setVds] = useState(0.6);
  const [vth, setVth] = useState(0.45);
  const k = 2.4; // illustrative mA/V^2

  const vov = Math.max(0, vgs - vth);
  let region: 'Cutoff (OFF)' | 'Linear / Triode' | 'Saturation (ON)' = 'Cutoff (OFF)';
  let idMa = 0;
  if (vgs <= vth) {
    region = 'Cutoff (OFF)';
    idMa = 0;
  } else if (vds < vov) {
    region = 'Linear / Triode';
    idMa = k * (vov * vds - 0.5 * vds * vds);
  } else {
    region = 'Saturation (ON)';
    idMa = 0.5 * k * vov * vov;
  }

  // Build SVG I_D vs V_DS curve for current V_GS
  const pts: string[] = [];
  for (let i = 0; i <= 40; i++) {
    const xv = (i / 40) * 1.2;
    let yi = 0;
    if (vgs > vth) {
      yi = xv < vov ? k * (vov * xv - 0.5 * xv * xv) : 0.5 * k * vov * vov;
    }
    pts.push(`${35 + (xv / 1.2) * 265},${145 - Math.min(1, yi / 1.6) * 115}`);
  }
  const dotX = 35 + (vds / 1.2) * 265;
  const dotY = 145 - Math.min(1, idMa / 1.6) * 115;
  const chThickness = Math.min(1, vov / 0.75) * 16;

  return (
    <div className="su-sim-shell">
      <div className="su-sim-canvas">
        <div className="su-info-label">NMOS Cross-Section &amp; I_D – V_DS Characteristic</div>
        <svg viewBox="0 0 340 250" style={{ width: '100%', height: 'auto' }}>
          {/* Silicon cross-section */}
          <rect x="20" y="175" width="300" height="62" rx="4" fill="#1b1e24" stroke="#334155" />
          <text x="170" y="226" textAnchor="middle" fill="#68665f" fontSize="10" fontFamily="monospace">p-TYPE SILICON SUBSTRATE</text>
          <rect x="42" y="175" width="66" height="30" rx="3" fill="#557b91" />
          <text x="75" y="194" textAnchor="middle" fill="#fff" fontSize="10" fontFamily="monospace">n+ SRC</text>
          <rect x="232" y="175" width="66" height="30" rx="3" fill="#557b91" />
          <text x="265" y="194" textAnchor="middle" fill="#fff" fontSize="10" fontFamily="monospace">n+ DRN</text>
          {/* Oxide & Metal Gate */}
          <rect x="108" y="167" width="124" height="8" fill="#bae6fd" opacity="0.72" />
          <rect x="114" y="151" width="112" height="16" rx="2" fill="#d4af37" />
          <text x="170" y="163" textAnchor="middle" fill="#08090b" fontSize="9" fontWeight="bold" fontFamily="monospace">GATE ({vgs.toFixed(2)}V)</text>
          {/* Dynamic Inversion Channel (pinch-off tapers at drain!) */}
          {chThickness > 0.5 && (
            <polygon
              points={`108,175 232,175 232,${175 + Math.max(1.5, chThickness * (vds >= vov ? 0.16 : 1 - vds / (vov * 1.4)))} 108,${175 + chThickness}`}
              fill="#d4a373"
              opacity="0.88"
            />
          )}

          {/* I_D - V_DS Plot */}
          <line x1="35" y1="145" x2="305" y2="145" stroke="#475569" strokeWidth="1.2" />
          <line x1="35" y1="145" x2="35" y2="25" stroke="#475569" strokeWidth="1.2" />
          <polyline fill="none" stroke="#d4a373" strokeWidth="2.4" points={pts.join(' ')} />
          <circle cx={dotX} cy={dotY} r="5" fill="#7da894" stroke="#fff" strokeWidth="1.4" />
          <text x="170" y="18" textAnchor="middle" fill="#a3a097" fontSize="10" fontFamily="monospace">Drain Current I_D vs V_DS (long-channel schematic)</text>
          <text x="305" y="140" textAnchor="end" fill="#68665f" fontSize="9" fontFamily="monospace">V_DS (V)</text>
        </svg>
      </div>

      <div>
        <div className="su-badge-row">
          <span className={`su-badge ${vgs > vth ? 'green' : 'rose'}`}>{region}</span>
        </div>
        <div className="su-control-row">
          <label><span>Gate Voltage V_GS</span><span>{vgs.toFixed(2)} V</span></label>
          <input type="range" min="0" max="1.2" step="0.01" value={vgs} onChange={(e) => setVgs(Number(e.target.value))} />
        </div>
        <div className="su-control-row">
          <label><span>Drain Voltage V_DS</span><span>{vds.toFixed(2)} V</span></label>
          <input type="range" min="0" max="1.2" step="0.01" value={vds} onChange={(e) => setVds(Number(e.target.value))} />
        </div>
        <div className="su-control-row">
          <label><span>Threshold Voltage V_th</span><span>{vth.toFixed(2)} V</span></label>
          <input type="range" min="0.2" max="0.8" step="0.01" value={vth} onChange={(e) => setVth(Number(e.target.value))} />
        </div>
        <div className="su-metric-grid">
          <div className="su-metric"><div className="su-metric-label">Overdrive (V_GS-V_th)</div><div className="su-metric-val">{vov.toFixed(2)} V</div></div>
          <div className="su-metric"><div className="su-metric-label">Model Drain I_D</div><div className="su-metric-val">{idMa.toFixed(2)} mA</div></div>
        </div>
        <p className="su-info-text" style={{ marginTop: 10 }}>
          When <strong>V_GS &gt; V_th</strong>, the vertical electric field inverts p-type silicon into an electron channel connecting Source to Drain. Increasing V_DS past V_GS − V_th pinches off the drain end, saturating current.
        </p>
        <div className="su-equation-box">I_D = ½·μ_n·C_ox·(W/L)·(V_GS − V_th)² (saturation)</div>
      </div>
    </div>
  );
}

// 2. CMOS Inverter Simulator
export function CmosInverterSim() {
  const [vin, setVin] = useState(0.2);
  const vdd = 1.0;
  // Smooth tanh voltage transfer characteristic (VTC)
  const vout = vdd * (0.5 - 0.5 * Math.tanh((vin - 0.5) * 14));
  const pmosOn = vin < 0.65;
  const nmosOn = vin > 0.35;
  const shortCircuit = pmosOn && nmosOn;
  const currentNorm = Math.exp(-Math.pow((vin - 0.5) / 0.12, 2));

  const vtcPts: string[] = [];
  for (let i = 0; i <= 50; i++) {
    const x = i / 50;
    const y = 0.5 - 0.5 * Math.tanh((x - 0.5) * 14);
    vtcPts.push(`${35 + x * 255},${165 - y * 130}`);
  }

  return (
    <div className="su-sim-shell">
      <div className="su-sim-canvas">
        <div className="su-info-label">CMOS Voltage Transfer Curve (V_out vs V_in)</div>
        <svg viewBox="0 0 320 190" style={{ width: '100%' }}>
          <line x1="35" y1="165" x2="295" y2="165" stroke="#475569" />
          <line x1="35" y1="165" x2="35" y2="30" stroke="#475569" />
          <polyline fill="none" stroke="#7da894" strokeWidth="2.4" points={vtcPts.join(' ')} />
          <circle cx={35 + vin * 255} cy={165 - vout * 130} r="5.5" fill="#d4a373" stroke="#fff" strokeWidth="1.5" />
          <text x="295" y="182" textAnchor="end" fill="#68665f" fontSize="10" fontFamily="monospace">V_in (V)</text>
          <text x="42" y="28" fill="#68665f" fontSize="10" fontFamily="monospace">V_out (V)</text>
          <text x="165" y="20" textAnchor="middle" fill={shortCircuit ? '#d9a05b' : '#a3a097'} fontSize="10" fontFamily="monospace">
            {shortCircuit ? 'TRANSITION: Crowbar Current Pulse!' : 'STEADY STATE: Near-Zero Static Power'}
          </text>
        </svg>
      </div>
      <div>
        <div className="su-control-row">
          <label><span>Input Voltage V_in</span><span>{vin.toFixed(2)} V ({vin < 0.5 ? 'Logic 0' : 'Logic 1'})</span></label>
          <input type="range" min="0" max="1" step="0.01" value={vin} onChange={(e) => setVin(Number(e.target.value))} />
        </div>
        <div className="su-metric-grid">
          <div className="su-metric"><div className="su-metric-label">Output V_out</div><div className="su-metric-val" style={{ color: vout > 0.5 ? '#e8c9a5' : '#a3a097' }}>{vout.toFixed(2)} V ({vout > 0.5 ? '1' : '0'})</div></div>
          <div className="su-metric"><div className="su-metric-label">Shoot-Through I</div><div className="su-metric-val">{(currentNorm * 100).toFixed(0)}% pk</div></div>
          <div className="su-metric"><div className="su-metric-label">PMOS (Pull-Up)</div><div className="su-metric-val" style={{ color: pmosOn ? '#7da894' : '#68665f' }}>{pmosOn ? 'CONDUCTING' : 'CUTOFF'}</div></div>
          <div className="su-metric"><div className="su-metric-label">NMOS (Pull-Down)</div><div className="su-metric-val" style={{ color: nmosOn ? '#d4a373' : '#68665f' }}>{nmosOn ? 'CONDUCTING' : 'CUTOFF'}</div></div>
        </div>
        <p className="su-info-text" style={{ marginTop: 10 }}>
          At V_in = 0 or VDD, one transistor cuts off completely—preventing steady current flow from VDD to GND. Power burns mainly during the fast switching ramp near V_DD / 2.
        </p>
      </div>
    </div>
  );
}

// 3. Digital Logic Gate Laboratory
type GateKind = 'AND' | 'OR' | 'NOT' | 'NAND' | 'NOR' | 'XOR' | 'MUX' | 'ADDER' | 'DFF';

export function LogicGatesSim() {
  const [gate, setGate] = useState<GateKind>('NAND');
  const [a, setA] = useState(1);
  const [b, setB] = useState(1);
  const [sel, setSel] = useState(0); // C_in for adder or S for MUX
  const [qState, setQState] = useState(0);

  let outLabel = 'Y';
  let outVal = 0;
  let extra = '';

  if (gate === 'AND') outVal = a & b;
  if (gate === 'OR') outVal = a | b;
  if (gate === 'NOT') outVal = a ? 0 : 1;
  if (gate === 'NAND') outVal = a & b ? 0 : 1;
  if (gate === 'NOR') outVal = a | b ? 0 : 1;
  if (gate === 'XOR') outVal = a ^ b;
  if (gate === 'MUX') {
    outVal = sel ? b : a;
    extra = `Selected input: ${sel ? 'B' : 'A'}`;
  }
  if (gate === 'ADDER') {
    const sum = a ^ b ^ sel;
    const carry = (a & b) | (sel & (a ^ b));
    outLabel = 'Sum';
    outVal = sum;
    extra = `Carry-Out (C_out) = ${carry}`;
  }
  if (gate === 'DFF') {
    outLabel = 'Q';
    outVal = qState;
    extra = 'Click “Pulse CLK” to latch input D (= A) into Q';
  }

  return (
    <div className="su-sim-shell">
      <div className="su-sim-canvas">
        <div className="su-chip-list" style={{ marginBottom: 14 }}>
          {(['AND', 'OR', 'NOT', 'NAND', 'NOR', 'XOR', 'MUX', 'ADDER', 'DFF'] as GateKind[]).map((g) => (
            <button key={g} type="button" className={`su-pill-btn ${gate === g ? 'active' : ''}`} onClick={() => setGate(g)}>
              {g}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', padding: '18px 8px', background: '#111317', borderRadius: 12, border: '1px solid rgba(242,240,234,0.16)' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <button type="button" className={`su-pill-btn ${a ? 'active' : ''}`} onClick={() => setA((v) => (v ? 0 : 1))}>
              {gate === 'DFF' ? 'D' : 'A'} = {a}
            </button>
            {gate !== 'NOT' && gate !== 'DFF' && (
              <button type="button" className={`su-pill-btn ${b ? 'active' : ''}`} onClick={() => setB((v) => (v ? 0 : 1))}>
                B = {b}
              </button>
            )}
            {(gate === 'MUX' || gate === 'ADDER') && (
              <button type="button" className={`su-pill-btn ${sel ? 'active' : ''}`} onClick={() => setSel((v) => (v ? 0 : 1))}>
                {gate === 'MUX' ? `SEL = ${sel}` : `C_in = ${sel}`}
              </button>
            )}
            {gate === 'DFF' && (
              <button type="button" className="su-primary-btn" onClick={() => setQState(a)}>
                Pulse CLK ↑
              </button>
            )}
          </div>
          <div style={{ padding: '18px 26px', borderRadius: 12, border: '1px solid rgba(125,168,148,0.45)', background: '#15181e', fontFamily: 'monospace', fontSize: 18, fontWeight: 700, color: '#7da894' }}>
            {gate}
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ width: 54, height: 54, borderRadius: 99, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'monospace', fontSize: 22, fontWeight: 700, background: outVal ? '#d4a373' : '#1e293b', color: outVal ? '#08090b' : '#94a3b8', boxShadow: outVal ? '0 0 22px rgba(212,163,115,0.45)' : 'none' }}>
              {outVal}
            </div>
            <div style={{ fontSize: 11, fontFamily: 'monospace', marginTop: 6, color: '#a3a097' }}>{outLabel}</div>
          </div>
        </div>
        {extra && <p style={{ fontFamily: 'monospace', fontSize: 11, color: '#e8c9a5', marginTop: 10 }}>{extra}</p>}
      </div>

      <div>
        <div className="su-info-label">Why This Matters in a GPU</div>
        <p className="su-info-text">
          Every CUDA core FMA multiplier, register file, warp arbiter, and decoder compiles down to millions of these exact combinational (AND/OR/NAND/XOR/MUX/Adder) and sequential (Flip-Flop) standard cells.
        </p>
        {gate !== 'DFF' && gate !== 'NOT' && gate !== 'MUX' && gate !== 'ADDER' && (
          <div className="su-equation-box" style={{ marginTop: 10 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 4, textAlign: 'center' }}>
              <strong>A</strong><strong>B</strong><strong>OUT</strong>
              {[0, 1].flatMap((ia) =>
                [0, 1].map((ib) => {
                  let r = 0;
                  if (gate === 'AND') r = ia & ib;
                  if (gate === 'OR') r = ia | ib;
                  if (gate === 'NAND') r = ia & ib ? 0 : 1;
                  if (gate === 'NOR') r = ia | ib ? 0 : 1;
                  if (gate === 'XOR') r = ia ^ ib;
                  const active = ia === a && ib === b;
                  return [
                    <span key={`${ia}${ib}a`} style={{ color: active ? '#d4a373' : undefined }}>{ia}</span>,
                    <span key={`${ia}${ib}b`} style={{ color: active ? '#d4a373' : undefined }}>{ib}</span>,
                    <span key={`${ia}${ib}r`} style={{ color: active ? '#7da894' : undefined }}>{r}</span>,
                  ];
                }),
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// 4. Semiconductor Bandgap Simulator (Varshni equation for Silicon)
export function BandgapSim() {
  const [tempK, setTempK] = useState(300);
  const [photonEv, setPhotonEv] = useState(1.25);
  const [doping, setDoping] = useState<'intrinsic' | 'n-type' | 'p-type'>('intrinsic');

  // Varshni parameters for Silicon: Eg(0) = 1.169 eV, alpha = 4.73e-4, beta = 636 K
  const eg = 1.169 - (4.73e-4 * tempK * tempK) / (tempK + 636);
  const excited = photonEv >= eg;
  const fermiOffset = doping === 'n-type' ? -24 : doping === 'p-type' ? 24 : 0;

  return (
    <div className="su-sim-shell">
      <div className="su-sim-canvas">
        <div className="su-info-label">Silicon Energy Band Diagram (E_g ≈ {eg.toFixed(3)} eV at {tempK} K)</div>
        <svg viewBox="0 0 340 200" style={{ width: '100%' }}>
          {/* Conduction Band */}
          <rect x="30" y="20" width="280" height="44" rx="4" fill="rgba(125,168,148,0.2)" stroke="#7da894" />
          <text x="40" y="45" fill="#bae6fd" fontSize="11" fontFamily="monospace">CONDUCTION BAND (E_c) — mobile e⁻</text>
          {/* Valence Band */}
          <rect x="30" y="132" width="280" height="44" rx="4" fill="rgba(199,117,111,0.18)" stroke="#c7756f" />
          <text x="40" y="158" fill="#fecdd3" fontSize="11" fontFamily="monospace">VALENCE BAND (E_v) — holes h⁺</text>
          {/* Fermi Level */}
          <line x1="30" y1={98 + fermiOffset} x2="310" y2={98 + fermiOffset} stroke="#d4af37" strokeDasharray="5 4" strokeWidth="1.6" />
          <text x="308" y={93 + fermiOffset} textAnchor="end" fill="#d4af37" fontSize="9.5" fontFamily="monospace">E_F ({doping})</text>
          {/* Excitation arrow */}
          <line x1="150" y1="132" x2="150" y2={excited ? 56 : 86} stroke={excited ? '#d4a373' : '#d9a05b'} strokeWidth="2.5" />
          <circle cx="150" cy={excited ? 50 : 94} r="5" fill={excited ? '#d4a373' : '#d9a05b'} />
          {excited && <circle cx="150" cy="138" r="5" fill="none" stroke="#c7756f" strokeWidth="2" />}
          <text x="164" y="102" fill={excited ? '#e8c9a5' : '#d9a05b'} fontSize="10" fontFamily="monospace">
            {excited ? `hν = ${photonEv.toFixed(2)} eV ≥ E_g → e⁻/h⁺ pair!` : `Blocked (${photonEv.toFixed(2)} < ${eg.toFixed(2)} eV)`}
          </text>
        </svg>
      </div>
      <div>
        <div className="su-control-row">
          <label><span>Temperature T</span><span>{tempK} K ({(tempK - 273.15).toFixed(0)} °C)</span></label>
          <input type="range" min="100" max="500" step="5" value={tempK} onChange={(e) => setTempK(Number(e.target.value))} />
        </div>
        <div className="su-control-row">
          <label><span>Input Energy hν</span><span>{photonEv.toFixed(2)} eV</span></label>
          <input type="range" min="0.5" max="2.5" step="0.05" value={photonEv} onChange={(e) => setPhotonEv(Number(e.target.value))} />
        </div>
        <div className="su-chip-list" style={{ marginBottom: 10 }}>
          {(['intrinsic', 'n-type', 'p-type'] as const).map((d) => (
            <button key={d} type="button" className={`su-pill-btn ${doping === d ? 'active' : ''}`} onClick={() => setDoping(d)}>{d}</button>
          ))}
        </div>
        <div className="su-equation-box">E_g(T) = 1.169 − (4.73×10⁻⁴·T²) / (T + 636) eV</div>
        <p className="su-info-text" style={{ marginTop: 8 }}>
          Higher temperature shrinks silicon’s bandgap slightly and excites more carriers thermally—explaining why hot GPUs suffer exponentially rising leakage power!
        </p>
      </div>
    </div>
  );
}

// 5. PN Junction Bias Simulator
export function PnJunctionSim() {
  const [vbias, setVbias] = useState(0);
  const vbi = 0.7;
  const effBarrier = Math.max(0.06, vbi - vbias);
  const widthNorm = Math.sqrt(effBarrier / vbi);
  const depHalf = 22 * widthNorm;
  // Illustrative Shockley diode current
  const currentMa = vbias >= 0 ? Math.min(25, 0.0001 * (Math.exp(vbias / 0.055) - 1)) : -0.0001;

  return (
    <div className="su-sim-shell">
      <div className="su-sim-canvas">
        <div className="su-info-label">PN Junction Depletion Width vs Bias Voltage</div>
        <svg viewBox="0 0 340 165" style={{ width: '100%' }}>
          <rect x="20" y="34" width="150" height="86" fill="rgba(199,117,111,0.22)" stroke="#c7756f" />
          <rect x="170" y="34" width="150" height="86" fill="rgba(125,168,148,0.22)" stroke="#7da894" />
          {/* Depletion zone centered on junction x=170 */}
          <rect x={170 - depHalf} y="34" width={depHalf * 2} height="86" fill="#0f172a" stroke="#d4af37" strokeDasharray="4 2" />
          <text x="68" y="80" textAnchor="middle" fill="#fecdd3" fontSize="11" fontFamily="monospace">p-TYPE (+h⁺)</text>
          <text x="272" y="80" textAnchor="middle" fill="#bae6fd" fontSize="11" fontFamily="monospace">n-TYPE (−e⁻)</text>
          <text x="170" y="142" textAnchor="middle" fill="#d4af37" fontSize="10" fontFamily="monospace">
            Depletion Width W ∝ √(V_bi − V_bias) = {widthNorm.toFixed(2)}× W₀
          </text>
        </svg>
      </div>
      <div>
        <div className="su-control-row">
          <label><span>Bias Voltage V_bias</span><span>{vbias.toFixed(2)} V ({vbias > 0.05 ? 'Forward' : vbias < -0.05 ? 'Reverse' : 'Equilibrium'})</span></label>
          <input type="range" min="-5" max="0.68" step="0.02" value={vbias} onChange={(e) => setVbias(Number(e.target.value))} />
        </div>
        <div className="su-metric-grid">
          <div className="su-metric"><div className="su-metric-label">Barrier Potential</div><div className="su-metric-val">{effBarrier.toFixed(2)} V</div></div>
          <div className="su-metric"><div className="su-metric-label">Idealized Current</div><div className="su-metric-val">{currentMa.toFixed(3)} mA</div></div>
        </div>
        <p className="su-info-text" style={{ marginTop: 10 }}>
          Reverse bias widens the insulating depletion barrier to isolate every transistor pocket in the AD102 die. Forward bias collapses the barrier, driving exponential conduction.
        </p>
      </div>
    </div>
  );
}
