export type ArtFormId =
  | 'book-waves'
  | 'cranial-profile'
  | 'dream-architecture'
  | 'synaptic-botanical'
  | 'lucid-horizon';

export type PaletteId =
  | 'amber-obsidian'
  | 'botanical-emerald'
  | 'nocturne-gold'
  | 'monolith-ivory';

export interface PaletteConfig {
  id: PaletteId;
  bgInner: string;
  bgMid: string;
  bgOuter: string;
  strokes: string[];
  glowColor: string;
  nodeCore: string;
  nodeGlow: string;
  accentText: string;
}

export const PALETTES: Record<PaletteId, PaletteConfig> = {
  'amber-obsidian': {
    id: 'amber-obsidian',
    bgInner: '#121214',
    bgMid: '#070709',
    bgOuter: '#030304',
    strokes: [
      'rgba(245, 158, 11, 0.28)',
      'rgba(251, 191, 36, 0.18)',
      'rgba(255, 255, 255, 0.13)',
      'rgba(52, 211, 153, 0.20)',
      'rgba(245, 158, 11, 0.20)',
    ],
    glowColor: 'rgba(245, 158, 11, 0.32)',
    nodeCore: 'rgba(254, 243, 199, 0.96)',
    nodeGlow: 'rgba(245, 158, 11, 0.8)',
    accentText: 'rgba(245, 158, 11, 0.88)',
  },
  'botanical-emerald': {
    id: 'botanical-emerald',
    bgInner: '#0d1512',
    bgMid: '#060a08',
    bgOuter: '#030404',
    strokes: [
      'rgba(52, 211, 153, 0.28)',
      'rgba(16, 185, 129, 0.20)',
      'rgba(245, 158, 11, 0.20)',
      'rgba(236, 253, 245, 0.13)',
      'rgba(110, 231, 183, 0.18)',
    ],
    glowColor: 'rgba(52, 211, 153, 0.30)',
    nodeCore: 'rgba(236, 253, 245, 0.96)',
    nodeGlow: 'rgba(52, 211, 153, 0.82)',
    accentText: 'rgba(52, 211, 153, 0.88)',
  },
  'nocturne-gold': {
    id: 'nocturne-gold',
    bgInner: '#13111c',
    bgMid: '#08070d',
    bgOuter: '#030306',
    strokes: [
      'rgba(251, 191, 36, 0.26)',
      'rgba(196, 181, 253, 0.18)',
      'rgba(255, 255, 255, 0.14)',
      'rgba(217, 119, 6, 0.22)',
      'rgba(167, 139, 250, 0.16)',
    ],
    glowColor: 'rgba(251, 191, 36, 0.28)',
    nodeCore: 'rgba(254, 249, 195, 0.96)',
    nodeGlow: 'rgba(251, 191, 36, 0.78)',
    accentText: 'rgba(251, 191, 36, 0.88)',
  },
  'monolith-ivory': {
    id: 'monolith-ivory',
    bgInner: '#161513',
    bgMid: '#0a0908',
    bgOuter: '#040404',
    strokes: [
      'rgba(245, 240, 230, 0.24)',
      'rgba(214, 206, 190, 0.17)',
      'rgba(245, 158, 11, 0.22)',
      'rgba(255, 255, 255, 0.12)',
      'rgba(168, 162, 158, 0.18)',
    ],
    glowColor: 'rgba(245, 240, 230, 0.24)',
    nodeCore: 'rgba(255, 251, 235, 0.96)',
    nodeGlow: 'rgba(245, 158, 11, 0.75)',
    accentText: 'rgba(245, 158, 11, 0.85)',
  },
};

export const BASE_SIZE = 800;

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function formatArtifactHash(seed: number): string {
  return (seed >>> 0).toString(16).toUpperCase().padStart(8, '0');
}

export interface RenderOptions {
  seed: number;
  form: ArtFormId;
  palette: PaletteId;
  timePhase: number;
  amplitudeScale?: number;
  densityScale?: number;
}

/**
 * Defines a clean, sculptural human head & neck silhouette path in 800x800 space.
 * Facing right, centered optically around x=400, y=385.
 */
