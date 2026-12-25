import * as THREE from 'three';
import { registerDisposables, tagComponent, type BuiltScene, type DynamicSceneState, type LabelAnchor } from './types';

export function buildGpcScene(): BuiltScene {
  const group = new THREE.Group();
  const geoms: THREE.BufferGeometry[] = [];
  const mats: THREE.Material[] = [];
  const selectable: THREE.Object3D[] = [];
  const trackG = <T extends THREE.BufferGeometry>(g: T): T => (geoms.push(g), g);
  const trackM = <T extends THREE.Material>(m: T): T => (mats.push(m), m);
  const register = (obj: THREE.Object3D, id: string) => {
    tagComponent(obj, id);
    selectable.push(obj);
  };

  const base = new THREE.Mesh(
    trackG(new THREE.BoxGeometry(8.2, 0.2, 5.4)),
    trackM(new THREE.MeshStandardMaterial({ color: 0x121418, metalness: 0.35, roughness: 0.45 })),
  );
  base.position.y = -0.1;
  group.add(base);

  // 1 Raster Engine (North bar)
  const raster = new THREE.Mesh(
    trackG(new THREE.BoxGeometry(7.2, 0.46, 0.95)),
    trackM(new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.72, roughness: 0.26 })),
  );
  raster.position.set(0, 0.24, -1.85);
  register(raster, 'raster-engine');
  group.add(raster);

  // 6 Texture Processing Clusters (TPCs)
  const tpcGeo = trackG(new THREE.BoxGeometry(2.1, 0.42, 1.55));
  for (let i = 0; i < 6; i++) {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const tpc = new THREE.Mesh(
      tpcGeo,
      trackM(new THREE.MeshStandardMaterial({ color: 0x252e2a, emissive: 0x332b22, emissiveIntensity: 0.32, metalness: 0.55, roughness: 0.28 })),
    );
    tpc.position.set(-2.45 + col * 2.45, 0.22, 0.05 + row * 1.75);
    // Two visual SM caps inside each TPC
    const smCap = new THREE.Mesh(
      trackG(new THREE.BoxGeometry(0.84, 0.14, 1.15)),
      trackM(new THREE.MeshStandardMaterial({ color: 0xd4a373, emissive: 0x5f4226, emissiveIntensity: 0.5 })),
    );
    smCap.position.set(-0.48, 0.26, 0);
    const smCap2 = smCap.clone();
    smCap2.position.set(0.48, 0.26, 0);
    tpc.add(smCap, smCap2);
    register(tpc, 'tpc-0');
    group.add(tpc);
  }

  const labelAnchors: LabelAnchor[] = [
    { id: 'g-ras', componentId: 'raster-engine', text: 'Raster Engine (1 / GPC)', position: new THREE.Vector3(0, 0.72, -1.85) },
    { id: 'g-tpc', componentId: 'tpc-0', text: 'TPC Cluster (×6) — Enter', position: new THREE.Vector3(-2.45, 0.78, 0.05) },
  ];

  const applyState = (state: DynamicSceneState) => {
    selectable.forEach((o) => {
      const id = o.userData.componentId as string;
      o.traverse((c) => {
        if ((c as THREE.Mesh).isMesh) {
          const m = (c as THREE.Mesh).material as THREE.MeshStandardMaterial;
          if (m && 'emissiveIntensity' in m) {
            m.emissiveIntensity = id === state.selectedId ? 0.75 : 0.28;
          }
        }
      });
    });
  };

  return {
    group,
    defaultCameraPos: new THREE.Vector3(0, 6.2, 6.4),
    defaultTarget: new THREE.Vector3(0, 0.1, 0.1),
    minDistance: 2.5,
    maxDistance: 15,
    labelAnchors,
    selectableMeshes: selectable,
    applyState,
    animate: () => {},
    dispose: registerDisposables(geoms, mats),
  };
}

