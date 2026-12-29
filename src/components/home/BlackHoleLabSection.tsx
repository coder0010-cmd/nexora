import { Orbit, RotateCcw, Sparkles } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { SectionHeader } from '../ui/SectionHeader';

const VERT_SRC = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

// Real-time 60fps GLSL Gargantua-style relativistic gravitational-lensing black hole shader
// Graded in NEXORA's obsidian (#040C09), champagne-gold (#C5AA78), and sage-mint (#9BCBB0) palette.
const FRAG_SRC = `
precision highp float;

uniform vec2 uRes;
uniform float uTime;
uniform vec2 uOrbit;     // yaw, pitch
uniform float uLensing;  // gravitational bend strength
uniform float uSpin;     // disk swirl speed

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec2 hash22(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash12(i), hash12(i + vec2(1.0, 0.0)), u.x),
    mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = rot * p * 2.06;
    a *= 0.5;
  }
  return v;
}

mat2 rot2(float a) {
  float c = cos(a), s = sin(a);
  return mat2(c, -s, s, c);
}

float starLayer(vec2 p, float scale, float thresh) {
  vec2 id = floor(p * scale);
  vec2 gv = fract(p * scale) - 0.5;
  vec2 rnd = hash22(id);
  float d = length(gv - (rnd - 0.5) * 0.72);
  float m = smoothstep(0.085, 0.0, d);
  return m * smoothstep(thresh, 1.0, hash12(id + 17.3)) * (0.45 + 0.55 * hash12(id + 4.9));
}

vec3 aces(vec3 x) {
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / min(uRes.x, uRes.y);

  // Subtle camera roll & perspective tilt from user drag orbit
  float yaw = uOrbit.x;
  float pitch = uOrbit.y;
  float squash = mix(6.2, 1.85, clamp((pitch + 0.25) / 1.1, 0.0, 1.0));
  vec2 q = p * 2.08;
  q *= rot2(-0.14 + sin(yaw) * 0.08);

  // Black hole shadow radius + lensing deflection of backdrop stars
  float sphereR = length(q);
  float bend = uLensing * 0.095 / max(sphereR * sphereR, 0.09);
  vec2 starUV = p * (1.0 - min(bend, 0.55)) + vec2(yaw * 0.18, pitch * 0.12);

  // Background deep forest-obsidian cosmos with subtle emerald nebula dust & lensed stars
  vec3 col = mix(vec3(0.012, 0.032, 0.026), vec3(0.005, 0.011, 0.009), smoothstep(-0.4, 0.65, p.y));
  float bgVis = smoothstep(0.26, 0.56, sphereR);
  float neb = fbm(starUV * 2.8 + vec2(1.4, -0.7));
  col += vec3(0.035, 0.135, 0.10) * neb * 0.48 * bgVis;
  col += vec3(0.94, 0.88, 0.76) * starLayer(starUV, 62.0, 0.948) * bgVis * 0.95;
  col += vec3(0.61, 0.84, 0.74) * starLayer(starUV + 3.1, 30.0, 0.970) * bgVis * 1.15;

  // Flat tilted accretion disk coordinates
  vec2 dq = vec2(q.x, q.y * squash);
  float diskR = length(dq);
  float angDisk = atan(dq.y, dq.x) - uTime * uSpin * 0.55 - yaw * 1.15 + (2.4 / max(diskR, 0.25)) * 0.95;
  float swirl = fbm(vec2(diskR * 6.5, angDisk * 2.2));
  float rings = 0.54 + 0.46 * sin(diskR * 36.0 - uTime * uSpin * 1.4 + swirl * 5.2);
  float radialFade = smoothstep(0.28, 0.44, diskR) * (1.0 - smoothstep(0.62, 1.38, diskR));
  float doppler = clamp(0.76 + 0.48 * (-q.x / max(diskR, 0.12)), 0.38, 1.32);

  // NEXORA signature palette: warm ivory core -> champagne gold (#C5AA78) -> subtle emerald rim dust
  vec3 innerCol = vec3(1.0, 0.95, 0.82);
  vec3 midCol = vec3(0.84, 0.68, 0.43);
  vec3 outerCol = vec3(0.18, 0.44, 0.34);
  vec3 diskCol = mix(outerCol, midCol, smoothstep(1.30, 0.58, diskR));
  diskCol = mix(diskCol, innerCol, smoothstep(0.58, 0.33, diskR));
  float diskEmit = radialFade * rings * (0.45 + 0.72 * swirl) * doppler;

  // Warped upper & lower Einstein gravitational lensing arches (Interstellar signature halo)
  float archScale = mix(1.08, 1.36, clamp(uLensing - 0.5, 0.0, 1.0));
  vec2 arcUV = vec2(q.x, (abs(q.y) - 0.055) * 1.12);
  float arcR = length(arcUV);
  float archAng = atan(arcUV.y, arcUV.x) - uTime * uSpin * 0.32 - yaw * 0.55;
  float archSwirl = fbm(vec2(arcR * 8.0, archAng * 2.6));
  float archBand = 0.56 + 0.44 * sin(arcR * 34.0 + archSwirl * 4.5);
  float archWidth = 0.095 * archScale;
  float archMask = exp(-pow((arcR - 0.33 * (0.85 + 0.15 * uLensing)) / archWidth, 2.0)) * smoothstep(0.0, 0.14, abs(q.y));
  vec3 archCol = mix(vec3(0.76, 0.58, 0.32), vec3(1.0, 0.92, 0.74), smoothstep(0.45, 0.28, arcR));
  float archEmit = archMask * archBand * (0.48 + 0.65 * archSwirl) * (0.62 + 0.42 * smoothstep(0.85, 0.0, abs(q.x)));
  // Stronger upper arch, subtler lower mirrored arch
  float archSide = q.y >= 0.0 ? 1.0 : 0.68;
  col += archCol * archEmit * archSide * 0.92;

  // Wide subtle champagne atmospheric haze along equatorial plane
  col += vec3(0.68, 0.54, 0.30) * exp(-diskR * 2.1) * exp(-abs(q.y) * 5.2) * 0.42;

  // Back side of flat accretion disk (behind event horizon)
  if (q.y >= 0.0) {
    col += diskCol * diskEmit * 0.95;
  }

  // Pure obsidian event horizon shadow + razor-thin Einstein photon ring
  float horizonR = 0.268;
  float shadow = smoothstep(horizonR + 0.018, horizonR - 0.012, sphereR);
  col *= (1.0 - shadow);

  float photonRing = exp(-abs(sphereR - (horizonR + 0.008)) * 68.0);
  float mintRim = exp(-abs(sphereR - (horizonR + 0.032)) * 34.0);
  col += vec3(1.0, 0.91, 0.72) * photonRing * 1.15;
  col += vec3(0.48, 0.80, 0.66) * mintRim * 0.26;

  // Front half of flat accretion disk crossing smoothly across the dark shadow
  if (q.y < 0.035) {
    float frontFade = smoothstep(0.035, -0.025, q.y);
    col += diskCol * diskEmit * frontFade * 1.24;
  }

  // Crisp glowing inner equatorial streak across the front face
  float streak = exp(-abs(q.y + 0.005) * 62.0) * smoothstep(0.18, 0.38, abs(q.x)) * (1.0 - smoothstep(0.75, 1.38, abs(q.x)));
  col += vec3(1.0, 0.93, 0.78) * streak * 0.58 * doppler;

  col = aces(col);
  col = pow(max(col, 0.0), vec3(0.95));
  float vig = 1.0 - 0.30 * smoothstep(0.46, 1.24, length((uv - 0.5) * vec2(1.08, 1.05)));
  col *= vig;
  float grain = (hash12(gl_FragCoord.xy + fract(uTime) * 31.0) - 0.5) * 0.012;
  gl_FragColor = vec4(clamp(col + grain, 0.0, 1.0), 1.0);
}
`;

