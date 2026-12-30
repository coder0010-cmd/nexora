import { Flame, Wind } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { MediaAsset } from '../../types/content';

interface Hotspot {
  id: string;
  label: string;
  title: string;
  xPct: number;
  yPct: number;
  color: string;
  statIdle: string;
  statCruise: string;
  statToga: string;
  note: string;
}

const HOTSPOTS: Hotspot[] = [
  {
    id: 'fan',
    label: 'FAN',
    title: 'Wide-Chord Fan & Spinner',
    xPct: 24,
    yPct: 48,
    color: '#00D5FF',
    statIdle: 'N1 22% · Cold',
    statCruise: 'N1 82% · ~82% Thrust',
    statToga: 'N1 101% · Max Mass',
    note: '22 swept CFRP/Ti blades accelerate cold bypass air around the core.',
  },
  {
    id: 'lpc',
    label: 'LPC',
    title: 'Low-Pressure Booster',
    xPct: 44,
    yPct: 43,
    color: '#35A7FF',
    statIdle: '1.6 bar · 325 K',
    statCruise: '3.6 bar · 400 K',
    statToga: '4.6 bar · 438 K',
    note: '3 tapered booster stages on the inner LP shaft (N1) pre-compress core flow.',
  },
  {
    id: 'hpc',
    label: 'HPC',
    title: 'High-Pressure Compressor',
    xPct: 53,
    yPct: 44,
    color: '#6C9BFF',
    statIdle: '6.8 bar · 520 K',
    statCruise: '28 bar · 785 K',
    statToga: '44.5 bar · 910 K',
    note: 'High-speed N2 spool squeezes air tightly before fuel injection.',
  },
  {
    id: 'cmb',
    label: 'CMB',
    title: 'Annular Combustor',
    xPct: 61,
    yPct: 34,
    color: '#FF8733',
    statIdle: 'TIT ~900 K',
    statCruise: 'TIT ~1,480 K',
    statToga: 'TIT ~1,820 K',
    note: '18 swirl injectors burn Jet-A continuously inside TBC ceramic liners.',
  },
  {
    id: 'hpt',
    label: 'HPT',
    title: 'Single-Crystal Turbine',
    xPct: 71,
    yPct: 44,
    color: '#FFB04D',
    statIdle: 'HP Spool 61%',
    statCruise: 'HP Spool 91%',
    statToga: 'HP Spool 100%',
    note: 'Film-cooled Ni-superalloy blades extract energy to drive N2 & N1 shafts.',
  },
  {
    id: 'exh',
    label: 'EXH',
    title: 'Chevron Exhaust Nozzle',
    xPct: 84,
    yPct: 45,
    color: '#FF6A2E',
    statIdle: 'EGT ~372 °C',
    statCruise: 'EGT ~760 °C',
    statToga: 'EGT ~925 °C',
    note: 'Serrated chevrons smooth exhaust shear mixing to cut jet roar.',
  },
];

type PowerPreset = 'idle' | 'cruise' | 'toga';

const POWER_META: Record<PowerPreset, { label: string; n1: string; tit: string; speed: number; glow: number }> = {
  idle: { label: 'IDLE', n1: '22%', tit: '900 K', speed: 0.45, glow: 0.28 },
  cruise: { label: 'CRUISE', n1: '82%', tit: '1480 K', speed: 1.0, glow: 0.62 },
  toga: { label: 'TOGA', n1: '101%', tit: '1820 K', speed: 1.75, glow: 0.96 },
};

/**
 * Lightweight, zero-WebGL interactive turbofan cutaway preview for NEXORA cards.
 * Features animated bypass (cyan) + core (orange) flow particles, clickable
 * anatomy hotspot pins, interactive throttle presets, and a Thermal overlay toggle.
 */
