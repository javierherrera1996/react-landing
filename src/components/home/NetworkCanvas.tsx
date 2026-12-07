import React, { useEffect, useRef } from 'react';

/**
 * Red neuronal animada del inicio: nodos que se mueven y se conectan entre sí,
 * señales que viajan por las conexiones y llegan a la foto (el "hub"), y enlaces
 * hacia el cursor. Se dibuja en un <canvas> detrás del contenido.
 *
 * - Con "reducir movimiento" activado dibuja un solo cuadro, sin animar.
 * - Se detiene cuando el inicio no está en pantalla.
 */

type Point = { x: number; y: number };
type NetNode = Point & { vx: number; vy: number; r: number; c: string };
type Pulse = { a: Point; b: Point; toHub: boolean; t: number };

interface Props {
  /** Zona que escucha el cursor (la sección del inicio). */
  areaRef: React.RefObject<HTMLElement>;
  /** Elemento al que llegan las señales (la foto). */
  hubRef: React.RefObject<HTMLElement>;
}

const PALETTE = ['100,210,255', '191,90,242', '94,92,230', '245,245,247'];
const LINK_DIST = 140;
const HUB_DIST = 340;
const MOUSE_DIST = 190;

const NetworkCanvas: React.FC<Props> = ({ areaRef, hubRef }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const area = areaRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !area || !ctx) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 1;
    let h = 1;
    let nodes: NetNode[] = [];
    let pulses: Pulse[] = [];
    let frame = 0;
    let raf = 0;
    let onScreen = true;
    let mouse: Point | null = null;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth || 1;
      h = canvas.clientHeight || 1;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(40, Math.min(150, Math.round((w * h) / 9000)));
      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: 0.8 + Math.random() * 1.8,
        c: PALETTE[i % PALETTE.length] as string,
      }));
      pulses = [];
    };

    const hubPoint = () => {
      const hub = hubRef.current;
      if (!hub) return null;
      const c = canvas.getBoundingClientRect();
      const r = hub.getBoundingClientRect();
      if (!r.width) return null;
      return { x: r.left - c.left + r.width / 2, y: r.top - c.top + r.height / 2, r: r.width / 2 };
    };

    const step = () => {
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
      }
      frame += 1;
      if (frame % 9 === 0 && nodes.length) {
        const a = nodes[Math.floor(Math.random() * nodes.length)] as NetNode;
        let b: Point | null = null;
        let toHub = false;
        let best = LINK_DIST * LINK_DIST;
        for (const n of nodes) {
          if (n === a) continue;
          const d = (n.x - a.x) ** 2 + (n.y - a.y) ** 2;
          if (d < best) {
            best = d;
            b = n;
          }
        }
        const hub = hubPoint();
        if (hub && Math.random() < 0.4 && (hub.x - a.x) ** 2 + (hub.y - a.y) ** 2 < HUB_DIST * HUB_DIST) {
          b = { x: hub.x, y: hub.y };
          toHub = true;
        }
        if (b) pulses.push({ a, b, toHub, t: 0 });
      }
      for (const p of pulses) p.t += 0.022;
      pulses = pulses.filter(p => p.t < 1);
    };

    const line = (x1: number, y1: number, x2: number, y2: number, color: string) => {
      ctx.strokeStyle = color;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 0.8;
      const max2 = LINK_DIST * LINK_DIST;
      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i] as NetNode;
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j] as NetNode;
          const d2 = (a.x - b.x) ** 2 + (a.y - b.y) ** 2;
          if (d2 < max2) {
            const al = (1 - Math.sqrt(d2) / LINK_DIST) * 0.42;
            line(a.x, a.y, b.x, b.y, `rgba(140,190,255,${al.toFixed(3)})`);
          }
        }
      }
      const hub = hubPoint();
      if (hub) {
        for (const n of nodes) {
          const dx = n.x - hub.x;
          const dy = n.y - hub.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < HUB_DIST && d > hub.r) {
            const al = (1 - d / HUB_DIST) * 0.55;
            line(n.x, n.y, hub.x + (dx / d) * hub.r, hub.y + (dy / d) * hub.r, `rgba(191,90,242,${al.toFixed(3)})`);
          }
        }
      }
      if (mouse) {
        ctx.lineWidth = 1;
        for (const n of nodes) {
          const d = Math.sqrt((n.x - mouse.x) ** 2 + (n.y - mouse.y) ** 2);
          if (d < MOUSE_DIST) {
            const al = (1 - d / MOUSE_DIST) * 0.85;
            line(n.x, n.y, mouse.x, mouse.y, `rgba(100,210,255,${al.toFixed(3)})`);
          }
        }
      }
      for (const n of nodes) {
        ctx.fillStyle = `rgba(${n.c},0.9)`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }
      for (const p of pulses) {
        const x = p.a.x + (p.b.x - p.a.x) * p.t;
        const y = p.a.y + (p.b.y - p.a.y) * p.t;
        ctx.fillStyle = p.toHub ? 'rgba(191,90,242,0.25)' : 'rgba(100,210,255,0.25)';
        ctx.beginPath();
        ctx.arc(x, y, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.95)';
        ctx.beginPath();
        ctx.arc(x, y, 1.9, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = () => {
      step();
      draw();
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
      mouse = { x: e.clientX - r.left, y: e.clientY - r.top };
      if (!raf) draw();
    };
    const onLeave = () => {
      mouse = null;
      if (!raf) draw();
    };

    resize();
    draw();
    const ro = new ResizeObserver(() => {
      resize();
      if (!raf) draw();
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(entries => {
      onScreen = entries.some(e => e.isIntersecting);
      if (onScreen) start();
      else stop();
    });
    io.observe(canvas);
    area.addEventListener('pointermove', onMove);
    area.addEventListener('pointerleave', onLeave);
    start();

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      area.removeEventListener('pointermove', onMove);
      area.removeEventListener('pointerleave', onLeave);
    };
  }, [areaRef, hubRef]);

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 block h-full w-full" />;
};

export default NetworkCanvas;
