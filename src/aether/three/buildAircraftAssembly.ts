import * as THREE from 'three';
import { getMaterial } from '../data/materials';
import { getModule } from '../data/modules';
import type { AircraftModule, ModuleCategoryId } from '../types/aether';

export interface AssembledNode {
  key: string; // e.g. "af-hybrid-shell#0"
  moduleId: string;
  slot: ModuleCategoryId;
  shortName: string;
  code: string;
  group: THREE.Group;
  basePos: THREE.Vector3;
  explodeDir: THREE.Vector3;
  anchorLocal: THREE.Vector3;
}

export interface AssemblyBuildResult {
  root: THREE.Group;
  nodes: AssembledNode[];
  dispose: () => void;
}

function createCarbonWeaveTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#1b1e24';
  ctx.fillRect(0, 0, 128, 128);
  const step = 8;
  for (let y = 0; y < 128; y += step) {
    for (let x = 0; x < 128; x += step) {
      const diag = ((x + y) / step) % 2 === 0;
      ctx.fillStyle = diag ? '#2a2f38' : '#181b20';
      ctx.fillRect(x, y, step - 1, step - 1);
      ctx.fillStyle = diag ? '#343b46' : '#20242b';
      ctx.fillRect(x, y, step - 1, 2);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSolarCellTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#14202b';
  ctx.fillRect(0, 0, 256, 128);
  // Subtle wafer cells
  const cols = 8;
  const rows = 4;
  const cw = 256 / cols;
  const ch = 128 / rows;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const grad = ctx.createLinearGradient(c * cw, r * ch, (c + 1) * cw, (r + 1) * ch);
      grad.addColorStop(0, '#16293d');
      grad.addColorStop(0.5, '#1e354d');
      grad.addColorStop(1, '#122233');
      ctx.fillStyle = grad;
      ctx.fillRect(c * cw + 2, r * ch + 2, cw - 4, ch - 4);
      // Hairline silver busbars
      ctx.fillStyle = 'rgba(202, 212, 224, 0.45)';
      ctx.fillRect(c * cw + cw * 0.28, r * ch + 2, 1, ch - 4);
      ctx.fillRect(c * cw + cw * 0.72, r * ch + 2, 1, ch - 4);
      ctx.fillStyle = 'rgba(201, 152, 107, 0.28)';
      ctx.fillRect(c * cw + 1, r * ch + ch * 0.5, cw - 2, 0.8);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBrushedMetalTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#9aa2aa';
  ctx.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y++) {
    const shade = 148 + Math.sin(y * 1.7) * 8 + ((y * 37) % 14) - 7;
    ctx.fillStyle = `rgb(${shade},${shade + 2},${shade + 5})`;
    ctx.fillRect(0, y, 128, 1);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createTurntableTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, 512, 512);
  const cx = 256;
  const cy = 256;

  // Concentric technical rings
  [70, 130, 190, 240].forEach((r, idx) => {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle =
      idx === 3 ? 'rgba(201, 152, 107, 0.28)' : 'rgba(241, 238, 232, 0.08)';
    ctx.lineWidth = idx === 3 ? 1.5 : 1;
    ctx.stroke();
  });

  // Crosshair ticks
  ctx.strokeStyle = 'rgba(241, 238, 232, 0.07)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(cx, 12);
  ctx.lineTo(cx, 500);
  ctx.moveTo(12, cy);
  ctx.lineTo(500, cy);
  ctx.stroke();

  // Outer degree ticks
  for (let deg = 0; deg < 360; deg += 15) {
    const rad = (deg * Math.PI) / 180;
    const inner = deg % 45 === 0 ? 228 : 235;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(rad) * inner, cy + Math.sin(rad) * inner);
    ctx.lineTo(cx + Math.cos(rad) * 240, cy + Math.sin(rad) * 240);
    ctx.strokeStyle =
      deg % 90 === 0 ? 'rgba(201, 152, 107, 0.5)' : 'rgba(241, 238, 232, 0.14)';
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Normalized conceptual airfoil cross-section shape for sleek wing extrusions.
 *  Sign convention: +x maps to -Z (leading edge nose) after rotateY(+Math.PI / 2). */
function makeAirfoilShape(chord: number, thicknessRatio: number): THREE.Shape {
  const t = chord * thicknessRatio;
  const s = new THREE.Shape();
  s.moveTo(chord * 0.45, 0);
  s.bezierCurveTo(
    chord * 0.42,
    t * 0.68,
    chord * 0.12,
    t * 0.85,
    -chord * 0.16,
    t * 0.35
  );
  s.bezierCurveTo(-chord * 0.35, t * 0.15, -chord * 0.5, t * 0.05, -chord * 0.55, 0);
  s.bezierCurveTo(-chord * 0.35, -t * 0.18, chord * 0.1, -t * 0.28, chord * 0.36, -t * 0.16);
  s.bezierCurveTo(chord * 0.43, -t * 0.09, chord * 0.45, -t * 0.03, chord * 0.45, 0);
  return s;
}

/** Extrude one conceptual wing half from root to tip along +X (mirror for -X). */
function makeWingHalfMesh(
  span: number,
  chord: number,
  thickness: number,
  sweepZ: number,
  taper: number,
  dihedralY: number,
  mat: THREE.Material
): THREE.Mesh {
  const shape = makeAirfoilShape(chord, thickness);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: span,
    steps: 8,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.012,
    bevelSegments: 2,
  });

  // Orient extrusion length along +X, chord along +Z, thickness along +Y
  geo.rotateY(Math.PI / 2);

  // Apply gentle taper, sweep, and dihedral in normalized vertex space
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const frac = THREE.MathUtils.clamp(x / span, 0, 1);
    const scale = 1 - (1 - taper) * frac;
    const y = pos.getY(i) * scale + dihedralY * frac;
    const z = pos.getZ(i) * scale + sweepZ * frac;
    pos.setXYZ(i, x, y, z);
  }
  geo.computeVertexNormals();
  return new THREE.Mesh(geo, mat);
}