export function buildTpcScene(): BuiltScene {
  const group = new THREE.Group();
  const geoms: THREE.BufferGeometry[] = [];
  const mats: THREE.Material[] = [];
  const selectable: THREE.Object3D[] = [];
  const trackG = <T extends THREE.BufferGeometry>(g: T): T => (geoms.push(g), g);
  const trackM = <T extends THREE.Material>(m: T): T => (mats.push(m), m);
  const register = (obj: THREE.Object3D, id: string) => {
    tagComponent(obj, id);
    selectable.push(obj);
  };

  const base = new THREE.Mesh(
    trackG(new THREE.BoxGeometry(7.6, 0.22, 4.8)),
    trackM(new THREE.MeshStandardMaterial({ color: 0x121418, metalness: 0.35, roughness: 0.45 })),
  );
  base.position.y = -0.11;
  group.add(base);

  const poly = new THREE.Mesh(
    trackG(new THREE.BoxGeometry(6.8, 0.45, 0.85)),
    trackM(new THREE.MeshStandardMaterial({ color: 0x7da894, emissive: 0x263842, emissiveIntensity: 0.42, metalness: 0.65, roughness: 0.28 })),
  );
  poly.position.set(0, 0.24, -1.6);
  register(poly, 'polymorph-engine');
  group.add(poly);

  [-1.82, 1.82].forEach((sx) => {
    const sm = new THREE.Mesh(
      trackG(new THREE.BoxGeometry(3.2, 0.56, 2.75)),
      trackM(new THREE.MeshStandardMaterial({ color: 0x252e2a, emissive: 0x403324, emissiveIntensity: 0.38, metalness: 0.6, roughness: 0.26 })),
    );
    sm.position.set(sx, 0.28, 0.45);
    // Visual hint of 4 SM sub-partitions on top
    for (let p = 0; p < 4; p++) {
      const sub = new THREE.Mesh(
        trackG(new THREE.BoxGeometry(1.32, 0.12, 1.05)),
        trackM(new THREE.MeshStandardMaterial({ color: 0xd4a373, metalness: 0.4, roughness: 0.3 })),
      );
      sub.position.set(p % 2 === 0 ? -0.74 : 0.74, 0.32, p < 2 ? -0.6 : 0.6);
      sm.add(sub);
    }
    register(sm, 'sm-0');
    group.add(sm);
  });

  const labelAnchors: LabelAnchor[] = [
    { id: 't-poly', componentId: 'polymorph-engine', text: 'PolyMorph Engine (TPC)', position: new THREE.Vector3(0, 0.72, -1.6) },
    { id: 't-sm', componentId: 'sm-0', text: 'Streaming Multiprocessor (Click to Enter)', position: new THREE.Vector3(-1.82, 0.9, 0.45) },
  ];

  const applyState = (state: DynamicSceneState) => {
    selectable.forEach((o) => {
      const id = o.userData.componentId as string;
      o.traverse((c) => {
        if ((c as THREE.Mesh).isMesh) {
          const m = (c as THREE.Mesh).material as THREE.MeshStandardMaterial;
          if (m && 'emissiveIntensity' in m) {
            m.emissiveIntensity = id === state.selectedId ? 0.7 : 0.35;
          }
        }
      });
    });
  };

  return {
    group,
    defaultCameraPos: new THREE.Vector3(0, 5.8, 5.8),
    defaultTarget: new THREE.Vector3(0, 0.1, 0),
    minDistance: 2.4,
    maxDistance: 14,
    labelAnchors,
    selectableMeshes: selectable,
    applyState,
    animate: () => {},
    dispose: registerDisposables(geoms, mats),
  };
}

