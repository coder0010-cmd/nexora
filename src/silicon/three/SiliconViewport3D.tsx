import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { getComponent } from '../data/components';
import type { SceneId } from '../types/silicon';
import { buildGpcScene, buildSmScene, buildTpcScene } from './sceneBuilders/buildClusterScene';
import { buildDieScene } from './sceneBuilders/buildDieScene';
import { buildGpuCardScene } from './sceneBuilders/buildGpuCardScene';
import {
  buildCudaCoreScene,
  buildLogicGateScene,
  buildMemoryCellScene,
  buildSiliconLatticeScene,
  buildTransistorScene,
} from './sceneBuilders/buildMicroScene';
import type { BuiltScene, DynamicSceneState } from './sceneBuilders/types';

interface SiliconViewport3DProps {
  sceneId: SceneId;
  sceneState: DynamicSceneState;
  showLabels: boolean;
  resetToken: number;
  focusRequestToken: number;
  onSelectComponent: (id: string) => void;
  onEnterScene: (sceneId: SceneId, defaultComponentId?: string) => void;
}

function createSceneById(sceneId: SceneId): BuiltScene {
  switch (sceneId) {
    case 'gpu-card':
      return buildGpuCardScene();
    case 'gpu-die':
      return buildDieScene();
    case 'gpc':
      return buildGpcScene();
    case 'tpc':
      return buildTpcScene();
    case 'sm':
      return buildSmScene();
    case 'cuda-core':
      return buildCudaCoreScene();
    case 'logic-gate':
      return buildLogicGateScene();
    case 'transistor':
      return buildTransistorScene();
    case 'memory-cell':
      return buildMemoryCellScene();
    case 'silicon-lattice':
      return buildSiliconLatticeScene();
  }
}