/**
 * Dynamically builds the normalized conceptual AETHER-X CAD assembly.
 * Zero build-ready dimensions — purely schematic/educational digital twin.
 */
export function buildAircraftAssembly(moduleIds: string[]): AssemblyBuildResult {
  const root = new THREE.Group();
  root.name = 'AetherXAssembly';

  const carbonTex = createCarbonWeaveTexture();
  const solarTex = createSolarCellTexture();
  const brushedTex = createBrushedMetalTexture();
  const turntableTex = createTurntableTexture();

  const textures = [carbonTex, solarTex, brushedTex, turntableTex];
  const createdGeometries = new Set<THREE.BufferGeometry>();
  const createdMaterials = new Set<THREE.Material>();

  const trackMat = <T extends THREE.Material>(m: T): T => {
    createdMaterials.add(m);
    return m;
  };

  // Studio Turntable Reference Base
  const baseDiscGeo = new THREE.PlaneGeometry(11.4, 11.4);
  const baseDiscMat = trackMat(
    new THREE.MeshBasicMaterial({
      map: turntableTex,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
    })
  );
  const baseDisc = new THREE.Mesh(baseDiscGeo, baseDiscMat);
  baseDisc.rotation.x = -Math.PI / 2;
  baseDisc.position.y = -1.25;
  baseDisc.name = 'CADTurntable';
  root.add(baseDisc);

  const makeMaterialForModule = (mod: AircraftModule, overrideColor?: number): THREE.MeshStandardMaterial => {
    const rec = getMaterial(mod.materialId);
    const hex = overrideColor ?? rec?.colorHex ?? 0x8b959e;
    const isCarbon = mod.materialId === 'cf-epoxy-quasi';
    const isMetal = mod.materialId.startsWith('al-');
    const isComposite = mod.materialId === 'gf-epoxy' || mod.materialId === 'aramid-core';

    return trackMat(
      new THREE.MeshStandardMaterial({
        color: isCarbon ? 0xffffff : hex,
        map: isCarbon ? carbonTex : isMetal ? brushedTex : null,
        metalness: isMetal ? 0.78 : isCarbon ? 0.32 : isComposite ? 0.16 : 0.08,
        roughness: isMetal ? 0.28 : isCarbon ? 0.34 : isComposite ? 0.44 : 0.56,
      })
    );
  };

  const accentBronzeMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xc9986b,
      metalness: 0.8,
      roughness: 0.28,
    })
  );
  const canopyGlassMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x1d2d3a,
      metalness: 0.25,
      roughness: 0.1,
      transparent: true,
      opacity: 0.72,
    })
  );
  const solarCellMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: solarTex,
      color: 0xffffff,
      metalness: 0.48,
      roughness: 0.18,
    })
  );
  const darkTrimMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x171b22,
      metalness: 0.35,
      roughness: 0.6,
    })
  );
  const copperMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xb8764a,
      metalness: 0.82,
      roughness: 0.28,
    })
  );

  // Track instance index per slot for clean offset layout of multi-instance modules
  const slotCounts = new Map<ModuleCategoryId, number>();
  const nodes: AssembledNode[] = [];

  for (let idx = 0; idx < moduleIds.length; idx++) {
    const mod = getModule(moduleIds[idx]);
    if (!mod) continue;

    const slotIdx = slotCounts.get(mod.slot) ?? 0;
    slotCounts.set(mod.slot, slotIdx + 1);

    const group = new THREE.Group();
    const key = `${mod.id}#${idx}`;
    const primaryMat = makeMaterialForModule(mod);
    let basePos = new THREE.Vector3(0, 0, 0);
    let explodeDir = new THREE.Vector3(0, 0, 0);
    let anchorLocal = new THREE.Vector3(0, 0.3, 0);

    switch (mod.slot) {
      case 'airframe': {
        buildAirframeGeometry(mod.geometryVariant, group, primaryMat, accentBronzeMat, canopyGlassMat, darkTrimMat);
        basePos = new THREE.Vector3(0, 0, 0);
        explodeDir = new THREE.Vector3(0, 0, 0);
        anchorLocal = new THREE.Vector3(0, 0.48, -1.25);
        break;
      }
      case 'wings': {
        buildWingGeometry(mod.geometryVariant, group, primaryMat, accentBronzeMat);
        basePos = new THREE.Vector3(0, 0.22, -0.05);
        explodeDir = new THREE.Vector3(0, 1.35, 0);
        anchorLocal = new THREE.Vector3(2.85, 0.28, 0.0);
        break;
      }
      case 'tail': {
        buildTailGeometry(mod.geometryVariant, group, primaryMat, accentBronzeMat, darkTrimMat);
        basePos = new THREE.Vector3(0, 0.08, 2.38);
        explodeDir = new THREE.Vector3(0, 0.35, 1.65);
        anchorLocal = new THREE.Vector3(0, 0.85, 0.2);
        break;
      }
      case 'landing': {
        buildLandingGeometry(mod.geometryVariant, group, primaryMat, darkTrimMat, accentBronzeMat);
        basePos = new THREE.Vector3(0, -0.46, 0.05);
        explodeDir = new THREE.Vector3(0, -1.55, 0.15);
        anchorLocal = new THREE.Vector3(-0.95, -0.48, -0.2);
        break;
      }
      case 'solar': {
        const yOff = slotIdx * 0.04;
        buildSolarGeometry(mod.geometryVariant, group, solarCellMat, accentBronzeMat, slotIdx);
        basePos =
          mod.geometryVariant === 'pv-tail'
            ? new THREE.Vector3(0, 0.62 + yOff, 2.42)
            : mod.geometryVariant === 'pv-pod-top'
            ? new THREE.Vector3(0, 0.44 + yOff, -0.45 + slotIdx * 0.45)
            : new THREE.Vector3(0, 0.34 + yOff, -0.05);
        explodeDir =
          mod.geometryVariant === 'pv-tail'
            ? new THREE.Vector3(0, 1.7, 1.65)
            : new THREE.Vector3(0, 2.35 + slotIdx * 0.32, -0.1);
        anchorLocal =
          mod.geometryVariant === 'pv-tail'
            ? new THREE.Vector3(0.75, 0.18, 0)
            : new THREE.Vector3(-2.15, 0.18, 0.05);
        break;
      }
      case 'battery': {
        const zShift = (slotIdx - 0.3) * 0.42;
        buildBatteryGeometry(mod.geometryVariant, group, primaryMat, copperMat, accentBronzeMat);
        basePos = new THREE.Vector3(0, 0.02, 0.28 + zShift);
        explodeDir = new THREE.Vector3(-1.85 - slotIdx * 0.35, 0.48, 0.25 + slotIdx * 0.2);
        anchorLocal = new THREE.Vector3(-0.32, 0.18, 0);
        break;
      }
      case 'electronics': {
        buildElectronicsGeometry(mod.geometryVariant, group, primaryMat, accentBronzeMat, copperMat);
        basePos = new THREE.Vector3(0, 0.06, -0.62);
        explodeDir = new THREE.Vector3(1.85, 0.55, -0.35);
        anchorLocal = new THREE.Vector3(0.28, 0.2, 0);
        break;
      }
      case 'payload': {
        const zShift = slotIdx * 0.52;
        buildPayloadGeometry(mod.geometryVariant, group, primaryMat, canopyGlassMat, accentBronzeMat);
        basePos = new THREE.Vector3(0, -0.36, -0.82 + zShift);
        explodeDir = new THREE.Vector3(0, -0.85, -1.65 - slotIdx * 0.35);
        anchorLocal = new THREE.Vector3(0, -0.26, -0.15);
        break;
      }
      case 'thermal': {
        buildThermalGeometry(mod.geometryVariant, group, primaryMat, copperMat, accentBronzeMat);
        basePos = new THREE.Vector3(0.32, 0.08 + slotIdx * 0.16, 0.12 - slotIdx * 0.32);
        explodeDir = new THREE.Vector3(1.95 + slotIdx * 0.3, -0.22, 0.45);
        anchorLocal = new THREE.Vector3(0.24, 0.1, 0);
        break;
      }
    }

    // Tag all descendant meshes for raycasting & highlighting
    group.position.copy(basePos);
    group.userData = {
      moduleKey: key,
      moduleId: mod.id,
      slot: mod.slot,
      basePos: basePos.clone(),
      explodeDir: explodeDir.clone(),
    };
    group.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        mesh.userData.moduleKey = key;
        mesh.userData.moduleId = mod.id;
        mesh.userData.slot = mod.slot;
        createdGeometries.add(mesh.geometry);
        if (Array.isArray(mesh.material)) {
          mesh.material.forEach((m) => createdMaterials.add(m));
        } else {
          createdMaterials.add(mesh.material);
        }
      }
    });

    root.add(group);
    nodes.push({
      key,
      moduleId: mod.id,
      slot: mod.slot,
      shortName: mod.shortName,
      code: mod.code,
      group,
      basePos,
      explodeDir,
      anchorLocal,
    });
  }

  return {
    root,
    nodes,
    dispose: () => {
      createdGeometries.forEach((g) => g.dispose());
      createdMaterials.forEach((m) => m.dispose());
      baseDiscGeo.dispose();
      textures.forEach((t) => t.dispose());
    },
  };
}

