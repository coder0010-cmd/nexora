import { Layers, RotateCcw } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { MEDIA_ASSETS } from '../../data';

function createHeatspreaderTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const ctx = c.getContext('2d');
  if (ctx) {
    // Brushed obsidian-emerald titanium surface
    const g = ctx.createLinearGradient(0, 0, 1024, 1024);
    g.addColorStop(0, '#132520');
    g.addColorStop(0.5, '#0b1815');
    g.addColorStop(1, '#10211c');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 1024, 1024);

    // Subtle micro-brushed horizontal grain
    for (let y = 0; y < 1024; y += 2) {
      const a = 0.015 + Math.random() * 0.02;
      ctx.fillStyle = `rgba(155,203,176,${a.toFixed(3)})`;
      ctx.fillRect(0, y, 1024, 1);
    }

    // Laser-etched champagne border frame
    ctx.strokeStyle = 'rgba(197, 170, 120, 0.55)';
    ctx.lineWidth = 4;
    ctx.strokeRect(56, 56, 912, 912);

    ctx.strokeStyle = 'rgba(155, 203, 176, 0.25)';
    ctx.lineWidth = 2;
    ctx.strokeRect(84, 84, 856, 856);

    // Corner calibration brackets
    const drawCorner = (x: number, y: number, sx: number, sy: number) => {
      ctx.strokeStyle = 'rgba(197, 170, 120, 0.85)';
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
    ctx.fillStyle = 'rgba(197, 170, 120, 0.82)';
    ctx.font = '600 26px "JetBrains Mono", monospace';
    ctx.fillText('NEURAL ARCHITECTURE // REV 04', 512, 340);

    ctx.fillStyle = 'rgba(240, 242, 233, 0.94)';
    ctx.font = '700 108px "Manrope", system-ui, sans-serif';
    ctx.fillText('NEXORA', 512, 505);

    ctx.fillStyle = 'rgba(155, 203, 176, 0.9)';
    ctx.font = '500 54px "JetBrains Mono", monospace';
    ctx.fillText('CORE · N1', 512, 592);

    ctx.strokeStyle = 'rgba(197, 170, 120, 0.48)';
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
  tex.anisotropy = 4;
  return tex;
}

function createSubstrateTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#071713';
    ctx.fillRect(0, 0, 1024, 1024);

    // Subtle dark solder-mask grid
    ctx.strokeStyle = 'rgba(54, 131, 99, 0.16)';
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
        ctx.strokeStyle = isGold ? 'rgba(197, 170, 120, 0.55)' : 'rgba(54, 131, 99, 0.58)';
        ctx.lineWidth = isGold ? 2.4 : 1.6;
        ctx.beginPath();
        ctx.moveTo(x0, -140);
        ctx.lineTo(x0, -240);
        ctx.lineTo(x1, -340);
        ctx.lineTo(x1, -468);
        ctx.stroke();

        // Via pad dot
        ctx.fillStyle = isGold ? 'rgba(197, 170, 120, 0.85)' : 'rgba(155, 203, 176, 0.65)';
        ctx.beginPath();
        ctx.arc(x1, -468, isGold ? 4.2 : 2.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Perimeter decoupling capacitors
    for (let i = 104; i <= 920; i += 36) {
      ctx.fillStyle = '#c5aa78';
      ctx.fillRect(i - 4, 30, 8, 12);
      ctx.fillRect(i - 4, 982, 8, 12);
      ctx.fillRect(30, i - 4, 12, 8);
      ctx.fillRect(982, i - 4, 12, 8);
    }

    // Center socket cutout
    ctx.fillStyle = '#040e0b';
    ctx.fillRect(332, 332, 360, 360);
    ctx.strokeStyle = 'rgba(197, 170, 120, 0.6)';
    ctx.lineWidth = 3;
    ctx.strokeRect(332, 332, 360, 360);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createSiliconDieTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  if (ctx) {
    const g = ctx.createLinearGradient(0, 0, 512, 512);
    g.addColorStop(0, '#0a2b22');
    g.addColorStop(0.5, '#123d32');
    g.addColorStop(1, '#081e19');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 512);

    // 4 quad-core micro-chiplets etched cleanly
    const drawBlock = (x: number, y: number, w: number, h: number, accent: string) => {
      ctx.fillStyle = 'rgba(5, 18, 14, 0.85)';
      ctx.fillRect(x, y, w, h);
      ctx.strokeStyle = accent;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x, y, w, h);
      for (let rx = x + 10; rx < x + w - 8; rx += 12) {
        ctx.fillStyle = 'rgba(155, 203, 176, 0.22)';
        ctx.fillRect(rx, y + 10, 6, h - 20);
      }
    };
    drawBlock(28, 28, 212, 160, 'rgba(155, 203, 176, 0.65)');
    drawBlock(272, 28, 212, 160, 'rgba(155, 203, 176, 0.65)');
    drawBlock(28, 324, 212, 160, 'rgba(155, 203, 176, 0.65)');
    drawBlock(272, 324, 212, 160, 'rgba(155, 203, 176, 0.65)');
    // Central neural fabric crossbar in champagne gold
    drawBlock(64, 212, 384, 88, 'rgba(197, 170, 120, 0.85)');
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

