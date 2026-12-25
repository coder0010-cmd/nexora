import * as THREE from 'three';
import { createBrushedMetalTexture, createDieFloorplanTexture, createPcbTexture } from '../textures';
import { registerDisposables, tagComponent, type BuiltScene, type DynamicSceneState, type LabelAnchor } from './types';

export function buildGpuCardScene(): BuiltScene {
  const group = new THREE.Group();
  const geoms: THREE.BufferGeometry[] = [];
  const mats: THREE.Material[] = [];
  const texs: THREE.Texture[] = [];
  const selectable: THREE.Object3D[] = [];

  const trackG = <T extends THREE.BufferGeometry>(g: T): T => (geoms.push(g), g);
  const trackM = <T extends THREE.Material>(m: T): T => (mats.push(m), m);
  const trackT = <T extends THREE.Texture>(t: T): T => (texs.push(t), t);

  const pcbTex = trackT(createPcbTexture());
  const dieTex = trackT(createDieFloorplanTexture());
  const titaniumTex = trackT(createBrushedMetalTexture('#1f262e', 'rgba(200,220,240,0.06)'));
  const copperTex = trackT(createBrushedMetalTexture('#b8683a', 'rgba(255,215,180,0.12)'));

  // Layer groups for independent explosion animations
  const backplateLayer = new THREE.Group();
  const pcbLayer = new THREE.Group();
  const memoryLayer = new THREE.Group();
  const dieLayer = new THREE.Group();
  const coolerLayer = new THREE.Group();
  group.add(backplateLayer, pcbLayer, memoryLayer, dieLayer, coolerLayer);

  const makeMat = (opts: THREE.MeshStandardMaterialParameters) =>
    trackM(new THREE.MeshStandardMaterial(opts));

  const shroudMat = makeMat({ map: titaniumTex, color: 0x3b4550, metalness: 0.78, roughness: 0.34 });
  const accentFrameMat = makeMat({ color: 0x161b21, metalness: 0.85, roughness: 0.25 });
  const nvidiaLineMat = makeMat({ color: 0xd4a373, emissive: 0x704c2a, emissiveIntensity: 0.75, metalness: 0.3, roughness: 0.3 });
  const fanBladeMat = makeMat({ color: 0x151a20, metalness: 0.4, roughness: 0.35 });
  const copperMat = makeMat({ map: copperTex, color: 0xc87d55, metalness: 0.9, roughness: 0.26 });
  const aluFinMat = makeMat({ color: 0xaab8c6, metalness: 0.85, roughness: 0.32 });
  const timMat = makeMat({ color: 0x5c6d7a, metalness: 0.2, roughness: 0.75, transparent: true, opacity: 0.88 });
  const backplateMat = makeMat({ map: titaniumTex, color: 0x26303b, metalness: 0.78, roughness: 0.38 });
  const pcbMat = makeMat({ map: pcbTex, metalness: 0.12, roughness: 0.52 });
  const copperPlaneMat = makeMat({ color: 0xc9733a, metalness: 0.92, roughness: 0.28 });
  const goldMat = makeMat({ color: 0xe3be4a, metalness: 0.96, roughness: 0.2 });
  const dieMat = makeMat({ map: dieTex, metalness: 0.82, roughness: 0.16, emissive: 0x1a211f, emissiveIntensity: 0.35 });
  const substrateMat = makeMat({ color: 0x1d2623, metalness: 0.15, roughness: 0.45 });
  const chipMat = makeMat({ color: 0x14181e, metalness: 0.35, roughness: 0.45 });
  const chokeMat = makeMat({ color: 0x4b5563, metalness: 0.5, roughness: 0.62 });
  const capMat = makeMat({ color: 0xc9d4df, metalness: 0.85, roughness: 0.24 });
  const solderMat = makeMat({ color: 0xd9dee4, metalness: 0.92, roughness: 0.22 });

  const register = (obj: THREE.Object3D, id: string, explodeGroup?: keyof DynamicSceneState['explode']) => {
    tagComponent(obj, id, explodeGroup);
    selectable.push(obj);
  };

  // === 1. BACKPLATE (bottom layer) ===
  const backplateGroup = new THREE.Group();
  const bpLeft = new THREE.Mesh(trackG(new THREE.BoxGeometry(5.6, 0.1, 3.0)), backplateMat);
  bpLeft.position.set(-1.3, -0.82, 0);
  const bpTopBar = new THREE.Mesh(trackG(new THREE.BoxGeometry(2.6, 0.1, 0.55)), backplateMat);
  bpTopBar.position.set(2.8, -0.82, -1.225);
  const bpBotBar = new THREE.Mesh(trackG(new THREE.BoxGeometry(2.6, 0.1, 0.55)), backplateMat);
  bpBotBar.position.set(2.8, -0.82, 1.225);
  const bpEndBar = new THREE.Mesh(trackG(new THREE.BoxGeometry(0.45, 0.1, 1.9)), backplateMat);
  bpEndBar.position.set(3.875, -0.82, 0);
  backplateGroup.add(bpLeft, bpTopBar, bpBotBar, bpEndBar);
  register(backplateGroup, 'backplate', 'backplate');
  backplateLayer.add(backplateGroup);

  // === 2. PCB + INTERNAL COPPER LAYERS + TRACES + CONNECTORS + VRM ===
  const pcbMesh = new THREE.Mesh(trackG(new THREE.BoxGeometry(6.8, 0.12, 2.75)), pcbMat);
  pcbMesh.position.set(-0.7, -0.25, 0);
  register(pcbMesh, 'pcb-board', 'pcb');
  pcbLayer.add(pcbMesh);

  // Internal PCB Copper Planes (visible inside cutaway or exploded gap)
  const copperLayersGroup = new THREE.Group();
  const cuPlane1 = new THREE.Mesh(trackG(new THREE.BoxGeometry(6.65, 0.024, 2.62)), copperPlaneMat);
  cuPlane1.position.set(-0.7, -0.22, 0);
  const cuPlane2 = new THREE.Mesh(trackG(new THREE.BoxGeometry(6.65, 0.024, 2.62)), copperPlaneMat);
  cuPlane2.position.set(-0.7, -0.28, 0);
  copperLayersGroup.add(cuPlane1, cuPlane2);
  register(copperLayersGroup, 'pcb-copper-layers', 'pcb');
  pcbLayer.add(copperLayersGroup);

  // Raised Length-Matched PCB Copper Traces
  const tracesGroup = new THREE.Group();
  const traceGeo = trackG(new THREE.BoxGeometry(0.55, 0.014, 0.032));
  for (let i = 0; i < 12; i++) {
    const t = new THREE.Mesh(traceGeo, goldMat);
    const angle = (i / 12) * Math.PI * 2;
    t.position.set(-0.65 + Math.cos(angle) * 0.92, -0.18, Math.sin(angle) * 0.85);
    t.rotation.y = -angle;
    tracesGroup.add(t);
  }
  register(tracesGroup, 'pcb-traces', 'pcb');
  pcbLayer.add(tracesGroup);

  // PCIe Gen 4 x16 Gold Fingers Connector
  const pcieGroup = new THREE.Group();
  const pcieBase = new THREE.Mesh(trackG(new THREE.BoxGeometry(2.55, 0.09, 0.34)), substrateMat);
  pcieBase.position.set(-2.15, -0.25, 1.54);
  pcieGroup.add(pcieBase);
  const fingerGeo = trackG(new THREE.BoxGeometry(0.055, 0.1, 0.28));
  const fingers = new THREE.InstancedMesh(fingerGeo, goldMat, 26);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < 26; i++) {
    dummy.position.set(-3.3 + i * 0.092, -0.25, 1.56);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    fingers.setMatrixAt(i, dummy.matrix);
  }
  pcieGroup.add(fingers);
  register(pcieGroup, 'pcie-connector', 'pcb');
  pcbLayer.add(pcieGroup);

  // 16-Pin 12VHPWR Power Connector
  const pwrGroup = new THREE.Group();
  const pwrHousing = new THREE.Mesh(trackG(new THREE.BoxGeometry(0.76, 0.32, 0.36)), accentFrameMat);
  pwrHousing.position.set(-0.05, -0.08, -1.42);
  pwrGroup.add(pwrHousing);
  const pinGeo = trackG(new THREE.CylinderGeometry(0.025, 0.025, 0.22, 8));
  const pins = new THREE.InstancedMesh(pinGeo, goldMat, 12);
  for (let i = 0; i < 12; i++) {
    const col = i % 6;
    const row = Math.floor(i / 6);
    dummy.position.set(-0.29 + col * 0.095, -0.03, -1.46 + row * 0.09);
    dummy.rotation.set(Math.PI / 2, 0, 0);
    dummy.updateMatrix();
    pins.setMatrixAt(i, dummy.matrix);
  }
  pwrGroup.add(pins);
  register(pwrGroup, 'power-connector', 'pcb');
  pcbLayer.add(pwrGroup);

  // VRM Strip Bus Bar
  const vrmRail = new THREE.Mesh(trackG(new THREE.BoxGeometry(0.32, 0.05, 2.25)), nvidiaLineMat);
  vrmRail.position.set(-2.95, -0.17, 0);
  register(vrmRail, 'vrm-circuit', 'pcb');
  pcbLayer.add(vrmRail);

  // 16 DrMOS / MOSFET Power Stages (instanced)
  const mosGeo = trackG(new THREE.BoxGeometry(0.18, 0.075, 0.17));
  const mosInst = new THREE.InstancedMesh(mosGeo, chipMat, 16);
  for (let i = 0; i < 16; i++) {
    const side = i < 10 ? 0 : 1;
    const idx = side === 0 ? i : i - 10;
    dummy.position.set(side === 0 ? -2.62 : 1.05, -0.155, -0.98 + idx * (side === 0 ? 0.215 : 0.36));
    dummy.rotation.set(0, 0, 0);
    dummy.updateMatrix();
    mosInst.setMatrixAt(i, dummy.matrix);
  }
  register(mosInst, 'mosfet-stages', 'pcb');
  pcbLayer.add(mosInst);

  // 16 Ferrite Power Inductors / Chokes (instanced)
  const chokeGeo = trackG(new THREE.BoxGeometry(0.28, 0.2, 0.19));
  const chokeInst = new THREE.InstancedMesh(chokeGeo, chokeMat, 16);
  for (let i = 0; i < 16; i++) {
    const side = i < 10 ? 0 : 1;
    const idx = side === 0 ? i : i - 10;
    dummy.position.set(side === 0 ? -2.3 : 1.38, -0.09, -0.98 + idx * (side === 0 ? 0.215 : 0.36));
    dummy.rotation.set(0, 0, 0);
    dummy.updateMatrix();
    chokeInst.setMatrixAt(i, dummy.matrix);
  }
  register(chokeInst, 'inductors', 'pcb');
  pcbLayer.add(chokeInst);

  // Bulk Polymer Capacitors + MLCC Decoupling Array (instanced)
  const capGeo = trackG(new THREE.CylinderGeometry(0.085, 0.085, 0.22, 12));
  const capInst = new THREE.InstancedMesh(capGeo, capMat, 16);
  for (let i = 0; i < 16; i++) {
    const side = i < 10 ? 0 : 1;
    const idx = side === 0 ? i : i - 10;
    dummy.position.set(side === 0 ? -1.96 : 1.72, -0.08, -0.98 + idx * (side === 0 ? 0.215 : 0.36));
    dummy.rotation.set(0, 0, 0);
    dummy.updateMatrix();
    capInst.setMatrixAt(i, dummy.matrix);
  }
  register(capInst, 'capacitors', 'pcb');
  pcbLayer.add(capInst);

  // === 3. GDDR6X VRAM RING (12 Chips — memory explode layer) ===
  const vramGroup = new THREE.Group();
  const vramGeo = trackG(new THREE.BoxGeometry(0.38, 0.09, 0.44));
  const vramCoords: [number, number][] = [
    [-1.4, -0.78], [-1.4, -0.26], [-1.4, 0.26], [-1.4, 0.78],
    [0.12, -0.78], [0.12, -0.26], [0.12, 0.26], [0.12, 0.78],
    [-0.92, -0.98], [-0.36, -0.98],
    [-0.92, 0.98], [-0.36, 0.98],
  ];
  const vramInst = new THREE.InstancedMesh(vramGeo, chipMat, 12);
  vramCoords.forEach(([vx, vz], idx) => {
    dummy.position.set(vx, -0.135, vz);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    vramInst.setMatrixAt(idx, dummy.matrix);
  });
  vramGroup.add(vramInst);
  register(vramGroup, 'vram-chips', 'memory');
  memoryLayer.add(vramGroup);

  // === 4. SILICON DIE PACKAGE + BGA SOLDER BALLS (die explode layer) ===
  const dieGroup = new THREE.Group();
  const pkgSubstrate = new THREE.Mesh(trackG(new THREE.BoxGeometry(1.18, 0.08, 1.18)), substrateMat);
  pkgSubstrate.position.set(-0.64, -0.1, 0);
  const siliconChip = new THREE.Mesh(trackG(new THREE.BoxGeometry(0.76, 0.075, 0.76)), dieMat);
  siliconChip.position.set(-0.64, -0.02, 0);
  dieGroup.add(pkgSubstrate, siliconChip);
  register(dieGroup, 'silicon-die', 'die');
  dieLayer.add(dieGroup);

  // 196 Instanced BGA Solder Spheres under the AD102 package
  const ballGeo = trackG(new THREE.SphereGeometry(0.022, 8, 6));
  const solderInst = new THREE.InstancedMesh(ballGeo, solderMat, 14 * 14);
  let bi = 0;
  for (let gx = 0; gx < 14; gx++) {
    for (let gz = 0; gz < 14; gz++) {
      dummy.position.set(-1.14 + gx * 0.077, -0.16, -0.5 + gz * 0.077);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      solderInst.setMatrixAt(bi++, dummy.matrix);
    }
  }
  register(solderInst, 'solder-joints', 'die');
  dieLayer.add(solderInst);

  // === 5. COOLER ASSEMBLY (TIM -> Vapor Chamber -> Heat Pipes -> Fin Stack -> Shroud -> Fans -> Motors) ===
  // TIM Layer (grease + thermal pad strips)
  const timGroup = new THREE.Group();
  const dieTim = new THREE.Mesh(trackG(new THREE.BoxGeometry(0.74, 0.035, 0.74)), timMat);
  dieTim.position.set(-0.64, 0.055, 0);
  const vramTimLeft = new THREE.Mesh(trackG(new THREE.BoxGeometry(0.36, 0.05, 2.02)), timMat);
  vramTimLeft.position.set(-1.4, -0.05, 0);
  const vramTimRight = new THREE.Mesh(trackG(new THREE.BoxGeometry(0.36, 0.05, 2.02)), timMat);
  vramTimRight.position.set(0.12, -0.05, 0);
  timGroup.add(dieTim, vramTimLeft, vramTimRight);
  register(timGroup, 'tim-layer', 'cooler');
  coolerLayer.add(timGroup);

  // Copper Vapor Chamber
  const vcMesh = new THREE.Mesh(trackG(new THREE.BoxGeometry(2.55, 0.14, 2.55)), copperMat);
  vcMesh.position.set(-0.64, 0.16, 0);
  register(vcMesh, 'vapor-chamber', 'cooler');
  coolerLayer.add(vcMesh);

  // 6 Sintered Copper Heat Pipes
  const pipesGroup = new THREE.Group();
  for (let i = 0; i < 6; i++) {
    const pz = -0.95 + i * 0.38;
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-3.3, 0.34, pz * 0.88),
      new THREE.Vector3(-1.4, 0.23, pz),
      new THREE.Vector3(0.4, 0.23, pz),
      new THREE.Vector3(2.2, 0.38, pz * 0.92),
      new THREE.Vector3(3.6, 0.42, pz * 0.82),
    ]);
    const tube = new THREE.Mesh(trackG(new THREE.TubeGeometry(curve, 24, 0.068, 8, false)), copperMat);
    pipesGroup.add(tube);
  }
  register(pipesGroup, 'heat-pipes', 'cooler');
  coolerLayer.add(pipesGroup);

  // 52 Instanced Aluminum Heatsink Fins
  const finGeo = trackG(new THREE.BoxGeometry(0.032, 0.72, 2.74));
  const finInst = new THREE.InstancedMesh(finGeo, aluFinMat, 52);
  for (let i = 0; i < 52; i++) {
    dummy.position.set(-3.7 + i * 0.146, 0.56, 0);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    finInst.setMatrixAt(i, dummy.matrix);
  }
  register(finInst, 'heatsink', 'cooler');
  coolerLayer.add(finInst);

  // Die-Cast Shroud Frame + Signature Emerald Edge Hairline
  const shroudGroup = new THREE.Group();
  const topWall = new THREE.Mesh(trackG(new THREE.BoxGeometry(8.25, 0.96, 0.16)), shroudMat);
  topWall.position.set(0, 0.54, -1.48);
  const botWall = new THREE.Mesh(trackG(new THREE.BoxGeometry(8.25, 0.96, 0.16)), shroudMat);
  botWall.position.set(0, 0.54, 1.48);
  const ioBracket = new THREE.Mesh(trackG(new THREE.BoxGeometry(0.18, 1.68, 3.12)), accentFrameMat);
  ioBracket.position.set(-4.1, 0.14, 0);
  const endCap = new THREE.Mesh(trackG(new THREE.BoxGeometry(0.24, 0.96, 3.12)), shroudMat);
  endCap.position.set(4.06, 0.54, 0);
  const topPlateCenter = new THREE.Mesh(trackG(new THREE.BoxGeometry(2.6, 0.08, 2.86)), accentFrameMat);
  topPlateCenter.position.set(-0.02, 0.99, 0);
  const edgeStripe = new THREE.Mesh(trackG(new THREE.BoxGeometry(5.6, 0.045, 0.03)), nvidiaLineMat);
  edgeStripe.position.set(0, 0.99, -1.56);
  const edgeStripeBack = edgeStripe.clone();
  edgeStripeBack.position.set(0, 0.99, 1.56);
  shroudGroup.add(topWall, botWall, ioBracket, endCap, topPlateCenter, edgeStripe, edgeStripeBack);
  register(shroudGroup, 'cooler-shroud', 'cooler');
  coolerLayer.add(shroudGroup);

  // Dual Axial Cooling Fans + Motors
  const fanRotors: THREE.Group[] = [];
  const fanPositions = [-2.05, 2.25];
  const fansAllGroup = new THREE.Group();
  const motorsAllGroup = new THREE.Group();

  const bladeGeo = trackG(new THREE.BoxGeometry(0.95, 0.045, 0.24));
  const ringGeo = trackG(new THREE.TorusGeometry(1.16, 0.06, 10, 36));
  const motorGeo = trackG(new THREE.CylinderGeometry(0.32, 0.34, 0.18, 20));
  const coilGeo = trackG(new THREE.CylinderGeometry(0.2, 0.2, 0.2, 16));

  fanPositions.forEach((fx) => {
    const outerRing = new THREE.Mesh(ringGeo, accentFrameMat);
    outerRing.position.set(fx, 1.0, 0);
    outerRing.rotation.x = Math.PI / 2;
    fansAllGroup.add(outerRing);

    const rotor = new THREE.Group();
    rotor.position.set(fx, 0.96, 0);
    for (let b = 0; b < 9; b++) {
      const theta = (b / 9) * Math.PI * 2;
      const bladePivot = new THREE.Group();
      bladePivot.rotation.y = theta;
      const blade = new THREE.Mesh(bladeGeo, fanBladeMat);
      blade.position.set(0.62, 0, 0);
      blade.rotation.x = 0.44;
      bladePivot.add(blade);
      rotor.add(bladePivot);
    }
    fanRotors.push(rotor);
    fansAllGroup.add(rotor);

    const motorHub = new THREE.Mesh(motorGeo, shroudMat);
    motorHub.position.set(fx, 0.96, 0);
    const statorCore = new THREE.Mesh(coilGeo, copperMat);
    statorCore.position.set(fx, 0.92, 0);
    motorsAllGroup.add(motorHub, statorCore);
  });

  register(fansAllGroup, 'cooling-fans', 'cooler');
  register(motorsAllGroup, 'fan-motors', 'cooler');
  coolerLayer.add(fansAllGroup, motorsAllGroup);

  const labelAnchors: LabelAnchor[] = [
    { id: 'lbl-shroud', componentId: 'cooler-shroud', text: 'Cooler Shroud', position: new THREE.Vector3(2.95, 1.18, -1.5), explodeGroup: 'cooler' },
    { id: 'lbl-fans', componentId: 'cooling-fans', text: 'Axial Fans', position: new THREE.Vector3(2.65, 0.92, 1.38), explodeGroup: 'cooler' },
    { id: 'lbl-vc', componentId: 'vapor-chamber', text: 'Vapor Chamber', position: new THREE.Vector3(-2.1, -0.02, -1.55), explodeGroup: 'cooler' },
    { id: 'lbl-die', componentId: 'silicon-die', text: 'AD102 Die (Enter)', position: new THREE.Vector3(-0.64, 0.25, 0), explodeGroup: 'die' },
    { id: 'lbl-vram', componentId: 'vram-chips', text: 'GDDR6X (×12)', position: new THREE.Vector3(0.75, 0.14, 1.15), explodeGroup: 'memory' },
    { id: 'lbl-vrm', componentId: 'vrm-circuit', text: 'VRM Phases', position: new THREE.Vector3(-3.3, 0.16, 0.2), explodeGroup: 'pcb' },
    { id: 'lbl-pcie', componentId: 'pcie-connector', text: 'PCIe Gen 4 ×16', position: new THREE.Vector3(-2.15, -0.3, 1.95), explodeGroup: 'pcb' },
    { id: 'lbl-pwr', componentId: 'power-connector', text: '12VHPWR', position: new THREE.Vector3(-0.05, 0.22, -1.85), explodeGroup: 'pcb' },
    { id: 'lbl-bp', componentId: 'backplate', text: 'Backplate', position: new THREE.Vector3(3.15, -0.95, 1.1), explodeGroup: 'backplate' },
  ];

  // Store original opacity/emissive for clean state updates
  const origMaterials = new Map<THREE.Material, { opacity: number; transparent: boolean }>();
  mats.forEach((m) => origMaterials.set(m, { opacity: m.opacity, transparent: m.transparent }));

  const applyState = (state: DynamicSceneState) => {
    coolerLayer.position.y = state.explode.cooler * 2.15;
    dieLayer.position.y = state.explode.die * 1.05;
    memoryLayer.position.y = state.explode.memory * 0.65;
    pcbLayer.position.y = -state.explode.pcb * 0.45;
    backplateLayer.position.y = -state.explode.backplate * 1.55;

    // Cutaway lifts & reveals PCB/die automatically when active without overriding sliders harshly
    if (state.cutaway && state.explode.cooler < 0.15) {
      coolerLayer.position.y = 2.05;
    }

    selectable.forEach((obj) => {
      const id = obj.userData.componentId as string;
      const hidden =
        state.hiddenIds.has(id) ||
        (state.isolated && state.selectedId !== 'gpu-card' && id !== state.selectedId);
      obj.visible = !hidden;

      obj.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mesh = child as THREE.Mesh;
          const mat = mesh.material as THREE.MeshStandardMaterial;
          if (!mat) return;
          if (state.xray) {
            mat.transparent = true;
            mat.opacity = id === state.selectedId ? 0.96 : 0.22;
            mat.depthWrite = id === state.selectedId;
          } else {
            const orig = origMaterials.get(mat);
            mat.transparent = orig ? orig.transparent : false;
            mat.opacity = orig ? orig.opacity : 1;
            mat.depthWrite = !mat.transparent;
          }
          if ('emissiveIntensity' in mat && id !== 'silicon-die') {
            if (id === state.selectedId) {
              mat.emissive.setHex(0xd4a373);
              mat.emissiveIntensity = 0.28;
            } else if (mat !== nvidiaLineMat) {
              mat.emissive.setHex(0x000000);
              mat.emissiveIntensity = 0;
            }
          }
        }
      });
    });
  };

  const animate = (dt: number) => {
    fanRotors[0].rotation.y += dt * 4.2;
    fanRotors[1].rotation.y -= dt * 4.2;
  };

  return {
    group,
    defaultCameraPos: new THREE.Vector3(8.2, 5.6, 9.6),
    defaultTarget: new THREE.Vector3(-0.1, 0.2, 0),
    minDistance: 2.6,
    maxDistance: 20,
    labelAnchors,
    selectableMeshes: selectable,
    applyState,
    animate,
    dispose: registerDisposables(geoms, mats, texs),
  };
}