export function buildSmScene(): BuiltScene {
  const group = new THREE.Group();
  const geoms: THREE.BufferGeometry[] = [];
  const mats: THREE.Material[] = [];
  const selectable: THREE.Object3D[] = [];
  const trackG = <T extends THREE.BufferGeometry>(g: T): T => (geoms.push(g), g);
  const trackM = <T extends THREE.Material>(m: T): T => (mats.push(m), m);
  const register = (obj: THREE.Object3D, id: string) => {
    tagComponent(obj, id);
    selectable.push(obj);
  };

  const base = new THREE.Mesh(
    trackG(new THREE.BoxGeometry(8.8, 0.22, 6.8)),
    trackM(new THREE.MeshStandardMaterial({ color: 0x121418, metalness: 0.35, roughness: 0.5 })),
  );
  base.position.y = -0.11;
  register(base, 'sm');
  group.add(base);

  // Instanced 128 CUDA Cores (4 sub-partitions × 32 cores!)
  const coreGeo = trackG(new THREE.BoxGeometry(0.19, 0.28, 0.19));
  const fp32Mat = trackM(new THREE.MeshStandardMaterial({ color: 0xd4a373, emissive: 0x5f4226, emissiveIntensity: 0.45, metalness: 0.5, roughness: 0.26 }));
  const dualMat = trackM(new THREE.MeshStandardMaterial({ color: 0x8cb39f, emissive: 0x2c4239, emissiveIntensity: 0.38, metalness: 0.5, roughness: 0.26 }));
  const fp32Inst = new THREE.InstancedMesh(coreGeo, fp32Mat, 64);
  const dualInst = new THREE.InstancedMesh(coreGeo, dualMat, 64);

  const schedGeo = trackG(new THREE.BoxGeometry(1.5, 0.24, 0.42));
  const schedMat = trackM(new THREE.MeshStandardMaterial({ color: 0x7da894, metalness: 0.6, roughness: 0.3 }));
  const dispGeo = trackG(new THREE.BoxGeometry(1.5, 0.22, 0.34));
  const dispMat = trackM(new THREE.MeshStandardMaterial({ color: 0x557b91, metalness: 0.6, roughness: 0.3 }));
  const regGeo = trackG(new THREE.BoxGeometry(1.85, 0.38, 0.58));
  const regMat = trackM(new THREE.MeshStandardMaterial({ color: 0x7a8a9e, metalness: 0.5, roughness: 0.32 }));
  const tcGeo = trackG(new THREE.BoxGeometry(0.95, 0.42, 0.95));
  const tcMat = trackM(new THREE.MeshStandardMaterial({ color: 0xd4af37, emissive: 0x5c4700, emissiveIntensity: 0.4, metalness: 0.82, roughness: 0.2 }));
  const ldstGeo = trackG(new THREE.BoxGeometry(0.24, 0.24, 0.24));
  const ldstMat = trackM(new THREE.MeshStandardMaterial({ color: 0xc87d55, metalness: 0.65, roughness: 0.32 }));
  const sfuGeo = trackG(new THREE.BoxGeometry(0.24, 0.24, 0.24));
  const sfuMat = trackM(new THREE.MeshStandardMaterial({ color: 0xb09a8e, metalness: 0.6, roughness: 0.32 }));

  const schedGroup = new THREE.Group();
  const dispGroup = new THREE.Group();
  const regGroup = new THREE.Group();
  const tcGroup = new THREE.Group();
  const ldstGroup = new THREE.Group();
  const sfuGroup = new THREE.Group();

  const dummy = new THREE.Object3D();
  let c1 = 0;
  let c2 = 0;

  const subOrigins: [number, number][] = [
    [-2.15, -1.65],
    [2.15, -1.65],
    [-2.15, 1.35],
    [2.15, 1.35],
  ];

  subOrigins.forEach(([ox, oz]) => {
    const sched = new THREE.Mesh(schedGeo, schedMat);
    sched.position.set(ox - 0.85, 0.14, oz - 0.98);
    schedGroup.add(sched);

    const disp = new THREE.Mesh(dispGeo, dispMat);
    disp.position.set(ox + 0.85, 0.12, oz - 0.98);
    dispGroup.add(disp);

    const reg = new THREE.Mesh(regGeo, regMat);
    reg.position.set(ox - 0.72, 0.19, oz - 0.36);
    regGroup.add(reg);

    const tc = new THREE.Mesh(tcGeo, tcMat);
    tc.position.set(ox + 1.05, 0.21, oz - 0.1);
    tcGroup.add(tc);

    // 16 dedicated FP32 + 16 concurrent FP32/INT32
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        dummy.position.set(ox - 1.5 + c * 0.25, 0.14, oz + 0.15 + r * 0.25);
        dummy.updateMatrix();
        fp32Inst.setMatrixAt(c1++, dummy.matrix);

        dummy.position.set(ox - 0.4 + c * 0.25, 0.14, oz + 0.15 + r * 0.25);
        dummy.updateMatrix();
        dualInst.setMatrixAt(c2++, dummy.matrix);
      }
    }

    // 4 LD/ST & 4 SFUs per sub-partition
    for (let k = 0; k < 4; k++) {
      const ld = new THREE.Mesh(ldstGeo, ldstMat);
      ld.position.set(ox + 0.65 + k * 0.3, 0.13, oz + 0.65);
      ldstGroup.add(ld);

      const sfu = new THREE.Mesh(sfuGeo, sfuMat);
      sfu.position.set(ox + 0.65 + k * 0.3, 0.13, oz + 0.98);
      sfuGroup.add(sfu);
    }
  });

  register(fp32Inst, 'cuda-cores');
  register(dualInst, 'int32-pipeline');
  register(schedGroup, 'warp-scheduler');
  register(dispGroup, 'dispatch-unit');
  register(regGroup, 'register-file');
  register(tcGroup, 'tensor-cores');
  register(ldstGroup, 'ldst-units');
  register(sfuGroup, 'sfu-units');
  group.add(fp32Inst, dualInst, schedGroup, dispGroup, regGroup, tcGroup, ldstGroup, sfuGroup);

  // Shared SM Bottom Strip: 128 KB L1/Shared, 4 Texture Units, 1 RT Core, 2 FP64 Cores
  const l1 = new THREE.Mesh(
    trackG(new THREE.BoxGeometry(4.4, 0.32, 0.85)),
    trackM(new THREE.MeshStandardMaterial({ color: 0x6e94aa, emissive: 0x23333c, emissiveIntensity: 0.4, metalness: 0.6, roughness: 0.28 })),
  );
  l1.position.set(-1.7, 0.16, 2.86);
  register(l1, 'l1-shared');
  group.add(l1);

  const rt = new THREE.Mesh(
    trackG(new THREE.BoxGeometry(1.65, 0.48, 0.92)),
    trackM(new THREE.MeshStandardMaterial({ color: 0xc7756f, emissive: 0x881337, emissiveIntensity: 0.45, metalness: 0.72, roughness: 0.22 })),
  );
  rt.position.set(1.65, 0.24, 2.86);
  register(rt, 'rt-core');
  group.add(rt);

  const texGroup = new THREE.Group();
  for (let i = 0; i < 4; i++) {
    const tu = new THREE.Mesh(
      trackG(new THREE.BoxGeometry(0.38, 0.3, 0.38)),
      trackM(new THREE.MeshStandardMaterial({ color: 0x6b968a, metalness: 0.6, roughness: 0.3 })),
    );
    tu.position.set(2.9 + (i % 2) * 0.48, 0.15, 2.65 + Math.floor(i / 2) * 0.46);
    texGroup.add(tu);
  }
  register(texGroup, 'texture-units');
  group.add(texGroup);

  // 2 FP64 Cores (Confirmed AD102 footnote: 2 per SM!)
  const fp64Group = new THREE.Group();
  [-0.35, 0.35].forEach((x) => {
    const fp64 = new THREE.Mesh(
      trackG(new THREE.BoxGeometry(0.45, 0.34, 0.45)),
      trackM(new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85, roughness: 0.2 })),
    );
    fp64.position.set(x, 0.18, -0.15);
    fp64Group.add(fp64);
  });
  register(fp64Group, 'fp64-pipeline');
  group.add(fp64Group);

  const labelAnchors: LabelAnchor[] = [
    { id: 's-cuda', componentId: 'cuda-cores', text: '128 CUDA FP32 Cores (Enter)', position: new THREE.Vector3(-3.0, 0.52, -1.25) },
    { id: 's-tc', componentId: 'tensor-cores', text: '4th-Gen Tensor Cores (×4)', position: new THREE.Vector3(3.2, 0.68, -1.75) },
    { id: 's-reg', componentId: 'register-file', text: '256 KB Register File', position: new THREE.Vector3(-2.8, 0.62, -2.0) },
    { id: 's-l1', componentId: 'l1-shared', text: '128 KB L1 / Shared SRAM', position: new THREE.Vector3(-1.7, 0.58, 2.86) },
    { id: 's-rt', componentId: 'rt-core', text: '3rd-Gen RT Core', position: new THREE.Vector3(1.65, 0.72, 2.86) },
    { id: 's-fp64', componentId: 'fp64-pipeline', text: '2 × FP64 Cores', position: new THREE.Vector3(0, 0.62, -0.15) },
    { id: 's-tex', componentId: 'texture-units', text: '4 × TMUs', position: new THREE.Vector3(3.25, 0.58, 2.86) },
  ];

  const applyState = (state: DynamicSceneState) => {
    selectable.forEach((o) => {
      const id = o.userData.componentId as string;
      o.traverse((c) => {
        if ((c as THREE.Mesh).isMesh) {
          const m = (c as THREE.Mesh).material as THREE.MeshStandardMaterial;
          if (m && 'emissiveIntensity' in m && m !== tcMat) {
            m.emissiveIntensity = id === state.selectedId ? 0.75 : 0.35;
          }
        }
      });
    });
  };

  return {
    group,
    defaultCameraPos: new THREE.Vector3(0, 9.4, 8.6),
    defaultTarget: new THREE.Vector3(0, 0.1, 0.2),
    minDistance: 2.8,
    maxDistance: 19,
    labelAnchors,
    selectableMeshes: selectable,
    applyState,
    animate: (_dt, elapsed) => {
      tcMat.emissiveIntensity = 0.32 + Math.sin(elapsed * 2.4) * 0.12;
    },
    dispose: registerDisposables(geoms, mats),
  };
}
