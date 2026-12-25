import { useState } from 'react';

// 10. GPU Memory Hierarchy Simulator
export function MemoryHierarchySim() {
  const [target, setTarget] = useState<'reg' | 'l1' | 'l2' | 'vram' | 'pcie'>('l2');

  const tiers = [
    { id: 'reg', label: 'SM Register File', cap: '256 KB / SM (36 MB die)', lat: '~1–2 cycles (order)', bw: 'Highest (on-SM)', energy: '~1× baseline', color: '#d4a373' },
    { id: 'l1', label: 'L1 / Shared SRAM', cap: '128 KB / SM (18 MB die)', lat: '~20–30 cycles (order)', bw: 'Very high', energy: '~2–5×', color: '#7da894' },
    { id: 'l2', label: 'Unified L2 Cache', cap: '96 MB (full AD102)', lat: '~150–250 cycles (order)', bw: 'Multi-TB/s on-die', energy: '~10–25×', color: '#7a8a9e' },
    { id: 'vram', label: 'GDDR6X VRAM', cap: '24 GB (384-bit @ 21 Gbps)', lat: '~400–600 cycles (order)', bw: '1,008 GB/s', energy: '~100×+', color: '#c87d55' },
    { id: 'pcie', label: 'PCIe Gen 4 ×16 Host', cap: 'System RAM', lat: 'Thousands of cycles', bw: '~31.5 GB/s / dir', energy: '~500×+', color: '#c7756f' },
  ] as const;

  const active = tiers.find((t) => t.id === target)!;

  return (
    <div className="su-sim-shell">
      <div className="su-sim-canvas">
        <div className="su-info-label">Click a Tier to Trace Data Movement Distance &amp; Illustrative Order-of-Magnitude Cost</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8 }}>
          {tiers.map((t, idx) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTarget(t.id)}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '10px 14px',
                borderRadius: 9,
                border: `1px solid ${t.id === target ? t.color : 'rgba(242,240,234,0.16)'}`,
                background: t.id === target ? 'rgba(23,36,54,0.9)' : '#111317',
                width: `${52 + idx * 12}%`,
                transition: 'all 0.16s',
              }}
            >
              <span style={{ fontFamily: 'monospace', fontSize: 11.5, color: t.color, fontWeight: 600 }}>{t.label}</span>
              <span style={{ fontFamily: 'monospace', fontSize: 10, color: '#a3a097' }}>{t.lat}</span>
            </button>
          ))}
        </div>
      </div>
      <div>
        <div className="su-metric-grid">
          <div className="su-metric"><div className="su-metric-label">Capacity</div><div className="su-metric-val" style={{ fontSize: 12 }}>{active.cap}</div></div>
          <div className="su-metric"><div className="su-metric-label">Bandwidth Class</div><div className="su-metric-val" style={{ fontSize: 12 }}>{active.bw}</div></div>
          <div className="su-metric"><div className="su-metric-label">Illustrative Latency</div><div className="su-metric-val" style={{ fontSize: 12 }}>{active.lat}</div></div>
          <div className="su-metric"><div className="su-metric-label">Relative Energy/Bit</div><div className="su-metric-val" style={{ color: active.color, fontSize: 12 }}>{active.energy}</div></div>
        </div>
        <p className="su-info-text" style={{ marginTop: 10 }}>
          Note: exact internal cycle latencies are proprietary microarchitecture values; shown figures represent standard educational orders of magnitude illustrating why Ada expanded L2 cache 16× (6 MB → 96 MB full AD102).
        </p>
      </div>
    </div>
  );
}

