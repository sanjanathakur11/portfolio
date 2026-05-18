import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";

const groups = [
  {
    title: "Frontend",
    items: [
      { name: "React", level: 89 },
      { name: "TypeScript", level: 83 },
      { name: "JavaScript", level: 86 },
      { name: "Tailwind CSS", level: 84},
      { name: "HTML & CSS", level: 95 },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "Node.js", level: 82 },
      { name: "Spring Boot", level: 75 },
      { name: "Java", level: 92 },
      { name: "Supabase", level: 75 },
    ],
  },
  {
    title: "Database & Tools",
    items: [
      { name: "SQL / PostgreSQL", level: 86 },
      { name: "Netlify", level: 83 },
      { name: "Git & GitHub", level: 90 },
      
    ],
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-28 px-6 relative">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_20%,rgba(139,92,246,0.08),transparent_50%)]" />
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="My Stack"
          title={
            <>
              Tools I use to <span className="gradient-text">ship</span>.
            </>
          }
          description="A modern, production-tested toolkit spanning the entire stack."
        />

        <div className="grid lg:grid-cols-3 gap-6">
          {groups.map((g, i) => (
            <motion.div
              key={g.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass rounded-2xl p-7"
            >
              <h3 className="text-xs font-bold uppercase tracking-widest text-brand-secondary mb-6">
                {g.title}
              </h3>
              <div className="space-y-5">
                {g.items.map((s) => (
                  <div key={s.name}>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="font-medium">{s.name}</span>
                      <span className="text-muted-foreground text-xs font-mono">
                        {s.level}%
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${s.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-full bg-gradient-to-r from-brand-primary to-brand-secondary"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
