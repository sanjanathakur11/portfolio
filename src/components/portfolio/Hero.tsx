import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Github, Linkedin, Code2, Globe, Download, Mail, Eye } from "lucide-react";
import profileImg from "@/assets/profile.jpg";

// Replace with your hosted CV (Google Drive preview link, hosted PDF, etc.)
const CV_VIEW_URL = "https://drive.google.com/file/d/1qWQnJzqo3Ogj37PWgTbyJzOZqxydRhVn/view?usp=sharing";
const CV_DOWNLOAD_URL = "https://drive.google.com/uc?export=download&id=1qWQnJzqo3Ogj37PWgTbyJzOZqxydRhVn";

// Name split into two lines, animated word-by-word once, then frozen.
const NAME_LINES = [["Sanjana", "Kumari"], ["Thakur"]];

const titles = [
  "Full Stack Developer",
  "B.Tech CSE Student",
  "Problem Solver",
];

function useTyper() {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);

  useEffect(() => {
    const word = titles[i % titles.length];
    const speed = del ? 40 : 80;
    const t = setTimeout(() => {
      if (!del) {
        setText(word.slice(0, text.length + 1));
        if (text.length + 1 === word.length) setTimeout(() => setDel(true), 1400);
      } else {
        setText(word.slice(0, text.length - 1));
        if (text.length - 1 === 0) {
          setDel(false);
          setI((v) => v + 1);
        }
      }
    }, speed);
    return () => clearTimeout(t);
  }, [text, del, i]);

  return text;
}

export function Hero() {
  const typed = useTyper();

  // Word-by-word reveal timing
  const baseDelay = 0.25;
  const perWord = 0.35;

  return (
    <section
      id="home"
      className="relative pt-32 sm:pt-36 md:pt-44 pb-20 md:pb-24 px-5 sm:px-6 overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 -left-32 w-[420px] h-[420px] rounded-full bg-brand-primary/25 blur-[120px] animate-blob" />
        <div className="absolute -bottom-40 -right-32 w-[460px] h-[460px] rounded-full bg-brand-secondary/20 blur-[120px] animate-blob [animation-delay:-6s]" />
      </div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="order-2 lg:order-1 text-center lg:text-left"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary/10 border border-brand-primary/30 mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-primary" />
            </span>
            <span className="text-[10px] font-bold text-brand-primary uppercase tracking-widest">
              Available for Opportunities
            </span>
          </div>

          {/* Word-by-word name reveal across two lines */}
          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] mb-5"
            aria-label="Sanjana Kumari Thakur"
          >
            {NAME_LINES.map((line, lineIdx) => {
              const wordsBefore = NAME_LINES.slice(0, lineIdx).reduce((s, l) => s + l.length, 0);
              return (
                <span key={lineIdx} className="block" aria-hidden="true">
                  {line.map((word, wIdx) => (
                    <motion.span
                      key={`${lineIdx}-${wIdx}`}
                      initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      transition={{
                        duration: 0.65,
                        delay: baseDelay + (wordsBefore + wIdx) * perWord,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="inline-block gradient-text"
                    >
                      {word}
                      {wIdx < line.length - 1 ? "\u00A0" : ""}
                    </motion.span>
                  ))}
                </span>
              );
            })}
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-3 leading-relaxed">
            B.Tech Computer Science Engineering 
          </p>
          <p className="text-base md:text-lg text-foreground/80 max-w-xl mx-auto lg:mx-0 mb-8 h-7">
            <span className="text-brand-secondary font-semibold">{typed}</span>
            <span className="inline-block w-[2px] h-5 bg-brand-secondary align-middle ml-1 animate-pulse" />
          </p>

          <div className="flex flex-wrap justify-center lg:justify-start gap-3 mb-8">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 bg-brand-primary text-primary-foreground font-semibold rounded-xl glow-primary hover:opacity-90 transition-all text-sm sm:text-base"
            >
              <Mail className="size-4" /> Hire Me
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 glass rounded-xl font-semibold hover:bg-white/10 transition-all text-sm sm:text-base"
            >
              Contact Me
            </a>
            <a
              href={CV_VIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 glass rounded-xl font-semibold hover:bg-white/10 transition-all text-sm sm:text-base"
            >
              <Eye className="size-4" /> View CV
            </a>
            <a
              href={CV_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 bg-foreground text-background font-semibold rounded-xl hover:opacity-90 transition-all text-sm sm:text-base"
            >
              <Download className="size-4" /> Download CV
            </a>
          </div>

          <div className="flex items-center justify-center lg:justify-start gap-3">
            {[
              { icon: Github, href: "https://github.com/sanjanathakur11", label: "GitHub" },
              { icon: Linkedin, href: "https://www.linkedin.com/in/sanjana-thakur-92128b269/", label: "LinkedIn" },
              { icon: Code2, href: "https://leetcode.com/u/sanjana93/", label: "LeetCode" },
              { icon: Globe, href: "https://app.netlify.com/teams/sanjanathakur-bee/projects", label: "Netlify" },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="size-11 grid place-items-center rounded-full glass hover:bg-brand-primary/20 hover:text-brand-primary transition-all"
              >
                <Icon className="size-5" />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="order-1 lg:order-2 relative h-[340px] sm:h-[420px] lg:h-[520px] flex items-center justify-center"
        >
          {/* Soft halo */}
          <div className="absolute inset-0 grid place-items-center pointer-events-none">
            <div className="size-[260px] sm:size-[320px] lg:size-[380px] rounded-full bg-gradient-to-tr from-brand-primary/35 via-fuchsia-500/15 to-brand-secondary/35 blur-3xl animate-blob" />
          </div>

          {/* Compact rotating ring hugging the photo */}
          <div className="relative size-[260px] sm:size-[320px] lg:size-[380px] rounded-full p-[2px] overflow-hidden">
            <div
              className="absolute inset-0 animate-spin-slow"
              style={{
                background:
                  "conic-gradient(from 0deg, oklch(0.65 0.22 295), oklch(0.78 0.13 210), oklch(0.65 0.22 330), oklch(0.65 0.22 295))",
              }}
            />
            <div className="relative size-full rounded-full overflow-hidden bg-brand-bg">
              <motion.img
                src={profileImg}
                alt="Sanjana Kumari Thakur"
                className="size-full object-cover"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </div>

          {/* Floating tech badges */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-2 right-0 sm:right-4 glass rounded-2xl px-3 py-1.5 text-xs sm:text-sm font-semibold"
          >
            <span className="gradient-text">React</span> ⚛️
          </motion.div>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-6 left-0 sm:left-4 glass rounded-2xl px-3 py-1.5 text-xs sm:text-sm font-semibold"
          >
            <span className="gradient-text">Full Stack</span> 🚀
          </motion.div>
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute bottom-16 right-0 sm:right-2 glass rounded-2xl px-3 py-1.5 text-[11px] sm:text-xs font-semibold"
          >
            🏆 IEEE Published
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