const PRESETS = [
  { id: 'horizon', label: 'Horizon', yaw: 0.25, pitch: 0.16 },
  { id: 'polar', label: 'Polar', yaw: -0.45, pitch: 0.62 },
  { id: 'edge', label: 'Equatorial', yaw: 0.82, pitch: 0.06 },
] as const;

export function BlackHoleLabSection() {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [lensing, setLensing] = useState(1.0);
  const [spin, setSpin] = useState(1.0);
  const [presetId, setPresetId] = useState<string>('horizon');
  const [fps, setFps] = useState(60);
  const [resLabel, setResLabel] = useState('LIVE');
  const [webglFailed, setWebglFailed] = useState(false);

  const paramsRef = useRef({
    targetYaw: 0.25,
    targetPitch: 0.16,
    lensing: 1.0,
    spin: 1.0,
  });

  useEffect(() => {
    paramsRef.current.lensing = lensing;
  }, [lensing]);

  useEffect(() => {
    paramsRef.current.spin = spin;
  }, [spin]);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;

    const gl =
      canvas.getContext('webgl2', { antialias: false, powerPreference: 'high-performance' }) ||
      canvas.getContext('webgl', { antialias: false, powerPreference: 'high-performance' });
    if (!gl) {
      setWebglFailed(true);
      return;
    }

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) {
      setWebglFailed(true);
      return;
    }

    const prog = gl.createProgram();
    if (!prog) {
      setWebglFailed(true);
      return;
    }
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      setWebglFailed(true);
      return;
    }
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );
    const aPos = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, 'uRes');
    const uTime = gl.getUniformLocation(prog, 'uTime');
    const uOrbit = gl.getUniformLocation(prog, 'uOrbit');
    const uLensing = gl.getUniformLocation(prog, 'uLensing');
    const uSpin = gl.getUniformLocation(prog, 'uSpin');

    const resize = () => {
      const w = host.clientWidth || 800;
      const h = host.clientHeight || 420;
      // Adaptive DPR cap so GLSL raymarching stays buttery 60fps on laptops & phones
      const dpr = Math.min(window.devicePixelRatio || 1, w < 640 ? 1.15 : 1.35);
      const pw = Math.max(320, Math.round(w * dpr));
      const ph = Math.max(200, Math.round(h * dpr));
      canvas.width = pw;
      canvas.height = ph;
      gl.viewport(0, 0, pw, ph);
      setResLabel(`${pw}×${ph}`);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    // Smooth damped spherical drag-orbit
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let yaw = paramsRef.current.targetYaw;
    let pitch = paramsRef.current.targetPitch;

    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      paramsRef.current.targetYaw -= dx * 0.007;
      paramsRef.current.targetPitch = Math.max(
        -0.45,
        Math.min(0.92, paramsRef.current.targetPitch + dy * 0.0055),
      );
    };
    const onUp = () => {
      dragging = false;
    };

    canvas.addEventListener('pointerdown', onDown);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerup', onUp);
    canvas.addEventListener('pointercancel', onUp);

    let visible = false;
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? false;
      },
      { threshold: 0.04 },
    );
    io.observe(host);

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    const t0 = performance.now();
    let frameCount = 0;
    let lastFpsTs = t0;

    const tick = (now: number) => {
      rafId = window.requestAnimationFrame(tick);
      if (!visible) return;

      const elapsed = prefersReduced ? 0 : (now - t0) * 0.001;
      if (!dragging && !prefersReduced) {
        paramsRef.current.targetYaw += 0.0014;
      }
      yaw += (paramsRef.current.targetYaw - yaw) * 0.075;
      pitch += (paramsRef.current.targetPitch - pitch) * 0.075;

      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uOrbit, yaw, pitch);
      gl.uniform1f(uLensing, paramsRef.current.lensing);
      gl.uniform1f(uSpin, paramsRef.current.spin);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      frameCount += 1;
      if (now - lastFpsTs >= 650) {
        setFps(Math.min(120, Math.round((frameCount * 1000) / (now - lastFpsTs))));
        frameCount = 0;
        lastFpsTs = now;
      }
    };
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointercancel', onUp);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  const applyPreset = (id: string, yaw: number, pitch: number) => {
    setPresetId(id);
    paramsRef.current.targetYaw = yaw;
    paramsRef.current.targetPitch = pitch;
  };

  const resetAll = () => {
    setLensing(1.0);
    setSpin(1.0);
    applyPreset('horizon', 0.25, 0.16);
  };

  return (
    <section className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="LIVE SHADER // GPU PHYSICS"
          title="Spacetime, bent"
          italicAccent="in live silicon."
          subtitle="Not a video, not a pre-render. Every pixel runs a Schwarzschild-inspired gravitational ray-bending shader directly on your GPU—drag anywhere to orbit the event horizon."
        />

        <div className="mt-12 overflow-hidden rounded-[28px] border border-[#9BCBB0]/20 bg-[#0D211B] p-1.5 shadow-[0_40px_110px_-28px_rgba(0,0,0,0.92)] sm:p-2">
          <div className="relative overflow-hidden rounded-[22px] bg-[#040c09]">
            {/* Interactive GLSL Viewport */}
            <div ref={hostRef} className="relative aspect-[16/11] w-full sm:aspect-[21/10]">
              {webglFailed ? (
                <div className="flex h-full w-full items-center justify-center p-8 text-center text-sm text-[#A5B5AA]">
                  WebGL GPU shader is unavailable in this browser context.
                </div>
              ) : (
                <canvas
                  ref={canvasRef}
                  className="h-full w-full cursor-grab touch-none active:cursor-grabbing"
                  aria-label="Interactive real-time GLSL black hole simulation. Drag to orbit."
                />
              )}

              {/* Champagne Corner Reticles */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-4 left-4 h-4 w-4 border-t border-l border-[#C5AA78]/60"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-4 right-4 h-4 w-4 border-t border-r border-[#C5AA78]/60"
              />

              {/* Top HUD Pills */}
              <div className="pointer-events-none absolute inset-x-4 top-4 flex flex-wrap items-center justify-between gap-2 sm:inset-x-6 sm:top-5">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#C5AA78]/35 bg-[#081A16]/76 px-3 py-1 font-mono-tech text-[10px] tracking-[0.16em] text-[#C5AA78] uppercase backdrop-blur-md">
                  <Sparkles className="h-3 w-3" />
                  GLSL · RAY-BEND LIVE
                </span>
                <div className="flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.14em] text-[#9BCBB0]">
                  <span className="rounded-full border border-[#9BCBB0]/20 bg-[#081A16]/76 px-2.5 py-1 backdrop-blur-md">
                    {resLabel}
                  </span>
                  <span className="rounded-full border border-[#368363]/45 bg-[#081A16]/76 px-2.5 py-1 text-[#F0F2E9] backdrop-blur-md">
                    {fps} FPS
                  </span>
                </div>
              </div>

              {/* Subtle Bottom-Left Hint */}
              <div className="pointer-events-none absolute bottom-4 left-4 hidden items-center gap-2 font-mono-tech text-[9.5px] tracking-[0.16em] text-[#A5B5AA]/85 uppercase sm:left-6 md:flex">
                <Orbit className="h-3.5 w-3.5 text-[#C5AA78]" />
                <span>Drag viewport to orbit camera</span>
              </div>
            </div>

            {/* Minimal Luxury Control Console Bar */}
            <div className="border-t border-[#9BCBB0]/14 bg-[#081A16]/90 px-4 py-4 backdrop-blur-md sm:px-7">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                {/* Camera Presets */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="mr-1 font-mono-tech text-[10px] tracking-[0.16em] text-[#A5B5AA] uppercase">
                    Angle
                  </span>
                  {PRESETS.map((pr) => (
                    <button
                      key={pr.id}
                      type="button"
                      onClick={() => applyPreset(pr.id, pr.yaw, pr.pitch)}
                      className={`rounded-full border px-3.5 py-1 font-mono-tech text-[10px] tracking-[0.12em] uppercase transition ${
                        presetId === pr.id
                          ? 'border-[#C5AA78]/70 bg-[#19382D] text-[#F0F2E9]'
                          : 'border-[#9BCBB0]/16 bg-[#112D25]/55 text-[#A5B5AA] hover:border-[#9BCBB0]/40 hover:text-[#F0F2E9]'
                      }`}
                    >
                      {pr.label}
                    </button>
                  ))}
                </div>

                {/* Live Shader Sliders */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:flex lg:items-center lg:gap-6">
                  <label className="flex items-center gap-3 font-mono-tech text-[10px] tracking-[0.12em] text-[#A5B5AA] uppercase">
                    <span className="w-16">Lensing</span>
                    <input
                      type="range"
                      min={0.5}
                      max={1.6}
                      step={0.05}
                      value={lensing}
                      onChange={(e) => setLensing(Number(e.target.value))}
                      className="w-28 accent-[#C5AA78] sm:w-32"
                    />
                    <span className="w-9 text-right text-[#F0F2E9]">{lensing.toFixed(2)}</span>
                  </label>

                  <label className="flex items-center gap-3 font-mono-tech text-[10px] tracking-[0.12em] text-[#A5B5AA] uppercase">
                    <span className="w-16">Spin</span>
                    <input
                      type="range"
                      min={0}
                      max={2.4}
                      step={0.1}
                      value={spin}
                      onChange={(e) => setSpin(Number(e.target.value))}
                      className="w-28 accent-[#368363] sm:w-32"
                    />
                    <span className="w-9 text-right text-[#F0F2E9]">{spin.toFixed(1)}x</span>
                  </label>

                  <button
                    type="button"
                    onClick={resetAll}
                    title="Reset shader"
                    className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#9BCBB0]/20 bg-[#112D25]/60 px-3 py-1 font-mono-tech text-[10px] tracking-[0.12em] text-[#A5B5AA] uppercase transition hover:border-[#C5AA78]/55 hover:text-[#F0F2E9]"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Reset
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
