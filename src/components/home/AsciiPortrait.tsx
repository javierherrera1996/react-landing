import React, {useEffect, useRef} from 'react';

/**
 * Retrato del inicio: una "linterna" de caracteres ASCII que sigue el cursor sobre la foto.
 * Los caracteres salen del brillo de la foto y se colorean con la paleta del tema Dusk
 * (lavanda en el borde, durazno y marfil en el centro).
 *
 * - El canvas cubre la caja del retrato; la foto va debajo con object-fit: cover y la
 *   posición `focus`, y aquí se repite ese mismo recorte para que los caracteres calcen.
 * - Hay dos focos: uno sigue el cursor (o pasea por la cara si no hay cursor) y otro,
 *   más tenue, recorre el pecho por su cuenta.
 * - Con "reducir movimiento" activado dibuja un solo cuadro, sin animar.
 * - Se detiene cuando el retrato no está en pantalla.
 */

interface Props {
  /** Caja del retrato: el canvas la cubre y escucha el cursor sobre ella. */
  boxRef: React.RefObject<HTMLElement>;
  src: string;
  /** Igual que object-position de la foto, de 0 a 1. */
  focus?: {x: number; y: number};
}

type Glow = {x: number; y: number; tx: number; ty: number; r: number; weight: number};

const RAMP = ' .·:-+=*t2#';
const CELL_W = 9;
const CELL_H = 12;
const SAMPLE = 120; // resolución a la que se lee el brillo de la foto
const FACE = {x: 0.43, y: 0.34}; // posición de la cara dentro de la foto (0–1)
const CHEST = {x: 0.5, y: 0.62};

/** Paleta Dusk: 0 = lavanda, 1 = marfil cálido. */
const STOPS: [number, [number, number, number]][] = [
  [0, [150, 160, 240]],
  [0.35, [190, 165, 238]],
  [0.62, [246, 170, 150]],
  [0.82, [255, 205, 150]],
  [1, [255, 244, 228]],
];

const heat = (t: number): [number, number, number] => {
  for (let i = 1; i < STOPS.length; i += 1) {
    const [p1, c1] = STOPS[i] as [number, [number, number, number]];
    const [p0, c0] = STOPS[i - 1] as [number, [number, number, number]];
    if (t <= p1) {
      const k = (t - p0) / (p1 - p0);
      return [c0[0] + (c1[0] - c0[0]) * k, c0[1] + (c1[1] - c0[1]) * k, c0[2] + (c1[2] - c0[2]) * k];
    }
  }
  return STOPS[STOPS.length - 1]?.[1] ?? [255, 255, 255];
};

const hash = (x: number, y: number) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
};

