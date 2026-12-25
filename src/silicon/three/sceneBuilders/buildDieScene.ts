import * as THREE from 'three';
import { createDieFloorplanTexture } from '../textures';
import { registerDisposables, tagComponent, type BuiltScene, type DynamicSceneState, type LabelAnchor } from './types';

export function buildDieScene(): BuiltScene {
  const group = new THREE.Group();
  const geoms: THREE.BufferGeometry[] = [];
  const mats: THREE.Material[] = [];
  const texs: THREE.Texture[] = [];
  const selectable: THREE.Object3D[] = [];

  const trackG = <T extends THREE.BufferGeometry>(g: T): T => (geoms.push(g), g);
  const trackM = <T extends THREE.Material>(m: T): T => (mats.push(m), m);
  const trackT = <T extends THREE.Texture>(t: T): T => (texs.push(t), t);

  const register = (obj: THREE.Object3D, id: string) => {
    tagComponent(obj, id);
    selectable.push(obj);
  };

  // Package substrate frame + die base
  const pkgBase = new THREE.Mesh(
    trackG(new THREE.BoxGeometry(9.6, 0.24, 9.2)),
    trackM(new THREE.MeshStandardMaterial({ color: 0x0b2a1d, metalness: 0.2, roughness: 0.5 })),
  );
  pkgBase.position.y = -0.22;
  group.add(pkgBase);

  const dieBaseTex = trackT(createDieFloorplanTexture());
  const dieSlab = new THREE.Mesh(
    trackG(new THREE.BoxGeometry(7.2, 0.16, 6.8)),
    trackM(new THREE.MeshStandardMaterial({ map: dieBaseTex, metalness: 0.6, roughness: 0.25 })),
  );
  dieSlab.position.y = -0.02;
  register(dieSlab, 'gpu-die');
  group.add(dieSlab);

  // 12 Selectable GPC Tiles (6 North, 6 South)
  const gpcGeo = trackG(new THREE.BoxGeometry(0.95, 0.34, 2.0));
  const gpcBaseMat = trackM(new THREE.MeshStandardMaterial({ color: 0x292622, metalness: 0.55, roughness: 0.28, emissive: 0x403324, emissiveIntensity: 0.32 }));
  const gpcAltMat = trackM(new THREE.MeshStandardMaterial({ color: 0x202726, metalness: 0.55, roughness: 0.28, emissive: 0x2d3330, emissiveIntensity: 0.25 }));

  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 6; col++) {
      const gpc = new THREE.Mesh(gpcGeo, (row + col) % 2 === 0 ? gpcBaseMat.clone() : gpcAltMat.clone());
      mats.push(gpc.material as THREE.Material);
      gpc.position.set(-2.68 + col * 1.07, 0.23, row === 0 ? -1.78 : 1.78);
      // Small Raster ridge on each GPC
      const ridge = new THREE.Mesh(
        trackG(new THREE.BoxGeometry(0.75, 0.08, 0.28)),
        trackM(new THREE.MeshStandardMaterial({ color: 0xd4a373, emissive: 0x704c2a, emissiveIntensity: 0.65, metalness: 0.4, roughness: 0.3 })),
      );
      ridge.position.set(0, 0.2, row === 0 ? 0.72 : -0.72);
      gpc.add(ridge);
      register(gpc, 'gpc-0');
      group.add(gpc);
    }
  }

  // Central 96 MB Unified L2 Cache & Crossbar Fabric
  const l2Mesh = new THREE.Mesh(
    trackG(new THREE.BoxGeometry(6.35, 0.26, 0.88)),
    trackM(new THREE.MeshStandardMaterial({ color: 0x27353d, emissive: 0x2b3e47, emissiveIntensity: 0.45, metalness: 0.65, roughness: 0.22 })),
  );
  l2Mesh.position.set(0, 0.19, 0);
  register(l2Mesh, 'l2-cache');
  group.add(l2Mesh);

  // Animated Data Pulses across L2 Crossbar
  const pulseGeo = trackG(new THREE.BoxGeometry(0.32, 0.08, 0.14));
  const pulseMat = trackM(new THREE.MeshBasicMaterial({ color: 0x7da894 }));
  const pulses: THREE.Mesh[] = [];
  for (let i = 0; i < 6; i++) {
    const p = new THREE.Mesh(pulseGeo, pulseMat);
    p.position.set(-2.6 + i * 1.05, 0.35, (i % 2 === 0 ? -0.18 : 0.18));
    group.add(p);
    pulses.push(p);
  }

  // ROP Partitions flanked adjacent to L2 cache
  const ropGeo = trackG(new THREE.BoxGeometry(0.5, 0.28, 0.62));
  const ropMat = trackM(new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.75, roughness: 0.25 }));
  const ropGroup = new THREE.Group();
  [-3.28, 3.28].forEach((rx) => {
    const m = new THREE.Mesh(ropGeo, ropMat);
    m.position.set(rx, 0.2, 0);
    ropGroup.add(m);
  });
  register(ropGroup, 'rop-partitions');
  group.add(ropGroup);

  // 12 Memory Controllers + PHYs along left/right package rim
  const mcGroup = new THREE.Group();
  const phyGroup = new THREE.Group();
  const mcGeo = trackG(new THREE.BoxGeometry(0.38, 0.22, 0.62));
  const phyGeo = trackG(new THREE.BoxGeometry(0.24, 0.18, 0.56));
  const mcMat = trackM(new THREE.MeshStandardMaterial({ color: 0xc87d55, metalness: 0.7, roughness: 0.3 }));
  const phyMat = trackM(new THREE.MeshStandardMaterial({ color: 0xe3be4a, metalness: 0.85, roughness: 0.22 }));

  for (let side = 0; side < 2; side++) {
    const sx = side === 0 ? -3.86 : 3.86;
    const px = side === 0 ? -4.22 : 4.22;
    for (let i = 0; i < 6; i++) {
      const z = -2.35 + i * 0.94;
      const mc = new THREE.Mesh(mcGeo, mcMat);
      mc.position.set(sx, 0.16, z);
      mcGroup.add(mc);
      const phy = new THREE.Mesh(phyGeo, phyMat);
      phy.position.set(px, 0.12, z);
      phyGroup.add(phy);
    }
  }
  register(mcGroup, 'mem-controllers');
  register(phyGroup, 'memory-phy');
  group.add(mcGroup, phyGroup);

  // South I/O Strip: GigaThread, PCIe Gen 4, Display, NVENC, NVDEC, NVLink Note
  const addStripBlock = (x: number, w: number, color: number, id: string, z = 3.12) => {
    const mesh = new THREE.Mesh(
      trackG(new THREE.BoxGeometry(w, 0.22, 0.48)),
      trackM(new THREE.MeshStandardMaterial({ color, metalness: 0.58, roughness: 0.3 })),
    );
    mesh.position.set(x, 0.16, z);
    register(mesh, id);
    group.add(mesh);
  };

  addStripBlock(-2.55, 1.45, 0x7da894, 'pcie-interface');
  addStripBlock(-1.05, 1.25, 0xd4a373, 'global-scheduler');
  addStripBlock(0.32, 1.15, 0x7ea3be, 'display-engine');
  addStripBlock(1.48, 0.88, 0x9c8376, 'nvenc');
  addStripBlock(2.48, 0.88, 0xa8706b, 'nvdec');

  // NVLink Absence Educational Block (dashed translucent wireframe indicator on north rim)
  const nvlinkWire = new THREE.Mesh(
    trackG(new THREE.BoxGeometry(1.75, 0.18, 0.42)),
    trackM(new THREE.MeshStandardMaterial({ color: 0xc7756f, transparent: true, opacity: 0.28, wireframe: true })),
  );
  nvlinkWire.position.set(0, 0.16, -3.14);
  register(nvlinkWire, 'nvlink');
  group.add(nvlinkWire);

  const labelAnchors: LabelAnchor[] = [
    { id: 'd-gpc', componentId: 'gpc-0', text: 'GPC Cluster (×12) — Click to Enter', position: new THREE.Vector3(-1.6, 0.72, -1.78) },
    { id: 'd-l2', componentId: 'l2-cache', text: '96 MB L2 Cache Crossbar', position: new THREE.Vector3(0, 0.56, 0) },
    { id: 'd-mc', componentId: 'mem-controllers', text: '12 × 32-bit MC', position: new THREE.Vector3(3.35, 0.52, -1.4) },
    { id: 'd-phy', componentId: 'memory-phy', text: 'PAM4 PHY', position: new THREE.Vector3(-3.8, 0.52, 0.45) },
    { id: 'd-rop', componentId: 'rop-partitions', text: 'ROPs', position: new THREE.Vector3(3.15, 0.62, 0) },
    { id: 'd-pcie', componentId: 'pcie-interface', text: 'PCIe Gen 4 ×16', position: new THREE.Vector3(-2.55, 0.45, 3.35) },
    { id: 'd-sched', componentId: 'global-scheduler', text: 'GigaThread Engine', position: new THREE.Vector3(-1.05, 0.45, 3.35) },
    { id: 'd-disp', componentId: 'display-engine', text: 'Display Engine', position: new THREE.Vector3(0.32, 0.45, 3.35) },
    { id: 'd-enc', componentId: 'nvenc', text: 'NVENC', position: new THREE.Vector3(1.48, 0.45, 3.35) },
    { id: 'd-dec', componentId: 'nvdec', text: 'NVDEC', position: new THREE.Vector3(2.48, 0.45, 3.35) },
    { id: 'd-nvl', componentId: 'nvlink', text: 'NVLink (Absent on AD102)', position: new THREE.Vector3(0, 0.48, -3.28) },
  ];

  const applyState = (state: DynamicSceneState) => {
    selectable.forEach((obj) => {
      const id = obj.userData.componentId as string;
      obj.visible = !state.hiddenIds.has(id) && (!state.isolated || id === state.selectedId || id === 'gpu-die');
      obj.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mat = (child as THREE.Mesh).material as THREE.MeshStandardMaterial;
          if (mat && 'emissiveIntensity' in mat) {
            mat.emissiveIntensity = id === state.selectedId ? 0.72 : 0.28;
          }
        }
      });
    });
  };

  const animate = (_dt: number, elapsed: number) => {
    pulses.forEach((p, idx) => {
      const dir = idx % 2 === 0 ? 1 : -1;
      const pos = (((elapsed * 1.45 + idx * 0.48) % 1) - 0.5) * 5.8 * dir;
      p.position.x = pos;
    });
  };

  return {
    group,
    defaultCameraPos: new THREE.Vector3(0, 9.8, 9.2),
    defaultTarget: new THREE.Vector3(0, 0.1, 0),
    minDistance: 2.8,
    maxDistance: 19,
    labelAnchors,
    selectableMeshes: selectable,
    applyState,
    animate,
    dispose: registerDisposables(geoms, mats, texs),
  };
}
