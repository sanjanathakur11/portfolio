import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { GraduationCap } from "lucide-react";

const items = [
  {
    icon: GraduationCap,
    period: "2022 — 2026",
    title: "B.Tech — Computer Science Engineering",
    org: "🎓 Kalinga Institute of Industrial Technology | 📍 Bhubaneswar, India",
    text: "Graduated with a Bachelor of Technology in Computer Science Engineering with strong interest in Full Stack Development, Data Structures & Algorithms, and modern web technologies. CGPA: 8.87",
  },

  {
    icon: GraduationCap,
    period: "2021 — 2022",
    title: "Higher Secondary Education (12th)",
    org: "🏫 Mithila Institute of Technology | 📍 Janakpur, Nepal",
    text: "Completed Higher Secondary Education with focus on Science stream while developing analytical and problem-solving skills. GPA: 7.52",
  },

  {
    icon: GraduationCap,
    period: "2019 — 2020",
    title: "Secondary Education (10th)",
    org: "🏫 Mithila Institute of Technology | 📍 Janakpur, Nepal",
    text: "Successfully completed secondary education with strong academic performance and active participation in academics and extracurricular activities. GPA: 8.5",
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-28 px-6 relative">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          eyebrow="Journey"
          title={
            <>
              Education &{" "}
              <span className="gradient-text">academic journey</span>.
            </>
          }
          description="A timeline of academic milestones, education journey, and achievements."
        />

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-brand-primary/40 via-brand-secondary/30 to-transparent" />

          <div className="space-y-10">
            {items.map((it, i) => (
              <motion.div
                key={it.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`relative flex md:items-center gap-6 ${
                  i % 2 === 0
                    ? "md:flex-row"
                    : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 size-8 rounded-full bg-brand-primary text-primary-foreground grid place-items-center glow-primary">
                  <it.icon className="size-4" />
                </div>

                {/* Card */}
                <div className="md:w-1/2 pl-14 md:pl-0 md:px-10">
                  <div className="glass rounded-2xl p-6 hover:bg-white/[0.07] transition-colors">
                    <div className="text-xs font-bold uppercase tracking-widest text-brand-secondary mb-2">
                      {it.period}
                    </div>

                    <h4 className="text-lg font-semibold mb-2">
                      {it.title}
                    </h4>

                    <div className="text-sm text-muted-foreground mb-3">
                      {it.org}
                    </div>

                    <p className="text-sm text-foreground/80 leading-relaxed">
                      {it.text}
                    </p>
                  </div>
                </div>

                <div className="hidden md:block md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}