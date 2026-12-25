import { useState } from 'react';
import { FABRICATION_STAGES } from '../../data/fabrication';

const SHORT_STEP_LABELS = ['Wafer', 'Oxide', 'Litho', 'Etch', 'Implant', 'HKMG', 'CMP', 'Metal'];

export function FabricationLabView() {
  const [stepIdx, setStepIdx] = useState(0);
  const stage = FABRICATION_STAGES[stepIdx];

  return (
    <div className="su-page-view">
      <div className="su-page-header">
        <div>
          <div className="su-scale-kicker">OPTICS &amp; FABRICATION // 8-STEP WAFER STACK</div>
          <h1 className="su-page-title">How a GPU Die Is Fabricated on 300 mm Silicon</h1>
        </div>
      </div>

      <div className="su-page-content">
        <div className="su-chip-list" style={{ marginBottom: 16 }}>
          {FABRICATION_STAGES.map((st, idx) => (
            <button key={st.step} type="button" className={`su-pill-btn ${idx === stepIdx ? 'active' : ''}`} onClick={() => setStepIdx(idx)}>
              <span style={{ color: '#d4a373', fontFamily: 'monospace' }}>0{st.step}</span>
              <span>{SHORT_STEP_LABELS[idx]}</span>
            </button>
          ))}
        </div>

        <div className="su-sim-shell">
          <div className="su-sim-canvas">
            <div className="su-info-label">Cross-Section Evolution — Step {stage.step} / 8</div>
            <svg viewBox="0 0 360 220" style={{ width: '100%' }}>
              {/* Silicon Substrate always present */}
              <rect x="20" y="148" width="320" height="58" rx="4" fill="#1b1e24" stroke="#334155" />
              <text x="180" y="182" textAnchor="middle" fill="#68665f" fontSize="10" fontFamily="monospace">p-TYPE &lt;100&gt; SILICON WAFER</text>

              {/* Step >= 2: Thin Oxide */}
              {stage.step >= 2 && <rect x="20" y="138" width="320" height="10" fill="#bae6fd" opacity="0.65" />}

              {/* Step === 3: Photoresist + EUV light rays */}
              {stage.step === 3 && (
                <>
                  <rect x="20" y="120" width="90" height="18" fill="#9c8376" opacity="0.85" />
                  <rect x="145" y="120" width="70" height="18" fill="#9c8376" opacity="0.85" />
                  <rect x="250" y="120" width="90" height="18" fill="#9c8376" opacity="0.85" />
                  <line x1="127" y1="18" x2="127" y2="136" stroke="#7da894" strokeWidth="3" strokeDasharray="4 4" />
                  <line x1="232" y1="18" x2="232" y2="136" stroke="#7da894" strokeWidth="3" strokeDasharray="4 4" />
                  <text x="180" y="34" textAnchor="middle" fill="#7da894" fontSize="10" fontFamily="monospace">13.5 nm EUV PHOTOLITHOGRAPHY</text>
                </>
              )}

              {/* Step >= 4: Etched Source/Drain openings */}
              {stage.step >= 4 && (
                <>
                  <rect x="108" y="138" width="38" height="12" fill="#08090b" />
                  <rect x="214" y="138" width="38" height="12" fill="#08090b" />
                </>
              )}

              {/* Step >= 5: n+ Ion Implanted Source & Drain pockets */}
              {stage.step >= 5 && (
                <>
                  <rect x="92" y="148" width="58" height="24" rx="4" fill="#557b91" opacity="0.9" />
                  <rect x="210" y="148" width="58" height="24" rx="4" fill="#557b91" opacity="0.9" />
                </>
              )}

              {/* Step >= 6: High-k Metal Gate */}
              {stage.step >= 6 && (
                <>
                  <rect x="158" y="106" width="44" height="32" rx="2" fill="#d4af37" />
                  <text x="180" y="125" textAnchor="middle" fill="#08090b" fontSize="9" fontWeight="bold" fontFamily="monospace">HKMG</text>
                </>
              )}

              {/* Step >= 7: CMP planar dielectric cap */}
              {stage.step >= 7 && (
                <rect x="20" y="88" width="320" height="50" fill="rgba(242,240,234,0.16)" stroke="#475569" strokeDasharray="4 3" />
              )}

              {/* Step === 8: Multilayer Copper Damascene BEOL */}
              {stage.step >= 8 && (
                <>
                  <rect x="116" y="76" width="12" height="72" fill="#c87d55" />
                  <rect x="232" y="76" width="12" height="72" fill="#c87d55" />
                  <rect x="44" y="64" width="120" height="14" rx="2" fill="#c87d55" />
                  <rect x="196" y="64" width="120" height="14" rx="2" fill="#c87d55" />
                  <rect x="64" y="34" width="232" height="16" rx="2" fill="#e3a066" />
                  <text x="180" y="46" textAnchor="middle" fill="#08090b" fontSize="9" fontWeight="bold" fontFamily="monospace">M1–M15+ COPPER INTERCONNECT STACK</text>
                </>
              )}
            </svg>
          </div>

          <div>
            <div className="su-badge-row"><span className="su-badge green">{stage.kicker}</span></div>
            <h2 style={{ margin: '0 0 8px', fontFamily: 'var(--font-display)', fontSize: 20 }}>{stage.step}. {stage.title}</h2>
            <p className="su-info-text" style={{ marginBottom: 10 }}>{stage.description}</p>
            <div className="su-info-block">
              <div className="su-info-label">Underlying Physics</div>
              <p className="su-info-text">{stage.physicsBasis}</p>
            </div>
            <div className="su-equation-box" style={{ marginTop: 10 }}>{stage.scaleNote}</div>
            <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
              <button type="button" className="su-pill-btn" disabled={stepIdx === 0} onClick={() => setStepIdx((s) => Math.max(0, s - 1))}>← Prev</button>
              <button type="button" className="su-primary-btn" onClick={() => setStepIdx((s) => (s + 1) % FABRICATION_STAGES.length)}>
                {stepIdx === FABRICATION_STAGES.length - 1 ? 'Restart Sequence' : 'Next Stage →'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