const LAYER_META = [
  { id: '01', name: 'IHS LID', role: 'Titanium Spreader' },
  { id: '02', name: 'N1 DIE', role: '3nm Quad Chiplets' },
  { id: '03', name: 'BUS', role: 'Power & Trace Plane' },
  { id: '04', name: 'BGA', role: 'Gold Pin Substrate' },
];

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
  const hostRef = useRef<HTMLDivElement | null>(null);
  const manualExplodeRef = useRef<number | null>(null);
  const [explodePct, setExplodePct] = useState(0);
  const [isManual, setIsManual] = useState(false);
  const [webglFailed] = useState(() => !hasWebGLSupport());

  useEffect(() => {
    if (webglFailed) return;
    const container = hostRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 2, 0.1, 60);
    camera.position.set(0, 3.6, 8.2);
    camera.lookAt(0, 0.15, 0);

    // Calm luxury studio lighting (champagne key + emerald-mint rim)
    scene.add(new THREE.HemisphereLight(0xd9e8df, 0x091814, 0.95));
    const keyLight = new THREE.DirectionalLight(0xffe9c2, 2.35);
    keyLight.position.set(5.5, 8.0, 5.0);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0x9bcbb0, 1.65);
    rimLight.position.set(-6.0, 4.0, -4.5);
    scene.add(rimLight);
    const underLight = new THREE.PointLight(0x368363, 4.5, 11);
    underLight.position.set(0, -1.5, 1.5);
    scene.add(underLight);

    const root = new THREE.Group();
    root.rotation.set(0.28, -0.58, 0);
    scene.add(root);

    // Textures
    const ihsTex = createHeatspreaderTexture();
    const subTex = createSubstrateTexture();
    const dieTex = createSiliconDieTexture();

    // Shared materials
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xc5aa78,
      metalness: 0.92,
      roughness: 0.24,
    });
    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: 0x0f221d,
      metalness: 0.85,
      roughness: 0.28,
    });
    const emeraldGlowMat = new THREE.MeshStandardMaterial({
      color: 0x368363,
      emissive: 0x2c9b72,
      emissiveIntensity: 1.35,
      metalness: 0.4,
      roughness: 0.2,
    });

    // === LAYER 0: PCB Interposer + Gold BGA Solder Ball Grid ===
    const layerSub = new THREE.Group();
    const pcbGeo = new THREE.BoxGeometry(4.2, 0.14, 4.2);
    const pcbSideMat = new THREE.MeshStandardMaterial({ color: 0x091a16, metalness: 0.55, roughness: 0.45 });
    const pcbTopMat = new THREE.MeshStandardMaterial({ map: subTex, metalness: 0.42, roughness: 0.36 });
    const pcbMesh = new THREE.Mesh(pcbGeo, [pcbSideMat, pcbSideMat, pcbTopMat, pcbSideMat, pcbSideMat, pcbSideMat]);
    layerSub.add(pcbMesh);

    // Thin gold PCB trim
    const trimSub = new THREE.LineSegments(
      new THREE.EdgesGeometry(pcbGeo),
      new THREE.LineBasicMaterial({ color: 0xc5aa78, transparent: true, opacity: 0.42 }),
    );
    layerSub.add(trimSub);

    // 14x14 Instanced BGA gold solder balls beneath substrate
    const gridN = 14;
    const pinGeo = new THREE.SphereGeometry(0.055, 8, 8);
    const pins = new THREE.InstancedMesh(pinGeo, goldMat, gridN * gridN);
    const dummy = new THREE.Object3D();
    let idx = 0;
    for (let ix = 0; ix < gridN; ix++) {
      for (let iz = 0; iz < gridN; iz++) {
        dummy.position.set(
          (ix / (gridN - 1) - 0.5) * 3.7,
          -0.11,
          (iz / (gridN - 1) - 0.5) * 3.7,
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
      new THREE.BoxGeometry(3.45, 0.045, 3.45),
      new THREE.MeshStandardMaterial({
        color: 0x0b221c,
        metalness: 0.78,
        roughness: 0.25,
        transparent: true,
        opacity: 0.9,
      }),
    );
    layerBus.add(busFrame);

    // Glowing gold & emerald bus bars radiating toward center
    const pulseMeshes: Array<{ mesh: THREE.Mesh; axis: 'x' | 'z'; dir: number; offset: number; speed: number }> = [];
    const pulseGeo = new THREE.BoxGeometry(0.18, 0.032, 0.032);
    for (let side = 0; side < 4; side++) {
      for (let k = -2; k <= 2; k++) {
        const isX = side % 2 === 0;
        const dir = side < 2 ? 1 : -1;
        const off = k * 0.28;
        const barGeo = isX ? new THREE.BoxGeometry(1.15, 0.018, 0.028) : new THREE.BoxGeometry(0.028, 0.018, 1.15);
        const bar = new THREE.Mesh(barGeo, k === 0 ? goldMat : darkMetalMat);
        if (isX) bar.position.set(dir * 1.1, 0.032, off);
        else bar.position.set(off, 0.032, dir * 1.1);
        layerBus.add(bar);

        const pMesh = new THREE.Mesh(
          pulseGeo,
          new THREE.MeshBasicMaterial({ color: k % 2 === 0 ? 0x9bcbb0 : 0xc5aa78 }),
        );
        if (!isX) pMesh.rotation.y = Math.PI / 2;
        layerBus.add(pMesh);
        pulseMeshes.push({
          mesh: pMesh,
          axis: isX ? 'x' : 'z',
          dir,
          offset: off,
          speed: 0.55 + Math.abs(k) * 0.14 + side * 0.05,
        });
      }
    }
    root.add(layerBus);

    // === LAYER 2: Core Silicon Die + Dual HBM3E Stacks ===
    const layerDie = new THREE.Group();
    const interposer = new THREE.Mesh(new THREE.BoxGeometry(2.65, 0.07, 2.25), darkMetalMat);
    layerDie.add(interposer);

    const dieGeo = new THREE.BoxGeometry(1.45, 0.14, 1.45);
    const dieTopMat = new THREE.MeshStandardMaterial({
      map: dieTex,
      metalness: 0.72,
      roughness: 0.22,
      emissive: 0x0e3d2d,
      emissiveIntensity: 0.55,
    });
    const dieMesh = new THREE.Mesh(dieGeo, [darkMetalMat, darkMetalMat, dieTopMat, darkMetalMat, darkMetalMat, darkMetalMat]);
    dieMesh.position.y = 0.105;
    layerDie.add(dieMesh);

    // Subtle central champagne core frame
    layerDie.add(
      new THREE.LineSegments(
        new THREE.EdgesGeometry(dieGeo),
        new THREE.LineBasicMaterial({ color: 0x9bcbb0, transparent: true, opacity: 0.75 }),
      ).translateY(0.105),
    );

    // Dual HBM3E memory stacks flanking the silicon die
    const hbmGeo = new THREE.BoxGeometry(0.4, 0.16, 0.62);
    for (const sx of [-1.02, 1.02]) {
      for (const sz of [-0.42, 0.42]) {
        const stack = new THREE.Mesh(hbmGeo, darkMetalMat);
        stack.position.set(sx, 0.115, sz);
        layerDie.add(stack);
        const cap = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.02, 0.54), emeraldGlowMat);
        cap.position.set(sx, 0.2, sz);
        layerDie.add(cap);
      }
    }
    root.add(layerDie);

    // === LAYER 3: Brushed Titanium Integrated Heatspreader (IHS) ===
    const layerIhs = new THREE.Group();
    const ihsGeo = new THREE.BoxGeometry(3.25, 0.18, 3.25);
    const ihsTopMat = new THREE.MeshStandardMaterial({
      map: ihsTex,
      metalness: 0.76,
      roughness: 0.28,
    });
    const ihsSideMat = new THREE.MeshStandardMaterial({
      color: 0x183029,
      metalness: 0.88,
      roughness: 0.26,
    });
    const ihsMesh = new THREE.Mesh(ihsGeo, [ihsSideMat, ihsSideMat, ihsTopMat, ihsSideMat, ihsSideMat, ihsSideMat]);
    layerIhs.add(ihsMesh);
    const ihsEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(ihsGeo),
      new THREE.LineBasicMaterial({ color: 0xc5aa78, transparent: true, opacity: 0.55 }),
    );
    layerIhs.add(ihsEdges);
    root.add(layerIhs);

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
      color: 0xc5aa78,
      size: 0.04,
      transparent: true,
      opacity: 0.35,
    });
    scene.add(new THREE.Points(starGeo, starMat));

    // Sizing
    const resize = () => {
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 360;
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
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    // Pointer drag orbit (calm damped inertia)
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let targetRotY = -0.58;
    let targetRotX = 0.28;
    let rotY = -0.58;
    let rotX = 0.28;
    let curExplode = 0;

    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      renderer.domElement.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      targetRotY += dx * 0.0065;
      targetRotX = Math.max(-0.1, Math.min(0.95, targetRotX + dy * 0.0055));
    };
    const onUp = () => {
      dragging = false;
    };

    renderer.domElement.addEventListener('pointerdown', onDown);
    renderer.domElement.addEventListener('pointermove', onMove);
    renderer.domElement.addEventListener('pointerup', onUp);
    renderer.domElement.addEventListener('pointercancel', onUp);

    // Pause when scrolled out of view
    let visible = true;
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    io.observe(container);

    let rafId = 0;
    let lastPctUpdate = 0;
    const clock = new THREE.Clock();

    const tick = () => {
      rafId = window.requestAnimationFrame(tick);
      if (!visible) return;

      const t = clock.getElapsedTime();

      // Compute explosion progress: manual override OR smooth scroll progress
      let goalExplode = 0.18;
      if (manualExplodeRef.current !== null) {
        goalExplode = manualExplodeRef.current;
      } else {
        const rect = container.getBoundingClientRect();
        const vh = window.innerHeight || 900;
        // Start slightly assembled at top, smoothly explode as visitor scrolls hero upward
        const scrolled = Math.max(0, Math.min(1, (vh * 0.38 - rect.top) / (vh * 0.72)));
        goalExplode = scrolled;
      }

      curExplode += (goalExplode - curExplode) * (prefersReduced ? 1 : 0.075);

      if (Math.abs(curExplode * 100 - lastPctUpdate) > 1.5) {
        lastPctUpdate = curExplode * 100;
        setExplodePct(Math.round(lastPctUpdate));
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
      emeraldGlowMat.emissiveIntensity = 0.9 + curExplode * 1.1;
      underLight.intensity = 3.2 + curExplode * 3.8;

      renderer.render(scene, camera);
    };
    tick();

    return () => {
      window.cancelAnimationFrame(rafId);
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

  const toggleManualExplode = () => {
    if (!isManual) {
      const nextVal = explodePct > 45 ? 0 : 1;
      manualExplodeRef.current = nextVal;
      setIsManual(true);
    } else if (manualExplodeRef.current !== null && manualExplodeRef.current > 0.5) {
      manualExplodeRef.current = 0;
    } else {
      manualExplodeRef.current = 1;
    }
  };

  const resetScrollSync = () => {
    manualExplodeRef.current = null;
    setIsManual(false);
  };

  return (
    <div className="relative h-full w-full bg-[radial-gradient(ellipse_at_50%_42%,rgba(28,74,59,0.52)_0%,rgba(8,26,22,0.96)_68%,#05100d_100%)]">
      {/* Three.js mount container */}
      <div
        ref={hostRef}
        className="h-full w-full cursor-grab touch-none active:cursor-grabbing"
        aria-label="Interactive 3D exploded NEXORA processor. Drag to orbit or scroll to separate layers."
      />

      {/* Minimal Right Layer Telemetry Stack (Desktop) */}
      <div className="pointer-events-none absolute top-1/2 right-4 hidden -translate-y-1/2 flex-col gap-1.5 sm:right-6 md:flex">
        {LAYER_META.map((layer) => {
          const active = explodePct > 22;
          return (
            <div
              key={layer.id}
              className={`flex items-center gap-2 rounded-lg border px-2.5 py-1 backdrop-blur-md transition-all duration-300 ${
                active
                  ? 'border-[#C5AA78]/40 bg-[#081A16]/72 text-[#F0F2E9]'
                  : 'border-[#9BCBB0]/14 bg-[#081A16]/45 text-[#A5B5AA]'
              }`}
            >
              <span className="font-mono-tech text-[9.5px] text-[#C5AA78]">{layer.id}</span>
              <div className="leading-tight">
                <div className="font-mono-tech text-[9.5px] font-medium tracking-[0.12em]">
                  {layer.name}
                </div>
                <div className="text-[8.5px] text-[#A5B5AA]">{layer.role}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Subtle Bottom-Right Interactive Control Chip */}
      <div className="absolute right-4 bottom-4 z-10 flex items-center gap-2 sm:right-6 sm:bottom-5">
        {isManual && (
          <button
            type="button"
            onClick={resetScrollSync}
            title="Sync explosion with scroll"
            className="inline-flex items-center gap-1 rounded-full border border-[#9BCBB0]/25 bg-[#081A16]/80 px-2.5 py-1.5 font-mono-tech text-[9.5px] tracking-[0.12em] text-[#A5B5AA] uppercase backdrop-blur-md transition hover:border-[#C5AA78]/50 hover:text-[#F0F2E9]"
          >
            <RotateCcw className="h-3 w-3" />
            <span className="hidden sm:inline">Scroll Sync</span>
          </button>
        )}
        <button
          type="button"
          onClick={toggleManualExplode}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#C5AA78]/40 bg-[#081A16]/82 px-3 py-1.5 font-mono-tech text-[10px] tracking-[0.14em] text-[#F0F2E9] uppercase backdrop-blur-md transition hover:border-[#C5AA78]/80 hover:bg-[#112D25]"
        >
          <Layers className="h-3.5 w-3.5 text-[#C5AA78]" />
          <span>{explodePct > 45 ? 'Assemble' : 'Explode'}</span>
          <span className="text-[#9BCBB0]">{explodePct}%</span>
        </button>
      </div>

      {/* Subtle Drag Hint */}
      <div className="pointer-events-none absolute bottom-4 left-4 hidden items-center gap-2 font-mono-tech text-[9.5px] tracking-[0.16em] text-[#A5B5AA]/80 uppercase sm:bottom-5 sm:left-6 sm:flex">
        <span className="h-1.5 w-1.5 rounded-full bg-[#368363]" />
        <span>Drag to orbit · Scroll to explode</span>
      </div>
    </div>
  );
}