function buildCranialProfilePath(ctx: CanvasRenderingContext2D, breathe: number) {
  const s = 1 + breathe * 0.008;
  ctx.save();
  ctx.translate(400, 390);
  ctx.scale(s, s);
  ctx.translate(-400, -390);

  ctx.beginPath();
  // Base of back neck
  ctx.moveTo(286, 650);
  // Nape rising to occipital curve
  ctx.bezierCurveTo(286, 575, 258, 530, 232, 465);
  // Back of skull up to crown
  ctx.bezierCurveTo(202, 392, 206, 265, 294, 198);
  // Top crown to upper forehead
  ctx.bezierCurveTo(366, 144, 474, 152, 526, 224);
  // Forehead slope to brow ridge
  ctx.bezierCurveTo(548, 255, 554, 292, 558, 316);
  // Brow notch into nose bridge
  ctx.bezierCurveTo(564, 326, 586, 366, 594, 386);
  // Tip of nose & under-nose philtrum
  ctx.bezierCurveTo(598, 398, 586, 408, 566, 411);
  // Upper lip
  ctx.bezierCurveTo(569, 424, 574, 434, 566, 444);
  // Lower lip dip
  ctx.bezierCurveTo(570, 456, 566, 468, 556, 476);
  // Chin contour
  ctx.bezierCurveTo(562, 494, 556, 514, 532, 522);
  // Under-chin jawline to throat
  ctx.bezierCurveTo(498, 533, 456, 536, 444, 558);
  // Front neck descending
  ctx.bezierCurveTo(436, 584, 438, 618, 448, 650);
  // Base closure across shoulders/neck
  ctx.quadraticCurveTo(367, 668, 286, 650);
  ctx.closePath();

  ctx.restore();
}

