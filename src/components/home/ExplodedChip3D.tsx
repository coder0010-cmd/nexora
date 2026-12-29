import { Layers, RotateCcw, Sparkles, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useRouter } from '../../context/useRouter';
import { useWorkspace } from '../../context/useWorkspace';
import { MEDIA_ASSETS } from '../../data';
import { CHIP_LAYERS, type ChipLayerId } from '../../lib/chipSpecs';
import { playClick } from '../../lib/soundEngine';

function createHeatspreaderTexture(isMobile: boolean): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  const size = isMobile ? 512 : 1024;
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  if (ctx) {
    if (isMobile) ctx.scale(0.5, 0.5);
    // Brushed gunmetal-titanium surface (sharp contrast on pitch black)
    const g = ctx.createLinearGradient(0, 0, 1024, 1024);
    g.addColorStop(0, '#323844');
    g.addColorStop(0.45, '#191d25');
    g.addColorStop(1, '#282d38');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 1024, 1024);

    // Crisp micro-brushed horizontal titanium grain
    for (let y = 0; y < 1024; y += 2) {
      const a = 0.025 + Math.random() * 0.032;
      ctx.fillStyle = `rgba(220,226,236,${a.toFixed(3)})`;
      ctx.fillRect(0, y, 1024, 1);
    }

    // Laser-etched champagne border frame
    ctx.strokeStyle = 'rgba(232, 236, 242, 0.55)';
    ctx.lineWidth = 4;
    ctx.strokeRect(56, 56, 912, 912);

    ctx.strokeStyle = 'rgba(200, 206, 216, 0.25)';
    ctx.lineWidth = 2;
    ctx.strokeRect(84, 84, 856, 856);

    // Corner calibration brackets
    const drawCorner = (x: number, y: number, sx: number, sy: number) => {
      ctx.strokeStyle = 'rgba(232, 236, 242, 0.85)';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(x + sx * 48, y);
      ctx.lineTo(x, y);
      ctx.lineTo(x, y + sy * 48);
      ctx.stroke();
    };
    drawCorner(112, 112, 1, 1);
    drawCorner(912, 112, -1, 1);
    drawCorner(112, 912, 1, -1);
    drawCorner(912, 912, -1, -1);

    // Precision etched emblem & typography
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(232, 236, 242, 0.82)';
    ctx.font = '600 26px "JetBrains Mono", monospace';
    ctx.fillText('NEURAL ARCHITECTURE // REV 04', 512, 340);

    ctx.fillStyle = 'rgba(245, 246, 248, 0.94)';
    ctx.font = '700 108px "Manrope", system-ui, sans-serif';
    ctx.fillText('NEXORA', 512, 505);

    ctx.fillStyle = 'rgba(200, 206, 216, 0.9)';
    ctx.font = '500 54px "JetBrains Mono", monospace';
    ctx.fillText('CORE · N1', 512, 592);

    ctx.strokeStyle = 'rgba(232, 236, 242, 0.48)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(280, 636);
    ctx.lineTo(744, 636);
    ctx.stroke();

    ctx.fillStyle = 'rgba(165, 181, 170, 0.72)';
    ctx.font = '500 22px "JetBrains Mono", monospace';
    ctx.fillText('3NM SILICON  ·  HBM3E INTERPOSER  ·  WEBGL', 512, 690);
    ctx.fillText('SN 01-2026-NX', 512, 850);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = isMobile ? 1 : 4;
  return tex;
}

