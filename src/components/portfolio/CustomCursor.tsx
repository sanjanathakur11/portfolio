import { useEffect, useState } from "react";

/**
 * Custom cursor: a small dot + a trailing ring.
 * Hidden on touch devices via CSS media query.
 */
export function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [ring, setRing] = useState({ x: -100, y: -100 });
  const [hover, setHover] = useState(false);
  const [down, setDown] = useState(false);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      const t = e.target as HTMLElement | null;
      const isInteractive =
        !!t &&
        !!t.closest(
          'a, button, [role="button"], input, textarea, select, label, summary, .cursor-pointer'
        );
      setHover(isInteractive);
    };
    const downH = () => setDown(true);
    const upH = () => setDown(false);
    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", downH);
    window.addEventListener("mouseup", upH);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", downH);
      window.removeEventListener("mouseup", upH);
    };
  }, []);

  // Smooth follow for the ring
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      setRing((r) => ({ x: r.x + (pos.x - r.x) * 0.18, y: r.y + (pos.y - r.y) * 0.18 }));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [pos.x, pos.y]);

  return (
    <>
      <style>{`
        @media (hover: hover) and (pointer: fine) {
          html, body, a, button, input, textarea, select, [role="button"], .cursor-pointer {
            cursor: none !important;
          }
        }
        @media (hover: none) {
          .lov-cursor { display: none !important; }
        }
      `}</style>
      <div
        className="lov-cursor pointer-events-none fixed z-[9999] mix-blend-difference"
        style={{
          left: pos.x,
          top: pos.y,
          transform: `translate(-50%, -50%) scale(${down ? 0.6 : 1})`,
          transition: "transform 120ms ease-out",
        }}
      >
        <div className="size-2 rounded-full bg-white" />
      </div>
      <div
        className="lov-cursor pointer-events-none fixed z-[9998]"
        style={{
          left: ring.x,
          top: ring.y,
          transform: `translate(-50%, -50%) scale(${hover ? 1.6 : 1})`,
          transition: "transform 200ms ease-out, border-color 200ms",
          width: 36,
          height: 36,
          borderRadius: 9999,
          border: `1.5px solid ${hover ? "oklch(0.78 0.13 210)" : "oklch(0.65 0.22 295)"}`,
          boxShadow: hover
            ? "0 0 24px -4px oklch(0.78 0.13 210 / 0.7)"
            : "0 0 18px -4px oklch(0.65 0.22 295 / 0.55)",
        }}
      />
    </>
  );
}
