import * as THREE from 'three';
import { registerDisposables, tagComponent, type BuiltScene, type DynamicSceneState, type LabelAnchor } from './types';

// === LEVEL 5: CUDA CORE FMA PIPELINE ===
export function buildCudaCoreScene(): BuiltScene {
  const group = new THREE.Group();
  const geoms: THREE.BufferGeometry[] = [];
  const mats: THREE.Material[] = [];
  const selectable: THREE.Object3D[] = [];
  const trackG = <T extends THREE.BufferGeometry>(g: T): T => (geoms.push(g), g);
  const trackM = <T extends THREE.Material>(m: T): T => (mats.push(m), m);
  const register = (o: THREE.Object3D, id: string) => {
    tagComponent(o, id);
    selectable.push(o);
  };

  const makeBox = (x: number, y: number, z: number, w: number, h: number, d: number, color: number, id: string) => {
    const mesh = new THREE.Mesh(
      trackG(new THREE.BoxGeometry(w, h, d)),
      trackM(new THREE.MeshStandardMaterial({ color, metalness: 0.55, roughness: 0.3, emissive: color, emissiveIntensity: 0.14 })),
    );
    mesh.position.set(x, y, z);
    register(mesh, id);
    group.add(mesh);
    return mesh;
  };

  // Input operand registers A, B, C
  makeBox(-3.8, 0.9, -0.7, 0.9, 0.6, 0.9, 0x7da894, 'cuda-core');
  makeBox(-3.8, 0.0, -0.7, 0.9, 0.6, 0.9, 0x7da894, 'cuda-core');
  makeBox(-3.8, -0.9, 0.7, 0.9, 0.6, 0.9, 0xd4af37, 'cuda-core');

  // Multiplier tree (A × B)
  makeBox(-1.4, 0.45, -0.2, 1.85, 1.35, 1.15, 0xd4a373, 'alu-fma');
  // Adder / Alignment tree (+ C)
  makeBox(1.3, 0.0, 0.1, 1.75, 1.65, 1.25, 0x7da894, 'alu-fma');
  // Normalizer / Rounder -> D output latch
  makeBox(3.7, 0.0, 0.0, 1.15, 1.1, 1.0, 0x6e94aa, 'logic-gates');

  // Connecting copper signal buses
  const busMat = trackM(new THREE.MeshStandardMaterial({ color: 0xc87d55, metalness: 0.85, roughness: 0.25 }));
  const addBus = (a: THREE.Vector3, b: THREE.Vector3) => {
    const dir = new THREE.Vector3().subVectors(b, a);
    const len = dir.length();
    const cyl = new THREE.Mesh(trackG(new THREE.CylinderGeometry(0.055, 0.055, len, 8)), busMat);
    cyl.position.copy(a).addScaledVector(dir, 0.5);
    cyl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    group.add(cyl);
  };
  addBus(new THREE.Vector3(-3.35, 0.9, -0.7), new THREE.Vector3(-2.3, 0.6, -0.2));
  addBus(new THREE.Vector3(-3.35, 0.0, -0.7), new THREE.Vector3(-2.3, 0.25, -0.2));
  addBus(new THREE.Vector3(-3.35, -0.9, 0.7), new THREE.Vector3(0.45, -0.4, 0.1));
  addBus(new THREE.Vector3(-0.45, 0.45, -0.2), new THREE.Vector3(0.45, 0.35, 0.1));
  addBus(new THREE.Vector3(2.2, 0.0, 0.1), new THREE.Vector3(3.15, 0.0, 0.0));

  // Animated Data Pulses flowing A*B+C -> D
  const pulseGeo = trackG(new THREE.SphereGeometry(0.11, 10, 8));
  const pulseMat = trackM(new THREE.MeshBasicMaterial({ color: 0xf2dfc8 }));
  const pulses = [0, 1, 2].map(() => {
    const m = new THREE.Mesh(pulseGeo, pulseMat);
    group.add(m);
    return m;
  });

  const labelAnchors: LabelAnchor[] = [
    { id: 'c-in', componentId: 'cuda-core', text: 'Operands A, B, C (FP32)', position: new THREE.Vector3(-3.8, 1.45, -0.7) },
    { id: 'c-mul', componentId: 'alu-fma', text: '24×24 Mantissa Multiply', position: new THREE.Vector3(-1.4, 1.38, -0.2) },
    { id: 'c-add', componentId: 'alu-fma', text: 'Carry-Save Adder (+ C)', position: new THREE.Vector3(1.3, 1.15, 0.1) },
    { id: 'c-out', componentId: 'logic-gates', text: 'Round & Latch (Enter Gates)', position: new THREE.Vector3(3.7, 0.9, 0) },
  ];

  return {
    group,
    defaultCameraPos: new THREE.Vector3(0.2, 2.8, 8.2),
    defaultTarget: new THREE.Vector3(0, 0.0, 0),
    minDistance: 3,
    maxDistance: 16,
    labelAnchors,
    selectableMeshes: selectable,
    applyState: (state) => {
      selectable.forEach((o) => {
        const m = (o as THREE.Mesh).material as THREE.MeshStandardMaterial;
        if (m && 'emissiveIntensity' in m) {
          m.emissiveIntensity = o.userData.componentId === state.selectedId ? 0.55 : 0.16;
        }
      });
    },
    animate: (_dt, elapsed) => {
      const t = (elapsed * 0.55) % 1;
      pulses[0].position.set(-3.35 + t * 6.5, Math.sin(t * Math.PI) * 0.35 + 0.25, -0.2 * (1 - t));
      const t2 = (elapsed * 0.55 + 0.33) % 1;
      pulses[1].position.set(-3.35 + t2 * 6.5, -0.7 * (1 - t2), 0.7 * (1 - t2));
      const t3 = (elapsed * 0.55 + 0.66) % 1;
      pulses[2].position.set(-3.35 + t3 * 6.5, 0.1, -0.4 * (1 - t3));
    },
    dispose: registerDisposables(geoms, mats),
  };
}

