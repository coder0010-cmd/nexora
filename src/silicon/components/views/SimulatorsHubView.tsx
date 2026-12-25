import type { SimId } from '../../types/silicon';
import { MemoryHierarchySim, ParallelProcessingSim, RayTracingSim, TensorMmaSim } from '../sims/GpuComputeSims';
import { DramSim, PowerSim, SramSim, ThermalSim } from '../sims/MemoryPowerSims';
import { BandgapSim, CmosInverterSim, LogicGatesSim, MosfetSim, PnJunctionSim } from '../sims/SemiconductorSims';

const SIM_CATALOG: { id: SimId; num: string; title: string }[] = [
  { id: 'mosfet', num: '01', title: 'MOSFET Operation' },
  { id: 'cmos-inverter', num: '02', title: 'CMOS Inverter' },
  { id: 'logic-gates', num: '03', title: 'Logic Gates Lab' },
  { id: 'bandgap', num: '04', title: 'Silicon Bandgap' },
  { id: 'pn-junction', num: '05', title: 'PN Junction' },
  { id: 'sram', num: '06', title: '6T SRAM Cell' },
  { id: 'dram', num: '07', title: '1T1C DRAM Refresh' },
  { id: 'thermal', num: '08', title: 'GPU Thermal' },
  { id: 'power', num: '09', title: 'Power & VRM' },
  { id: 'memory-hierarchy', num: '10', title: 'Memory Hierarchy' },
  { id: 'parallel-processing', num: '11', title: 'Warps & Divergence' },
  { id: 'ray-tracing', num: '12', title: 'Ray Tracing BVH' },
  { id: 'tensor-mma', num: '13', title: 'Tensor Core MMA' },
];

interface SimulatorsHubViewProps {
  activeSimId: SimId;
  onSelectSim: (id: SimId) => void;
  dramCharge: number;
  onChangeDramCharge: (c: number) => void;
}

export function SimulatorsHubView({ activeSimId, onSelectSim, dramCharge, onChangeDramCharge }: SimulatorsHubViewProps) {
  const renderSim = () => {
    switch (activeSimId) {
      case 'mosfet': return <MosfetSim />;
      case 'cmos-inverter': return <CmosInverterSim />;
      case 'logic-gates': return <LogicGatesSim />;
      case 'bandgap': return <BandgapSim />;
      case 'pn-junction': return <PnJunctionSim />;
      case 'sram': return <SramSim />;
      case 'dram': return <DramSim charge={dramCharge} onChargeChange={onChangeDramCharge} />;
      case 'thermal': return <ThermalSim />;
      case 'power': return <PowerSim />;
      case 'memory-hierarchy': return <MemoryHierarchySim />;
      case 'parallel-processing': return <ParallelProcessingSim />;
      case 'ray-tracing': return <RayTracingSim />;
      case 'tensor-mma': return <TensorMmaSim />;
    }
  };

  return (
    <div className="su-page-view">
      <div className="su-page-header">
        <div>
          <div className="su-scale-kicker">INTERACTIVE SIMULATIONS // 13 LIVE PHYSICS ENGINES</div>
          <h1 className="su-page-title">Hands-On GPU &amp; Semiconductor Simulators</h1>
        </div>
      </div>

      <div className="su-page-content">
        <div className="su-chip-list" style={{ marginBottom: 16 }}>
          {SIM_CATALOG.map((sim) => (
            <button
              key={sim.id}
              type="button"
              className={`su-pill-btn ${activeSimId === sim.id ? 'active' : ''}`}
              onClick={() => onSelectSim(sim.id)}
            >
              <span style={{ color: '#d4a373', fontFamily: 'monospace' }}>{sim.num}</span>
              <span>{sim.title}</span>
            </button>
          ))}
        </div>
        {renderSim()}
      </div>
    </div>
  );
}
