import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { Star } from "lucide-react";

const certifications = [
  "Eye Spy Squid Workshop (Python & Gaming) – MLSA KIIT",
  "Hacknovate 6.0 Hackathon Participant – ABES Institute of Technology",
];

export function Achievements() {
  return (
    <section id="achievements" className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="CERTIFICATIONS"
          title={
            <>
              <span className="gradient-text">
                Achievements
              </span>
            </>
          }
        />

        <div className="space-y-5 mt-12">
          {certifications.map((item, i) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: i * 0.1,
              }}
              className="glass rounded-3xl px-8 py-10 flex items-center gap-6 hover:bg-white/[0.07] transition-all"
            >
              <div className="size-11 rounded-full bg-emerald-400/15 flex items-center justify-center text-emerald-400">
                <Star className="size-6 fill-current" />
              </div>

              <h3 className="text-xl font-semibold text-foreground/90">
                {item}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}