function createSubstrateTexture(isMobile: boolean): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  const size = isMobile ? 512 : 1024;
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  if (ctx) {
    if (isMobile) ctx.scale(0.5, 0.5);
    ctx.fillStyle = '#050507';
    ctx.fillRect(0, 0, 1024, 1024);

    // Subtle dark solder-mask grid
    ctx.strokeStyle = 'rgba(216, 220, 227, 0.16)';
    ctx.lineWidth = 1.5;
    for (let i = 0; i <= 1024; i += 32) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 1024); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(1024, i); ctx.stroke();
    }

    // Radial champagne-gold & emerald bus traces fanning from center die to perimeter
    for (let side = 0; side < 4; side++) {
      ctx.save();
      ctx.translate(512, 512);
      ctx.rotate((side * Math.PI) / 2);
      for (let k = -11; k <= 11; k++) {
        const x0 = k * 14;
        const x1 = k * 34;
        const isGold = Math.abs(k) % 4 === 0;
        ctx.strokeStyle = isGold ? 'rgba(232, 236, 242, 0.55)' : 'rgba(216, 220, 227, 0.58)';
        ctx.lineWidth = isGold ? 2.4 : 1.6;
        ctx.beginPath();
        ctx.moveTo(x0, -140);
        ctx.lineTo(x0, -240);
        ctx.lineTo(x1, -340);
        ctx.lineTo(x1, -468);
        ctx.stroke();

        // Via pad dot
        ctx.fillStyle = isGold ? 'rgba(232, 236, 242, 0.85)' : 'rgba(200, 206, 216, 0.65)';
        ctx.beginPath();
        ctx.arc(x1, -468, isGold ? 4.2 : 2.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Perimeter decoupling capacitors
    for (let i = 104; i <= 920; i += 36) {
      ctx.fillStyle = '#d8dce3';
      ctx.fillRect(i - 4, 30, 8, 12);
      ctx.fillRect(i - 4, 982, 8, 12);
      ctx.fillRect(30, i - 4, 12, 8);
      ctx.fillRect(982, i - 4, 12, 8);
    }

    // Center socket cutout
    ctx.fillStyle = '#020203';
    ctx.fillRect(332, 332, 360, 360);
    ctx.strokeStyle = 'rgba(232, 236, 242, 0.6)';
    ctx.lineWidth = 3;
    ctx.strokeRect(332, 332, 360, 360);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = isMobile ? 1 : 4;
  return tex;
}

function createSiliconDieTexture(isMobile: boolean): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  if (ctx) {
    const g = ctx.createLinearGradient(0, 0, 512, 512);
    g.addColorStop(0, '#0d0e12');
    g.addColorStop(0.5, '#1d2026');
    g.addColorStop(1, '#0a0b0e');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 512);

    // 4 quad-core micro-chiplets etched cleanly
    const drawBlock = (x: number, y: number, w: number, h: number, accent: string) => {
      ctx.fillStyle = 'rgba(5, 5, 7, 0.88)';
      ctx.fillRect(x, y, w, h);
      ctx.strokeStyle = accent;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x, y, w, h);
      for (let rx = x + 10; rx < x + w - 8; rx += 12) {
        ctx.fillStyle = 'rgba(200, 206, 216, 0.22)';
        ctx.fillRect(rx, y + 10, 6, h - 20);
      }
    };
    drawBlock(28, 28, 212, 160, 'rgba(200, 206, 216, 0.65)');
    drawBlock(272, 28, 212, 160, 'rgba(200, 206, 216, 0.65)');
    drawBlock(28, 324, 212, 160, 'rgba(200, 206, 216, 0.65)');
    drawBlock(272, 324, 212, 160, 'rgba(200, 206, 216, 0.65)');
    // Central neural fabric crossbar in champagne gold
    drawBlock(64, 212, 384, 88, 'rgba(232, 236, 242, 0.85)');
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = isMobile ? 1 : 4;
  return tex;
}