export function SiliconViewport3D({
  sceneId,
  sceneState,
  showLabels,
  resetToken,
  focusRequestToken,
  onSelectComponent,
  onEnterScene,
}: SiliconViewport3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const labelElsRef = useRef<Record<string, HTMLButtonElement | null>>({});
  const hoverChipRef = useRef<HTMLDivElement | null>(null);
  const [labelDefs, setLabelDefs] = useState<{ id: string; componentId: string; text: string }[]>([]);
  const [webglError] = useState<string | null>(() => {
    if (typeof document === 'undefined') return null;
    try {
      const c = document.createElement('canvas');
      return c.getContext('webgl2') || c.getContext('webgl')
        ? null
        : 'WebGL hardware context is unavailable in this browser.';
    } catch {
      return 'WebGL hardware context is unavailable in this browser.';
    }
  });

  const stateRef = useRef(sceneState);
  const showLabelsRef = useRef(showLabels);
  const onSelectRef = useRef(onSelectComponent);
  const onEnterRef = useRef(onEnterScene);
  const activeBuiltRef = useRef<BuiltScene | null>(null);
  const camGoalRef = useRef<{ pos: THREE.Vector3; target: THREE.Vector3 } | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);

  useEffect(() => {
    stateRef.current = sceneState;
    activeBuiltRef.current?.applyState(sceneState);
  }, [sceneState]);

  useEffect(() => {
    showLabelsRef.current = showLabels;
  }, [showLabels]);

  useEffect(() => {
    onSelectRef.current = onSelectComponent;
    onEnterRef.current = onEnterScene;
  }, [onSelectComponent, onEnterScene]);

  useEffect(() => {
    const built = activeBuiltRef.current;
    const container = containerRef.current;
    if (resetToken > 0 && built && container) {
      const aspect = (container.clientWidth || 1) / (container.clientHeight || 1);
      const portraitScale = aspect < 1 ? Math.min(1.75, 1.06 / Math.max(0.48, aspect)) : 1;
      camGoalRef.current = {
        pos: built.defaultCameraPos
          .clone()
          .sub(built.defaultTarget)
          .multiplyScalar(portraitScale)
          .add(built.defaultTarget),
        target: built.defaultTarget.clone(),
      };
    }
  }, [resetToken]);

  useEffect(() => {
    const built = activeBuiltRef.current;
    if (focusRequestToken <= 0 || !built) return;
    const match = built.selectableMeshes.find(
      (obj) => obj.userData.componentId === stateRef.current.selectedId,
    );
    if (!match) return;
    const box = new THREE.Box3().setFromObject(match);
    if (box.isEmpty()) return;
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3()).length();
    const cam = cameraRef.current;
    const dir = cam
      ? cam.position.clone().sub(center).normalize()
      : new THREE.Vector3(0.45, 0.55, 0.7).normalize();
    const dist = THREE.MathUtils.clamp(size * 1.85, built.minDistance, built.maxDistance * 0.85);
    camGoalRef.current = {
      target: center,
      pos: center.clone().addScaledVector(dir, dist),
    };
  }, [focusRequestToken]);

  useEffect(() => {
    if (webglError) return;
    const container = containerRef.current;
    if (!container) return;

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

    const w = container.clientWidth || 800;
    const h = container.clientHeight || 520;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(w, h, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.touchAction = 'none';
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Museum-grade industrial product studio lighting (warm tungsten key + brushed titanium fill + bronze rim)
    const hemi = new THREE.HemisphereLight(0xf3eee6, 0x101216, 1.05);
    scene.add(hemi);
    const key = new THREE.DirectionalLight(0xfff5e6, 2.05);
    key.position.set(7, 12, 9);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xd4a373, 1.15);
    rim.position.set(-8, 5, -7);
    scene.add(rim);
    const coolFill = new THREE.DirectionalLight(0xc2d1dc, 0.72);
    coolFill.position.set(6, -3, -6);
    scene.add(coolFill);

    // Subtle architectural reference grid underneath macro/die views
    const grid = new THREE.GridHelper(18, 18, 0x26282e, 0x15171c);
    grid.position.y = -2.25;
    grid.visible = sceneId === 'gpu-card' || sceneId === 'gpu-die' || sceneId === 'gpc' || sceneId === 'tpc' || sceneId === 'sm';
    scene.add(grid);

    const built = createSceneById(sceneId);
    activeBuiltRef.current = built;
    scene.add(built.group);
    built.applyState(stateRef.current);
    const nextLabels = built.labelAnchors.map(({ id, componentId, text }) => ({ id, componentId, text }));
    let labelsAlive = true;
    queueMicrotask(() => {
      if (labelsAlive) setLabelDefs(nextLabels);
    });

    const aspect = w / h;
    const camera = new THREE.PerspectiveCamera(42, aspect, 0.1, 120);
    const portraitScale = aspect < 1 ? Math.min(1.75, 1.06 / Math.max(0.48, aspect)) : 1;
    const initialCamPos = built.defaultCameraPos
      .clone()
      .sub(built.defaultTarget)
      .multiplyScalar(portraitScale)
      .add(built.defaultTarget);
    camera.position.copy(initialCamPos);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = built.minDistance;
    controls.maxDistance = Math.max(built.maxDistance, built.maxDistance * portraitScale);
    controls.target.copy(built.defaultTarget);
    controls.update();
    controlsRef.current = controls;

    // Cancel camera tween if user manually interacts
    const cancelGoal = () => {
      camGoalRef.current = null;
    };
    controls.addEventListener('start', cancelGoal);

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let isDragging = false;
    let downX = 0;
    let downY = 0;

    const pickComponent = (clientX: number, clientY: number): string | null => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(built.selectableMeshes, true);
      const visibleHit = hits.find((hit) => {
        let cur: THREE.Object3D | null = hit.object;
        while (cur) {
          if (!cur.visible) return false;
          cur = cur.parent;
        }
        return Boolean(hit.object.userData.componentId);
      });
      return (visibleHit?.object.userData.componentId as string | undefined) ?? null;
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = false;
      downX = e.clientX;
      downY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.buttons > 0) {
        if (Math.hypot(e.clientX - downX, e.clientY - downY) > 4) {
          isDragging = true;
          if (hoverChipRef.current) hoverChipRef.current.style.opacity = '0';
        }
        return;
      }
      const id = pickComponent(e.clientX, e.clientY);
      const chip = hoverChipRef.current;
      if (chip) {
        if (id) {
          const comp = getComponent(id);
          chip.textContent = comp ? `${comp.shortLabel} · Click to inspect` : id;
          chip.style.opacity = '1';
          renderer.domElement.style.cursor = 'pointer';
        } else {
          chip.style.opacity = '0';
          renderer.domElement.style.cursor = 'grab';
        }
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (isDragging) return;
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) return;
      const id = pickComponent(e.clientX, e.clientY);
      if (id) {
        onSelectRef.current(id);
      }
    };

    const onDoubleClick = (e: MouseEvent) => {
      const id = pickComponent(e.clientX, e.clientY);
      if (!id) return;
      const comp = getComponent(id);
      if (comp?.enterSceneId) {
        onEnterRef.current(comp.enterSceneId, comp.subcomponentIds[0]);
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('dblclick', onDoubleClick);

    const resize = () => {
      const nw = container.clientWidth || 1;
      const nh = container.clientHeight || 1;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh, false);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    // Direct-DOM projection helper for 3D callout labels
    const projVec = new THREE.Vector3();
    const updateLabels = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      const s = stateRef.current;
      const visible = showLabelsRef.current;

      built.labelAnchors.forEach((anchor) => {
        const el = labelElsRef.current[anchor.id];
        if (!el) return;
        if (!visible || s.hiddenIds.has(anchor.componentId)) {
          el.style.opacity = '0';
          el.style.transform = 'translate3d(-9999px,-9999px,0)';
          return;
        }
        projVec.copy(anchor.position);
        if (sceneId === 'gpu-card' && anchor.explodeGroup) {
          if (anchor.explodeGroup === 'cooler') projVec.y += Math.max(s.explode.cooler * 3.1, s.cutaway ? 2.65 : 0);
          if (anchor.explodeGroup === 'die') projVec.y += s.explode.die * 1.35;
          if (anchor.explodeGroup === 'memory') projVec.y += s.explode.memory * 0.85;
          if (anchor.explodeGroup === 'pcb') projVec.y -= s.explode.pcb * 0.5;
          if (anchor.explodeGroup === 'backplate') projVec.y -= s.explode.backplate * 2.1;
        }
        projVec.project(camera);
        if (projVec.z > 1 || projVec.z < -1) {
          el.style.opacity = '0';
          return;
        }
        const x = (projVec.x * 0.5 + 0.5) * width;
        const y = (-projVec.y * 0.5 + 0.5) * height;
        if (x < 10 || x > width - 10 || y < 10 || y > height - 10) {
          el.style.opacity = '0';
          return;
        }
        el.style.opacity = '1';
        el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -100%)`;
      });
    };

    const clock = new THREE.Clock();
    let rafId = 0;
    const renderLoop = () => {
      rafId = window.requestAnimationFrame(renderLoop);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      if (camGoalRef.current) {
        camera.position.lerp(camGoalRef.current.pos, 0.12);
        controls.target.lerp(camGoalRef.current.target, 0.12);
        if (camera.position.distanceTo(camGoalRef.current.pos) < 0.05) {
          camGoalRef.current = null;
        }
      }

      controls.update();
      built.animate(dt, elapsed, stateRef.current);
      renderer.render(scene, camera);
      updateLabels();
    };
    renderLoop();

    return () => {
      labelsAlive = false;
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      controls.removeEventListener('start', cancelGoal);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('dblclick', onDoubleClick);
      controls.dispose();
      built.dispose();
      grid.geometry.dispose();
      (grid.material as THREE.Material).dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      activeBuiltRef.current = null;
    };
  }, [sceneId, webglError]);

  if (webglError) {
    return (
      <div
        className="su-canvas-wrap"
        style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, textAlign: 'center' }}
      >
        <div>
          <p style={{ color: '#f8fafc', fontWeight: 600 }}>{webglError}</p>
          <p style={{ color: '#a3a097', fontSize: 12 }}>
            Use the Left Explorer and Right Inspector panels plus all 13 interactive physics simulators.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="su-canvas-wrap">
      <div ref={containerRef} style={{ width: '100%', height: '100%' }} />

      {/* Direct-DOM Projected Labels */}
      <div className="su-labels-layer">
        {labelDefs.map((lbl) => (
          <button
            key={lbl.id}
            ref={(el) => {
              labelElsRef.current[lbl.id] = el;
            }}
            type="button"
            onClick={() => onSelectComponent(lbl.componentId)}
            className={`su-3d-label ${sceneState.selectedId === lbl.componentId ? 'selected' : ''}`}
            style={{ opacity: 0 }}
          >
            {lbl.text}
          </button>
        ))}
      </div>

      {/* Live Raycast Hover Indicator */}
      <div
        ref={hoverChipRef}
        className="su-hover-chip"
        style={{ position: 'absolute', bottom: 14, right: 14, opacity: 0, transition: 'opacity 0.14s' }}
      />
    </div>
  );
}
