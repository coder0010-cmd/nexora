import { Sparkles } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { InteractivePreviewConfig, PreviewEffect } from '../../data/interactivePreviews';
import type { MediaAsset } from '../../types/content';

/**
 * Reusable, zero-WebGL, mobile-smooth interactive cutaway card preview.
 * Renders tailored Canvas2D physics animations (airflow, bus pulses, DNA waves,
 * tokamak plasma, black-hole orbits, neural traces, quantum rings, heartbeat pulses)
 * over dark-studio renders with clickable anatomy hotspots, mode presets & overlays.
 */
export function InteractiveProjectPreview({
  asset,
  config,
  topRightTag,
  aspectClass = 'aspect-[16/10]',
}: {
  asset: MediaAsset;
  config: InteractivePreviewConfig;
  topRightTag?: string;
  aspectClass?: string;
}) {
  const [modeIdx, setModeIdx] = useState<0 | 1 | 2>(config.defaultModeIdx);
  const [overlayOn, setOverlayOn] = useState(false);
  const [activeId, setActiveId] = useState<string>(config.defaultHotspotId);
  const [visible, setVisible] = useState(true);

  const hostRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const speedRef = useRef(config.modes[modeIdx].speed);

  useEffect(() => {
    speedRef.current = config.modes[modeIdx].speed;
  }, [config.modes, modeIdx]);

  // Pause animation cleanly whenever scrolled offscreen (keeps Android Chrome silky-smooth)
  useEffect(() => {
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => setVisible(entries[0]?.isIntersecting ?? true),
      { threshold: 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Tailored Canvas2D live simulation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !visible) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let raf = 0;
    let last = 0;
    let phase = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      if (!r.width || !r.height) return;
      canvas.width = Math.round(r.width * dpr);
      canvas.height = Math.round(r.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const draw = (now: number) => {
      raf = 0;
      if (document.hidden) return;
      if (last && now - last < 36) {
        raf = window.requestAnimationFrame(draw);
        return;
      }
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
      last = now;
      phase += dt * speedRef.current;

      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) {
        raf = window.requestAnimationFrame(draw);
        return;
      }
      ctx.clearRect(0, 0, w, h);

      renderEffect(ctx, config.effect, w, h, phase, config.accent);
      ctx.globalAlpha = 1;
      raf = window.requestAnimationFrame(draw);
    };

    raf = window.requestAnimationFrame(draw);
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [visible, config.effect, config.accent]);

  const activeSpot =
    config.hotspots.find((h) => h.id === activeId) ?? config.hotspots[0];
  const mode = config.modes[modeIdx];
  const activeStat = activeSpot.stats[modeIdx];

  return (
    <div
      ref={hostRef}
      className={`relative overflow-hidden bg-[#060608] select-none ${aspectClass}`}
    >
      {/* Museum-grade Dark-Studio Render */}
      <img
        src={asset.src}
        alt={asset.alt}
        loading="eager"
        decoding="async"
        className="h-full w-full object-cover object-center transition-all duration-500"
        style={{
          filter: overlayOn
            ? 'contrast(1.14) brightness(0.96) saturate(1.15)'
            : 'contrast(1.04) brightness(1.02)',
        }}
      />

      {/* Dynamic Ambient Core Glow tied to Active Mode */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: mode.glow * (overlayOn ? 0.85 : 0.45),
          background: `radial-gradient(circle at ${config.glowSpot.xPct}% ${config.glowSpot.yPct}%, ${config.glowSpot.color} 0%, transparent ${config.glowSpot.radiusPct ?? 40}%)`,
        }}
      />

      {/* Optional Visual Overlay Toggle (Thermal / X-Ray / Field / Density / O₂) */}
      {overlayOn && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 mix-blend-color transition-opacity duration-300"
          style={{ background: config.overlayBackground }}
        />
      )}

      {/* Tailored Live Canvas2D Animation Layer */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* Subtle Vignette for Crisp Contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060608]/92 via-transparent to-[#060608]/35"
      />

      {/* Top Badges */}
      <div className="absolute inset-x-2.5 top-2.5 z-10 flex items-center justify-between gap-2">
        <span
          className="inline-flex items-center gap-1.5 rounded-full border bg-[#060608]/85 px-2.5 py-0.5 font-mono-tech text-[9px] tracking-[0.12em] uppercase"
          style={{ borderColor: `${config.accent}70`, color: config.accent }}
        >
          <span
            className="h-1.5 w-1.5 animate-pulse rounded-full"
            style={{ backgroundColor: config.accent }}
          />
          {mode.badge}
        </span>
        {topRightTag && (
          <span className="pointer-events-none rounded-full border border-[#c8ced8]/20 bg-[#060608]/80 px-2.5 py-0.5 font-mono-tech text-[9px] tracking-[0.12em] text-[#c8ced8] uppercase">
            {topRightTag}
          </span>
        )}
      </div>

      {/* Clickable Anatomy Hotspots */}
      {config.hotspots.map((spot) => {
        const isActive = spot.id === activeId;
        return (
          <button
            key={spot.id}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveId(spot.id);
            }}
            style={{ left: `${spot.xPct}%`, top: `${spot.yPct}%` }}
            aria-label={`Inspect ${spot.title}`}
            className={`absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-full border px-1.5 py-0.5 font-mono-tech text-[7.5px] font-bold tracking-wider transition ${
              isActive
                ? 'scale-110 border-white bg-[#060608]/95 text-white shadow-[0_0_12px_rgba(0,213,255,0.6)]'
                : 'border-white/35 bg-[#060608]/78 text-[#E8F0F6]/90 hover:scale-105 hover:border-white'
            }`}
          >
            <span
              className="mr-1 inline-block h-1.5 w-1.5 rounded-full align-middle"
              style={{ backgroundColor: spot.color }}
            />
            {spot.label}
          </button>
        );
      })}

      {/* Bottom Interactive Info + Mode + Overlay Controls */}
      <div className="absolute inset-x-2 bottom-2 z-10 flex flex-col gap-1.5">
        <div className="rounded-lg border border-[#c8ced8]/18 bg-[#060608]/90 px-2.5 py-1.5">
          <div className="flex items-center gap-1.5 truncate font-mono-tech text-[9px] font-semibold">
            <span style={{ color: activeSpot.color }}>{activeSpot.title}</span>
            <span className="text-[#9399a6]">· {activeStat}</span>
          </div>
          <div className="truncate text-[9.5px] text-[#c8ced8]/85">{activeSpot.note}</div>
        </div>

        <div className="flex items-center justify-between gap-1.5">
          <div className="flex items-center gap-0.5 rounded-md border border-[#c8ced8]/18 bg-[#060608]/90 p-0.5">
            {config.modes.map((m, idx) => (
              <button
                key={m.label}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setModeIdx(idx as 0 | 1 | 2);
                }}
                className="rounded px-1.5 py-0.5 font-mono-tech text-[8.5px] font-semibold transition"
                style={
                  modeIdx === idx
                    ? { backgroundColor: `${config.accent}33`, color: config.accent }
                    : { color: '#9399a6' }
                }
              >
                {m.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setOverlayOn((v) => !v);
            }}
            className="inline-flex items-center gap-1 rounded-md border px-2 py-1 font-mono-tech text-[8.5px] font-semibold transition"
            style={
              overlayOn
                ? {
                    borderColor: `${config.overlayAccent}B0`,
                    backgroundColor: `${config.overlayAccent}30`,
                    color: config.overlayAccent,
                  }
                : {
                    borderColor: 'rgba(200,206,216,0.18)',
                    backgroundColor: 'rgba(6,6,8,0.9)',
                    color: '#9399a6',
                  }
            }
          >
            <Sparkles className="h-2.5 w-2.5" />
            <span>{overlayOn ? config.overlayActiveLabel : config.overlayLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

/** Lightweight domain-specific Canvas2D animations */
function renderEffect(
  ctx: CanvasRenderingContext2D,
  effect: PreviewEffect,
  w: number,
  h: number,
  t: number,
  accent: string,
) {
  switch (effect) {
    case 'airflow': {
      for (let i = 0; i < 20; i++) {
        const lane = i % 3 === 0 ? 'core' : i % 2 === 0 ? 'top' : 'bot';
        const u = (t * (lane === 'core' ? 0.45 : 0.34) + i / 20) % 1;
        const x = (0.04 + u * 0.9) * w;
        const y =
          lane === 'core'
            ? (0.45 + Math.sin(u * Math.PI * 2) * 0.015) * h
            : lane === 'top'
              ? (0.23 - Math.sin(u * Math.PI) * 0.045) * h
              : (0.72 + Math.sin(u * Math.PI) * 0.035) * h;
        const col =
          lane === 'core'
            ? u < 0.48
              ? '#70B0FF'
              : u < 0.72
                ? '#FFD166'
                : '#FF7B2E'
            : '#00D5FF';
        ctx.strokeStyle = col;
        ctx.globalAlpha = Math.sin(u * Math.PI) * 0.82;
        ctx.lineWidth = lane === 'core' ? 2 : 1.4;
        ctx.beginPath();
        ctx.moveTo(x - 14, y);
        ctx.lineTo(x, y);
        ctx.stroke();
      }
      break;
    }
    case 'wingflow': {
      ctx.lineWidth = 1.4;
      for (let i = 0; i < 14; i++) {
        const u = (t * 0.35 + i / 14) % 1;
        const x = (0.14 + u * 0.72) * w;
        const y = (0.18 + (i % 5) * 0.11 + Math.sin(u * Math.PI) * 0.05) * h;
        ctx.strokeStyle = i % 3 === 0 ? '#FFD166' : '#00D5FF';
        ctx.globalAlpha = Math.sin(u * Math.PI) * 0.58;
        ctx.beginPath();
        ctx.moveTo(x - 18, y - 6);
        ctx.lineTo(x, y);
        ctx.stroke();
      }
      break;
    }
    case 'bus': {
      for (let i = 0; i < 16; i++) {
        const u = (t * 0.55 + i * 0.13) % 1;
        const row = i % 4;
        const dir = i % 2 === 0 ? 1 : -1;
        const x = dir > 0 ? u * w : (1 - u) * w;
        const y = (0.22 + row * 0.18) * h;
        ctx.fillStyle = row % 2 === 0 ? '#45E6B0' : '#00D5FF';
        ctx.globalAlpha = Math.sin(u * Math.PI) * 0.85;
        ctx.beginPath();
        ctx.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case 'helix': {
      for (let i = 0; i < 14; i++) {
        const u = (t * 0.3 + i / 14) % 1;
        const x = (0.12 + u * 0.76) * w;
        const wave = Math.sin(u * Math.PI * 3 + t * 1.4) * 0.12;
        const y = (0.48 + wave) * h;
        ctx.fillStyle = i % 2 === 0 ? '#45E6B0' : '#FFD166';
        ctx.globalAlpha = Math.sin(u * Math.PI) * 0.85;
        ctx.beginPath();
        ctx.arc(x, y, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case 'plasma': {
      const cx = w * 0.5;
      const cy = h * 0.55;
      for (let i = 0; i < 18; i++) {
        const a = t * 1.8 + (i / 18) * Math.PI * 2;
        const rx = w * (0.14 + (i % 3) * 0.025);
        const ry = h * (0.09 + (i % 2) * 0.03);
        const x = cx + Math.cos(a) * rx;
        const y = cy + Math.sin(a) * ry;
        ctx.fillStyle = i % 3 === 0 ? '#00D5FF' : '#FFE066';
        ctx.globalAlpha = 0.78;
        ctx.beginPath();
        ctx.arc(x, y, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case 'orbit': {
      const cx = w * 0.49;
      const cy = h * 0.46;
      for (let i = 0; i < 18; i++) {
        const a = t * (0.7 + (i % 4) * 0.25) + (i / 18) * Math.PI * 2;
        const rx = w * (0.16 + (i % 5) * 0.048);
        const ry = h * (0.065 + (i % 5) * 0.015);
        const x = cx + Math.cos(a) * rx;
        const y = cy + Math.sin(a) * ry + Math.cos(a) * h * -0.025;
        ctx.fillStyle = i % 2 === 0 ? '#FFD166' : '#E8F0F6';
        ctx.globalAlpha = 0.45 + 0.45 * Math.sin(a);
        ctx.beginPath();
        ctx.arc(x, y, 1.9, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case 'neural': {
      const cx = w * 0.49;
      const cy = h * 0.46;
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2 + 0.2;
        const u = (t * 0.6 + i * 0.17) % 1;
        const r = (0.08 + u * 0.34) * Math.min(w, h * 1.4);
        ctx.fillStyle = i % 2 === 0 ? '#00D5FF' : '#45E6B0';
        ctx.globalAlpha = (1 - u) * 0.9;
        ctx.beginPath();
        ctx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.72, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case 'bio': {
      for (let i = 0; i < 10; i++) {
        const u = (t * 0.38 + i / 10) % 1;
        const y = (0.12 + u * 0.72) * h;
        const x = (0.5 + Math.sin(u * Math.PI * 4) * 0.015) * w;
        ctx.fillStyle = i % 2 === 0 ? '#00D5FF' : '#FF6B6B';
        ctx.globalAlpha = Math.sin(u * Math.PI) * 0.85;
        ctx.beginPath();
        ctx.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case 'quantum': {
      const cx = w * 0.5;
      for (let i = 0; i < 4; i++) {
        const u = (t * 0.48 + i / 4) % 1;
        ctx.strokeStyle = i % 2 === 0 ? '#00D5FF' : '#A879FF';
        ctx.globalAlpha = (1 - u) * 0.75;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(cx, h * 0.8, 12 + u * 44, 0, Math.PI * 2);
        ctx.stroke();
      }
      for (let i = 0; i < 8; i++) {
        const u = (t * 0.55 + i / 8) % 1;
        const side = i % 2 === 0 ? -1 : 1;
        ctx.fillStyle = '#00D5FF';
        ctx.globalAlpha = Math.sin(u * Math.PI) * 0.85;
        ctx.beginPath();
        ctx.arc(cx + side * (22 + (i % 3) * 14), (0.12 + u * 0.68) * h, 1.9, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case 'orbital': {
      const cx = w * 0.52;
      const cy = h * 0.46;
      for (let i = 0; i < 10; i++) {
        const a = t * 1.1 + (i / 10) * Math.PI * 2;
        const tilt = i % 2 === 0 ? 0.4 : -0.4;
        const rx = w * (0.14 + (i % 3) * 0.08);
        const ry = h * 0.11;
        const x = cx + Math.cos(a) * rx;
        const y = cy + Math.sin(a) * ry + Math.cos(a) * rx * tilt * 0.25;
        ctx.fillStyle = i % 2 === 0 ? '#00D5FF' : '#FFD166';
        ctx.globalAlpha = 0.8;
        ctx.beginPath();
        ctx.arc(x, y, 2.3, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case 'cardio': {
      const beat = Math.pow(Math.max(0, Math.sin(t * 3.1)), 5);
      ctx.strokeStyle = '#FF5E6C';
      ctx.globalAlpha = beat * 0.65;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.52, 24 + beat * 28, 0, Math.PI * 2);
      ctx.stroke();

      for (let i = 0; i < 10; i++) {
        const u = (t * 0.5 + i / 10) % 1;
        const arterial = i % 2 === 0;
        const x = (arterial ? 0.49 + u * 0.05 : 0.39 + (1 - u) * 0.04) * w;
        const y = (arterial ? 0.48 - u * 0.3 : 0.26 + u * 0.28) * h;
        ctx.fillStyle = arterial ? '#FF5E6C' : '#45A7FF';
        ctx.globalAlpha = Math.sin(u * Math.PI) * 0.9;
        ctx.beginPath();
        ctx.arc(x, y, 2.3, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    default: {
      ctx.fillStyle = accent;
      ctx.globalAlpha = 0.5;
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.5, 4, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}
