import { Layers, Minus, Pause, Play, Plus, RotateCcw, Waves } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface SemiconductorCore3DProps {
  className?: string;
}

const ChipFallback: React.FC = () => (
  <svg
    viewBox="0 0 800 800"
    className="h-full w-full object-cover"
    role="img"
    aria-label="NEXORA 3D semiconductor processor architecture"
  >
    <defs>
      <radialGradient id="nxChipHalo" cx="56%" cy="50%" r="48%">
        <stop offset="0%" stopColor="#e4e8ee" stopOpacity="0.16" />
        <stop offset="45%" stopColor="#1a1c22" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#060608" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width="800" height="800" fill="#060608" />
    <circle cx="448" cy="400" r="350" fill="url(#nxChipHalo)" />
    <g transform="translate(448,400) rotate(-18) scale(1,0.62)">
      <rect x="-150" y="-150" width="300" height="300" rx="18" fill="#111216" stroke="#c8ced8" strokeOpacity="0.5" strokeWidth="2" />
      <rect x="-90" y="-90" width="180" height="180" rx="10" fill="#060608" stroke="#e4e8ee" strokeOpacity="0.8" strokeWidth="2" />
      <rect x="-56" y="-56" width="112" height="112" rx="6" fill="#1a1c22" stroke="#d8dce3" strokeOpacity="0.5" strokeWidth="1.5" />
    </g>
    <ellipse cx="448" cy="400" rx="280" ry="110" fill="none" stroke="#c8ced8" strokeOpacity="0.25" strokeWidth="1.2" strokeDasharray="6 8" />
  </svg>
);

// Custom GLSL Silicon Die Lithography Shader (micro-circuit grid + traveling data pulses + platinum rim)
const DIE_VERT = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  void main() {
    vUv = uv;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const DIE_FRAG = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  uniform float uTime;
  uniform float uClockBoost;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(vViewPos);
    float ndv = max(dot(N, V), 0.0);
    float fresnel = pow(1.0 - ndv, 3.0);

    // Macro core tiles (8x8 compute array)
    vec2 tileUv = vUv * 8.0;
    vec2 tileId = floor(tileUv);
    vec2 fTile = fract(tileUv);
    float border = step(0.92, fTile.x) + step(0.92, fTile.y) + step(fTile.x, 0.06) + step(fTile.y, 0.06);
    border = clamp(border, 0.0, 1.0);

    // Fine transistor trace grid inside each tile
    vec2 subGrid = fract(vUv * 48.0);
    float fineTrace = clamp(step(0.90, subGrid.x) + step(0.90, subGrid.y), 0.0, 1.0);

    // Traveling clock signal pulses along orthogonal buses
    float seed = hash21(tileId);
    float speed = 0.7 + uClockBoost * 0.9;
    float pulseX = smoothstep(0.92, 1.0, sin((vUv.x * 16.0 - uTime * speed + seed * 6.2831)));
    float pulseY = smoothstep(0.93, 1.0, sin((vUv.y * 16.0 + uTime * speed * 0.85 + seed * 3.1415)));
    float tileActivity = 0.25 + 0.75 * smoothstep(0.35, 0.95, sin(uTime * (0.9 + seed * 1.4) + seed * 12.0));

    // Stealth Matte Black x Brushed Graphite x Platinum palette
    vec3 baseObsidian = vec3(0.032, 0.034, 0.042);
    vec3 graphite = vec3(0.11, 0.12, 0.145);
    vec3 silver = vec3(0.76, 0.79, 0.84);
    vec3 platinum = vec3(0.93, 0.95, 0.98);
    vec3 iceTint = vec3(0.68, 0.74, 0.84);

    vec3 col = mix(baseObsidian, graphite, 0.35 + seed * 0.35);
    col += silver * fineTrace * 0.095;
    col += platinum * border * (0.14 + tileActivity * 0.22);
    col += mix(silver, platinum, 0.65) * (pulseX + pulseY) * border * (0.45 + 0.5 * uClockBoost);
    col += iceTint * fresnel * 0.58;

    gl_FragColor = vec4(col, 1.0);
  }
