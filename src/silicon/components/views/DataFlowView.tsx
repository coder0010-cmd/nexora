import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import type { SceneId } from '../../types/silicon';

const PIPELINE_STAGES: { id: string; label: string; componentId: string; sceneId: SceneId; detail: string; bandwidthNote: string }[] = [
  { id: 'host', label: '1. CPU & Host RAM → PCIe Gen 4 ×16', componentId: 'pcie-interface', sceneId: 'gpu-die', detail: 'Commands, shader binaries, textures, and AI tensors travel across 16 differential lanes from system RAM into the GPU front door.', bandwidthNote: '~31.5 GB/s unidirectional' },
  { id: 'sched', label: '2. GigaThread Engine (Global Scheduler)', componentId: 'global-scheduler', sceneId: 'gpu-die', detail: 'Slices work into Thread Blocks (CTAs) and graphics tiles, dispatching them across all available GPCs and SMs.', bandwidthNote: 'Dynamic CTA load balancing' },
  { id: 'vram', label: '3. GDDR6X VRAM → Mem Controllers & PHY', componentId: 'mem-controllers', sceneId: 'gpu-die', detail: 'PAM4 electrical waves stream active datasets through 12 independent 32-bit memory controllers into the silicon die.', bandwidthNote: '1,008 GB/s (RTX 4090 class)' },
  { id: 'l2', label: '4. 96 MB Unified L2 Cache Crossbar', componentId: 'l2-cache', sceneId: 'gpu-die', detail: 'Central high-radix SRAM vault absorbs misses across all 144 SMs, drastically reducing off-die memory pin traffic.', bandwidthNote: '16× larger than Ampere GA102' },
  { id: 'sm', label: '5. SM (L1/Shared → Registers → Cores)', componentId: 'sm', sceneId: 'sm', detail: 'Warp Schedulers feed 32-thread warps into 128 CUDA cores, 4 Tensor Cores, and 1 RT Core backed by 256 KB Register File.', bandwidthNote: '144 SMs (full AD102)' },
  { id: 'rop', label: '6. ROP Partitions → Display Engine', componentId: 'rop-partitions', sceneId: 'gpu-die', detail: 'Final pixels pass Z/depth tests, delta color compression, and stream continuously over HDMI/DisplayPort to your screen.', bandwidthNote: '4K/8K HDR isochronous scanout' },
];

export function DataFlowView({ onJumpComponent }: { onJumpComponent: (id: string, sceneId: SceneId) => void }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const st = PIPELINE_STAGES[activeIdx];

  return (
    <div className="su-page-view">
      <div className="su-page-header">
        <div>
          <div className="su-scale-kicker">END-TO-END GPU DATA FLOW // COMMAND TO PIXEL</div>
          <h1 className="su-page-title">Trace Data Across Every Stage of the Silicon Pipeline</h1>
        </div>
      </div>

      <div className="su-page-content">
        <div className="su-grid-3" style={{ marginBottom: 18 }}>
          {PIPELINE_STAGES.map((stage, idx) => (
            <button
              key={stage.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className="su-card"
              style={{
                textAlign: 'left',
                borderColor: idx === activeIdx ? '#d4a373' : undefined,
                background: idx === activeIdx ? 'rgba(212,163,115,0.1)' : undefined,
              }}
            >
              <div className="su-info-label">{stage.bandwidthNote}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 700, color: '#f2f0ea' }}>{stage.label}</div>
            </button>
          ))}
        </div>

        <div className="su-card">
          <div className="su-badge-row"><span className="su-badge green">{st.bandwidthNote}</span></div>
          <h2 style={{ margin: '0 0 8px', fontFamily: 'var(--font-display)', fontSize: 21 }}>{st.label}</h2>
          <p className="su-info-text" style={{ fontSize: 13.5, marginBottom: 14 }}>{st.detail}</p>
          <div style={{ display: 'flex', gap: 10 }}>
            <button type="button" className="su-primary-btn" style={{ width: 'auto' }} onClick={() => onJumpComponent(st.componentId, st.sceneId)}>
              <span>Inspect in 3D ({st.sceneId})</span>
              <ArrowRight size={14} />
            </button>
            <button type="button" className="su-pill-btn" onClick={() => setActiveIdx((i) => (i + 1) % PIPELINE_STAGES.length)}>
              Next Hop →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
