import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  z: number;
};

export function MolecularCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reduced = useReducedMotion();
  const mouse = useRef({ x: 0.65, y: 0.35, tx: 0.65, ty: 0.35 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let particles: Particle[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      width = Math.max(320, Math.floor(rect.width));
      height = Math.max(320, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.max(28, Math.min(68, Math.floor((width * height) / 18000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        r: 1.2 + Math.random() * 2.2,
        z: 0.25 + Math.random() * 0.75,
      }));
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.current.tx = (e.clientX - rect.left) / rect.width;
      mouse.current.ty = (e.clientY - rect.top) / rect.height;
    };

    const drawFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      // Soft bio gradients
      const g1 = ctx.createRadialGradient(width * 0.72, height * 0.32, 20, width * 0.72, height * 0.32, Math.max(width, height) * 0.55);
      g1.addColorStop(0, 'rgba(168, 230, 190, 0.55)');
      g1.addColorStop(0.45, 'rgba(168, 230, 190, 0.16)');
      g1.addColorStop(1, 'rgba(168, 230, 190, 0)');
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      const g2 = ctx.createRadialGradient(width * 0.2, height * 0.75, 10, width * 0.2, height * 0.75, Math.max(width, height) * 0.4);
      g2.addColorStop(0, 'rgba(31, 111, 67, 0.10)');
      g2.addColorStop(1, 'rgba(31, 111, 67, 0)');
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      // subtle orbit rings
      const cx = width * (0.68 + (mouse.current.x - 0.5) * 0.03);
      const cy = height * (0.42 + (mouse.current.y - 0.5) * 0.03);
      for (let i = 0; i < 4; i++) {
        const rx = Math.min(width, height) * (0.18 + i * 0.11);
        const ry = rx * (0.62 + i * 0.03);
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, -0.35 + i * 0.08, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(31, 111, 67, ${0.09 - i * 0.015})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // parallax drift
      mouse.current.x += (mouse.current.tx - mouse.current.x) * 0.02;
      mouse.current.y += (mouse.current.ty - mouse.current.y) * 0.02;
      const px = (mouse.current.x - 0.5) * 18;
      const py = (mouse.current.y - 0.5) * 18;

      // connections
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const max = 150;
          if (dist < max) {
            const alpha = (1 - dist / max) * 0.16 * ((a.z + b.z) / 2);
            ctx.beginPath();
            ctx.moveTo(a.x + px * a.z * 0.2, a.y + py * a.z * 0.2);
            ctx.lineTo(b.x + px * b.z * 0.2, b.y + py * b.z * 0.2);
            ctx.strokeStyle = `rgba(31, 111, 67, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      // particles
      for (const p of particles) {
        if (!reduced) {
          p.x += p.vx + Math.sin(time * 0.0002 + p.y * 0.01) * 0.03;
          p.y += p.vy + Math.cos(time * 0.00018 + p.x * 0.01) * 0.03;
          if (p.x < -20) p.x = width + 20;
          if (p.x > width + 20) p.x = -20;
          if (p.y < -20) p.y = height + 20;
          if (p.y > height + 20) p.y = -20;
        }
        const ox = px * p.z * 0.35;
        const oy = py * p.z * 0.35;
        ctx.beginPath();
        ctx.arc(p.x + ox, p.y + oy, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.z > 0.7 ? 'rgba(31, 111, 67, 0.55)' : 'rgba(31, 111, 67, 0.28)';
        ctx.fill();
      }

      // focal nodes
      const nodes = [
        { x: cx - 90, y: cy - 30, r: 4.5 },
        { x: cx + 70, y: cy + 10, r: 5.5 },
        { x: cx + 10, y: cy + 90, r: 3.5 },
      ];
      nodes.forEach((n, i) => {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = i === 1 ? '#D9F279' : '#A8E6BE';
        ctx.fill();
        ctx.strokeStyle = 'rgba(31,111,67,0.55)';
        ctx.lineWidth = 1;
        ctx.stroke();
      });
      ctx.beginPath();
      ctx.moveTo(nodes[0].x, nodes[0].y);
      ctx.quadraticCurveTo(cx, cy - 10, nodes[1].x, nodes[1].y);
      ctx.quadraticCurveTo(cx + 50, cy + 60, nodes[2].x, nodes[2].y);
      ctx.strokeStyle = 'rgba(31,111,67,0.22)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      if (!reduced) raf = window.requestAnimationFrame(drawFrame);
    };

    resize();
    drawFrame(0);
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove);
    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" aria-hidden="true" />;
}