function hasWebGLSupport(): boolean {
  if (typeof document === 'undefined') return true;
  try {
    const c = document.createElement('canvas');
    return Boolean(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

export function ExplodedChip3D() {
  const { openAxiom } = useRouter();
  const {
    xrayMode,
    chipExplodeOverride,
    setChipExplodeOverride,
    activeChipLayer,
    selectChipLayer,
  } = useWorkspace();

  const hostRef = useRef<HTMLDivElement | null>(null);
  const manualExplodeRef = useRef<number | null>(null);
  const xrayRef = useRef(xrayMode);
  const activeLayerRef = useRef<ChipLayerId | null>(activeChipLayer);
  const [explodePct, setExplodePct] = useState(0);
  const [webglFailed] = useState(() => !hasWebGLSupport());

  useEffect(() => {
    xrayRef.current = xrayMode;
  }, [xrayMode]);

  useEffect(() => {
    activeLayerRef.current = activeChipLayer;
  }, [activeChipLayer]);

  useEffect(() => {
    manualExplodeRef.current = chipExplodeOverride;
  }, [chipExplodeOverride]);

  useEffect(() => {
    if (webglFailed) return;
    const container = hostRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isMobile =
      typeof window !== 'undefined' &&
      window.matchMedia('(max-width: 767px), (pointer: coarse)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: isMobile ? 'default' : 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1 : 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      stopLoop();
    };
    const onContextRestored = () => {
      if (visible && !document.hidden) startLoop();
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 2, 0.1, 60);
    camera.position.set(0, 3.6, 8.2);
    camera.lookAt(0, 0.15, 0);

    // High-contrast Leica/titanium studio softbox lighting so bevels gleam off pitch black
    scene.add(new THREE.HemisphereLight(0xf5f7fa, 0x161920, 1.35));
    const keyLight = new THREE.DirectionalLight(0xffffff, 3.2);
    keyLight.position.set(5.2, 8.6, 5.4);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0xdce3ee, 2.35);
    rimLight.position.set(-6.4, 4.8, -4.6);
    scene.add(rimLight);
    const sideAccent = new THREE.DirectionalLight(0xc8ced8, 1.35);
    sideAccent.position.set(0.5, 1.8, -6.5);
    scene.add(sideAccent);
    const underLight = new THREE.PointLight(0xe8ecf2, 6.2, 13);
    underLight.position.set(0, -1.2, 1.8);
    scene.add(underLight);

    const root = new THREE.Group();
    root.rotation.set(0.3, -0.58, 0);
    scene.add(root);

    // Textures
    const ihsTex = createHeatspreaderTexture(isMobile);
    const subTex = createSubstrateTexture(isMobile);
    const dieTex = createSiliconDieTexture(isMobile);

    // Brushed stealth-titanium & chrome-platinum materials
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xe6eaf0,
      metalness: 0.96,
      roughness: 0.18,
    });
    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: 0x22262f,
      metalness: 0.88,
      roughness: 0.24,
    });
    const emeraldGlowMat = new THREE.MeshStandardMaterial({
      color: 0xeef2f7,
      emissive: 0xdce3ee,
      emissiveIntensity: 1.55,
      metalness: 0.35,
      roughness: 0.16,
    });

    // === LAYER 0: PCB Interposer + 16x16 Chrome BGA Solder Ball Grid ===
    const layerSub = new THREE.Group();
    const pcbGeo = new THREE.BoxGeometry(4.25, 0.14, 4.25);
    const pcbSideMat = new THREE.MeshStandardMaterial({ color: 0x1b1f27, metalness: 0.72, roughness: 0.36 });
    const pcbTopMat = new THREE.MeshStandardMaterial({ map: subTex, metalness: 0.62, roughness: 0.3 });
    const pcbMesh = new THREE.Mesh(pcbGeo, [pcbSideMat, pcbSideMat, pcbTopMat, pcbSideMat, pcbSideMat, pcbSideMat]);
    layerSub.add(pcbMesh);

    const trimSub = new THREE.LineSegments(
      new THREE.EdgesGeometry(pcbGeo),
      new THREE.LineBasicMaterial({ color: 0xd8dce3, transparent: true, opacity: 0.62 }),
    );
    layerSub.add(trimSub);

    // 16x16 (256) Instanced mirror-platinum BGA solder balls beneath substrate
    const gridN = 16;
    const pinGeo = new THREE.SphereGeometry(0.052, 8, 8);
    const pins = new THREE.InstancedMesh(pinGeo, goldMat, gridN * gridN);
    const dummy = new THREE.Object3D();
    let idx = 0;
    for (let ix = 0; ix < gridN; ix++) {
      for (let iz = 0; iz < gridN; iz++) {
        dummy.position.set(
          (ix / (gridN - 1) - 0.5) * 3.82,
          -0.11,
          (iz / (gridN - 1) - 0.5) * 3.82,
        );
        dummy.updateMatrix();
        pins.setMatrixAt(idx++, dummy.matrix);
      }
    }
    pins.instanceMatrix.needsUpdate = true;
    layerSub.add(pins);
    root.add(layerSub);

    // === LAYER 1: Redistribution Power Plane + Traveling Signal Pulses ===
    const layerBus = new THREE.Group();
    const busFrame = new THREE.Mesh(
      new THREE.BoxGeometry(3.5, 0.048, 3.5),
      new THREE.MeshStandardMaterial({
        color: 0x1e222b,
        metalness: 0.85,
        roughness: 0.22,
        transparent: true,
        opacity: 0.92,
      }),
    );
    layerBus.add(busFrame);

    // Radiant brushed-silver busbars & bright ice-white timing pulses
    const pulseMeshes: Array<{ mesh: THREE.Mesh; axis: 'x' | 'z'; dir: number; offset: number; speed: number }> = [];
    const pulseGeo = new THREE.BoxGeometry(0.22, 0.034, 0.034);
    for (let side = 0; side < 4; side++) {
      for (let k = -2; k <= 2; k++) {
        const isX = side % 2 === 0;
        const dir = side < 2 ? 1 : -1;
        const off = k * 0.3;
        const barGeo = isX ? new THREE.BoxGeometry(1.18, 0.02, 0.03) : new THREE.BoxGeometry(0.03, 0.02, 1.18);
        const bar = new THREE.Mesh(barGeo, k % 2 === 0 ? goldMat : darkMetalMat);
        if (isX) bar.position.set(dir * 1.12, 0.034, off);
        else bar.position.set(off, 0.034, dir * 1.12);
        layerBus.add(bar);

        const pMesh = new THREE.Mesh(
          pulseGeo,
          new THREE.MeshBasicMaterial({ color: k % 2 === 0 ? 0xffffff : 0xb8c2d0 }),
        );
        if (!isX) pMesh.rotation.y = Math.PI / 2;
        layerBus.add(pMesh);
        pulseMeshes.push({
          mesh: pMesh,
          axis: isX ? 'x' : 'z',
          dir,
          offset: off,
          speed: 0.6 + Math.abs(k) * 0.14 + side * 0.05,
        });
      }
    }
    root.add(layerBus);

    // === LAYER 2: Core Silicon Die + 8 High-Density HBM3E Stacks ===
    const layerDie = new THREE.Group();
    const interposer = new THREE.Mesh(new THREE.BoxGeometry(2.78, 0.075, 2.38), darkMetalMat);
    layerDie.add(interposer);

    const dieGeo = new THREE.BoxGeometry(1.48, 0.15, 1.48);
    const dieTopMat = new THREE.MeshStandardMaterial({
      map: dieTex,
      metalness: 0.78,
      roughness: 0.2,
      emissive: 0x3b4250,
      emissiveIntensity: 0.62,
    });
    const dieMesh = new THREE.Mesh(dieGeo, [darkMetalMat, darkMetalMat, dieTopMat, darkMetalMat, darkMetalMat, darkMetalMat]);
    dieMesh.position.y = 0.11;
    layerDie.add(dieMesh);

    const dieEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(dieGeo),
      new THREE.LineBasicMaterial({ color: 0xf2f4f8, transparent: true, opacity: 0.85 }),
    );
    dieEdges.translateY(0.11);
    layerDie.add(dieEdges);

    // 8 high-density HBM3E memory stacks flanking the die
    const hbmGeo = new THREE.BoxGeometry(0.4, 0.165, 0.42);
    for (const sx of [-1.04, 1.04]) {
      for (const sz of [-0.72, -0.24, 0.24, 0.72]) {
        const stack = new THREE.Mesh(hbmGeo, darkMetalMat);
        stack.position.set(sx, 0.12, sz);
        layerDie.add(stack);
        const cap = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.022, 0.34), emeraldGlowMat);
        cap.position.set(sx, 0.205, sz);
        layerDie.add(cap);
      }
    }
    root.add(layerDie);

    // === LAYER 3: Stepped Machined Titanium IHS + Corner Hex Bolts ===
    const layerIhs = new THREE.Group();
    const ihsGeo = new THREE.BoxGeometry(3.25, 0.17, 3.25);
    const ihsTopMat = new THREE.MeshStandardMaterial({
      map: ihsTex,
      metalness: 0.82,
      roughness: 0.22,
      emissive: 0x161920,
      emissiveIntensity: 0.42,
    });
    const ihsSideMat = new THREE.MeshStandardMaterial({
      color: 0x4b525f,
      metalness: 0.92,
      roughness: 0.22,
    });
    const ihsMesh = new THREE.Mesh(ihsGeo, [ihsSideMat, ihsSideMat, ihsTopMat, ihsSideMat, ihsSideMat, ihsSideMat]);
    layerIhs.add(ihsMesh);

    // Machined brushed-platinum chamfer collar beneath main lid
    const collarMesh = new THREE.Mesh(
      new THREE.BoxGeometry(3.48, 0.055, 3.48),
      new THREE.MeshStandardMaterial({ color: 0x9aa2b0, metalness: 0.94, roughness: 0.2 }),
    );
    collarMesh.position.y = -0.105;
    layerIhs.add(collarMesh);

    // 4 machined corner hex bolts
    const boltGeo = new THREE.CylinderGeometry(0.095, 0.095, 0.05, 6);
    for (const bx of [-1.42, 1.42]) {
      for (const bz of [-1.42, 1.42]) {
        const bolt = new THREE.Mesh(boltGeo, goldMat);
        bolt.position.set(bx, 0.102, bz);
        layerIhs.add(bolt);
      }
    }

    const ihsEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(ihsGeo),
      new THREE.LineBasicMaterial({ color: 0xf2f4f8, transparent: true, opacity: 0.78 }),
    );
    layerIhs.add(ihsEdges);
    root.add(layerIhs);

    // 4 vertical CAD datum-guide filaments connecting corners during explode
    const guideMat = new THREE.LineBasicMaterial({
      color: 0xc8ced8,
      transparent: true,
      opacity: 0.28,
    });
    for (const gx of [-1.52, 1.52]) {
      for (const gz of [-1.52, 1.52]) {
        const guideGeo = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(gx, -1.2, gz),
          new THREE.Vector3(gx, 1.45, gz),
        ]);
        root.add(new THREE.Line(guideGeo, guideMat));
      }
    }

    // Bus outline edge for X-Ray CAD highlight
    const busEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(busFrame.geometry),
      new THREE.LineBasicMaterial({ color: 0xc8ced8, transparent: true, opacity: 0.36 }),
    );
    layerBus.add(busEdges);

    // Collect standard materials for smooth X-Ray CAD wireframe toggle
    const stdMaterials: THREE.MeshStandardMaterial[] = [];
    root.traverse((obj) => {
      const m = (obj as THREE.Mesh).material;
      if (!m) return;
      const list = Array.isArray(m) ? m : [m];
      for (const item of list) {
        if (item instanceof THREE.MeshStandardMaterial && !stdMaterials.includes(item)) {
          stdMaterials.push(item);
        }
      }
    });
    const layerEdgeMap: Record<ChipLayerId, THREE.LineBasicMaterial> = {
      ihs: ihsEdges.material as THREE.LineBasicMaterial,
      die: dieEdges.material as THREE.LineBasicMaterial,
      bus: busEdges.material as THREE.LineBasicMaterial,
      bga: trimSub.material as THREE.LineBasicMaterial,
    };
    let lastXray = false;

    // Subtle floating ambient dust specks in emerald/champagne
    const starCount = 120;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 14;
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 7;
      starPos[i * 3 + 2] = (Math.random() - 0.5) * 9 - 1.5;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xe8ecf2,
      size: 0.04,
      transparent: true,
      opacity: 0.35,
    });
    scene.add(new THREE.Points(starGeo, starMat));

    // Sizing (debounced so rapid pinch-zoom never reallocates WebGL buffers every frame)
    let lastW = 0;
    let lastH = 0;
    let resizeTimer = 0;
    const resize = () => {
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 360;
      if (w === lastW && h === lastH) return;
      lastW = w;
      lastH = h;
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      camera.aspect = w / h;
      const narrow = w < 640;
      camera.position.z = narrow ? 12.6 : 10.1;
      camera.position.y = narrow ? 4.8 : 4.35;
      camera.lookAt(0, 0.25, 0);
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(() => {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        resizeTimer = 0;
        resize();
      }, 120);
    });
    ro.observe(container);

    // Pointer drag orbit (calm damped inertia, yields cleanly to 2-finger pinch-zoom)
    const activePointers = new Set<number>();
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let targetRotY = -0.58;
    let targetRotX = 0.28;
    let rotY = -0.58;
    let rotX = 0.28;
    let curExplode = 0;

    const onDown = (e: PointerEvent) => {
      activePointers.add(e.pointerId);
      if (activePointers.size > 1 || !e.isPrimary) {
        dragging = false;
        return;
      }
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging || activePointers.size > 1 || !e.isPrimary) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      targetRotY += dx * 0.0065;
      targetRotX = Math.max(-0.1, Math.min(0.95, targetRotX + dy * 0.0055));
    };
    const onUp = (e: PointerEvent) => {
      activePointers.delete(e.pointerId);
      dragging = false;
    };

    renderer.domElement.addEventListener('pointerdown', onDown);
    renderer.domElement.addEventListener('pointermove', onMove);
    renderer.domElement.addEventListener('pointerup', onUp);
    renderer.domElement.addEventListener('pointercancel', onUp);

    // Pause completely when scrolled out of view or tab is hidden
    let visible = true;
    let rafId = 0;
    let lastFrameTime = 0;
    let lastPctUpdate = 0;
    let cachedScrollExplode = 0;
    let scrollRaf = 0;

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (rafId || !visible || document.hidden) return;
      rafId = window.requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (visible) startLoop();
        else stopLoop();
      },
      { threshold: 0, rootMargin: '80px 0px' },
    );
    io.observe(container);

    const onVisibility = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };
    document.addEventListener('visibilitychange', onVisibility);

    const readScrollExplode = () => {
      scrollRaf = 0;
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      cachedScrollExplode = Math.max(0, Math.min(1, (vh * 0.38 - rect.top) / (vh * 0.72)));
    };
    const onScroll = () => {
      if (!scrollRaf) {
        scrollRaf = window.requestAnimationFrame(readScrollExplode);
      }
    };
    readScrollExplode();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    const clock = new THREE.Clock();

    const tick = (now = performance.now()) => {
      rafId = 0;
      if (!visible || document.hidden) return;
      if (isMobile && lastFrameTime && now - lastFrameTime < 33) {
        startLoop();
        return;
      }
      lastFrameTime = now;

      const t = clock.getElapsedTime();

      // Zero DOM layout read inside RAF — uses cached passive scroll ratio
      const goalExplode =
        manualExplodeRef.current !== null ? manualExplodeRef.current : cachedScrollExplode;

      curExplode += (goalExplode - curExplode) * (prefersReduced ? 1 : 0.085);

      const nextPct = Math.round(curExplode * 100);
      if (
        Math.abs(nextPct - lastPctUpdate) >= (isMobile ? 10 : 5) ||
        (nextPct === 0 && lastPctUpdate !== 0) ||
        (nextPct === 100 && lastPctUpdate !== 100)
      ) {
        lastPctUpdate = nextPct;
        setExplodePct(nextPct);
      }

      // Layer vertical separation (classic hardware keynote reveal)
      layerSub.position.y = -0.58 - curExplode * 0.62;
      layerBus.position.y = -0.30 - curExplode * 0.10;
      layerDie.position.y = 0.02 + curExplode * 0.42;
      layerIhs.position.y = 0.25 + curExplode * 1.18;

      // Subtle tilt float when idle
      if (!dragging && !prefersReduced) {
        targetRotY += 0.0018;
      }
      rotY += (targetRotY - rotY) * 0.07;
      rotX += (targetRotX - rotX) * 0.07;
      root.rotation.y = rotY;
      root.rotation.x = rotX + Math.sin(t * 0.65) * (prefersReduced ? 0 : 0.018);

      // Animate traveling signal pulses along redistribution plane
      for (const pm of pulseMeshes) {
        const phase = (t * pm.speed) % 1;
        const dist = 1.65 - phase * 1.05;
        if (pm.axis === 'x') pm.mesh.position.set(pm.dir * dist, 0.044, pm.offset);
        else pm.mesh.position.set(pm.offset, 0.044, pm.dir * dist);
        pm.mesh.scale.x = 0.65 + Math.sin(phase * Math.PI) * 0.7;
      }

      // Gently boost emerald glow as chip separates
      const xrayOn = xrayRef.current;
      if (xrayOn !== lastXray) {
        lastXray = xrayOn;
        for (const mat of stdMaterials) {
          mat.wireframe = xrayOn;
          mat.transparent = xrayOn || mat === busFrame.material;
          mat.opacity = xrayOn ? 0.42 : mat === busFrame.material ? 0.9 : 1;
          mat.needsUpdate = true;
        }
      }

      const sel = activeLayerRef.current;
      (Object.keys(layerEdgeMap) as ChipLayerId[]).forEach((lid) => {
        const em = layerEdgeMap[lid];
        if (sel === lid) {
          em.color.setHex(0xe8ecf2);
          em.opacity = 1;
        } else if (xrayOn) {
          em.color.setHex(lid === 'ihs' ? 0xe8ecf2 : 0xc8ced8);
          em.opacity = sel ? 0.35 : 0.88;
        } else {
          em.color.setHex(lid === 'die' || lid === 'bus' ? 0xc8ced8 : 0xe8ecf2);
          em.opacity = sel ? 0.25 : lid === 'bus' ? 0.26 : 0.55;
        }
      });

      emeraldGlowMat.emissiveIntensity = (xrayOn ? 1.8 : 0.9) + curExplode * 1.1;
      underLight.intensity = (xrayOn ? 5.2 : 3.2) + curExplode * 3.8;

      renderer.render(scene, camera);
      startLoop();
    };
    tick();

    return () => {
      stopLoop();
      if (scrollRaf) window.cancelAnimationFrame(scrollRaf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      document.removeEventListener('visibilitychange', onVisibility);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      if (resizeTimer) window.clearTimeout(resizeTimer);
      ro.disconnect();
      io.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onDown);
      renderer.domElement.removeEventListener('pointermove', onMove);
      renderer.domElement.removeEventListener('pointerup', onUp);
      renderer.domElement.removeEventListener('pointercancel', onUp);
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).geometry) (obj as THREE.Mesh).geometry.dispose();
        const mat = (obj as THREE.Mesh).material;
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
        else if (mat) mat.dispose();
      });
      ihsTex.dispose();
      subTex.dispose();
      dieTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [webglFailed]);

  if (webglFailed) {
    return (
      <img
        src={MEDIA_ASSETS.heroChip.src}
        alt={MEDIA_ASSETS.heroChip.alt}
        className="h-full w-full object-cover object-center"
      />
    );
  }

  const isManual = chipExplodeOverride !== null;
  const selectedSpec = activeChipLayer
    ? CHIP_LAYERS.find((l) => l.id === activeChipLayer) ?? null
    : null;

  const toggleManualExplode = () => {
    playClick();
    if (!isManual) {
      setChipExplodeOverride(explodePct > 45 ? 0 : 0.96);
    } else if (chipExplodeOverride !== null && chipExplodeOverride > 0.5) {
      setChipExplodeOverride(0);
    } else {
      setChipExplodeOverride(0.96);
    }
  };

  const resetScrollSync = () => {
    playClick();
    setChipExplodeOverride(null);
    selectChipLayer(null, false);
  };

  const handleSelectLayer = (id: ChipLayerId) => {
    playClick();
    if (activeChipLayer === id) {
      selectChipLayer(null, false);
      return;
    }
    const spec = CHIP_LAYERS.find((l) => l.id === id);
    if (spec) {
      setChipExplodeOverride(spec.explodeTarget);
    }
    selectChipLayer(id, true);
  };

  return (
    <div
      className={`relative h-full w-full transition-colors duration-300 ${
        xrayMode
          ? 'bg-[radial-gradient(ellipse_at_50%_42%,rgba(255,255,255,0.08)_0%,rgba(6,6,8,0.96)_66%,#010102_100%)]'
          : 'bg-[radial-gradient(ellipse_at_50%_42%,rgba(190,198,210,0.16)_0%,rgba(8,8,10,0.96)_68%,#020203_100%)]'
      }`}
    >
      {/* Three.js mount container */}
      <div
        ref={hostRef}
        className="h-full w-full cursor-grab touch-pan-y touch-pinch-zoom active:cursor-grabbing"
        aria-label="Interactive 3D exploded NEXORA processor. Drag to orbit, scroll to explode, or click a layer to inspect."
      />

      {/* Interactive Right Layer Telemetry Stack (Desktop) */}
      <div className="absolute top-1/2 right-4 z-10 hidden -translate-y-1/2 flex-col gap-1.5 sm:right-6 md:flex">
        {CHIP_LAYERS.map((layer) => {
          const isSelected = activeChipLayer === layer.id;
          const active = isSelected || explodePct > 22;
          return (
            <button
              key={layer.id}
              type="button"
              onClick={() => handleSelectLayer(layer.id)}
              className={`flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-left backdrop-blur-md transition-all duration-200 ${
                isSelected
                  ? 'border-[#d8dce3] bg-[#1a1c22]/90 text-[#f5f6f8] shadow-[0_8px_24px_-12px_rgba(232,236,242,0.55)]'
                  : active
                    ? 'border-[#d8dce3]/35 bg-[#060608]/72 text-[#f5f6f8] hover:border-[#d8dce3]/70'
                    : 'border-[#c8ced8]/16 bg-[#060608]/50 text-[#9399a6] hover:border-[#d8dce3]/45 hover:text-[#f5f6f8]'
              }`}
            >
              <span className="font-mono-tech text-[9.5px] text-[#d8dce3]">{layer.code}</span>
              <div className="leading-tight">
                <div className="font-mono-tech text-[9.5px] font-medium tracking-[0.12em]">
                  {layer.name}
                </div>
                <div className="text-[8.5px] text-[#9399a6]">{layer.role}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Compact Mobile Layer Pills (<md screens) */}
      {!selectedSpec && (
        <div className="absolute bottom-4 left-3 z-10 flex items-center gap-1 md:hidden">
          {CHIP_LAYERS.map((layer) => (
            <button
              key={layer.id}
              type="button"
              onClick={() => handleSelectLayer(layer.id)}
              className="rounded-full border border-[#c8ced8]/22 bg-[#060608]/82 px-2 py-1 font-mono-tech text-[9px] text-[#c8ced8] backdrop-blur-md active:border-[#d8dce3]"
            >
              {layer.code}
            </button>
          ))}
        </div>
      )}

      {/* Inline Layer Spec Card (when a layer is clicked) */}
      {selectedSpec && (
        <div className="absolute bottom-14 left-4 z-20 w-[min(320px,calc(100%-2rem))] rounded-2xl border border-[#d8dce3]/45 bg-[#050507]/92 p-3.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.92)] backdrop-blur-xl sm:bottom-14 sm:left-6">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="font-mono-tech text-[9.5px] tracking-[0.14em] text-[#d8dce3] uppercase">
                N1 // LAYER {selectedSpec.code}
              </div>
              <div className="font-display text-sm font-semibold text-[#f5f6f8]">
                {selectedSpec.name}{' '}
                <span className="font-normal text-[#c8ced8]">· {selectedSpec.role}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => selectChipLayer(null, false)}
              aria-label="Close layer spec"
              className="rounded-md p-1 text-[#9399a6] hover:bg-[#1a1c22] hover:text-[#f5f6f8]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <p className="mt-1.5 line-clamp-2 text-[11px] leading-relaxed text-[#9399a6]">
            {selectedSpec.summary}
          </p>
          <div className="mt-2.5 grid grid-cols-2 gap-1.5">
            {selectedSpec.specs.slice(0, 2).map((s) => (
              <div
                key={s.label}
                className="rounded-lg border border-[#c8ced8]/14 bg-[#0c0d10]/75 px-2 py-1.5"
              >
                <div className="font-mono-tech text-[8.5px] text-[#9399a6] uppercase">
                  {s.label}
                </div>
                <div className="truncate font-mono-tech text-[10px] text-[#f5f6f8]">
                  {s.value}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-2.5 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => openAxiom()}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#d8dce3]/45 bg-[#1a1c22]/85 px-3 py-1 text-[10.5px] font-medium text-[#d8dce3] transition hover:border-[#d8dce3] hover:text-[#f5f6f8]"
            >
              <Sparkles className="h-3 w-3" />
              <span>Inspect in AXIOM</span>
            </button>
            <span className="font-mono-tech text-[9px] text-[#c8ced8]/80">LIVE SYNC</span>
          </div>
        </div>
      )}

      {/* Subtle Bottom-Right Interactive Control Chip */}
      <div className="absolute right-4 bottom-4 z-10 flex items-center gap-2 sm:right-6 sm:bottom-5">
        {isManual && (
          <button
            type="button"
            onClick={resetScrollSync}
            title="Sync explosion with scroll"
            className="inline-flex items-center gap-1 rounded-full border border-[#c8ced8]/25 bg-[#060608]/80 px-2.5 py-1.5 font-mono-tech text-[9.5px] tracking-[0.12em] text-[#9399a6] uppercase backdrop-blur-md transition hover:border-[#d8dce3]/50 hover:text-[#f5f6f8]"
          >
            <RotateCcw className="h-3 w-3" />
            <span className="hidden sm:inline">Scroll Sync</span>
          </button>
        )}
        <button
          type="button"
          onClick={toggleManualExplode}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#d8dce3]/40 bg-[#060608]/82 px-3 py-1.5 font-mono-tech text-[10px] tracking-[0.14em] text-[#f5f6f8] uppercase backdrop-blur-md transition hover:border-[#d8dce3]/80 hover:bg-[#111216]"
        >
          <Layers className="h-3.5 w-3.5 text-[#d8dce3]" />
          <span>{explodePct > 45 ? 'Assemble' : 'Explode'}</span>
          <span className="text-[#c8ced8]">{explodePct}%</span>
        </button>
      </div>

      {/* Subtle Drag Hint */}
      <div className="pointer-events-none absolute bottom-4 left-4 hidden items-center gap-2 font-mono-tech text-[9.5px] tracking-[0.16em] text-[#9399a6]/80 uppercase sm:bottom-5 sm:left-6 sm:flex">
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            xrayMode ? 'bg-[#d8dce3]' : 'bg-[#cfd5de]'
          }`}
        />
        <span>
          {xrayMode
            ? 'CAD Blueprint · Click any layer'
            : 'Drag to orbit · Click layer to inspect'}
        </span>
      </div>
    </div>
  );
}
