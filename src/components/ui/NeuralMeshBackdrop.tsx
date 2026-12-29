import { useEffect, useRef } from 'react';

interface MeshNode {
  bx: number; // normalized X (0..1)
  by: number; // offset around flowing wave ribbon
  phase: number;
  speed: number;
  amp: number;
  size: number;
  glow: number;
}

function createRibbonNodes(count: number): MeshNode[] {
  // Deterministic pseudo-random seed for calm, balanced ribbon composition
  let seed = 4219;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  const nodes: MeshNode[] = [];
  for (let i = 0; i < count; i++) {
    const t = i / (count - 1);
    const clusterSpread = Math.sin(t * Math.PI * 2.1 + 0.5) * 0.04;
    nodes.push({
      bx: -0.04 + t * 1.08 + (rand() - 0.5) * 0.075,
      by: (rand() - 0.5) * (0.19 + Math.abs(clusterSpread) * 1.15),
      phase: rand() * Math.PI * 2,
      speed: 0.25 + rand() * 0.42,
      amp: 0.012 + rand() * 0.022,
      size: rand() > 0.72 ? 2.35 : 1.35 + rand() * 0.65,
      glow: rand() > 0.68 ? 1 : 0.45,
    });
  }
  return nodes;
}

/**
 * Flowing monochrome platinum geometric plexus / neural mesh wave
 * drifting softly across the pitch-black NEXORA void backdrop.
 */
export function NeuralMeshBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 1280;
    let height = 720;
    let nodes: MeshNode[] = createRibbonNodes(window.innerWidth < 768 ? 44 : 74);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const desired = width < 768 ? 44 : 74;
      if (nodes.length !== desired) {
        nodes = createRibbonNodes(desired);
      }
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    let rafId = 0;
    const start = performance.now();

    const draw = (now: number) => {
      const t = prefersReduced ? 0 : (now - start) * 0.001;
      const scrollRatio = Number.parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue('--nx-scroll') || '0',
      );
      const centerShift = 0.56 - (Number.isFinite(scrollRatio) ? scrollRatio : 0) * 0.14;

      ctx.clearRect(0, 0, width, height);

      // Compute ribbon coordinates mirroring the sleek S-wave silhouette
      const pts = nodes.map((n) => {
        const wave =
          Math.sin(n.bx * Math.PI * 2.15 + 0.35 + t * 0.12) * 0.105 +
          Math.cos(n.bx * Math.PI * 1.1 - t * 0.09) * 0.032;
        const x = (n.bx + Math.sin(t * n.speed + n.phase) * 0.012) * width;
        const y =
          (centerShift + wave + n.by + Math.cos(t * n.speed * 0.85 + n.phase) * n.amp) *
          height;
        return { x, y, size: n.size, glow: n.glow };
      });

      const maxDist = Math.min(200, Math.max(115, width * 0.135));
      const maxDistSq = maxDist * maxDist;

      // Delicate platinum triangular wireframe filaments
      ctx.lineWidth = 0.75;
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 > maxDistSq) continue;
          const alpha = (1 - Math.sqrt(d2) / maxDist) * 0.24;
          ctx.strokeStyle = `rgba(226, 232, 240, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // Luminous platinum-white diamond/round nodes with gentle halo bloom
      for (const p of pts) {
        if (p.glow > 0.8) {
          const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 5.2);
          g.addColorStop(0, 'rgba(245, 248, 255, 0.42)');
          g.addColorStop(0.35, 'rgba(200, 210, 226, 0.14)');
          g.addColorStop(1, 'rgba(200, 210, 226, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 5.2, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle =
          p.glow > 0.8 ? 'rgba(248, 250, 252, 0.92)' : 'rgba(205, 213, 225, 0.62)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    const onVisibility = () => {
      if (document.hidden && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (!document.hidden && !prefersReduced && !rafId) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw(performance.now());
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-85"
    />
  );
}