const AsciiPortrait: React.FC<Props> = ({boxRef, src, focus = {x: 0.5, y: 0.28}}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fx = focus.x;
  const fy = focus.y;

  useEffect(() => {
    const canvas = canvasRef.current;
    const box = boxRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !box || !ctx) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 1;
    let h = 1;
    let raf = 0;
    let onScreen = true;
    let mouse: {x: number; y: number} | null = null;
    let lum: Float32Array | null = null;
    let imgAspect = 1;
    const t0 = performance.now();
    const glows: Glow[] = [
      {x: 0, y: 0, tx: 0, ty: 0, r: 130, weight: 1},
      {x: 0, y: 0, tx: 0, ty: 0, r: 95, weight: 0.55},
    ];

    /** Recorte de la foto dentro de la caja (como object-fit: cover). */
    const cover = () => {
      const scale = Math.max(w / imgAspect, h);
      const dw = imgAspect * scale;
      const dh = scale;
      return {dw, dh, ox: (w - dw) * fx, oy: (h - dh) * fy};
    };
    /** De coordenadas de la foto (0–1) a coordenadas del canvas. */
    const toCanvas = (u: number, v: number) => {
      const c = cover();
      return {x: c.ox + u * c.dw, y: c.oy + v * c.dh};
    };

    /** Mueve los focos hacia su destino. */
    const step = (t: number) => {
      const [a, b] = glows as [Glow, Glow];
      if (mouse) {
        a.tx = mouse.x;
        a.ty = mouse.y;
      } else {
        const p = toCanvas(FACE.x + Math.sin(t * 0.00045) * 0.08, FACE.y + Math.sin(t * 0.0007 + 1.3) * 0.05);
        a.tx = p.x;
        a.ty = p.y;
      }
      const q = toCanvas(CHEST.x + Math.sin(t * 0.00031 + 2) * 0.24, CHEST.y + Math.cos(t * 0.00042) * 0.04);
      b.tx = q.x;
      b.ty = q.y;
      for (const g of glows) {
        if (!g.x && !g.y) {
          g.x = g.tx;
          g.y = g.ty;
        }
        const k = mouse && g === a ? 0.12 : 0.03;
        g.x += (g.tx - g.x) * k;
        g.y += (g.ty - g.y) * k;
      }
    };

    const intensity = (x: number, y: number) => {
      let v = 0;
      for (const g of glows) {
        const d2 = ((x - g.x) ** 2 + (y - g.y) ** 2) / (g.r * g.r);
        if (d2 < 2.2) v += Math.exp(-d2 * 2.1) * g.weight;
      }
      return Math.min(1, v);
    };

    const draw = (now: number) => {
      const t = now - t0;
      ctx.clearRect(0, 0, w, h);

      // Halo de color detrás de los caracteres.
      ctx.globalCompositeOperation = 'lighter';
      for (const g of glows) {
        const grad = ctx.createRadialGradient(g.x, g.y, 0, g.x, g.y, g.r * 1.2);
        grad.addColorStop(0, `rgba(255,190,140,${0.22 * g.weight})`);
        grad.addColorStop(0.4, `rgba(190,150,240,${0.12 * g.weight})`);
        grad.addColorStop(1, 'rgba(120,130,230,0)');
        ctx.fillStyle = grad;
        ctx.fillRect(g.x - g.r * 1.3, g.y - g.r * 1.3, g.r * 2.6, g.r * 2.6);
      }
      ctx.globalCompositeOperation = 'source-over';

      if (!lum) return;
      ctx.font = '500 11px "JetBrains Mono", ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const c = cover();
      const flicker = Math.floor(t / 140);
      const cols = Math.ceil(w / CELL_W);
      const rows = Math.ceil(h / CELL_H);

      for (let row = 0; row < rows; row += 1) {
        const cy = row * CELL_H + CELL_H / 2;
        const v = (cy - c.oy) / c.dh;
        if (v < 0 || v >= 1) continue;
        for (let col = 0; col < cols; col += 1) {
          const cx = col * CELL_W + CELL_W / 2;
          const glow = intensity(cx, cy);
          if (glow < 0.06) continue;
          const u = (cx - c.ox) / c.dw;
          if (u < 0 || u >= 1) continue;
          const l = lum[Math.floor(v * SAMPLE) * SAMPLE + Math.floor(u * SAMPLE)] ?? 0;
          const n = hash(col, row + flicker * 0.37);
          const level = glow * (0.45 + l * 0.75) + (n - 0.5) * 0.18;
          if (level < 0.12) continue;
          const ch = RAMP[Math.max(1, Math.min(RAMP.length - 1, Math.floor(level * RAMP.length)))] as string;
          const [r, g, b] = heat(Math.min(1, glow * 0.9 + l * 0.2));
          const alpha = Math.min(1, glow * 1.6) * Math.min(1, (level - 0.12) * 3);
          ctx.fillStyle = `rgba(${r | 0},${g | 0},${b | 0},${alpha.toFixed(3)})`;
          ctx.fillText(ch, cx, cy);
        }
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth || 1;
      h = canvas.clientHeight || 1;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      (glows[0] as Glow).r = Math.max(80, w * 0.27);
      (glows[1] as Glow).r = Math.max(60, w * 0.2);
    };

    // Brillo de la foto en una cuadrícula de SAMPLE × SAMPLE (0 = oscuro, 1 = claro).
    const img = new Image();
    img.onload = () => {
      imgAspect = img.naturalWidth / (img.naturalHeight || 1);
      const off = document.createElement('canvas');
      off.width = SAMPLE;
      off.height = SAMPLE;
      const octx = off.getContext('2d', {willReadFrequently: true});
      if (!octx) return;
      octx.filter = 'blur(1.5px)';
      octx.drawImage(img, 0, 0, SAMPLE, SAMPLE);
      const data = octx.getImageData(0, 0, SAMPLE, SAMPLE).data;
      lum = new Float32Array(SAMPLE * SAMPLE);
      for (let i = 0; i < lum.length; i += 1) {
        const r = data[i * 4] ?? 0;
        const g = data[i * 4 + 1] ?? 0;
        const b = data[i * 4 + 2] ?? 0;
        lum[i] = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
      }
      if (!raf) {
        step(0);
        draw(performance.now());
      }
    };
    img.src = src;

    const loop = (now: number) => {
      step(now - t0);
      draw(now);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (!reduced && onScreen && !raf) raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse = {x: e.clientX - r.left, y: e.clientY - r.top};
    };
    const onLeave = () => {
      mouse = null;
    };

    resize();
    step(0);
    draw(performance.now());
    const ro = new ResizeObserver(() => {
      resize();
      if (!raf) {
        step(0);
        draw(performance.now());
      }
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(entries => {
      onScreen = entries.some(e => e.isIntersecting);
      if (onScreen) start();
      else stop();
    });
    io.observe(canvas);
    box.addEventListener('pointermove', onMove);
    box.addEventListener('pointerleave', onLeave);
    start();

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      box.removeEventListener('pointermove', onMove);
      box.removeEventListener('pointerleave', onLeave);
      img.onload = null;
    };
  }, [boxRef, src, fx, fy]);

  return (
    <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 block h-full w-full" />
  );
};

export default AsciiPortrait;