// 11. Parallel Processing Simulator (Threads, Warps & Divergence)
export function ParallelProcessingSim() {
  const [branchSplit, setBranchSplit] = useState(16);
  const [threadsPerBlock, setThreadsPerBlock] = useState(128);
  const warpsPerBlock = Math.ceil(threadsPerBlock / 32);
  const effPct = branchSplit === 0 || branchSplit === 32 ? 100 : 50;

  return (
    <div className="su-sim-shell">
      <div className="su-sim-canvas">
        <div className="su-info-label">1 Warp = 32 SIMT Threads Executing Together</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: 6, margin: '10px 0' }}>
          {Array.from({ length: 32 }).map((_, idx) => {
            const takeIf = idx < branchSplit;
            return (
              <div
                key={idx}
                style={{
                  padding: '8px 0',
                  borderRadius: 6,
                  textAlign: 'center',
                  fontFamily: 'monospace',
                  fontSize: 10,
                  fontWeight: 600,
                  background: takeIf ? 'rgba(212,163,115,0.28)' : 'rgba(125,168,148,0.22)',
                  border: `1px solid ${takeIf ? '#d4a373' : '#7da894'}`,
                  color: '#f2f0ea',
                }}
              >
                T{idx}
                <div style={{ fontSize: 8.5, opacity: 0.78 }}>{takeIf ? 'IF' : 'ELSE'}</div>
              </div>
            );
          })}
        </div>
        <p style={{ fontFamily: 'monospace', fontSize: 11, color: effPct === 100 ? '#e8c9a5' : '#d9a05b', margin: '8px 0 0' }}>
          {effPct === 100
            ? 'Uniform warp branch → 1 execution pass (100% lane efficiency)!'
            : `Divergent warp! Pass 1 masks ${branchSplit} IF lanes; Pass 2 masks ${32 - branchSplit} ELSE lanes → 2× passes (50% utilization).`}
        </p>
      </div>
      <div>
        <div className="su-control-row">
          <label><span>Threads Taking IF Branch</span><span>{branchSplit} / 32</span></label>
          <input type="range" min="0" max="32" step="1" value={branchSplit} onChange={(e) => setBranchSplit(Number(e.target.value))} />
        </div>
        <div className="su-control-row">
          <label><span>Threads / Block (CTA)</span><span>{threadsPerBlock}</span></label>
          <input type="range" min="32" max="1024" step="32" value={threadsPerBlock} onChange={(e) => setThreadsPerBlock(Number(e.target.value))} />
        </div>
        <div className="su-metric-grid">
          <div className="su-metric"><div className="su-metric-label">Warps / Block</div><div className="su-metric-val">{warpsPerBlock}</div></div>
          <div className="su-metric"><div className="su-metric-label">SIMT Pass Eff.</div><div className="su-metric-val" style={{ color: effPct === 100 ? '#e8c9a5' : '#d9a05b' }}>{effPct}%</div></div>
        </div>
        <p className="su-info-text" style={{ marginTop: 10 }}>
          GigaThread distributes Thread Blocks across SMs; inside each SM, 4 Warp Schedulers keep warps switching seamlessly every cycle.
        </p>
      </div>
    </div>
  );
}

// 12. Ray Tracing & BVH Traversal Simulator (Interactive Ray Angle!)
export function RayTracingSim() {
  const [angleDeg, setAngleDeg] = useState(-10);
  const ox = 28;
  const oy = 110;
  const rad = (angleDeg * Math.PI) / 180;
  const dx = Math.cos(rad);
  const dy = Math.sin(rad);

  const testAabb = (minX: number, minY: number, maxX: number, maxY: number) => {
    const t1 = (minX - ox) / (dx || 1e-6);
    const t2 = (maxX - ox) / (dx || 1e-6);
    const t3 = (minY - oy) / (dy || 1e-6);
    const t4 = (maxY - oy) / (dy || 1e-6);
    const tmin = Math.max(Math.min(t1, t2), Math.min(t3, t4));
    const tmax = Math.min(Math.max(t1, t2), Math.max(t3, t4));
    return tmax >= 0 && tmin <= tmax ? tmin : null;
  };

  const hitRoot = testAabb(115, 22, 310, 198);
  const hitTop = hitRoot !== null ? testAabb(160, 32, 265, 96) : null;
  const hitBot = hitRoot !== null ? testAabb(185, 118, 295, 184) : null;

  const tDraw = hitTop ?? hitBot ?? hitRoot ?? 320;
  const endX = ox + dx * tDraw;
  const endY = oy + dy * tDraw;

  return (
    <div className="su-sim-shell">
      <div className="su-sim-canvas">
        <div className="su-info-label">BVH Bounding Box Traversal (P(t) = O + t · D)</div>
        <svg viewBox="0 0 340 220" style={{ width: '100%' }}>
          {/* Root BVH Box */}
          <rect x="115" y="22" width="195" height="176" fill="none" stroke={hitRoot !== null ? '#d4af37' : '#334155'} strokeDasharray="6 3" strokeWidth="1.6" />
          <text x="120" y="16" fill="#d4af37" fontSize="9.5" fontFamily="monospace">Root AABB</text>

          {/* Child Box A */}
          <rect x="160" y="32" width="105" height="64" fill={hitTop !== null ? 'rgba(212,163,115,0.14)' : 'none'} stroke={hitTop !== null ? '#d4a373' : '#334155'} strokeWidth="1.5" />
          <polygon points="175,88 212,42 252,82" fill="rgba(125,168,148,0.3)" stroke="#7da894" />

          {/* Child Box B */}
          <rect x="185" y="118" width="110" height="66" fill={hitBot !== null ? 'rgba(212,163,115,0.14)' : 'none'} stroke={hitBot !== null ? '#d4a373' : '#334155'} strokeWidth="1.5" />
          <polygon points="200,174 242,128 282,170" fill="rgba(199,117,111,0.28)" stroke="#c7756f" />

          {/* Ray */}
          <line x1={ox} y1={oy} x2={ox + dx * 320} y2={oy + dy * 320} stroke="rgba(255,255,255,0.22)" strokeDasharray="4 4" />
          <line x1={ox} y1={oy} x2={endX} y2={endY} stroke="#d4a373" strokeWidth="2.4" />
          <circle cx={ox} cy={oy} r="5" fill="#d4af37" />
          {(hitTop !== null || hitBot !== null) && <circle cx={endX} cy={endY} r="5.5" fill="#7da894" stroke="#fff" strokeWidth="1.4" />}
        </svg>
      </div>
      <div>
        <div className="su-control-row">
          <label><span>Ray Direction Angle</span><span>{angleDeg}°</span></label>
          <input type="range" min="-42" max="42" step="1" value={angleDeg} onChange={(e) => setAngleDeg(Number(e.target.value))} />
        </div>
        <div className="su-metric-grid">
          <div className="su-metric"><div className="su-metric-label">Root AABB</div><div className="su-metric-val" style={{ color: hitRoot !== null ? '#e8c9a5' : '#68665f' }}>{hitRoot !== null ? 'HIT' : 'PRUNED'}</div></div>
          <div className="su-metric"><div className="su-metric-label">Leaf Node Tested</div><div className="su-metric-val" style={{ color: hitTop !== null || hitBot !== null ? '#7da894' : '#68665f' }}>{hitTop !== null ? 'Box A' : hitBot !== null ? 'Box B' : 'Skipped!'}</div></div>
        </div>
        <p className="su-info-text" style={{ marginTop: 10 }}>
          Ada’s 3rd-Gen RT Core tests ray–box slab overlaps in hardware first, pruning huge chunks of empty 3D scene before executing Möller–Trumbore ray–triangle intersection.
        </p>
      </div>
    </div>
  );
}

