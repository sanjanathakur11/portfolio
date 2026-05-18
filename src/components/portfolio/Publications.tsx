import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { FileText, ExternalLink, BookOpen } from "lucide-react";

const PUBLICATION = {
  title:
    "Performance Comparison of Pretrained CNN Architectures for Ear Biometric Identification Using Transfer Learning",
  venue:
    "Proceedings of the IEEE International Conference on Cognitive, Green and Ubiquitous Computing (IC-CGU 2025), Bhubaneswar, India.",
  publisher: "Published in IEEE Xplore",
  doi: "10.1109/IC-CGU67042.2025.11338087",
  url: "https://doi.org/10.1109/IC-CGU67042.2025.11338087",
};

export function Publications() {
  return (
    <section id="research" className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Research Publication"
          title={
            <>
              Published <span className="gradient-text">research</span>
            </>
          }
          description="Peer-reviewed work indexed on IEEE Xplore."
        />

        <motion.a
          href={PUBLICATION.url}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          whileHover={{ y: -4 }}
          className="group block glass rounded-3xl p-8 md:p-10 hover:bg-white/[0.07] transition-colors relative overflow-hidden"
        >
          <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-brand-primary/20 blur-3xl opacity-60 group-hover:opacity-100 transition-opacity" />

          <div className="relative flex flex-col md:flex-row gap-6">
            <div className="size-14 shrink-0 rounded-2xl bg-brand-primary/15 grid place-items-center text-brand-primary group-hover:bg-brand-primary group-hover:text-primary-foreground transition-colors">
              <BookOpen className="size-7" />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="px-2.5 py-1 rounded-full bg-brand-secondary/15 text-brand-secondary text-[10px] font-bold uppercase tracking-widest">
                  IEEE Xplore
                </span>
                <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-widest">
                  IC-CGU 2025
                </span>
              </div>

              <h3 className="text-xl md:text-2xl font-semibold leading-snug mb-3 group-hover:text-brand-secondary transition-colors">
                {PUBLICATION.title}
              </h3>

              <p className="text-sm text-muted-foreground leading-relaxed mb-2">
                {PUBLICATION.venue}
              </p>
              <p className="text-sm text-foreground/80 mb-4">
                <FileText className="inline size-4 mr-1.5 -mt-0.5 text-brand-primary" />
                {PUBLICATION.publisher} · DOI:{" "}
                <span className="font-mono text-brand-secondary">{PUBLICATION.doi}</span>
              </p>

              <span className="inline-flex items-center gap-2 text-sm font-semibold text-brand-primary group-hover:gap-3 transition-all">
                Read on IEEE Xplore <ExternalLink className="size-4" />
              </span>
            </div>
          </div>
        </motion.a>
      </div>
    </section>
  );
}
