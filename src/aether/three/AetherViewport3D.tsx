import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { buildAircraftAssembly, type AssembledNode } from './buildAircraftAssembly';

interface AetherViewport3DProps {
  moduleIds: string[];
  selectedKey: string | null;
  hiddenSlots: Set<string>;
  explodeAmount: number;
  isolateSelected: boolean;
  xrayMode: boolean;
  showLabels: boolean;
  resetToken: number;
  onSelectKey: (key: string | null, moduleId: string | null) => void;
}

interface LabelDef {
  key: string;
  shortName: string;
  code: string;
}

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

export function AetherViewport3D({
  moduleIds,
  selectedKey,
  hiddenSlots,
  explodeAmount,
  isolateSelected,
  xrayMode,
  showLabels,
  resetToken,
  onSelectKey,
}: AetherViewport3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const labelElsRef = useRef<Map<string, HTMLButtonElement>>(new Map());
  const nodesRef = useRef<AssembledNode[]>([]);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const disposeAssemblyRef = useRef<(() => void) | null>(null);

  const selectedKeyRef = useRef<string | null>(selectedKey);
  const explodeRef = useRef<number>(explodeAmount);
  const hiddenSlotsRef = useRef<Set<string>>(hiddenSlots);
  const isolateRef = useRef<boolean>(isolateSelected);
  const xrayRef = useRef<boolean>(xrayMode);
  const showLabelsRef = useRef<boolean>(showLabels);
  const onSelectRef = useRef(onSelectKey);

  const [webglAvailable] = useState<boolean>(() => detectWebGL());
  const [labelDefs, setLabelDefs] = useState<LabelDef[]>([]);

  useEffect(() => {
    selectedKeyRef.current = selectedKey;
  }, [selectedKey]);
  useEffect(() => {
    explodeRef.current = explodeAmount;
  }, [explodeAmount]);
  useEffect(() => {
    hiddenSlotsRef.current = hiddenSlots;
  }, [hiddenSlots]);
  useEffect(() => {
    isolateRef.current = isolateSelected;
  }, [isolateSelected]);
  useEffect(() => {
    xrayRef.current = xrayMode;
  }, [xrayMode]);
  useEffect(() => {
    showLabelsRef.current = showLabels;
  }, [showLabels]);
  useEffect(() => {
    onSelectRef.current = onSelectKey;
  }, [onSelectKey]);

  // One-time Three.js WebGL studio setup
  useEffect(() => {
    if (!webglAvailable) return;
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const w = Math.max(container.clientWidth, 1);
    const h = Math.max(container.clientHeight, 1);
    const aspect = w / h;

    const camera = new THREE.PerspectiveCamera(38, aspect, 0.1, 100);
    // Pull back extra on embedded mobile portrait viewports so full wingspan frames cleanly
    const distScale = aspect < 1 ? 2.75 : 1.05;
    camera.position.set(6.2 * distScale, 3.8 * distScale, -6.9 * distScale);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minDistance = 2.1;
    controls.maxDistance = 24;
    controls.maxPolarAngle = Math.PI * 0.56;
    controls.target.set(0, 0.05, 0.15);
    controls.update();
    controlsRef.current = controls;

    // Museum-grade aerospace studio lighting (warm key + cool titanium fill + bronze rim)
    const hemi = new THREE.HemisphereLight(0xc9d7e3, 0x161412, 0.9);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff1de, 2.1);
    keyLight.position.set(7.5, 10.0, -6.5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x9ec0d9, 1.05);
    fillLight.position.set(-8.5, 4.5, 4.5);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xc9986b, 1.15);
    rimLight.position.set(0.5, 3.5, 9.0);
    scene.add(rimLight);

    // Raycasting for pointer click selection
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downX = 0;
    let downY = 0;

    const onPointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
    };
    const onPointerUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);

      const pickTargets: THREE.Object3D[] = [];
      for (const n of nodesRef.current) {
        if (n.group.visible) pickTargets.push(n.group);
      }
      const hits = raycaster.intersectObjects(pickTargets, true);
      if (hits.length > 0) {
        const hitObj = hits[0].object;
        const mKey = hitObj.userData.moduleKey as string | undefined;
        const mId = hitObj.userData.moduleId as string | undefined;
        if (mKey && mId) onSelectRef.current(mKey, mId);
      } else {
        onSelectRef.current(null, null);
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    const ro = new ResizeObserver(() => {
      const nw = Math.max(container.clientWidth, 1);
      const nh = Math.max(container.clientHeight, 1);
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    });
    ro.observe(container);

    const tmpWorld = new THREE.Vector3();
    const tmpTargetPos = new THREE.Vector3();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      controls.update();

      const sel = selectedKeyRef.current;
      const explode = explodeRef.current;
      const hidden = hiddenSlotsRef.current;
      const iso = isolateRef.current;
      const xray = xrayRef.current;
      const showLbl = showLabelsRef.current;

      const cw = container.clientWidth;
      const ch = container.clientHeight;

      for (const node of nodesRef.current) {
        const isSelected = node.key === sel;
        const slotHidden = hidden.has(node.slot);
        const visible = iso && sel ? isSelected : !slotHidden;
        node.group.visible = visible;

        // Smooth explode interpolation
        tmpTargetPos.copy(node.basePos).addScaledVector(node.explodeDir, explode);
        node.group.position.lerp(tmpTargetPos, 0.14);

        // Apply highlight & X-ray transparency cleanly
        node.group.traverse((obj) => {
          if ((obj as THREE.Mesh).isMesh) {
            const mat = (obj as THREE.Mesh).material as THREE.MeshStandardMaterial;
            if (!mat || !('emissive' in mat)) return;
            if (isSelected) {
              mat.emissive.setHex(0x6e4a28);
              mat.emissiveIntensity = 0.55;
            } else {
              mat.emissive.setHex(0x000000);
              mat.emissiveIntensity = 0;
            }
            const shouldFade = xray && !isSelected;
            mat.transparent = shouldFade || mat.userData.originallyTransparent === true;
            if (shouldFade) {
              mat.opacity = 0.24;
              mat.depthWrite = false;
            } else if (mat.userData.originalOpacity !== undefined) {
              mat.opacity = mat.userData.originalOpacity;
              mat.depthWrite = mat.userData.originalOpacity > 0.9;
            }
          }
        });

        // Direct-DOM 3D callout projection (zero React re-renders per frame!)
        const el = labelElsRef.current.get(node.key);
        if (el) {
          if (!visible || !showLbl) {
            el.style.opacity = '0';
            el.style.transform = 'translate3d(-9999px,-9999px,0)';
          } else {
            // Keep 0% explode uncluttered; reveal internal core labels once exploded or selected
            const isInternal =
              node.slot === 'battery' || node.slot === 'electronics' || node.slot === 'thermal';
            const isCompact = cw < 560;
            const skipInternal = isInternal && !isSelected && explode < 0.18;
            const skipCompact =
              isCompact &&
              !isSelected &&
              explode < 0.18 &&
              node.slot !== 'airframe' &&
              node.slot !== 'wings' &&
              node.slot !== 'tail';
            if (skipInternal || skipCompact) {
              el.style.opacity = '0';
              el.style.transform = 'translate3d(-9999px,-9999px,0)';
            } else {
              tmpWorld.copy(node.anchorLocal);
              node.group.localToWorld(tmpWorld);
              tmpWorld.project(camera);
              if (tmpWorld.z > 1 || tmpWorld.z < -1) {
                el.style.opacity = '0';
              } else {
                const px = (tmpWorld.x * 0.5 + 0.5) * cw;
                const py = (-tmpWorld.y * 0.5 + 0.5) * ch;
                el.style.opacity = isSelected ? '1' : '0.88';
                el.style.transform = `translate3d(${Math.round(px)}px, ${Math.round(py)}px, 0) translate(-50%, -50%)`;
              }
            }
          }
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      controls.dispose();
      if (disposeAssemblyRef.current) {
        disposeAssemblyRef.current();
        disposeAssemblyRef.current = null;
      }
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [webglAvailable]);

  // Rebuild conceptual 3D assembly whenever moduleIds change
  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene || !webglAvailable) return;

    if (disposeAssemblyRef.current) {
      disposeAssemblyRef.current();
      disposeAssemblyRef.current = null;
    }
    const oldRoot = scene.getObjectByName('AetherXAssembly');
    if (oldRoot) scene.remove(oldRoot);

    const built = buildAircraftAssembly(moduleIds);
    // Snapshot original transparency/opacity metadata once per built assembly
    built.root.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mat = (obj as THREE.Mesh).material as THREE.MeshStandardMaterial;
        if (mat && mat.userData.originalOpacity === undefined) {
          mat.userData.originalOpacity = mat.opacity;
          mat.userData.originallyTransparent = mat.transparent;
        }
      }
    });

    scene.add(built.root);
    nodesRef.current = built.nodes;
    disposeAssemblyRef.current = built.dispose;

    let cancelled = false;
    queueMicrotask(() => {
      if (!cancelled) {
        setLabelDefs(
          built.nodes.map((n) => ({
            key: n.key,
            shortName: n.shortName,
            code: n.code,
          }))
        );
      }
    });

    return () => {
      cancelled = true;
    };
  }, [moduleIds, webglAvailable]);

  // Reset camera smoothly when triggered
  useEffect(() => {
    if (resetToken === 0) return;
    const camera = cameraRef.current;
    const controls = controlsRef.current;
    const container = containerRef.current;
    if (!camera || !controls || !container) return;
    const aspect = Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1);
    const distScale = aspect < 1 ? 2.75 : 1.05;
    camera.position.set(6.2 * distScale, 3.8 * distScale, -6.9 * distScale);
    controls.target.set(0, 0.05, 0.15);
    controls.update();
  }, [resetToken]);

  if (!webglAvailable) {
    return (
      <div
        className="ax-canvas-wrap"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 24,
          textAlign: 'center',
        }}
      >
        <p className="ax-kicker">WebGL Unavailable</p>
        <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 24, fontWeight: 400, margin: '8px 0' }}>
          3D Viewport Disabled
        </h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: 13, maxWidth: 380 }}>
          Hardware acceleration or WebGL context is unavailable in this browser. All modular library,
          material database, energy physics, and comparison dashboard tools remain fully interactive.
        </p>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="ax-canvas-wrap"
      style={{ touchAction: 'none' }}
    >
      <div className="ax-labels" aria-hidden="true">
        {labelDefs.map((ld) => (
          <button
            key={ld.key}
            type="button"
            ref={(el) => {
              if (el) labelElsRef.current.set(ld.key, el);
              else labelElsRef.current.delete(ld.key);
            }}
            className={`ax-3d-label${selectedKey === ld.key ? ' selected' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              const node = nodesRef.current.find((n) => n.key === ld.key);
              onSelectKey(ld.key, node?.moduleId ?? null);
            }}
          >
            {ld.code} · {ld.shortName}
          </button>
        ))}
      </div>
    </div>
  );
}