function buildAirframeGeometry(
  variant: string,
  g: THREE.Group,
  primary: THREE.Material,
  bronze: THREE.Material,
  glass: THREE.Material,
  dark: THREE.Material
) {
  // Lathe profile oriented along Z axis (nose at -Z, tail at +Z)
  const pts: THREE.Vector2[] =
    variant === 'slim-boom'
      ? [
          new THREE.Vector2(0.01, -1.75),
          new THREE.Vector2(0.18, -1.55),
          new THREE.Vector2(0.27, -1.05),
          new THREE.Vector2(0.24, -0.1),
          new THREE.Vector2(0.11, 0.55),
          new THREE.Vector2(0.075, 2.38),
          new THREE.Vector2(0.06, 2.55),
        ]
      : variant === 'monocoque-aero'
      ? [
          new THREE.Vector2(0.01, -1.9),
          new THREE.Vector2(0.24, -1.55),
          new THREE.Vector2(0.36, -0.8),
          new THREE.Vector2(0.32, 0.25),
          new THREE.Vector2(0.16, 1.25),
          new THREE.Vector2(0.09, 2.35),
          new THREE.Vector2(0.07, 2.55),
        ]
      : [
          new THREE.Vector2(0.01, -1.8),
          new THREE.Vector2(0.26, -1.48),
          new THREE.Vector2(0.38, -0.75),
          new THREE.Vector2(0.36, 0.35),
          new THREE.Vector2(0.2, 1.2),
          new THREE.Vector2(0.11, 2.38),
          new THREE.Vector2(0.085, 2.55),
        ];

  const lathe = new THREE.LatheGeometry(pts, 28);
  lathe.rotateX(Math.PI / 2);
  const body = new THREE.Mesh(lathe, primary);
  body.scale.set(variant === 'truss-frame' ? 0.92 : 1.0, 0.88, 1.0);
  g.add(body);

  // Sensor canopy / fairing window
  const canopyGeo = new THREE.SphereGeometry(variant === 'slim-boom' ? 0.19 : 0.26, 20, 14);
  const canopy = new THREE.Mesh(canopyGeo, glass);
  canopy.scale.set(0.88, 0.55, 2.0);
  canopy.position.set(0, variant === 'slim-boom' ? 0.14 : 0.2, -1.08);
  g.add(canopy);

  // Anodized titanium collar rings (aerospace CAD detailing)
  [-0.95, 0.0, 0.72, 1.72].forEach((zPos, i) => {
    const r = i === 0 ? 0.34 : i === 1 ? 0.355 : i === 2 ? 0.29 : 0.15;
    const rad = variant === 'slim-boom' ? r * 0.78 : r;
    const ringGeo = new THREE.TorusGeometry(rad, 0.012, 10, 32);
    const ring = new THREE.Mesh(ringGeo, bronze);
    ring.scale.set(1, 0.89, 1);
    ring.position.set(0, 0, zPos);
    g.add(ring);
  });

  if (variant === 'truss-frame') {
    // External structural frame longerons for Aluminum 6061 truss archetype
    [-0.22, 0.22].forEach((x) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 2.1), bronze);
      rail.position.set(x, 0.28, -0.2);
      g.add(rail);
    });
  }
  if (variant === 'hybrid-bay') {
    const hatch = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.03, 0.92), dark);
    hatch.position.set(0, 0.31, -0.28);
    g.add(hatch);
  }
}

