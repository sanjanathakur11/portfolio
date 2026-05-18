import { useEffect, useRef } from "react";

/**
 * Site-wide animated background:
 *  - Aurora gradient orbs (CSS blob animations)
 *  - Canvas particle field with connecting lines (interactive, parallax to mouse)
 *  - Shooting stars across the top
 * No grid. pointer-events-none so it never blocks clicks.
 */
export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1 : 1.5);
    let w = window.innerWidth;
    let h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.scale(dpr, dpr);
    let raf = 0;
    const mouse = { x: w / 2, y: h / 2 };

    if (prefersReduced) return;
    const COUNT = Math.min(isMobile ? 38 : 90, Math.floor((w * h) / (isMobile ? 28000 : 22000)));
    const particles = Array.from({ length: COUNT }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.6 + 0.4,
      hue: Math.random() < 0.5 ? 295 : 195, // purple / cyan
    }));

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
    };
    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove);

    const tick = () => {
      ctx.clearRect(0, 0, w, h);

      // particles
      for (const p of particles) {
        // gentle attraction to mouse
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 22500) {
          p.vx += (dx / Math.sqrt(d2)) * 0.008;
          p.vy += (dy / Math.sqrt(d2)) * 0.008;
        }
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.99;
        p.vy *= 0.99;
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;

        ctx.beginPath();
        ctx.fillStyle = `hsla(${p.hue}, 90%, 70%, 0.9)`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = `hsla(${p.hue}, 90%, 70%, 0.7)`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;

      // connecting lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            ctx.strokeStyle = `hsla(280, 80%, 70%, ${0.18 * (1 - dist / 130)})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Aurora orbs */}
      <div className="absolute top-[8%] -left-32 w-[420px] h-[420px] rounded-full bg-brand-primary/20 blur-[130px] animate-blob" />
      <div className="absolute top-[50%] -right-32 w-[460px] h-[460px] rounded-full bg-brand-secondary/15 blur-[150px] animate-blob [animation-delay:-7s]" />
      <div className="absolute bottom-[2%] left-[28%] w-[340px] h-[340px] rounded-full bg-fuchsia-500/12 blur-[130px] animate-blob [animation-delay:-12s]" />

      {/* Interactive particle field */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Shooting stars */}
      <div className="shooting-star" style={{ top: "12%", animationDelay: "0s" }} />
      <div className="shooting-star" style={{ top: "32%", animationDelay: "5s" }} />
      <div className="shooting-star" style={{ top: "62%", animationDelay: "9s" }} />

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-10%,rgba(168,85,247,0.08),transparent_60%)]" />
    </div>
  );
}
