import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { Quote } from "lucide-react";

const items = [
  {
    quote:
      "Sanjana is sincere and dedicated in her work. She quickly understands concepts and consistently puts effort into delivering good results.",
    name: "Project Mentor",
    role: "Faculty, CSE Dept.",
  },
  {
    quote:
      "Working with Sanjana was a pleasant experience. She pays attention to details and contributes responsibly to the team.",
    name: "Team Member",
    role: "Project Collaboration",
  },
  {
    quote:
      "Sanjana is a humble and kind person to work with. She manages her work responsibly and always tries to complete tasks on time.",
    name: "Colleague",
    role: "Team Collaboration",
  },
];

export function Testimonials() {
  return (
    <section className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Kind Words"
          title={
            <>
              What people <span className="gradient-text">say</span>.
            </>
          }
        />
        <div className="grid md:grid-cols-3 gap-5">
          {items.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass rounded-2xl p-7 flex flex-col"
            >
              <Quote className="size-7 text-brand-primary mb-4 opacity-70" />
              <blockquote className="text-foreground/90 leading-relaxed mb-6 flex-1">
                "{t.quote}"
              </blockquote>
              <figcaption>
                <div className="font-semibold">{t.name}</div>
                <div className="text-xs text-muted-foreground uppercase tracking-widest">
                  {t.role}
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