function buildWingGeometry(
  variant: string,
  g: THREE.Group,
  primary: THREE.Material,
  bronze: THREE.Material
) {
  let span = 3.2;
  let chord = 0.72;
  let thickness = 0.13;
  let sweepZ = 0.22;
  let taper = 0.65;
  let dihedralY = 0.18;

  if (variant === 'straight-sheet') {
    span = 2.75;
    chord = 0.86;
    sweepZ = 0.0;
    taper = 0.92;
    dihedralY = 0.08;
  } else if (variant === 'high-aspect') {
    span = 4.1;
    chord = 0.56;
    sweepZ = 0.14;
    taper = 0.52;
    dihedralY = 0.34;
    thickness = 0.12;
  } else if (variant === 'solar-wide') {
    span = 3.95;
    chord = 0.94;
    sweepZ = 0.06;
    taper = 0.82;
    dihedralY = 0.22;
    thickness = 0.11;
  } else if (variant === 'swept-winglet') {
    span = 3.45;
    chord = 0.78;
    sweepZ = 0.82;
    taper = 0.44;
    dihedralY = 0.16;
  } else if (variant === 'segmented-gf') {
    span = 3.05;
    chord = 0.8;
    sweepZ = 0.12;
    taper = 0.76;
    dihedralY = 0.14;
  }

  // Right wing half
  const right = makeWingHalfMesh(span, chord, thickness, sweepZ, taper, dihedralY, primary);
  g.add(right);

  // Left wing half (mirrored cleanly via negative X scale)
  const left = makeWingHalfMesh(span, chord, thickness, sweepZ, taper, dihedralY, primary);
  left.scale.x = -1;
  g.add(left);

  // Center spar fairing strip
  const fairing = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 0.11, chord * 0.95),
    bronze
  );
  fairing.position.set(0, 0.02, 0.02);
  g.add(fairing);

  // Winglets for swept & high-aspect variants
  if (variant === 'swept-winglet' || variant === 'high-aspect') {
    [-1, 1].forEach((side) => {
      const wl = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.36, chord * taper * 0.75), bronze);
      wl.position.set(side * (span + 0.04), dihedralY + 0.17, sweepZ + 0.05);
      wl.rotation.z = side * -0.22;
      g.add(wl);
    });
  }

  // Joiner seam collars for modular segmented field wing
  if (variant === 'segmented-gf') {
    [-1.4, 1.4].forEach((x) => {
      const seam = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.11, chord * 0.92), bronze);
      seam.position.set(x, dihedralY * 0.45 + 0.01, sweepZ * 0.45);
      g.add(seam);
    });
  }
}

