import * as THREE from 'three';

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

export function createPcbTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(1024, 512);

  // Deep obsidian matte solder mask
  ctx.fillStyle = '#101215';
  ctx.fillRect(0, 0, 1024, 512);

  // Subtle fiberglass weave grid
  ctx.strokeStyle = 'rgba(212, 163, 115, 0.045)';
  ctx.lineWidth = 1;
  for (let x = 0; x < 1024; x += 16) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
    ctx.stroke();
  }
  for (let y = 0; y < 512; y += 16) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }

  // Serpentine copper/gold memory traces fanning out from center die socket
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.36)';
  ctx.lineWidth = 1.6;
  const cx = 460;
  const cy = 256;
  for (let i = 0; i < 42; i++) {
    const angle = (i / 42) * Math.PI * 2;
    const r0 = 88;
    const r1 = 158 + (i % 3) * 14;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(angle) * r0, cy + Math.sin(angle) * r0);
    ctx.lineTo(cx + Math.cos(angle) * (r0 + 28), cy + Math.sin(angle) * (r0 + 28));
    // Serpentine length-match zig-zag
    const perp = angle + Math.PI / 2;
    const mid = (r0 + r1) * 0.52;
    ctx.lineTo(cx + Math.cos(angle) * mid + Math.cos(perp) * 5, cy + Math.sin(angle) * mid + Math.sin(perp) * 5);
    ctx.lineTo(cx + Math.cos(angle) * r1, cy + Math.sin(angle) * r1);
    ctx.stroke();
  }

  // Horizontal high-speed differential PCIe lanes at bottom
  ctx.strokeStyle = 'rgba(125, 168, 148, 0.25)';
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 24; i++) {
    const bx = 260 + i * 16;
    ctx.beginPath();
    ctx.moveTo(bx, 496);
    ctx.lineTo(bx, 420);
    ctx.lineTo(cx - 80 + i * 7, 340);
    ctx.stroke();
  }

  // Power rail copper pour outlines near VRM strips
  ctx.strokeStyle = 'rgba(217, 127, 74, 0.28)';
  ctx.lineWidth = 2;
  ctx.strokeRect(110, 42, 130, 428);
  ctx.strokeRect(720, 62, 108, 388);

  // Micro vias (gold dots)
  ctx.fillStyle = '#d4af37';
  for (let i = 0; i < 180; i++) {
    const vx = (i * 97 + 41) % 980 + 22;
    const vy = (i * 61 + 29) % 468 + 22;
    ctx.beginPath();
    ctx.arc(vx, vy, 1.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Die silkscreen frame
  ctx.strokeStyle = 'rgba(238, 243, 248, 0.42)';
  ctx.lineWidth = 1.8;
  ctx.strokeRect(362, 158, 196, 196);

  // Industrial silkscreen typography
  ctx.fillStyle = 'rgba(238, 243, 248, 0.58)';
  ctx.font = 'bold 13px monospace';
  ctx.fillText('AD102-EDU // REV 1.0', 22, 34);
  ctx.fillText('GDDR6X 384-BIT PAM4 BUS', 22, 492);
  ctx.fillStyle = 'rgba(212, 163, 115, 0.72)';
  ctx.fillText('NVVDD MULTI-PHASE VRM', 112, 34);
  ctx.fillText('SILICON UNIVERSE DIGITAL TWIN', 748, 34);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function createDieFloorplanTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 512);

  // Iridescent dark silicon base
  const grad = ctx.createLinearGradient(0, 0, 512, 512);
  grad.addColorStop(0, '#0a1822');
  grad.addColorStop(0.35, '#12332c');
  grad.addColorStop(0.65, '#0e283b');
  grad.addColorStop(1, '#1a2e22');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Fine reticle diffraction lines
  ctx.strokeStyle = 'rgba(212, 163, 115, 0.16)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 512; i += 8) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }

  // Central L2 crossbar glow
  ctx.fillStyle = 'rgba(125, 168, 148, 0.28)';
  ctx.fillRect(46, 224, 420, 64);

  // 12 GPC blocks (6 top, 6 bottom)
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 6; col++) {
      const gx = 32 + col * 76;
      const gy = row === 0 ? 44 : 316;
      ctx.fillStyle = (row + col) % 2 === 0 ? 'rgba(212, 163, 115, 0.26)' : 'rgba(125, 168, 148, 0.18)';
      ctx.fillRect(gx, gy, 68, 152);
      ctx.strokeStyle = 'rgba(180, 235, 130, 0.45)';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(gx, gy, 68, 152);

      // Sub-grid hints for 6 TPCs
      ctx.strokeStyle = 'rgba(238, 243, 248, 0.2)';
      for (let t = 1; t < 3; t++) {
        ctx.beginPath();
        ctx.moveTo(gx, gy + t * 50.6);
        ctx.lineTo(gx + 68, gy + t * 50.6);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(gx + 34, gy);
      ctx.lineTo(gx + 34, gy + 152);
      ctx.stroke();
    }
  }

  // Rim bond pads
  ctx.fillStyle = '#d4af37';
  for (let i = 16; i < 496; i += 14) {
    ctx.fillRect(i, 8, 6, 4);
    ctx.fillRect(i, 500, 6, 4);
    ctx.fillRect(8, i, 4, 6);
    ctx.fillRect(500, i, 4, 6);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function createBrushedMetalTexture(baseHex = '#1f262e', lineHex = 'rgba(255,255,255,0.06)'): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = lineHex;
  ctx.lineWidth = 1;
  for (let y = 0; y < 256; y += 2) {
    ctx.globalAlpha = 0.25 + ((y * 37) % 100) / 140;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}