// === LEVEL 6: INTERACTIVE CMOS LOGIC GATE (NOT / NAND) ===
export function buildLogicGateScene(): BuiltScene {
  const group = new THREE.Group();
  const geoms: THREE.BufferGeometry[] = [];
  const mats: THREE.Material[] = [];
  const selectable: THREE.Object3D[] = [];
  const trackG = <T extends THREE.BufferGeometry>(g: T): T => (geoms.push(g), g);
  const trackM = <T extends THREE.Material>(m: T): T => (mats.push(m), m);
  const register = (o: THREE.Object3D, id: string) => {
    tagComponent(o, id);
    selectable.push(o);
  };

  // Top VDD Rail (+1.0 V) & Bottom GND Rail (0 V)
  const vddRail = new THREE.Mesh(
    trackG(new THREE.BoxGeometry(6.2, 0.22, 0.45)),
    trackM(new THREE.MeshStandardMaterial({ color: 0xc7756f, emissive: 0x7f1d1d, emissiveIntensity: 0.45 })),
  );
  vddRail.position.set(0, 2.35, 0);
  const gndRail = new THREE.Mesh(
    trackG(new THREE.BoxGeometry(6.2, 0.22, 0.45)),
    trackM(new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.7, roughness: 0.35 })),
  );
  gndRail.position.set(0, -2.35, 0);
  group.add(vddRail, gndRail);

  const pmosMat = trackM(new THREE.MeshStandardMaterial({ color: 0x7da894, emissive: 0x263842, emissiveIntensity: 0.35, metalness: 0.45, roughness: 0.3 }));
  const nmosMat = trackM(new THREE.MeshStandardMaterial({ color: 0xd4a373, emissive: 0x5f4226, emissiveIntensity: 0.35, metalness: 0.45, roughness: 0.3 }));

  const pmosMeshA = new THREE.Mesh(trackG(new THREE.BoxGeometry(1.5, 0.95, 0.85)), pmosMat);
  pmosMeshA.position.set(-1.1, 1.05, 0);
  const pmosMeshB = new THREE.Mesh(trackG(new THREE.BoxGeometry(1.5, 0.95, 0.85)), pmosMat.clone());
  mats.push(pmosMeshB.material as THREE.Material);
  pmosMeshB.position.set(1.1, 1.05, 0);

  const nmosMeshA = new THREE.Mesh(trackG(new THREE.BoxGeometry(1.5, 0.95, 0.85)), nmosMat);
  nmosMeshA.position.set(0, -0.75, 0);
  const nmosMeshB = new THREE.Mesh(trackG(new THREE.BoxGeometry(1.5, 0.95, 0.85)), nmosMat.clone());
  mats.push(nmosMeshB.material as THREE.Material);
  nmosMeshB.position.set(0, -1.78, 0);

  register(pmosMeshA, 'pmos-transistor');
  register(pmosMeshB, 'pmos-transistor');
  register(nmosMeshA, 'nmos-transistor');
  register(nmosMeshB, 'nmos-transistor');
  group.add(pmosMeshA, pmosMeshB, nmosMeshA, nmosMeshB);

  const outNodeMat = trackM(new THREE.MeshStandardMaterial({ color: 0xd4af37, emissive: 0xd4a373, emissiveIntensity: 0.6 }));
  const outNode = new THREE.Mesh(trackG(new THREE.SphereGeometry(0.42, 20, 16)), outNodeMat);
  outNode.position.set(2.55, 0.1, 0);
  register(outNode, 'cmos-inverter');
  group.add(outNode);

  // Output bus bar
  const midBus = new THREE.Mesh(
    trackG(new THREE.BoxGeometry(5.1, 0.14, 0.22)),
    trackM(new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.85, roughness: 0.2 })),
  );
  midBus.position.set(0.05, 0.1, 0);
  group.add(midBus);

  const labelAnchors: LabelAnchor[] = [
    { id: 'lg-vdd', componentId: 'pmos-transistor', text: 'VDD (+1.0 V) Pull-Up PMOS', position: new THREE.Vector3(0, 2.75, 0) },
    { id: 'lg-out', componentId: 'cmos-inverter', text: 'Logic Output Y (Click / Enter)', position: new THREE.Vector3(2.55, 0.72, 0) },
    { id: 'lg-gnd', componentId: 'nmos-transistor', text: 'GND (0 V) Pull-Down NMOS', position: new THREE.Vector3(0, -2.75, 0) },
  ];

  const applyState = (state: DynamicSceneState) => {
    const isNand = state.cmosGateType === 'NAND';
    pmosMeshB.visible = isNand;
    nmosMeshB.visible = isNand;
    pmosMeshA.position.x = isNand ? -1.1 : 0;
    nmosMeshA.position.y = isNand ? -0.75 : -1.15;

    const a = state.cmosInputA;
    const b = isNand ? state.cmosInputB : a;
    const pAon = a === 0;
    const pBon = b === 0;
    const nAon = a === 1;
    const nBon = b === 1;
    const outHigh = isNand ? !(a === 1 && b === 1) : a === 0;

    (pmosMeshA.material as THREE.MeshStandardMaterial).emissiveIntensity = pAon ? 0.9 : 0.08;
    (pmosMeshB.material as THREE.MeshStandardMaterial).emissiveIntensity = pBon ? 0.9 : 0.08;
    (nmosMeshA.material as THREE.MeshStandardMaterial).emissiveIntensity = nAon ? 0.9 : 0.08;
    (nmosMeshB.material as THREE.MeshStandardMaterial).emissiveIntensity = nBon ? 0.9 : 0.08;

    outNodeMat.color.setHex(outHigh ? 0xd4a373 : 0x334155);
    outNodeMat.emissive.setHex(outHigh ? 0xd4a373 : 0x0f172a);
    outNodeMat.emissiveIntensity = outHigh ? 1.1 : 0.1;
  };

  return {
    group,
    defaultCameraPos: new THREE.Vector3(0, 0.25, 8.6),
    defaultTarget: new THREE.Vector3(0.2, 0, 0),
    minDistance: 3.4,
    maxDistance: 16,
    labelAnchors,
    selectableMeshes: selectable,
    applyState,
    animate: () => {},
    dispose: registerDisposables(geoms, mats),
  };
}