function buildTailGeometry(
  variant: string,
  g: THREE.Group,
  primary: THREE.Material,
  bronze: THREE.Material,
  dark: THREE.Material
) {
  if (variant === 'v-tail') {
    [-1, 1].forEach((side) => {
      const fin = makeWingHalfMesh(1.05, 0.44, 0.11, 0.18, 0.55, 0.58, primary);
      fin.scale.x = side;
      g.add(fin);
    });
    g.add(new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.14, 0.44), bronze));
    return;
  }

  if (variant === 't-tail') {
    const vStab = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.88, 0.52), primary);
    vStab.position.set(0, 0.44, 0);
    g.add(vStab);
    const r = makeWingHalfMesh(1.12, 0.38, 0.1, 0.08, 0.65, 0.02, primary);
    r.position.set(0, 0.88, 0.06);
    const l = r.clone();
    l.scale.x = -1;
    g.add(r, l);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.06, 0.42), bronze);
    cap.position.set(0, 0.89, 0.06);
    g.add(cap);
    return;
  }

  if (variant === 'twin-boom') {
    [-0.95, 0.95].forEach((x) => {
      const boom = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.044, 2.3, 12), dark);
      boom.rotation.x = Math.PI / 2;
      boom.position.set(x, 0.12, -1.0);
      g.add(boom);
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.62, 0.42), primary);
      fin.position.set(x, 0.38, 0.05);
      g.add(fin);
    });
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.055, 0.38), primary);
    bridge.position.set(0, 0.68, 0.05);
    g.add(bridge);
    return;
  }

  if (variant === 'h-tail') {
    const r = makeWingHalfMesh(1.0, 0.4, 0.1, 0.05, 0.85, 0, primary);
    const l = r.clone();
    l.scale.x = -1;
    g.add(r, l);
    [-0.98, 0.98].forEach((x) => {
      const end = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.66, 0.44), primary);
      end.position.set(x, 0.16, 0.02);
      g.add(end);
    });
    return;
  }

  // Conventional cross tail
  const r = makeWingHalfMesh(1.06, 0.42, 0.1, 0.1, 0.62, 0, primary);
  const l = r.clone();
  l.scale.x = -1;
  const vStab = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.72, 0.48), primary);
  vStab.position.set(0, 0.36, 0.05);
  g.add(r, l, vStab);
}