function drawGlowingNode(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  palette: PaletteConfig
) {
  const grad = ctx.createRadialGradient(x, y, 0, x, y, radius * 3.8);
  grad.addColorStop(0, palette.nodeGlow);
  grad.addColorStop(0.45, palette.glowColor);
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(x, y, radius * 3.8, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = palette.nodeCore;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

function drawSignatures(
  ctx: CanvasRenderingContext2D,
  hash: string,
  palette: PaletteConfig,
  formLabel: string
) {
  const margin = 50;
  const bottomY = BASE_SIZE - 44;

  ctx.shadowBlur = 0;

  ctx.textAlign = 'left';
  ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
  ctx.font = '700 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('mescaline.si', margin, bottomY - 18);

  ctx.fillStyle = palette.accentText;
  ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('N E U R A L   R E S O N A N C E', margin, bottomY);

  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
  ctx.font = '700 15px "JetBrains Mono", "Plus Jakarta Sans", monospace';
  ctx.fillText('#0x' + hash, BASE_SIZE - margin, bottomY - 18);

  ctx.fillStyle = 'rgba(161, 161, 170, 0.72)';
  ctx.font = '400 11px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(formLabel, BASE_SIZE - margin, bottomY);
}

export function renderArtwork(
  ctx: CanvasRenderingContext2D,
  canvasWidth: number,
  options: RenderOptions
): void {
  const {
    seed,
    form,
    palette: paletteId,
    timePhase,
    amplitudeScale = 1,
    densityScale = 1,
  } = options;

  const palette = PALETTES[paletteId];
  const rand = mulberry32(seed);
  const hash = formatArtifactHash(seed);
  const S = canvasWidth / BASE_SIZE;

  ctx.save();
  ctx.setTransform(S, 0, 0, S, 0, 0);

  // Obsidian radial atmosphere
  const bg = ctx.createRadialGradient(
    BASE_SIZE / 2,
    BASE_SIZE / 2,
    12,
    BASE_SIZE / 2,
    BASE_SIZE / 2,
    BASE_SIZE * 0.82
  );
  bg.addColorStop(0, palette.bgInner);
  bg.addColorStop(0.52, palette.bgMid);
  bg.addColorStop(1, palette.bgOuter);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, BASE_SIZE, BASE_SIZE);

  let formSignatureLabel = 'Algorithmic Art';

  if (form === 'book-waves') {
    formSignatureLabel = 'Book Edition · Harmonics';
    renderBookWaves(ctx, rand, palette, timePhase, amplitudeScale, densityScale, S);
  } else if (form === 'cranial-profile') {
    formSignatureLabel = 'Cranial Field · Neural Profile';
    renderCranialProfile(ctx, rand, palette, timePhase, amplitudeScale, densityScale, S);
  } else if (form === 'dream-architecture') {
    formSignatureLabel = 'REM Cycles · Dream Geometry';
    renderDreamArchitecture(ctx, rand, palette, timePhase, amplitudeScale, densityScale, S);
  } else if (form === 'synaptic-botanical') {
    formSignatureLabel = 'Phyllotaxis · Synaptic Clarity';
    renderSynapticBotanical(ctx, rand, palette, timePhase, amplitudeScale, densityScale, S);
  } else if (form === 'lucid-horizon') {
    formSignatureLabel = 'Lucid Horizon · Interference';
    renderLucidHorizon(ctx, rand, palette, timePhase, amplitudeScale, densityScale, S);
  }

  drawSignatures(ctx, hash, palette, formSignatureLabel);
  ctx.restore();
}

function renderBookWaves(
  ctx: CanvasRenderingContext2D,
  rand: () => number,
  palette: PaletteConfig,
  t: number,
  ampScale: number,
  densityScale: number,
  S: number
) {
  const layers = Math.max(10, Math.round((20 + Math.floor(rand() * 15)) * densityScale));
  ctx.lineWidth = 1.8;
  ctx.shadowBlur = 10 * S;
  ctx.shadowColor = palette.glowColor;

  for (let i = 0; i < layers; i++) {
    ctx.beginPath();
    ctx.strokeStyle = palette.strokes[Math.floor(rand() * palette.strokes.length)];

    const amplitude = (45 + rand() * 180) * ampScale;
    const frequency = 0.003 + rand() * 0.012;
    const yOffset = (BASE_SIZE / layers) * i + rand() * 40;
    const phase = rand() * Math.PI * 2;
    const speed = (0.45 + rand() * 0.9) * (i % 2 === 0 ? 1 : -1);

    for (let x = 0; x <= BASE_SIZE; x += 3) {
      const y =
        yOffset +
        Math.sin(x * frequency + phase + t * speed) * amplitude +
        Math.sin(x * frequency * 2.6 + phase - t * speed * 0.6) * (amplitude * 0.35);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  ctx.shadowBlur = 0;

  for (let i = 0; i < 30; i++) {
    const baseX = rand() * BASE_SIZE;
    const baseY = rand() * BASE_SIZE;
    const driftPhase = rand() * Math.PI * 2;
    const x = baseX + Math.sin(t * 0.5 + driftPhase) * 8;
    const y = baseY + Math.cos(t * 0.4 + driftPhase) * 8;
    const radius = (1 + rand() * 3.5) * (0.85 + 0.25 * Math.sin(t * 1.3 + driftPhase));
    drawGlowingNode(ctx, x, y, radius, palette);
  }
}

function renderCranialProfile(
  ctx: CanvasRenderingContext2D,
  rand: () => number,
  palette: PaletteConfig,
  t: number,
  ampScale: number,
  densityScale: number,
  S: number
) {
  const breathe = Math.sin(t * 0.8);

  // Outer meditative frequency rings radiating from the mind center
  ctx.save();
  ctx.lineWidth = 1;
  for (let r = 0; r < 6; r++) {
    const radius = 195 + r * 42 + Math.sin(t * 0.6 + r * 0.7) * 6 * ampScale;
    ctx.beginPath();
    ctx.strokeStyle = palette.strokes[r % palette.strokes.length];
    ctx.globalAlpha = 0.28 - r * 0.035;
    for (let a = 0; a <= Math.PI * 2 + 0.05; a += 0.05) {
      const wave = Math.sin(a * (4 + (r % 3)) + t * (0.7 + r * 0.1)) * 7 * ampScale;
      const px = 390 + Math.cos(a) * (radius + wave);
      const py = 365 + Math.sin(a) * (radius + wave);
      if (a === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }
  ctx.restore();

  // Clip harmonic neural currents strictly inside the human head silhouette
  ctx.save();
  buildCranialProfilePath(ctx, breathe);
  ctx.clip();

  // Subtle internal cranial depth gradient
  const headGlow = ctx.createRadialGradient(410, 325, 16, 390, 360, 260);
  headGlow.addColorStop(0, 'rgba(245, 158, 11, 0.09)');
  headGlow.addColorStop(0.55, 'rgba(52, 211, 153, 0.03)');
  headGlow.addColorStop(1, 'rgba(5, 5, 7, 0.0)');
  ctx.fillStyle = headGlow;
  ctx.fillRect(160, 130, 480, 560);

  // Flowing neural harmonic waves traversing the mind
  const waveCount = Math.max(16, Math.round((28 + Math.floor(rand() * 14)) * densityScale));
  ctx.lineWidth = 1.5;
  ctx.shadowBlur = 8 * S;
  ctx.shadowColor = palette.glowColor;

  for (let i = 0; i < waveCount; i++) {
    ctx.beginPath();
    ctx.strokeStyle = palette.strokes[Math.floor(rand() * palette.strokes.length)];
    const yBase = 165 + (480 / waveCount) * i + (rand() - 0.5) * 14;
    const freq = 0.011 + rand() * 0.018;
    const amp = (14 + rand() * 34) * ampScale;
    const phase = rand() * Math.PI * 2;
    const speed = (0.7 + rand() * 0.8) * (i % 2 === 0 ? 1 : -1);

    for (let x = 190; x <= 610; x += 3) {
      const y =
        yBase +
        Math.sin(x * freq + phase + t * speed) * amp +
        Math.cos(x * freq * 2.1 - t * speed * 0.7) * (amp * 0.32);
      if (x === 190) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  // Thalamic / dream-center radiating filaments
  const coreX = 378 + (rand() - 0.5) * 18;
  const coreY = 338 + (rand() - 0.5) * 18;
  ctx.lineWidth = 0.9;
  for (let j = 0; j < 22; j++) {
    const angle = (Math.PI * 2 * j) / 22 + rand() * 0.2;
    const reach = 95 + rand() * 140;
    ctx.beginPath();
    ctx.strokeStyle = palette.strokes[j % palette.strokes.length];
    ctx.moveTo(coreX, coreY);
    const cpX = coreX + Math.cos(angle + 0.35 * Math.sin(t + j)) * (reach * 0.55);
    const cpY = coreY + Math.sin(angle + 0.35 * Math.sin(t + j)) * (reach * 0.55);
    const endX = coreX + Math.cos(angle) * reach;
    const endY = coreY + Math.sin(angle) * reach;
    ctx.quadraticCurveTo(cpX, cpY, endX, endY);
    ctx.stroke();
  }

  // Synaptic clarity nodes inside prefrontal & limbic cortex
  ctx.shadowBlur = 0;
  for (let k = 0; k < 26; k++) {
    const angle = rand() * Math.PI * 2;
    const dist = 20 + rand() * 145;
    const nx = 395 + Math.cos(angle) * dist * 0.95 + Math.sin(t * 0.6 + k) * 4;
    const ny = 335 + Math.sin(angle) * dist * 0.85 + Math.cos(t * 0.5 + k) * 4;
    const rad = (1.1 + rand() * 2.8) * (0.85 + 0.25 * Math.sin(t * 1.6 + k));
    drawGlowingNode(ctx, nx, ny, rad, palette);
  }

  // Pineal / Clarity core focal node
  drawGlowingNode(ctx, coreX, coreY, 4.2 + Math.sin(t * 1.4) * 0.8, palette);

  ctx.restore();

  // Crisp luminous outer cranial silhouette stroke
  ctx.save();
  buildCranialProfilePath(ctx, breathe);
  ctx.lineWidth = 2.1;
  ctx.strokeStyle = palette.accentText;
  ctx.shadowBlur = 14 * S;
  ctx.shadowColor = palette.glowColor;
  ctx.stroke();

  // Secondary delicate offset contour for depth
  ctx.translate(-3, -2);
  ctx.lineWidth = 0.9;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
  ctx.shadowBlur = 0;
  ctx.stroke();
  ctx.restore();
}

function renderDreamArchitecture(
  ctx: CanvasRenderingContext2D,
  rand: () => number,
  palette: PaletteConfig,
  t: number,
  ampScale: number,
  densityScale: number,
  S: number
) {
  const cx = BASE_SIZE / 2;
  const cy = BASE_SIZE / 2 - 14;
  const rings = Math.max(14, Math.round((24 + Math.floor(rand() * 12)) * densityScale));

  ctx.lineWidth = 1.5;
  ctx.shadowBlur = 9 * S;
  ctx.shadowColor = palette.glowColor;

  for (let i = 0; i < rings; i++) {
    const baseRadius = 48 + (i / rings) * 285;
    const harmonicA = 2 + Math.floor(rand() * 6);
    const harmonicB = 5 + Math.floor(rand() * 7);
    const ampA = (8 + rand() * 26) * ampScale;
    const ampB = (4 + rand() * 14) * ampScale;
    const phase = rand() * Math.PI * 2;
    const rotSpeed = (0.25 + rand() * 0.45) * (i % 2 === 0 ? 1 : -1);

    ctx.beginPath();
    ctx.strokeStyle = palette.strokes[Math.floor(rand() * palette.strokes.length)];

    const steps = 160;
    for (let s = 0; s <= steps; s++) {
      const theta = (s / steps) * Math.PI * 2;
      const r =
        baseRadius +
        Math.sin(theta * harmonicA + phase + t * rotSpeed) * ampA +
        Math.cos(theta * harmonicB - phase - t * rotSpeed * 0.8) * ampB;
      const x = cx + Math.cos(theta) * r;
      const y = cy + Math.sin(theta) * r;
      if (s === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.stroke();
  }

  ctx.shadowBlur = 0;
  for (let i = 0; i < 24; i++) {
    const angle = (i / 24) * Math.PI * 2 + t * 0.15;
    const r = 60 + rand() * 260;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    drawGlowingNode(ctx, x, y, 1.2 + rand() * 2.6, palette);
  }
}

function renderSynapticBotanical(
  ctx: CanvasRenderingContext2D,
  rand: () => number,
  palette: PaletteConfig,
  t: number,
  ampScale: number,
  densityScale: number,
  S: number
) {
  const cx = BASE_SIZE / 2;
  const cy = BASE_SIZE / 2 - 12;
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const count = Math.max(48, Math.round((85 + Math.floor(rand() * 35)) * densityScale));
  const spread = 24 + rand() * 6;

  const nodes: Array<{ x: number; y: number; r: number; dist: number }> = [];

  for (let i = 1; i <= count; i++) {
    const angle = i * goldenAngle + t * 0.08 * (i % 2 === 0 ? 1 : -0.6);
    const radius = spread * Math.sqrt(i) + Math.sin(t * 1.1 + i * 0.25) * 6 * ampScale;
    if (radius > 335) continue;
    const x = cx + Math.cos(angle) * radius;
    const y = cy + Math.sin(angle) * radius;
    nodes.push({ x, y, r: 1.2 + rand() * 2.5, dist: radius });
  }

  // Connect resonant botanical-synaptic neighbors
  ctx.lineWidth = 1.1;
  ctx.shadowBlur = 6 * S;
  ctx.shadowColor = palette.glowColor;

  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const dx = nodes[i].x - nodes[j].x;
      const dy = nodes[i].y - nodes[j].y;
      const d = Math.hypot(dx, dy);
      if (d < 74) {
        ctx.beginPath();
        ctx.strokeStyle = palette.strokes[(i + j) % palette.strokes.length];
        ctx.globalAlpha = (1 - d / 74) * 0.85;
        ctx.moveTo(nodes[i].x, nodes[i].y);
        ctx.lineTo(nodes[j].x, nodes[j].y);
        ctx.stroke();
      }
    }
  }

  ctx.globalAlpha = 1;
  ctx.shadowBlur = 0;

  for (let i = 0; i < nodes.length; i++) {
    if (i % 2 === 0 || nodes[i].dist < 140) {
      drawGlowingNode(ctx, nodes[i].x, nodes[i].y, nodes[i].r, palette);
    }
  }
}

function renderLucidHorizon(
  ctx: CanvasRenderingContext2D,
  rand: () => number,
  palette: PaletteConfig,
  t: number,
  ampScale: number,
  densityScale: number,
  S: number
) {
  const columns = Math.max(16, Math.round((28 + Math.floor(rand() * 14)) * densityScale));
  ctx.lineWidth = 1.65;
  ctx.shadowBlur = 10 * S;
  ctx.shadowColor = palette.glowColor;

  for (let i = 0; i < columns; i++) {
    ctx.beginPath();
    ctx.strokeStyle = palette.strokes[Math.floor(rand() * palette.strokes.length)];

    const xBase = 70 + ((BASE_SIZE - 140) / (columns - 1)) * i;
    const freq = 0.005 + rand() * 0.011;
    const amp = (28 + rand() * 75) * ampScale;
    const phase = rand() * Math.PI * 2;
    const speed = (0.5 + rand() * 0.7) * (i % 2 === 0 ? 1 : -1);

    for (let y = 55; y <= BASE_SIZE - 105; y += 4) {
      const envelope = Math.sin(((y - 55) / (BASE_SIZE - 160)) * Math.PI);
      const x =
        xBase +
        (Math.sin(y * freq + phase + t * speed) * amp +
          Math.cos(y * freq * 1.9 - t * speed * 0.5) * (amp * 0.35)) *
          envelope;
      if (y === 55) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  ctx.shadowBlur = 0;
  for (let i = 0; i < 24; i++) {
    const x = 90 + rand() * (BASE_SIZE - 180) + Math.sin(t * 0.4 + i) * 10;
    const y = 90 + rand() * (BASE_SIZE - 220) + Math.cos(t * 0.5 + i) * 10;
    drawGlowingNode(ctx, x, y, 1.1 + rand() * 2.8, palette);
  }
}