// === LEVEL 7: 3D NMOS / PMOS MOSFET CROSS-SECTION ===
export function buildTransistorScene(): BuiltScene {
  const group = new THREE.Group();
  const geoms: THREE.BufferGeometry[] = [];
  const mats: THREE.Material[] = [];
  const selectable: THREE.Object3D[] = [];
  const trackG = <T extends THREE.BufferGeometry>(g: T): T => (geoms.push(g), g);
  const trackM = <T extends THREE.Material>(m: T): T => (mats.push(m), m);
  const register = (o: THREE.Object3D, id: string) => {
    tagComponent(o, id);
    selectable.push(o);
  };

  // p-type Crystalline Silicon Substrate
  const substrate = new THREE.Mesh(
    trackG(new THREE.BoxGeometry(8.6, 2.2, 3.8)),
    trackM(new THREE.MeshStandardMaterial({ color: 0x1c1e23, metalness: 0.2, roughness: 0.65 })),
  );
  substrate.position.set(0, -1.1, 0);
  register(substrate, 'silicon-substrate');
  group.add(substrate);

  // Adjacent n-Well (PMOS body indicator on far right edge)
  const pmosBlock = new THREE.Mesh(
    trackG(new THREE.BoxGeometry(2.1, 1.35, 3.82)),
    trackM(new THREE.MeshStandardMaterial({ color: 0x13384c, transparent: true, opacity: 0.72, metalness: 0.2, roughness: 0.5 })),
  );
  pmosBlock.position.set(3.25, -0.68, 0);
  register(pmosBlock, 'pmos-transistor');
  group.add(pmosBlock);

  // n+ Source & n+ Drain Pockets
  const sdMat = trackM(new THREE.MeshStandardMaterial({ color: 0x6e94aa, emissive: 0x23333c, emissiveIntensity: 0.35, metalness: 0.3, roughness: 0.4 }));
  const source = new THREE.Mesh(trackG(new THREE.BoxGeometry(1.75, 0.72, 3.84)), sdMat);
  source.position.set(-2.35, -0.35, 0);
  const drain = new THREE.Mesh(trackG(new THREE.BoxGeometry(1.75, 0.72, 3.84)), sdMat);
  drain.position.set(0.75, -0.35, 0);
  register(source, 'source-drain');
  register(drain, 'source-drain');
  group.add(source, drain);

  // Depletion Region (expands/contracts dynamically with gate voltage!)
  const depMat = trackM(new THREE.MeshStandardMaterial({ color: 0x334155, transparent: true, opacity: 0.42, roughness: 0.8 }));
  const depZone = new THREE.Mesh(trackG(new THREE.BoxGeometry(5.15, 0.65, 3.88)), depMat);
  depZone.position.set(-0.8, -0.65, 0);
  register(depZone, 'depletion-region');
  group.add(depZone);

  // Glowing Inversion Channel (forms directly beneath HfO2 oxide when V_GS > V_th = 0.45 V!)
  const channelMat = trackM(new THREE.MeshStandardMaterial({ color: 0xd4a373, emissive: 0xd4a373, emissiveIntensity: 0, transparent: true, opacity: 0 }));
  const channel = new THREE.Mesh(trackG(new THREE.BoxGeometry(1.45, 0.14, 3.86)), channelMat);
  channel.position.set(-0.8, -0.07, 0);
  register(channel, 'inversion-channel');
  group.add(channel);

  // High-k Gate Oxide Dielectric (HfO₂ / SiO₂)
  const oxide = new THREE.Mesh(
    trackG(new THREE.BoxGeometry(1.65, 0.22, 3.84)),
    trackM(new THREE.MeshStandardMaterial({ color: 0xcbe8ff, transparent: true, opacity: 0.65, metalness: 0.15, roughness: 0.1 })),
  );
  oxide.position.set(-0.8, 0.11, 0);
  register(oxide, 'gate-dielectric');
  group.add(oxide);

  // Metal Gate Electrode
  const gate = new THREE.Mesh(
    trackG(new THREE.BoxGeometry(1.55, 0.72, 3.5)),
    trackM(new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.9, roughness: 0.22 })),
  );
  gate.position.set(-0.8, 0.58, 0);
  register(gate, 'gate-electrode');
  group.add(gate);

  // Source / Drain Metallic Contacts
  const contactMat = trackM(new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.92, roughness: 0.2 }));
  const srcContact = new THREE.Mesh(trackG(new THREE.BoxGeometry(0.6, 0.6, 2.2)), contactMat);
  srcContact.position.set(-2.55, 0.3, 0);
  const drnContact = new THREE.Mesh(trackG(new THREE.BoxGeometry(0.6, 0.6, 2.2)), contactMat);
  drnContact.position.set(0.95, 0.3, 0);
  register(srcContact, 'nmos-transistor');
  register(drnContact, 'nmos-transistor');
  group.add(srcContact, drnContact);

  // Instanced Drifting Electrons moving through Inversion Channel
  const eGeo = trackG(new THREE.SphereGeometry(0.065, 8, 6));
  const eMat = trackM(new THREE.MeshBasicMaterial({ color: 0xe8c9a5 }));
  const electronCount = 36;
  const electrons = new THREE.InstancedMesh(eGeo, eMat, electronCount);
  const dummy = new THREE.Object3D();
  group.add(electrons);

  const labelAnchors: LabelAnchor[] = [
    { id: 'tr-gate', componentId: 'gate-electrode', text: 'Metal Gate (V_GS)', position: new THREE.Vector3(-0.8, 1.25, 0) },
    { id: 'tr-ox', componentId: 'gate-dielectric', text: 'HfO₂ Gate Dielectric', position: new THREE.Vector3(-0.8, 0.22, 2.05) },
    { id: 'tr-sd', componentId: 'source-drain', text: 'n⁺ Source', position: new THREE.Vector3(-2.45, 0.85, 0) },
    { id: 'tr-drn', componentId: 'source-drain', text: 'n⁺ Drain', position: new THREE.Vector3(0.85, 0.85, 0) },
    { id: 'tr-ch', componentId: 'inversion-channel', text: 'Inversion Channel', position: new THREE.Vector3(-0.8, -0.05, 2.05) },
    { id: 'tr-sub', componentId: 'silicon-substrate', text: 'p-Type Si (Enter Lattice)', position: new THREE.Vector3(-2.6, -1.65, 1.95) },
    { id: 'tr-pmos', componentId: 'pmos-transistor', text: 'Adjacent PMOS n-Well', position: new THREE.Vector3(3.25, 0.25, 0) },
  ];

  const applyState = (state: DynamicSceneState) => {
    const vgs = state.gateVoltage; // 0..1.2 V, V_th = 0.45 V
    const overdrive = Math.max(0, vgs - 0.45);
    const normOn = Math.min(1, overdrive / 0.65);

    channelMat.opacity = normOn * 0.92;
    channelMat.emissiveIntensity = normOn * 1.45;
    channel.scale.y = 0.4 + normOn * 1.1;

    // Depletion deepens with V_GS
    depZone.scale.y = 0.75 + Math.min(1.2, vgs) * 0.75;
    depZone.position.y = -0.45 - depZone.scale.y * 0.28;

    electrons.visible = normOn > 0.04;
  };

  const animate = (_dt: number, elapsed: number, state: DynamicSceneState) => {
    const overdrive = Math.max(0, state.gateVoltage - 0.45);
    if (overdrive <= 0.02) return;
    const speed = 0.55 + overdrive * 2.1;
    for (let i = 0; i < electronCount; i++) {
      const progress = (elapsed * speed * 0.4 + i / electronCount) % 1;
      const x = -2.4 + progress * 3.3;
      const z = ((i * 73) % 100) / 100 * 3.2 - 1.6;
      const y = -0.07 + Math.sin(elapsed * 8 + i) * 0.025;
      dummy.position.set(x, y, z);
      dummy.scale.setScalar(0.85 + Math.min(0.6, overdrive));
      dummy.updateMatrix();
      electrons.setMatrixAt(i, dummy.matrix);
    }
    electrons.instanceMatrix.needsUpdate = true;
  };

  return {
    group,
    defaultCameraPos: new THREE.Vector3(0.2, 3.0, 10.6),
    defaultTarget: new THREE.Vector3(0.15, -0.25, 0),
    minDistance: 2.8,
    maxDistance: 19,
    labelAnchors,
    selectableMeshes: selectable,
    applyState,
    animate,
    dispose: registerDisposables(geoms, mats),
  };
}