function buildLandingGeometry(
  variant: string,
  g: THREE.Group,
  primary: THREE.Material,
  dark: THREE.Material,
  bronze: THREE.Material
) {
  if (variant === 'retract-flush') {
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.06, 0.72), primary);
    door.position.set(0, 0.05, -0.15);
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.04, 0.56), bronze);
    strip.position.set(0, 0.02, -0.15);
    g.add(door, strip);
    return;
  }

  if (variant === 'twin-float') {
    [-0.68, 0.68].forEach((x) => {
      const hull = new THREE.Mesh(new THREE.CapsuleGeometry(0.12, 1.35, 8, 16), primary);
      hull.rotation.x = Math.PI / 2;
      hull.position.set(x, -0.34, 0);
      const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.45, 10), bronze);
      strut.position.set(x * 0.72, -0.08, -0.2);
      strut.rotation.z = x > 0 ? 0.52 : -0.52;
      g.add(hull, strut);
    });
    return;
  }

  if (variant === 'leaf-arch') {
    const arch = new THREE.Mesh(
      new THREE.TorusGeometry(0.62, 0.032, 10, 28, Math.PI * 0.72),
      primary
    );
    arch.rotation.z = Math.PI * 0.14;
    arch.position.set(0, -0.54, 0.05);
    g.add(arch);
    [-0.55, 0.55].forEach((x) => {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.06, 18), dark);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(x, -0.38, 0.05);
      g.add(wheel);
    });
    return;
  }

  if (variant === 'tricycle') {
    // Nose gear
    const nStrut = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.48, 10), bronze);
    nStrut.position.set(0, -0.18, -1.02);
    const nWheel = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.055, 18), dark);
    nWheel.rotation.z = Math.PI / 2;
    nWheel.position.set(0, -0.44, -1.02);
    g.add(nStrut, nWheel);
    // Main legs
    [-0.58, 0.58].forEach((x) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.68, 10), primary);
      leg.position.set(x * 0.55, -0.16, 0.25);
      leg.rotation.z = x > 0 ? 0.65 : -0.65;
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.065, 18), dark);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(x, -0.42, 0.25);
      g.add(leg, wheel);
    });
    return;
  }

  // Dual flex skids
  [-0.5, 0.5].forEach((x) => {
    const skid = new THREE.Mesh(new THREE.CapsuleGeometry(0.028, 1.35, 6, 12), primary);
    skid.rotation.x = Math.PI / 2;
    skid.position.set(x, -0.4, 0.05);
    [-0.36, 0.4].forEach((z) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.46, 8), bronze);
      post.position.set(x * 0.72, -0.16, z);
      post.rotation.z = x > 0 ? 0.5 : -0.5;
      g.add(post);
    });
    g.add(skid);
  });
}