`;

// Curved electromagnetic silicon bus field grid (Dark Matter-inspired geometry)
const FIELD_VERT = /* glsl */ `
  uniform float uTime;
  uniform float uStrength;
  varying float vDist;
  varying float vRipple;
  void main() {
    vec3 p = position;
    float r = length(p.xz);
    vDist = r;
    float recess = -1.65 * uStrength / sqrt(r * r + 2.2);
    float ripple = sin(r * 2.1 - uTime * 1.85) * 0.055 * exp(-r * 0.18) * uStrength;
    p.y += recess + ripple;
    vRipple = ripple;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const FIELD_FRAG = /* glsl */ `
  varying float vDist;
  varying float vRipple;
  uniform float uStrength;
  void main() {
    float fadeOut = 1.0 - smoothstep(4.2, 10.2, vDist);
    float fadeIn = smoothstep(0.9, 2.2, vDist);
    float alpha = fadeOut * fadeIn * (0.28 + 0.16 * uStrength);
    float nearCenter = 1.0 - smoothstep(1.2, 4.8, vDist);
    vec3 graphite = vec3(0.45, 0.48, 0.54);
    vec3 platinum = vec3(0.88, 0.90, 0.94);
    vec3 col = mix(graphite, platinum, nearCenter * 0.78);
    col += vec3(0.95, 0.97, 1.0) * clamp(vRipple * 10.0, 0.0, 0.42);
    gl_FragColor = vec4(col, alpha);
  }
`;

// GPU Particle field representing high-speed data packets & electron flux
const PACKET_VERT = /* glsl */ `
  attribute float aRadius;
  attribute float aAngle;
  attribute float aSpeed;
  attribute float aSize;
  attribute float aBand;
  attribute float aPhase;
  attribute vec3 aColor;

  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uExplode;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float ang = aAngle + uTime * aSpeed;
    vec3 pos;
    if (aBand < 0.5) {
      // Orbital bus stream around silicon package
      float rad = aRadius * (1.0 + uExplode * 0.14);
      pos = vec3(cos(ang) * rad, sin(ang * 2.0 + aPhase) * (0.2 + uExplode * 0.45), sin(ang) * rad);
    } else {
      // Vertical TSV data stream rising between exploded layers
      float t = fract(aPhase + uTime * aSpeed * 0.42);
      float span = 0.55 + uExplode * 1.45;
      float y = -span + t * span * 2.0;
      pos = vec3(cos(aAngle) * (aRadius * 0.36), y, sin(aAngle) * (aRadius * 0.36));
    }

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    float depth = max(1.5, -mvPos.z);
    float pulse = 0.65 + 0.35 * sin(uTime * 2.4 + aPhase * 5.0);

    vColor = aColor;
    vAlpha = pulse * (aBand < 0.5 ? 0.72 : (0.35 + uExplode * 0.55));
    gl_PointSize = clamp(aSize * uPixelRatio * (10.5 / depth), 1.0, 9.5);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const PACKET_FRAG = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec2 c = gl_PointCoord - vec2(0.5);
    float d = length(c);
    if (d > 0.5) discard;
    float soft = pow(clamp(1.0 - d * 2.0, 0.0, 1.0), 1.9);
    gl_FragColor = vec4(vColor, soft * vAlpha);
  }
`;

export function SemiconductorCore3D({ className = '' }: SemiconductorCore3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglOk, setWebglOk] = useState(true);
  const [exploded, setExploded] = useState(false);
  const [clockBoost, setClockBoost] = useState(true);
  const [playing, setPlaying] = useState(true);

  const stateRef = useRef({
    exploded: false,
    clockBoost: true,
    playing: true,
    targetZoom: 8.2,
    resetRequested: false,
  });

  useEffect(() => {
    stateRef.current.exploded = exploded;
  }, [exploded]);
  useEffect(() => {
    stateRef.current.clockBoost = clockBoost;
  }, [clockBoost]);
  useEffect(() => {
    stateRef.current.playing = playing;
  }, [playing]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isCoarse,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      window.requestAnimationFrame(() => setWebglOk(false));
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, isCoarse ? 1 : 1.5);
    renderer.setPixelRatio(dpr);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.touchAction = 'pan-y';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 2.2, 8.2);

    // Calibrated Stealth Platinum studio lights
    const keyLight = new THREE.DirectionalLight(0xf5f6f8, 2.6);
    keyLight.position.set(5, 8, 5);
    scene.add(keyLight);

    const rimLeft = new THREE.DirectionalLight(0xcfd5de, 2.4);
    rimLeft.position.set(-6, 3, -3);
    scene.add(rimLeft);

    const rimBottom = new THREE.DirectionalLight(0x8e99aa, 1.4);
    rimBottom.position.set(3, -5, 4);
    scene.add(rimBottom);

    const hemi = new THREE.HemisphereLight(0xd8dce3, 0x0b0c0f, 0.85);
    scene.add(hemi);

    const disposables: Array<{ dispose: () => void }> = [];

    const anchor = new THREE.Group();
    scene.add(anchor);

    const root = new THREE.Group();
    root.rotation.set(0.46, -0.52, 0.04);
    anchor.add(root);

    // Materials matching NEXORA Stealth Black x Graphite x Platinum
    const obsidianMat = new THREE.MeshStandardMaterial({
      color: 0x0f1116,
      metalness: 0.82,
      roughness: 0.34,
    });
    const graphiteMat = new THREE.MeshStandardMaterial({
      color: 0x252831,
      metalness: 0.88,
      roughness: 0.28,
    });
    const platinumMat = new THREE.MeshStandardMaterial({
      color: 0xd8dce3,
      metalness: 0.94,
      roughness: 0.18,
    });
    const hbmMat = new THREE.MeshStandardMaterial({
      color: 0x1b1e26,
      metalness: 0.9,
      roughness: 0.22,
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xc8ced8,
      metalness: 0.96,
      roughness: 0.16,
    });
    disposables.push(obsidianMat, graphiteMat, platinumMat, hbmMat, goldMat);

    // LAYER 1: Bottom Organic Substrate + BGA Ball Grid (single InstancedMesh draw call!)
    const substrateLayer = new THREE.Group();
    const subGeo = new THREE.BoxGeometry(3.45, 0.18, 3.45);
    const subMesh = new THREE.Mesh(subGeo, obsidianMat);
    substrateLayer.add(subMesh);

    const subRimGeo = new THREE.EdgesGeometry(subGeo);
    const subRimMat = new THREE.LineBasicMaterial({ color: 0xc8ced8, transparent: true, opacity: 0.4 });
    substrateLayer.add(new THREE.LineSegments(subRimGeo, subRimMat));
    disposables.push(subGeo, subRimGeo, subRimMat);

    const gridN = isCoarse ? 10 : 14;
    const ballGeo = new THREE.SphereGeometry(0.042, 8, 6);
    const balls = new THREE.InstancedMesh(ballGeo, goldMat, gridN * gridN);
    const dummy = new THREE.Object3D();
    let idx = 0;
    for (let x = 0; x < gridN; x++) {
      for (let z = 0; z < gridN; z++) {
        const px = -1.45 + (x / (gridN - 1)) * 2.9;
        const pz = -1.45 + (z / (gridN - 1)) * 2.9;
        dummy.position.set(px, -0.13, pz);
        dummy.updateMatrix();
        balls.setMatrixAt(idx++, dummy.matrix);
      }
    }
    substrateLayer.add(balls);
    disposables.push(ballGeo);

    // Decoupling SMD capacitor array around perimeter
    const smdGeo = new THREE.BoxGeometry(0.09, 0.055, 0.055);
    const smdCount = 32;
    const smds = new THREE.InstancedMesh(smdGeo, platinumMat, smdCount);
    for (let i = 0; i < smdCount; i++) {
      const side = Math.floor(i / 8);
      const t = -1.1 + ((i % 8) / 7) * 2.2;
      if (side === 0) {
        dummy.position.set(t, 0.12, 1.5);
        dummy.rotation.set(0, 0, 0);
      } else if (side === 1) {
        dummy.position.set(t, 0.12, -1.5);
        dummy.rotation.set(0, 0, 0);
      } else if (side === 2) {
        dummy.position.set(1.5, 0.12, t);
        dummy.rotation.set(0, Math.PI / 2, 0);
      } else {
        dummy.position.set(-1.5, 0.12, t);
        dummy.rotation.set(0, Math.PI / 2, 0);
      }
      dummy.updateMatrix();
      smds.setMatrixAt(i, dummy.matrix);
    }
    substrateLayer.add(smds);
    disposables.push(smdGeo);
    root.add(substrateLayer);

    // LAYER 2: Passive Silicon Interposer + Wireframe Trace Plane
    const interposerLayer = new THREE.Group();
    const intGeo = new THREE.BoxGeometry(2.65, 0.09, 2.65);
    const intMesh = new THREE.Mesh(intGeo, graphiteMat);
    interposerLayer.add(intMesh);
    const intEdgeGeo = new THREE.EdgesGeometry(intGeo);
    const intEdgeMat = new THREE.LineBasicMaterial({ color: 0xe4e8ee, transparent: true, opacity: 0.55 });
    interposerLayer.add(new THREE.LineSegments(intEdgeGeo, intEdgeMat));
    interposerLayer.position.y = 0.15;
    root.add(interposerLayer);
    disposables.push(intGeo, intEdgeGeo, intEdgeMat);

    // LAYER 3: Main GLSL Compute Die + Flanking HBM3E Memory Stacks
    const dieLayer = new THREE.Group();
    const dieGeo = new THREE.BoxGeometry(1.56, 0.12, 1.98);
    const dieMat = new THREE.ShaderMaterial({
      vertexShader: DIE_VERT,
      fragmentShader: DIE_FRAG,
      uniforms: {
        uTime: { value: 0 },
        uClockBoost: { value: 1.0 },
      },
    });
    const dieMesh = new THREE.Mesh(dieGeo, dieMat);
    dieLayer.add(dieMesh);
    const dieEdgeGeo = new THREE.EdgesGeometry(dieGeo);
    const dieEdgeMat = new THREE.LineBasicMaterial({ color: 0xf5f6f8, transparent: true, opacity: 0.72 });
    dieLayer.add(new THREE.LineSegments(dieEdgeGeo, dieEdgeMat));
    disposables.push(dieGeo, dieMat, dieEdgeGeo, dieEdgeMat);

    // HBM Stacks (3 per side)
    const hbmGeo = new THREE.BoxGeometry(0.36, 0.24, 0.48);
    const hbmEdgeGeo = new THREE.EdgesGeometry(hbmGeo);
    for (const sx of [-1.06, 1.06]) {
      for (const sz of [-0.64, 0, 0.64]) {
        const stack = new THREE.Mesh(hbmGeo, hbmMat);
        stack.position.set(sx, 0.04, sz);
        dieLayer.add(stack);
        const e = new THREE.LineSegments(hbmEdgeGeo, intEdgeMat);
        e.position.copy(stack.position);
        dieLayer.add(e);
      }
    }
    disposables.push(hbmGeo, hbmEdgeGeo);
    dieLayer.position.y = 0.28;
    root.add(dieLayer);

    // LAYER 4: Machined Platinum Retention Frame / Cutaway Heat Spreader
    const frameLayer = new THREE.Group();
    const railLongGeo = new THREE.BoxGeometry(2.96, 0.08, 0.16);
    const railShortGeo = new THREE.BoxGeometry(0.16, 0.08, 2.64);
    const nRail = new THREE.Mesh(railLongGeo, platinumMat);
    nRail.position.set(0, 0, -1.4);
    const sRail = new THREE.Mesh(railLongGeo, platinumMat);
    sRail.position.set(0, 0, 1.4);
    const eRail = new THREE.Mesh(railShortGeo, platinumMat);
    eRail.position.set(1.4, 0, 0);
    const wRail = new THREE.Mesh(railShortGeo, platinumMat);
    wRail.position.set(-1.4, 0, 0);
    frameLayer.add(nRail, sRail, eRail, wRail);
    frameLayer.position.y = 0.48;
    root.add(frameLayer);
    disposables.push(railLongGeo, railShortGeo);

    // Subtle concentric wafer-calibration rings around the chip
    const ringsGroup = new THREE.Group();
    const rConfigs = [
      { rad: 2.85, tube: 0.011, color: 0xd8dce3, opacity: 0.34, rx: Math.PI / 2, ry: 0 },
      { rad: 3.35, tube: 0.008, color: 0x9399a6, opacity: 0.26, rx: Math.PI / 2.25, ry: 0.22 },
      { rad: 3.8, tube: 0.006, color: 0xf5f6f8, opacity: 0.18, rx: Math.PI / 1.85, ry: -0.25 },
    ];
    for (const rc of rConfigs) {
      const rg = new THREE.TorusGeometry(rc.rad, rc.tube, 8, 128);
      const rm = new THREE.MeshBasicMaterial({
        color: rc.color,
        transparent: true,
        opacity: rc.opacity,
        depthWrite: false,
      });
      const m = new THREE.Mesh(rg, rm);
      m.rotation.set(rc.rx, rc.ry, 0);
      ringsGroup.add(m);
      disposables.push(rg, rm);
    }
    root.add(ringsGroup);

    // Curved Electromagnetic Bus Field Plane (below chip)
    const fieldGeo = new THREE.PlaneGeometry(18.5, 18.5, isCoarse ? 30 : 48, isCoarse ? 30 : 48);
    fieldGeo.rotateX(-Math.PI / 2);
    const fieldMat = new THREE.ShaderMaterial({
      vertexShader: FIELD_VERT,
      fragmentShader: FIELD_FRAG,
      uniforms: {
        uTime: { value: 0 },
        uStrength: { value: 1.0 },
      },
      wireframe: true,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const fieldMesh = new THREE.Mesh(fieldGeo, fieldMat);
    fieldMesh.position.y = -0.35;
    root.add(fieldMesh);
    disposables.push(fieldGeo, fieldMat);

    // GPU-Accelerated Data Packet Particle Streams
    const count = isCoarse ? 1800 : 4800;
    const dummyPos = new Float32Array(count * 3);
    const aRadius = new Float32Array(count);
    const aAngle = new Float32Array(count);
    const aSpeed = new Float32Array(count);
    const aSize = new Float32Array(count);
    const aBand = new Float32Array(count);
    const aPhase = new Float32Array(count);
    const aColor = new Float32Array(count * 3);

    const cWhite = new THREE.Color(0xf5f6f8);
    const cPlat = new THREE.Color(0xcfd5de);
    const cSlate = new THREE.Color(0x7c8698);

    for (let i = 0; i < count; i++) {
      const isTsv = i > count * 0.84;
      aBand[i] = isTsv ? 1.0 : 0.0;
      aRadius[i] = isTsv ? 0.6 + Math.random() * 2.8 : 2.1 + Math.pow(Math.random(), 1.2) * 4.9;
      aAngle[i] = Math.random() * Math.PI * 2;
      aSpeed[i] = isTsv ? 0.5 + Math.random() * 0.7 : 0.28 / Math.sqrt(aRadius[i]);
      aSize[i] = isTsv ? 1.6 + Math.random() * 1.4 : 0.9 + Math.random() * 1.9;
      aPhase[i] = Math.random() * Math.PI * 2;
      const col = i % 5 === 0 ? cWhite : i % 2 === 0 ? cPlat : cSlate;
      aColor[i * 3] = col.r;
      aColor[i * 3 + 1] = col.g;
      aColor[i * 3 + 2] = col.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(dummyPos, 3));
    pGeo.setAttribute('aRadius', new THREE.BufferAttribute(aRadius, 1));
    pGeo.setAttribute('aAngle', new THREE.BufferAttribute(aAngle, 1));
    pGeo.setAttribute('aSpeed', new THREE.BufferAttribute(aSpeed, 1));
    pGeo.setAttribute('aSize', new THREE.BufferAttribute(aSize, 1));
    pGeo.setAttribute('aBand', new THREE.BufferAttribute(aBand, 1));
    pGeo.setAttribute('aPhase', new THREE.BufferAttribute(aPhase, 1));
    pGeo.setAttribute('aColor', new THREE.BufferAttribute(aColor, 3));

    const pMat = new THREE.ShaderMaterial({
      vertexShader: PACKET_VERT,
      fragmentShader: PACKET_FRAG,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: dpr },
        uExplode: { value: 0 },
      },
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const packets = new THREE.Points(pGeo, pMat);
    root.add(packets);
    disposables.push(pGeo, pMat);

    // Responsive sizing
    let lastW = 0;
    let lastH = 0;
    const resize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h || (w === lastW && h === lastH)) return;
      lastW = w;
      lastH = h;
      const aspect = w / h;
      camera.aspect = aspect;
      if (aspect >= 1.25) {
        anchor.position.set(1.75, -0.05, 0);
        stateRef.current.targetZoom = 8.4;
      } else if (aspect >= 0.9) {
        anchor.position.set(0.85, -0.1, 0);
        stateRef.current.targetZoom = 9.8;
      } else {
        anchor.position.set(0, -1.05, 0);
        stateRef.current.targetZoom = 11.4;
      }
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    resize();

    let resizeTimer = 0;
    const ro = new ResizeObserver(() => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 120);
    });
    ro.observe(container);

    // Drag-to-orbit + gentle pointer parallax
    let dragging = false;
    let prevX = 0;
    let prevY = 0;
    let targetRotY = -0.52;
    let targetRotX = 0.46;
    let hoverX = 0;
    let hoverY = 0;

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      hoverX = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 0.2;
      hoverY = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 0.12;
      if (!dragging) return;
      targetRotY += (e.clientX - prevX) * 0.006;
      targetRotX = Math.max(-0.4, Math.min(1.05, targetRotX + (e.clientY - prevY) * 0.005));
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onPointerUp = () => {
      dragging = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    let contextLost = false;
    const onLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
    };
    const onRestored = () => {
      contextLost = false;
    };
    dom.addEventListener('webglcontextlost', onLost);
    dom.addEventListener('webglcontextrestored', onRestored);

    let visible = true;
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    io.observe(container);

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let explodeT = 0;
    let boostT = 1;

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      if (contextLost || document.hidden || !visible) {
        lastTime = now;
        return;
      }
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (stateRef.current.resetRequested) {
        targetRotX = 0.46;
        targetRotY = -0.52;
        stateRef.current.targetZoom = camera.aspect >= 1.25 ? 8.4 : camera.aspect >= 0.9 ? 9.8 : 11.4;
        stateRef.current.resetRequested = false;
      }

      explodeT += ((stateRef.current.exploded ? 1 : 0) - explodeT) * Math.min(1, dt * 5.5);
      boostT += ((stateRef.current.clockBoost ? 1 : 0.25) - boostT) * Math.min(1, dt * 4);

      // Separate architectural silicon stack vertically when exploded
      substrateLayer.position.y = -explodeT * 0.72;
      interposerLayer.position.y = 0.15 - explodeT * 0.1;
      dieLayer.position.y = 0.28 + explodeT * 0.45;
      frameLayer.position.y = 0.48 + explodeT * 1.1;

      const motion = stateRef.current.playing && !prefersReduced ? 1 : 0;
      elapsed += dt * motion;

      dieMat.uniforms.uTime.value = elapsed;
      dieMat.uniforms.uClockBoost.value = boostT;
      fieldMat.uniforms.uTime.value = elapsed;
      fieldMat.uniforms.uStrength.value = boostT;
      pMat.uniforms.uTime.value = elapsed;
      pMat.uniforms.uExplode.value = explodeT;

      if (motion > 0) {
        ringsGroup.rotation.y += dt * 0.08;
        ringsGroup.rotation.z -= dt * 0.025;
      }

      camera.position.z += (stateRef.current.targetZoom - camera.position.z) * Math.min(1, dt * 5);

      root.rotation.y += (targetRotY + hoverX - root.rotation.y) * Math.min(1, dt * 4.5);
      root.rotation.x += (targetRotX + hoverY - root.rotation.x) * Math.min(1, dt * 4.5);

      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(resizeTimer);
      ro.disconnect();
      io.disconnect();
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      dom.removeEventListener('webglcontextlost', onLost);
      dom.removeEventListener('webglcontextrestored', onRestored);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, []);

  const zoom = (delta: number) => {
    stateRef.current.targetZoom = Math.max(5.2, Math.min(14.5, stateRef.current.targetZoom + delta));
  };

  return (
    <div className={`relative h-full w-full ${className}`}>
      {webglOk ? (
        <div
          ref={containerRef}
          className="h-full w-full cursor-grab active:cursor-grabbing"
          aria-label="Interactive 3D NEXORA Semiconductor Processor — drag to orbit"
        />
      ) : (
        <ChipFallback />
      )}

      {/* Minimal platinum instrumentation controls (no backdrop-blur for 60fps smoothness) */}
      <div className="absolute right-4 bottom-5 z-20 flex items-center gap-1.5 sm:right-6 lg:right-10">
        <button
          type="button"
          onClick={() => setExploded((v) => !v)}
          className={`flex items-center gap-1.5 rounded-sm border px-2.5 py-1.5 font-mono-tech text-[10px] tracking-wider uppercase transition-colors ${
            exploded
              ? 'border-[#e4e8ee]/80 bg-[#cfd5de] text-[#060608] font-semibold'
              : 'border-[#c8ced8]/22 bg-[#060608]/90 text-[#cfd5de] hover:border-[#e4e8ee]/55'
          }`}
          title="Explode silicon die layers"
        >
          <Layers className="h-3.5 w-3.5" />
          <span>{exploded ? 'Assembled' : 'Explode'}</span>
        </button>
        <button
          type="button"
          onClick={() => setClockBoost((v) => !v)}
          className={`flex items-center gap-1.5 rounded-sm border px-2.5 py-1.5 font-mono-tech text-[10px] tracking-wider uppercase transition-colors ${
            clockBoost
              ? 'border-[#d8dce3]/50 bg-[#1a1c22]/92 text-[#f5f6f8]'
              : 'border-[#c8ced8]/18 bg-[#060608]/90 text-[#9399a6]'
          }`}
          title="Toggle electromagnetic signal field intensity"
        >
          <Waves className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">{clockBoost ? 'Field High' : 'Field Low'}</span>
        </button>
        <button
          type="button"
          onClick={() => zoom(-1.0)}
          className="rounded-sm border border-[#c8ced8]/20 bg-[#060608]/90 p-1.5 text-[#cfd5de] transition-colors hover:border-[#e4e8ee]/55"
          aria-label="Zoom in"
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => zoom(1.0)}
          className="rounded-sm border border-[#c8ced8]/20 bg-[#060608]/90 p-1.5 text-[#cfd5de] transition-colors hover:border-[#e4e8ee]/55"
          aria-label="Zoom out"
        >
          <Minus className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => setPlaying((v) => !v)}
          className="rounded-sm border border-[#c8ced8]/20 bg-[#060608]/90 p-1.5 text-[#cfd5de] transition-colors hover:border-[#e4e8ee]/55"
          aria-label={playing ? 'Pause simulation' : 'Play simulation'}
        >
          {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
        </button>
        <button
          type="button"
          onClick={() => {
            stateRef.current.resetRequested = true;
            setExploded(false);
            setClockBoost(true);
          }}
          className="rounded-sm border border-[#c8ced8]/20 bg-[#060608]/90 p-1.5 text-[#cfd5de] transition-colors hover:border-[#e4e8ee]/55"
          aria-label="Reset camera"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