// 13. Tensor Core Matrix Multiply-Accumulate (MMA) Simulator (4×4 tile step-by-step!)
export function TensorMmaSim() {
  const [step, setStep] = useState(0); // 0..15 cells of D
  const [precision, setPrecision] = useState<'FP16' | 'FP8' | 'TF32'>('FP16');

  const matA = [
    [1, 2, 0, 1],
    [2, 1, 3, 0],
    [0, 1, 2, 2],
    [1, 0, 1, 3],
  ];
  const matB = [
    [2, 1, 0, 1],
    [1, 0, 2, 1],
    [3, 1, 1, 0],
    [0, 2, 1, 2],
  ];
  const matC = [
    [1, 0, 1, 0],
    [0, 1, 0, 1],
    [2, 0, 1, 0],
    [0, 1, 0, 2],
  ];

  const ar = Math.floor(step / 4);
  const bc = step % 4;
  const prodTerms = [0, 1, 2, 3].map((k) => matA[ar][k] * matB[k][bc]);
  const dot = prodTerms.reduce((s, v) => s + v, 0);
  const dVal = dot + matC[ar][bc];

  return (
    <div className="su-sim-shell">
      <div className="su-sim-canvas">
        <div className="su-info-label">4×4 Tensor Tile MMA: D = A × B + C ({precision} Inputs → FP32 Accum)</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 10, margin: '8px 0' }}>
          {[
            { name: 'A', data: matA, hl: (r: number, _c: number) => r === ar },
            { name: 'B', data: matB, hl: (_r: number, c: number) => c === bc },
            { name: 'D', data: matA.map((row, r) => row.map((_, c) => row.reduce((s, v, k) => s + v * matB[k][c], 0) + matC[r][c])), hl: (r: number, c: number) => r === ar && c === bc },
          ].map((mat) => (
            <div key={mat.name} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'monospace', fontSize: 10, color: '#a3a097', marginBottom: 4 }}>{mat.name}</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 28px)', gap: 3 }}>
                {mat.data.flatMap((row, r) =>
                  row.map((val, c) => (
                    <div
                      key={`${r}-${c}`}
                      style={{
                        height: 28,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderRadius: 5,
                        fontFamily: 'monospace',
                        fontSize: 11,
                        background: mat.hl(r, c) ? (mat.name === 'D' ? '#d4a373' : 'rgba(125,168,148,0.28)') : '#111317',
                        color: mat.hl(r, c) && mat.name === 'D' ? '#08090b' : '#f2f0ea',
                        border: `1px solid ${mat.hl(r, c) ? '#d4af37' : 'rgba(242,240,234,0.16)'}`,
                      }}
                    >
                      {val}
                    </div>
                  )),
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="su-equation-box" style={{ textAlign: 'center' }}>
          D[{ar},{bc}] = ({[0, 1, 2, 3].map((k) => `${matA[ar][k]}·${matB[k][bc]}`).join(' + ')}) + C({matC[ar][bc]}) = <strong>{dVal}</strong>
        </div>
      </div>
      <div>
        <div className="su-chip-list" style={{ marginBottom: 10 }}>
          {(['FP8', 'FP16', 'TF32'] as const).map((p) => (
            <button key={p} type="button" className={`su-pill-btn ${precision === p ? 'active' : ''}`} onClick={() => setPrecision(p)}>{p}</button>
          ))}
        </div>
        <div className="su-control-row">
          <label><span>Inspect Output Cell D[row, col]</span><span>D[{ar}, {bc}]</span></label>
          <input type="range" min="0" max="15" step="1" value={step} onChange={(e) => setStep(Number(e.target.value))} />
        </div>
        <p className="su-info-text">
          Ada’s 4th-Gen Tensor Cores compute entire mixed-precision matrix tiles in hardware—feeding low-bit inputs ({precision}) into wide FP32 accumulators to deliver massive AI training, LLM, and DLSS throughput per watt.
        </p>
      </div>
    </div>
  );
}