function buildSolarGeometry(
  variant: string,
  g: THREE.Group,
  cellMat: THREE.Material,
  bronze: THREE.Material,
  slotIdx: number
) {
  if (variant === 'pv-tail') {
    const patch = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.018, 0.28), cellMat);
    g.add(patch);
    return;
  }
  if (variant === 'pv-pod-top') {
    const tile = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.022, 0.42), cellMat);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.49, 0.014, 0.45), bronze);
    frame.position.y = -0.008;
    g.add(frame, tile);
    return;
  }
  const panelSpan = variant === 'pv-wing-full' ? 3.25 : variant === 'pv-wing-skin' ? 2.65 : 1.75;
  const panelChord = variant === 'pv-wing-full' ? 0.62 : 0.44;
  const zOffset = slotIdx * 0.06;
  [-1, 1].forEach((side) => {
    const panel = new THREE.Mesh(
      new THREE.BoxGeometry(panelSpan, 0.016, panelChord),
      cellMat
    );
    panel.position.set(side * (0.48 + panelSpan / 2), 0.14, 0.08 + zOffset);
    panel.rotation.z = side * 0.055;
    g.add(panel);
  });
}

function buildBatteryGeometry(
  variant: string,
  g: THREE.Group,
  primary: THREE.Material,
  copper: THREE.Material,
  bronze: THREE.Material
) {
  const dims: [number, number, number] =
    variant === 'pack-slim'
      ? [0.28, 0.12, 0.72]
      : variant === 'pack-dual'
      ? [0.36, 0.19, 0.68]
      : variant === 'pack-saddle'
      ? [0.42, 0.13, 0.34]
      : [0.32, 0.17, 0.48];
  const housing = new THREE.Mesh(new THREE.BoxGeometry(...dims), primary);
  const busbar = new THREE.Mesh(new THREE.BoxGeometry(dims[0] * 0.7, 0.025, dims[2] * 0.85), copper);
  busbar.position.y = dims[1] / 2 + 0.01;
  const band = new THREE.Mesh(new THREE.BoxGeometry(dims[0] + 0.02, 0.03, 0.06), bronze);
  g.add(housing, busbar, band);
}

