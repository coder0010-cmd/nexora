import { useEffect, useRef } from 'react';

interface MeshNode {
  bx: number;
  by: number;
  size: number;
  glow: number;
}

function createRibbonNodes(count: number): MeshNode[] {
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
      size: rand() > 0.72 ? 2.2 : 1.25 + rand() * 0.65,
      glow: rand() > 0.68 ? 1 : 0.45,
    });
  }
  return nodes;
}

/**
 * Static single-pass platinum geometric plexus ribbon.
 * Draws once on mount/resize (0% CPU/GPU overhead during scrolling).
 */
export function NeuralMeshBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isTouchDevice =
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: coarse)').matches;

    let width = 0;
    let height = 0;
    let resizeTimer = 0;

    const renderStatic = () => {
      const nextW = window.innerWidth;
      const nextH = window.innerHeight;
      if (canvas.width > 0 && nextW === width && Math.abs(nextH - height) < 120) {
        return;
      }
      width = nextW;
      height = nextH;
      const isMobile = width < 768 || isTouchDevice;
      const dpr = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.25);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const nodes = createRibbonNodes(isMobile ? 24 : 52);
      const pts = nodes.map((n) => {
        const wave =
          Math.sin(n.bx * Math.PI * 2.15 + 0.35) * 0.105 +
          Math.cos(n.bx * Math.PI * 1.1) * 0.032;
        return {
          x: n.bx * width,
          y: (0.52 + wave + n.by) * height,
          size: n.size,
          glow: n.glow,
        };
      });

      const maxDist = Math.min(185, Math.max(105, width * 0.12));
      const maxDistSq = maxDist * maxDist;

      ctx.lineWidth = 0.7;
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 > maxDistSq) continue;
          const alpha = (1 - Math.sqrt(d2) / maxDist) * 0.16;
          ctx.strokeStyle = `rgba(226, 232, 240, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      for (const p of pts) {
        ctx.fillStyle = `rgba(241, 245, 249, ${(0.28 + p.glow * 0.36).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    renderStatic();
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(renderStatic, 180);
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.clearTimeout(resizeTimer);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-75"
    />
  );
}