export function AerionInteractivePreview({
  asset,
  topRightTag,
  aspectClass = 'aspect-[16/10]',
}: {
  asset: MediaAsset;
  topRightTag?: string;
  aspectClass?: string;
}) {
  const [power, setPower] = useState<PowerPreset>('cruise');
  const [thermal, setThermal] = useState(false);
  const [activeId, setActiveId] = useState<string>('cmb');
  const [visible, setVisible] = useState(true);
  const hostRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const powerRef = useRef<PowerPreset>(power);

  useEffect(() => {
    powerRef.current = power;
  }, [power]);

  // Pause animation cleanly when scrolled offscreen (mobile smoothness guardrail)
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

  // Lightweight 2D animated airflow particles across the turbofan cutaway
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
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const particles = Array.from({ length: 24 }, (_, i) => ({
      u: (i / 24) % 1,
      lane: i % 3 === 0 ? 'core' : i % 2 === 0 ? 'bypassTop' : 'bypassBot',
      offset: (i % 5) * 0.015,
    }));

    const draw = (now: number) => {
      raf = 0;
      if (document.hidden) return;
      if (last && now - last < 33) {
        raf = window.requestAnimationFrame(draw);
        return;
      }
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
      last = now;

      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) {
        raf = window.requestAnimationFrame(draw);
        return;
      }
      ctx.clearRect(0, 0, w, h);

      const meta = POWER_META[powerRef.current];
      for (const p of particles) {
        p.u = (p.u + dt * 0.34 * meta.speed * (p.lane === 'core' ? 1.35 : 1)) % 1;
        let x = 0;
        let y = 0;
        let color = '#00D5FF';

        if (p.lane === 'bypassTop') {
          x = (0.04 + p.u * 0.88) * w;
          y = (0.24 + Math.sin(p.u * Math.PI) * -0.05 + p.offset) * h;
          color = p.u < 0.25 ? '#6CE5FF' : '#00B8FF';
        } else if (p.lane === 'bypassBot') {
          x = (0.04 + p.u * 0.88) * w;
          y = (0.72 + Math.sin(p.u * Math.PI) * 0.04 - p.offset) * h;
          color = p.u < 0.25 ? '#6CE5FF' : '#00B8FF';
        } else {
          // Core path accelerating through compressor → combustor → exhaust
          x = (0.06 + p.u * 0.91) * w;
          y = (0.45 + Math.sin(p.u * Math.PI * 2) * 0.018) * h;
          color = p.u < 0.48 ? '#70B0FF' : p.u < 0.7 ? '#FFD166' : '#FF7B2E';
        }

        const alpha = Math.sin(p.u * Math.PI) * (p.lane === 'core' ? 0.92 : 0.72);
        const len = (p.lane === 'core' ? 15 : 12) * (0.7 + meta.speed * 0.35);

        ctx.strokeStyle = color;
        ctx.globalAlpha = Math.max(0, alpha);
        ctx.lineWidth = p.lane === 'core' ? 2.1 : 1.5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x - len, y);
        ctx.lineTo(x, y);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      raf = window.requestAnimationFrame(draw);
    };
    raf = window.requestAnimationFrame(draw);

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [visible]);

  const activeSpot = HOTSPOTS.find((h) => h.id === activeId) ?? HOTSPOTS[3];
  const meta = POWER_META[power];
  const activeStat =
    power === 'idle'
      ? activeSpot.statIdle
      : power === 'cruise'
        ? activeSpot.statCruise
        : activeSpot.statToga;

  return (
    <div
      ref={hostRef}
      className={`relative overflow-hidden bg-[#060608] select-none ${aspectClass}`}
    >
      {/* Photorealistic Turbofan Cutaway Base Render */}
      <img
        src={asset.src}
        alt={asset.alt}
        loading="eager"
        decoding="async"
        className="h-full w-full object-cover object-center transition-all duration-500"
        style={{
          filter: thermal
            ? 'contrast(1.18) brightness(0.95) saturate(1.1)'
            : 'contrast(1.06) brightness(1.02)',
        }}
      />

      {/* Dynamic Combustor Glow Pulse tied to Throttle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: meta.glow * (thermal ? 0.8 : 0.45),
          background:
            'radial-gradient(circle at 61% 39%, rgba(255,140,42,0.58) 0%, rgba(255,95,30,0.18) 18%, transparent 38%)',
        }}
      />

      {/* Thermal Heatmap Overlay */}
      {thermal && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 mix-blend-color transition-opacity duration-300"
          style={{
            background:
              'linear-gradient(90deg, rgba(0,213,255,0.85) 0%, rgba(45,123,255,0.7) 35%, rgba(255,135,51,0.92) 60%, rgba(255,220,90,0.95) 68%, rgba(255,90,34,0.88) 90%)',
          }}
        />
      )}

      {/* Animated Airflow Stream Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* Dark edge vignette for crisp HUD contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060608]/90 via-transparent to-[#060608]/35"
      />

      {/* Top Left Interactive Badge & Top Right Category Tag */}
      <div className="absolute inset-x-2.5 top-2.5 z-10 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00D5FF]/45 bg-[#060608]/85 px-2.5 py-0.5 font-mono-tech text-[9px] tracking-[0.12em] text-[#00D5FF] uppercase">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#00D5FF]" />
          LIVE · {meta.n1} N1
        </span>
        {topRightTag && (
          <span className="pointer-events-none rounded-full border border-[#c8ced8]/20 bg-[#060608]/80 px-2.5 py-0.5 font-mono-tech text-[9px] tracking-[0.12em] text-[#c8ced8] uppercase">
            {topRightTag}
          </span>
        )}
      </div>

      {/* Clickable Anatomy Hotspots */}
      {HOTSPOTS.map((spot) => {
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
                ? 'scale-110 border-white bg-[#060608]/95 text-white shadow-[0_0_12px_rgba(0,213,255,0.65)]'
                : 'border-white/40 bg-[#060608]/75 text-[#E8F0F6]/90 hover:scale-105 hover:border-[#00D5FF]'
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

      {/* Bottom Interactive Readout + Throttle + Thermal Controls */}
      <div className="absolute inset-x-2 bottom-2 z-10 flex flex-col gap-1.5">
        {/* Selected Hotspot Mini Info Pill */}
        <div className="flex items-center justify-between gap-2 rounded-lg border border-[#c8ced8]/18 bg-[#060608]/88 px-2.5 py-1.5">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 truncate font-mono-tech text-[9px] font-semibold">
              <span style={{ color: activeSpot.color }}>{activeSpot.title}</span>
              <span className="text-[#9399a6]">· {activeStat}</span>
            </div>
            <div className="truncate text-[9.5px] text-[#c8ced8]/85">{activeSpot.note}</div>
          </div>
        </div>

        {/* Throttle & Thermal Controls */}
        <div className="flex items-center justify-between gap-1.5">
          <div className="flex items-center gap-0.5 rounded-md border border-[#c8ced8]/18 bg-[#060608]/88 p-0.5">
            <Wind className="mx-1 h-2.5 w-2.5 text-[#00D5FF]" />
            {(['idle', 'cruise', 'toga'] as PowerPreset[]).map((p) => (
              <button
                key={p}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setPower(p);
                }}
                className={`rounded px-1.5 py-0.5 font-mono-tech text-[8.5px] font-semibold transition ${
                  power === p
                    ? 'bg-[#00D5FF]/22 text-[#00D5FF]'
                    : 'text-[#9399a6] hover:text-white'
                }`}
              >
                {POWER_META[p].label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setThermal((t) => !t);
            }}
            className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 font-mono-tech text-[8.5px] font-semibold transition ${
              thermal
                ? 'border-[#FF8733]/70 bg-[#FF8733]/22 text-[#FF8733]'
                : 'border-[#c8ced8]/18 bg-[#060608]/88 text-[#9399a6] hover:text-white'
            }`}
          >
            <Flame className="h-2.5 w-2.5" />
            <span>{thermal ? 'Thermal ON' : 'Thermal'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
