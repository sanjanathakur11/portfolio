import { motion } from "framer-motion";

/**
 * Orbital animated background: a central "8+ Specializations" badge with
 * skill bubbles rotating along concentric orbit rings. Purely decorative,
 * pointer-events-none so it never blocks interaction.
 */
const skills = [
  { label: "Data Structures", emoji: "📊", color: "#a78bfa" },
  { label: "UI/UX Design", emoji: "🎨", color: "#f472b6" },
  { label: "Full Stack", emoji: "🚀", color: "#fb7185" },
  { label: "Problem Solving", emoji: "🧩", color: "#34d399" },
  { label: "Innovation", emoji: "💡", color: "#facc15" },
  { label: "Backend Dev", emoji: "⚙️", color: "#22d3ee" },
  { label: "Frontend Dev", emoji: "⚛️", color: "#c084fc" },
  { label: "Cloud", emoji: "☁️", color: "#60a5fa" },
];

// Distribute skills across two orbits
const orbits = [
  { radius: 230, duration: 38, items: skills.slice(0, 4), reverse: false },
  { radius: 340, duration: 55, items: skills.slice(4), reverse: true },
];

export function OrbitBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden flex items-center justify-center -z-10">
      {/* Concentric ring guides */}
      {[160, 230, 300, 370, 440].map((r) => (
        <div
          key={r}
          className="absolute rounded-full border border-white/5"
          style={{ width: r * 2, height: r * 2 }}
        />
      ))}

      {/* Central badge */}
      <div className="relative size-44 rounded-full glass grid place-items-center text-center shadow-[0_0_60px_-10px_oklch(0.65_0.22_295/0.45)]">
        <div className="absolute inset-0 rounded-full bg-brand-primary/10 blur-2xl" />
        <div className="relative">
          <div className="font-display text-4xl font-bold gradient-text">8+</div>
          <div className="text-xs uppercase tracking-widest text-muted-foreground mt-1">
            Specializations
          </div>
        </div>
      </div>

      {/* Rotating orbits */}
      {orbits.map((orbit, oi) => (
        <motion.div
          key={oi}
          className="absolute"
          style={{ width: orbit.radius * 2, height: orbit.radius * 2 }}
          animate={{ rotate: orbit.reverse ? -360 : 360 }}
          transition={{ duration: orbit.duration, ease: "linear", repeat: Infinity }}
        >
          {orbit.items.map((s, i) => {
            const angle = (i / orbit.items.length) * Math.PI * 2;
            const x = orbit.radius + Math.cos(angle) * orbit.radius;
            const y = orbit.radius + Math.sin(angle) * orbit.radius;
            return (
              <motion.div
                key={s.label}
                className="absolute"
                style={{ left: x, top: y, transform: "translate(-50%, -50%)" }}
                // Counter-rotate so the bubbles stay upright
                animate={{ rotate: orbit.reverse ? 360 : -360 }}
                transition={{ duration: orbit.duration, ease: "linear", repeat: Infinity }}
              >
                <div
                  className="size-20 rounded-full grid place-items-center text-center backdrop-blur-md bg-brand-bg/70 border-2"
                  style={{
                    borderColor: s.color,
                    boxShadow: `0 0 24px -6px ${s.color}80`,
                  }}
                >
                  <div className="text-2xl leading-none">{s.emoji}</div>
                  <div className="text-[9px] font-semibold uppercase tracking-wide text-white/90 mt-1 px-1 leading-tight">
                    {s.label}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      ))}
    </div>
  );
}