function buildElectronicsGeometry(
  variant: string,
  g: THREE.Group,
  primary: THREE.Material,
  bronze: THREE.Material,
  copper: THREE.Material
) {
  const box = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.14, variant === 'enc-core' ? 0.56 : 0.44),
    primary
  );
  const lid = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.02, 0.38), bronze);
  lid.position.y = 0.08;
  g.add(box, lid);

  if (variant === 'enc-finned' || variant === 'enc-core') {
    for (let i = -3; i <= 3; i++) {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.055, 0.38), copper);
      fin.position.set(i * 0.04, 0.105, 0);
      g.add(fin);
    }
  }
}

function buildPayloadGeometry(
  variant: string,
  g: THREE.Group,
  primary: THREE.Material,
  glass: THREE.Material,
  bronze: THREE.Material
) {
  if (variant === 'pay-dome' || variant === 'pay-turret') {
    const housing = new THREE.Mesh(new THREE.SphereGeometry(0.22, 20, 14), primary);
    const lens = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 12), glass);
    lens.position.set(0, -0.04, -0.17);
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.016, 10, 24), bronze);
    collar.rotation.x = Math.PI / 2;
    collar.position.y = 0.1;
    g.add(housing, lens, collar);
    return;
  }
  if (variant === 'pay-probe') {
    const pod = new THREE.Mesh(new THREE.CapsuleGeometry(0.12, 0.38, 8, 16), primary);
    pod.rotation.x = Math.PI / 2;
    const probe = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.28, 8), bronze);
    probe.rotation.x = Math.PI / 2;
    probe.position.set(0, 0, -0.34);
    g.add(pod, probe);
    return;
  }
  const box = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.2, variant === 'pay-pod' ? 0.68 : 0.44),
    primary
  );
  const rim = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.025, 0.42), bronze);
  rim.position.y = 0.09;
  g.add(box, rim);
}

function buildThermalGeometry(
  variant: string,
  g: THREE.Group,
  primary: THREE.Material,
  copper: THREE.Material,
  bronze: THREE.Material
) {
  if (variant === 'th-pipe') {
    [-0.04, 0.04].forEach((y) => {
      const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.72, 10), copper);
      pipe.rotation.x = Math.PI / 2;
      pipe.position.set(0, y, 0);
      g.add(pipe);
    });
    const rad = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.18, 0.34), primary);
    rad.position.set(0.05, 0, 0.16);
    g.add(rad);
    return;
  }
  if (variant === 'th-plate' || variant === 'th-pcm') {
    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.18, 0.56), primary);
    const edge = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.025, 0.52), variant === 'th-pcm' ? bronze : copper);
    edge.position.y = 0.085;
    g.add(plate, edge);
    return;
  }
  // Extruded fin array / louvre shroud
  const base = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.16, 0.46), primary);
  g.add(base);
  for (let i = -3; i <= 3; i++) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.015, 0.42), variant === 'th-louvre' ? bronze : copper);
    fin.position.set(0.05, i * 0.024, 0);
    if (variant === 'th-louvre') fin.rotation.z = 0.38;
    g.add(fin);
  }
}