// === LEVEL 8: 6T SRAM vs 1T1C DRAM CELLS ===
export function buildMemoryCellScene(): BuiltScene {
  const group = new THREE.Group();
  const geoms: THREE.BufferGeometry[] = [];
  const mats: THREE.Material[] = [];
  const selectable: THREE.Object3D[] = [];
  const trackG = <T extends THREE.BufferGeometry>(g: T): T => (geoms.push(g), g);
  const trackM = <T extends THREE.Material>(m: T): T => (mats.push(m), m);
  const register = (o: THREE.Object3D, id: string) => {
    tagComponent(o, id);
    selectable.push(o);
  };

  // Left: 6T SRAM Bitcell (6 distinct transistor blocks in cross-coupled ring)
  const sramGroup = new THREE.Group();
  const sramBase = new THREE.Mesh(
    trackG(new THREE.BoxGeometry(3.8, 0.16, 3.2)),
    trackM(new THREE.MeshStandardMaterial({ color: 0x14171c, metalness: 0.3, roughness: 0.45 })),
  );
  sramBase.position.set(-2.35, -0.08, 0);
  sramGroup.add(sramBase);

  const txPositions: [number, number, number][] = [
    [-3.1, 0.25, -0.7], [-1.6, 0.25, -0.7], // Pull-up PMOS
    [-3.1, 0.25, 0.7], [-1.6, 0.25, 0.7],   // Pull-down NMOS
    [-3.75, 0.25, 0], [-0.95, 0.25, 0],     // Access NMOS pass gates
  ];
  txPositions.forEach(([x, y, z], idx) => {
    const col = idx < 2 ? 0x7da894 : idx < 4 ? 0xd4a373 : 0xd4af37;
    const t = new THREE.Mesh(
      trackG(new THREE.BoxGeometry(0.55, 0.48, 0.62)),
      trackM(new THREE.MeshStandardMaterial({ color: col, metalness: 0.6, roughness: 0.28 })),
    );
    t.position.set(x, y, z);
    sramGroup.add(t);
  });
  register(sramGroup, 'sram-cell');
  group.add(sramGroup);

  // Right: 1T1C DRAM Bitcell (1 Access MOSFET + Deep-Trench Glowing Capacitor)
  const dramGroup = new THREE.Group();
  const dramBase = new THREE.Mesh(
    trackG(new THREE.BoxGeometry(3.6, 0.16, 3.2)),
    trackM(new THREE.MeshStandardMaterial({ color: 0x15181d, metalness: 0.3, roughness: 0.45 })),
  );
  dramBase.position.set(2.35, -0.08, 0);
  dramGroup.add(dramBase);

  const accessTx = new THREE.Mesh(
    trackG(new THREE.BoxGeometry(0.85, 0.48, 0.9)),
    trackM(new THREE.MeshStandardMaterial({ color: 0xd4a373, metalness: 0.6, roughness: 0.28 })),
  );
  accessTx.position.set(1.5, 0.24, 0);
  dramGroup.add(accessTx);

  const capShell = new THREE.Mesh(
    trackG(new THREE.CylinderGeometry(0.62, 0.62, 1.95, 24, 1, true)),
    trackM(new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.85, roughness: 0.2, transparent: true, opacity: 0.45, side: THREE.DoubleSide })),
  );
  capShell.position.set(3.05, 0.95, 0);
  dramGroup.add(capShell);

  const capChargeMat = trackM(new THREE.MeshStandardMaterial({ color: 0x7da894, emissive: 0x6e94aa, emissiveIntensity: 0.85 }));
  const capFill = new THREE.Mesh(trackG(new THREE.CylinderGeometry(0.54, 0.54, 1.8, 20)), capChargeMat);
  capFill.position.set(3.05, 0.9, 0);
  dramGroup.add(capFill);

  register(dramGroup, 'dram-cell');
  group.add(dramGroup);

  const labelAnchors: LabelAnchor[] = [
    { id: 'm-sram', componentId: 'sram-cell', text: '6T SRAM (Fast Cache / Regs)', position: new THREE.Vector3(-2.35, 0.95, 0) },
    { id: 'm-dram', componentId: 'dram-cell', text: '1T1C DRAM (Capacitor Charge)', position: new THREE.Vector3(2.35, 2.25, 0) },
  ];

  return {
    group,
    defaultCameraPos: new THREE.Vector3(0, 3.6, 8.6),
    defaultTarget: new THREE.Vector3(0, 0.55, 0),
    minDistance: 3.2,
    maxDistance: 16,
    labelAnchors,
    selectableMeshes: selectable,
    applyState: (state) => {
      const ch = Math.max(0.08, Math.min(1, state.dramCharge));
      capFill.scale.y = ch;
      capFill.position.y = 0.02 + ch * 0.9;
      capChargeMat.emissiveIntensity = 0.2 + ch * 0.95;
    },
    animate: () => {},
    dispose: registerDisposables(geoms, mats),
  };
}

