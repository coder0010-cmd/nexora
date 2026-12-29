import { ArrowUpRight, RotateCcw, Sparkles } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { useRouter } from '../../context/useRouter';
import { useWorkspace } from '../../context/useWorkspace';
import { CONSTELLATION_NODES, type ConstellationNode } from '../../data/constellation';
import { playClick } from '../../lib/soundEngine';
import { SectionHeader } from '../ui/SectionHeader';

const GROUP_COLOR: Record<ConstellationNode['group'], number> = {
  project: 0xc5aa78, // Champagne gold for real shipped builds
  tech: 0x9bcbb0, // Sage mint for core engineering tech
  domain: 0x368363, // Deep emerald for research domains & hub
};

function hasWebGLSupport(): boolean {
  if (typeof document === 'undefined') return true;
  try {
    const c = document.createElement('canvas');
    return Boolean(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

export function KnowledgeConstellation() {
  const { navigate, openAxiom } = useRouter();
  const { xrayMode, setFocusedEntity } = useWorkspace();

  const hostRef = useRef<HTMLDivElement | null>(null);
  const selectedIdRef = useRef<string>('nexora-core');
  const xrayRef = useRef(xrayMode);
  const resetViewRef = useRef<() => void>(() => {});

  const [selectedId, setSelectedId] = useState<string>('nexora-core');
  const [webglFailed] = useState(() => !hasWebGLSupport());

  const selectedNode = useMemo(
    () => CONSTELLATION_NODES.find((n) => n.id === selectedId) ?? CONSTELLATION_NODES[0],
    [selectedId],
  );

  const connectedNodes = useMemo(
    () =>
      selectedNode.connections
        .map((cid) => CONSTELLATION_NODES.find((n) => n.id === cid))
        .filter((n): n is ConstellationNode => Boolean(n)),
    [selectedNode],
  );

  useEffect(() => {
    selectedIdRef.current = selectedId;
  }, [selectedId]);

  useEffect(() => {
    xrayRef.current = xrayMode;
  }, [xrayMode]);

  const selectNode = (node: ConstellationNode, syncContext = true) => {
    playClick();
    setSelectedId(node.id);
    if (syncContext) {
      setFocusedEntity({
        kind: 'architecture-node',
        id: `constellation-${node.id}`,
        code: `GRAPH // ${node.code}`,
        label: node.label,
        subtitle: `${node.group.toUpperCase()} Node · Knowledge Constellation`,
        summary: node.summary,
        specs: node.specs,
        tags: ['Knowledge Graph', node.group, ...node.connections.slice(0, 2)],
        route: node.route,
        externalUrl: node.externalUrl,
      });
    }
  };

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

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.65));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 16 / 9, 0.1, 80);
    camera.position.set(0, 2.2, 8.8);
    camera.lookAt(0, 0, 0);

    const root = new THREE.Group();
    scene.add(root);

    // Subtle luxury orbital rings framing the constellation
    const ringMatA = new THREE.LineBasicMaterial({
      color: 0x9bcbb0,
      transparent: true,
      opacity: 0.16,
    });
    const ringMatB = new THREE.LineBasicMaterial({
      color: 0xc5aa78,
      transparent: true,
      opacity: 0.14,
    });

    const createOrbitRing = (radius: number, tiltX: number, tiltZ: number, mat: THREE.LineBasicMaterial) => {
      const pts: THREE.Vector3[] = [];
      const seg = 96;
      for (let i = 0; i <= seg; i++) {
        const a = (i / seg) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius));
      }
      const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), mat);
      line.rotation.set(tiltX, 0, tiltZ);
      return line;
    };

    const ring1 = createOrbitRing(3.45, 0.22, 0.12, ringMatA);
    const ring2 = createOrbitRing(2.55, -0.58, 0.34, ringMatB);
    const ring3 = createOrbitRing(4.15, 0.92, -0.25, ringMatA);
    root.add(ring1, ring2, ring3);

    // Ambient distant starfield dust
    const dustCount = 180;
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * 18;
      dustPos[i * 3 + 1] = (Math.random() - 0.5) * 11;
      dustPos[i * 3 + 2] = (Math.random() - 0.5) * 14;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    const dustMat = new THREE.PointsMaterial({
      color: 0x9bcbb0,
      size: 0.045,
      transparent: true,
      opacity: 0.32,
    });
    root.add(new THREE.Points(dustGeo, dustMat));

    // Unique undirected edges
    const edgeRecords: Array<{
      a: string;
      b: string;
      mat: THREE.LineBasicMaterial;
      pulse: THREE.Mesh;
      pA: THREE.Vector3;
      pB: THREE.Vector3;
      speed: number;
    }> = [];
    const seenEdges = new Set<string>();
    const nodeMap = new Map(CONSTELLATION_NODES.map((n) => [n.id, n]));
    const pulseGeo = new THREE.SphereGeometry(0.042, 8, 8);

    for (const node of CONSTELLATION_NODES) {
      for (const cid of node.connections) {
        const key = [node.id, cid].sort().join('--');
        if (seenEdges.has(key)) continue;
        seenEdges.add(key);
        const target = nodeMap.get(cid);
        if (!target) continue;

        const pA = new THREE.Vector3(...node.position);
        const pB = new THREE.Vector3(...target.position);
        const edgeMat = new THREE.LineBasicMaterial({
          color: 0x9bcbb0,
          transparent: true,
          opacity: 0.22,
        });
        const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints([pA, pB]), edgeMat);
        root.add(line);

        const pMesh = new THREE.Mesh(
          pulseGeo,
          new THREE.MeshBasicMaterial({ color: 0xc5aa78, transparent: true, opacity: 0.9 }),
        );
        root.add(pMesh);

        edgeRecords.push({
          a: node.id,
          b: cid,
          mat: edgeMat,
          pulse: pMesh,
          pA,
          pB,
          speed: 0.26 + Math.random() * 0.28,
        });
      }
    }

    // 3D Node meshes + subtle halos
    const hitMeshes: THREE.Mesh[] = [];
    const nodeVisuals = new Map<
      string,
      {
        core: THREE.Mesh;
        halo: THREE.Mesh;
        coreMat: THREE.MeshBasicMaterial;
        haloMat: THREE.MeshBasicMaterial;
      }
    >();

    const sphereGeo = new THREE.SphereGeometry(1, 20, 20);
    const haloGeo = new THREE.RingGeometry(1.35, 1.62, 32);

    for (const node of CONSTELLATION_NODES) {
      const baseColor = GROUP_COLOR[node.group];
      const radius = node.id === 'nexora-core' ? 0.28 : node.group === 'project' ? 0.2 : 0.14;

      const coreMat = new THREE.MeshBasicMaterial({
        color: baseColor,
        transparent: true,
        opacity: 0.95,
      });
      const core = new THREE.Mesh(sphereGeo, coreMat);
      core.position.set(...node.position);
      core.scale.setScalar(radius);
      core.userData.nodeId = node.id;
      root.add(core);
      hitMeshes.push(core);

      const haloMat = new THREE.MeshBasicMaterial({
        color: 0xc5aa78,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.25,
      });
      const halo = new THREE.Mesh(haloGeo, haloMat);
      halo.position.copy(core.position);
      halo.scale.setScalar(radius);
      root.add(halo);

      nodeVisuals.set(node.id, { core, halo, coreMat, haloMat });
    }

    // Resize
    const resize = () => {
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 420;
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      camera.aspect = w / h;
      const narrow = w < 640;
      camera.position.z = narrow ? 11.4 : 8.8;
      camera.position.y = narrow ? 2.4 : 2.1;
      camera.lookAt(0, -0.1, 0);
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    // Drag-to-orbit + raycast node click
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let dragging = false;
    let movedDist = 0;
    let lastX = 0;
    let lastY = 0;
    let targetRotY = 0.25;
    let targetRotX = 0.16;
    let rotY = 0.25;
    let rotX = 0.16;

    resetViewRef.current = () => {
      targetRotY = 0.25;
      targetRotX = 0.16;
    };

    const onDown = (e: PointerEvent) => {
      dragging = true;
      movedDist = 0;
      lastX = e.clientX;
      lastY = e.clientY;
      renderer.domElement.setPointerCapture(e.pointerId);
    };

    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      movedDist += Math.hypot(dx, dy);
      lastX = e.clientX;
      lastY = e.clientY;
      targetRotY += dx * 0.006;
      targetRotX = Math.max(-0.55, Math.min(0.78, targetRotX + dy * 0.005));
    };

    const onUp = (e: PointerEvent) => {
      const wasClick = movedDist < 6;
      dragging = false;
      if (!wasClick) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      const nodeId = hits[0]?.object?.userData?.nodeId as string | undefined;
      if (nodeId) {
        const found = nodeMap.get(nodeId);
        if (found) selectNode(found, true);
      }
    };

    renderer.domElement.addEventListener('pointerdown', onDown);
    renderer.domElement.addEventListener('pointermove', onMove);
    renderer.domElement.addEventListener('pointerup', onUp);
    renderer.domElement.addEventListener('pointercancel', onUp);

    let visible = true;
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    io.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const tick = () => {
      rafId = window.requestAnimationFrame(tick);
      if (!visible) return;
      const t = clock.getElapsedTime();

      if (!dragging && !prefersReduced) {
        targetRotY += 0.0014;
      }
      rotY += (targetRotY - rotY) * 0.065;
      rotX += (targetRotX - rotX) * 0.065;
      root.rotation.y = rotY;
      root.rotation.x = rotX;

      ring1.rotation.z = 0.12 + t * 0.03;
      ring2.rotation.y = t * 0.04;

      const selId = selectedIdRef.current;
      const selNode = nodeMap.get(selId);
      const connectedSet = new Set(selNode?.connections ?? []);
      const xrayOn = xrayRef.current;

      ringMatA.opacity = xrayOn ? 0.34 : 0.16;
      ringMatB.opacity = xrayOn ? 0.38 : 0.14;

      for (const node of CONSTELLATION_NODES) {
        const vis = nodeVisuals.get(node.id);
        if (!vis) continue;
        const isSel = node.id === selId;
        const isLinked = connectedSet.has(node.id);
        const baseRadius = node.id === 'nexora-core' ? 0.28 : node.group === 'project' ? 0.2 : 0.14;

        vis.halo.lookAt(camera.position);
        const pulseScale = isSel ? 1.38 + Math.sin(t * 2.8) * 0.1 : isLinked ? 1.12 : 0.96;
        vis.core.scale.setScalar(baseRadius * (isSel ? 1.24 : isLinked ? 1.06 : 0.88));
        vis.halo.scale.setScalar(baseRadius * pulseScale);

        vis.coreMat.opacity = isSel ? 1 : isLinked ? 0.92 : 0.36;
        vis.haloMat.opacity = isSel ? 0.95 : isLinked ? 0.42 : 0.08;
        vis.haloMat.color.setHex(isSel ? 0xc5aa78 : isLinked ? 0x9bcbb0 : 0x368363);
      }

      for (const ed of edgeRecords) {
        const active = ed.a === selId || ed.b === selId;
        ed.mat.color.setHex(active ? 0xc5aa78 : 0x9bcbb0);
        ed.mat.opacity = active ? (xrayOn ? 0.92 : 0.78) : xrayOn ? 0.2 : 0.11;

        ed.pulse.visible = active && !prefersReduced;
        if (ed.pulse.visible) {
          const u = (t * ed.speed) % 1;
          ed.pulse.position.lerpVectors(ed.pA, ed.pB, u);
        }
      }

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
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [webglFailed]);

  return (
    <section
      id="knowledge-constellation"
      data-nx-section="knowledge-constellation"
      data-nx-module="MOD_03 // KNOWLEDGE_CONSTELLATION"
      className="nx-section-bp relative py-16 sm:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="02 // KNOWLEDGE CONSTELLATION"
          title="Every project & discipline,"
          italicAccent="mapped in live orbit."
          subtitle="Select any node in 3D space (or via the quick index) to illuminate connected systems, engineering domains, and physics stacks."
          actionLabel="Inspect in AXIOM"
          onAction={() => {
            selectNode(selectedNode, true);
            openAxiom();
          }}
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          {/* Interactive 3D Constellation Viewport */}
          <div className="nx-surface-elevated relative overflow-hidden rounded-[26px] lg:col-span-8">
            <div className="pointer-events-none absolute inset-x-4 top-4 z-10 flex items-center justify-between sm:inset-x-6">
              <span className="rounded-full border border-[#9BCBB0]/22 bg-[#071612]/80 px-3 py-1 font-mono-tech text-[9.5px] tracking-[0.14em] text-[#9BCBB0] uppercase backdrop-blur-md">
                {CONSTELLATION_NODES.length} NODES · LIVE 3D GRAPH
              </span>
              <span className="hidden rounded-full border border-[#C5AA78]/30 bg-[#071612]/80 px-3 py-1 font-mono-tech text-[9.5px] tracking-[0.14em] text-[#C5AA78] uppercase backdrop-blur-md sm:inline-flex">
                DRAG TO ORBIT · CLICK NODE
              </span>
            </div>

            <div className="relative h-[360px] w-full bg-[radial-gradient(ellipse_at_50%_45%,rgba(54,131,99,0.22)_0%,rgba(7,22,18,0.96)_72%,#04100d_100%)] sm:h-[440px]">
              {!webglFailed ? (
                <div
                  ref={hostRef}
                  className="h-full w-full cursor-grab touch-none active:cursor-grabbing"
                  aria-label="Interactive 3D Knowledge Constellation connecting NEXORA projects and technologies"
                />
              ) : (
                <div className="flex h-full items-center justify-center p-6 text-center text-sm text-[#A5B5AA]">
                  WebGL unavailable — use the interactive node index beside this view.
                </div>
              )}

              <button
                type="button"
                onClick={() => resetViewRef.current()}
                className="absolute right-4 bottom-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-[#9BCBB0]/22 bg-[#071612]/85 px-3 py-1.5 font-mono-tech text-[9.5px] tracking-[0.12em] text-[#A5B5AA] uppercase backdrop-blur-md transition hover:border-[#C5AA78]/50 hover:text-[#F0F2E9]"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Reset Orbit</span>
              </button>

              {/* Legend */}
              <div className="pointer-events-none absolute bottom-4 left-4 z-10 flex flex-wrap items-center gap-3 font-mono-tech text-[9.5px] text-[#A5B5AA] uppercase">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#C5AA78]" /> Build
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#9BCBB0]" /> Tech
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#368363]" /> Domain
                </span>
              </div>
            </div>

            {/* Fast Touch-Friendly Node Selector Chips (Mobile + Desktop) */}
            <div className="flex gap-1.5 overflow-x-auto border-t border-[#9BCBB0]/12 bg-[#061511]/85 px-4 py-3 sm:flex-wrap sm:overflow-visible sm:px-5">
              {CONSTELLATION_NODES.map((node) => {
                const isSel = node.id === selectedNode.id;
                const isLinked = selectedNode.connections.includes(node.id);
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => selectNode(node, true)}
                    className={`shrink-0 rounded-full border px-2.5 py-1 font-mono-tech text-[9.5px] transition ${
                      isSel
                        ? 'border-[#C5AA78] bg-[#C5AA78]/16 text-[#F0F2E9]'
                        : isLinked
                          ? 'border-[#9BCBB0]/45 bg-[#112D25]/85 text-[#9BCBB0]'
                          : 'border-[#9BCBB0]/14 bg-[#0B1E19]/70 text-[#A5B5AA]/80 hover:border-[#9BCBB0]/35 hover:text-[#F0F2E9]'
                    }`}
                  >
                    {node.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Node Detail Inspector Card */}
          <div className="nx-surface flex flex-col justify-between rounded-[26px] p-5 sm:p-6 lg:col-span-4">
            <div>
              <div className="flex items-center justify-between gap-2 border-b border-[#9BCBB0]/12 pb-3">
                <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#C5AA78] uppercase">
                  {selectedNode.code} · {selectedNode.group}
                </span>
                <span className="rounded-full border border-[#368363]/45 bg-[#112D25]/80 px-2 py-0.5 font-mono-tech text-[9px] text-[#9BCBB0] uppercase">
                  {connectedNodes.length} Linked
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-[#F0F2E9]">
                {selectedNode.label}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-[#A5B5AA]">
                {selectedNode.summary}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-2">
                {selectedNode.specs.map((s) => (
                  <div
                    key={s.label}
                    className="rounded-xl border border-[#9BCBB0]/14 bg-[#071612]/80 p-3"
                  >
                    <div className="font-mono-tech text-[9px] tracking-[0.12em] text-[#A5B5AA] uppercase">
                      {s.label}
                    </div>
                    <div className="mt-1 font-mono-tech text-[11px] font-medium text-[#F0F2E9]">
                      {s.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5">
                <div className="mb-2 font-mono-tech text-[9.5px] tracking-[0.14em] text-[#C5AA78] uppercase">
                  Connected Nodes
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {connectedNodes.map((cn) => (
                    <button
                      key={cn.id}
                      type="button"
                      onClick={() => selectNode(cn, true)}
                      className="rounded-full border border-[#9BCBB0]/20 bg-[#112D25]/70 px-2.5 py-1 text-[11px] text-[#9BCBB0] transition hover:border-[#C5AA78]/50 hover:text-[#F0F2E9]"
                    >
                      {cn.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[#9BCBB0]/12 pt-4">
              {selectedNode.route && (
                <button
                  type="button"
                  onClick={() => navigate(selectedNode.route!)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#368363] px-4 py-2 text-xs font-semibold text-[#F0F2E9] transition hover:bg-[#3e9671]"
                >
                  <span>Open Module</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              )}
              {selectedNode.externalUrl && (
                <a
                  href={selectedNode.externalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#C5AA78]/40 bg-[#112D25]/80 px-4 py-2 text-xs font-medium text-[#F0F2E9] transition hover:border-[#C5AA78]"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#C5AA78]" />
                </a>
              )}
              <button
                type="button"
                onClick={() => {
                  selectNode(selectedNode, true);
                  openAxiom();
                }}
                className="inline-flex items-center gap-1 rounded-full border border-[#C5AA78]/32 px-3 py-2 text-xs font-medium text-[#C5AA78] transition hover:border-[#C5AA78] hover:text-[#F0F2E9]"
              >
                <Sparkles className="h-3 w-3" />
                <span>AXIOM</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