// === LEVEL 9: DIAMOND-CUBIC SILICON CRYSTAL LATTICE ===
export function buildSiliconLatticeScene(): BuiltScene {
  const group = new THREE.Group();
  const geoms: THREE.BufferGeometry[] = [];
  const mats: THREE.Material[] = [];
  const selectable: THREE.Object3D[] = [];
  const trackG = <T extends THREE.BufferGeometry>(g: T): T => (geoms.push(g), g);
  const trackM = <T extends THREE.Material>(m: T): T => (mats.push(m), m);
  const register = (o: THREE.Object3D, id: string) => {
    tagComponent(o, id);
    selectable.push(o);
  };

  // Generate 2×2×2 unit cells of Diamond-Cubic lattice (normalized coords)
  const basis: [number, number, number][] = [
    [0, 0, 0], [0, 0.5, 0.5], [0.5, 0, 0.5], [0.5, 0.5, 0],
    [0.25, 0.25, 0.25], [0.25, 0.75, 0.75], [0.75, 0.25, 0.75], [0.75, 0.75, 0.25],
  ];
  const scale = 2.0;
  const pts: THREE.Vector3[] = [];
  for (let ix = 0; ix < 2; ix++) {
    for (let iy = 0; iy < 2; iy++) {
      for (let iz = 0; iz < 2; iz++) {
        basis.forEach(([bx, by, bz]) => {
          pts.push(new THREE.Vector3((ix + bx - 1) * scale, (iy + by - 1) * scale, (iz + bz - 1) * scale));
        });
      }
    }
  }

  const siGeo = trackG(new THREE.SphereGeometry(0.16, 12, 10));
  const siMat = trackM(new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.55, roughness: 0.3 }));
  const donorMat = trackM(new THREE.MeshStandardMaterial({ color: 0xd4a373, emissive: 0xd4a373, emissiveIntensity: 0.85 }));
  const acceptorMat = trackM(new THREE.MeshStandardMaterial({ color: 0xc7756f, emissive: 0xc7756f, emissiveIntensity: 0.85 }));

  const atomGroup = new THREE.Group();
  const donorIdx = 12;
  const acceptorIdx = 43;
  pts.forEach((p, idx) => {
    const isDonor = idx === donorIdx;
    const isAcc = idx === acceptorIdx;
    const m = new THREE.Mesh(siGeo, isDonor ? donorMat : isAcc ? acceptorMat : siMat);
    m.position.copy(p);
    if (isDonor || isAcc) m.scale.setScalar(1.38);
    atomGroup.add(m);
  });
  register(atomGroup, 'silicon-lattice');
  group.add(atomGroup);

  // Covalent Tetrahedral Bonds (distance ≈ √3/4 * scale ≈ 0.866)
  const bondGeo = trackG(new THREE.CylinderGeometry(0.032, 0.032, 1, 6));
  const bondMat = trackM(new THREE.MeshStandardMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.55 }));
  const maxBondDist = 0.92;
  const up = new THREE.Vector3(0, 1, 0);
  const dir = new THREE.Vector3();
  for (let i = 0; i < pts.length; i++) {
    for (let j = i + 1; j < pts.length; j++) {
      const dist = pts[i].distanceTo(pts[j]);
      if (dist > 0.2 && dist < maxBondDist) {
        const cyl = new THREE.Mesh(bondGeo, bondMat);
        dir.subVectors(pts[j], pts[i]);
        cyl.position.copy(pts[i]).addScaledVector(dir, 0.5);
        cyl.scale.set(1, dist, 1);
        cyl.quaternion.setFromUnitVectors(up, dir.normalize());
        group.add(cyl);
      }
    }
  }

  // Orbiting free electron near Phosphorus donor
  const freeE = new THREE.Mesh(
    trackG(new THREE.SphereGeometry(0.09, 10, 8)),
    trackM(new THREE.MeshBasicMaterial({ color: 0xe8c9a5 })),
  );
  group.add(freeE);

  const labelAnchors: LabelAnchor[] = [
    { id: 'lat-d', componentId: 'silicon-lattice', text: 'Phosphorus (n-Type Donor +e⁻)', position: pts[donorIdx].clone().add(new THREE.Vector3(0, 0.42, 0)) },
    { id: 'lat-a', componentId: 'silicon-lattice', text: 'Boron (p-Type Acceptor +h⁺)', position: pts[acceptorIdx].clone().add(new THREE.Vector3(0, 0.42, 0)) },
  ];

  return {
    group,
    defaultCameraPos: new THREE.Vector3(4.5, 3.6, 5.2),
    defaultTarget: new THREE.Vector3(0, 0, 0),
    minDistance: 2.2,
    maxDistance: 14,
    labelAnchors,
    selectableMeshes: selectable,
    applyState: () => {},
    animate: (_dt, elapsed) => {
      group.rotation.y = elapsed * 0.14;
      const d = pts[donorIdx];
      freeE.position.set(d.x + Math.cos(elapsed * 3) * 0.55, d.y + Math.sin(elapsed * 2.2) * 0.35, d.z + Math.sin(elapsed * 3) * 0.55);
    },
    dispose: registerDisposables(geoms, mats),
  };
}
