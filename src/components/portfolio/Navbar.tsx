import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/use-theme";
import logo from "@/assets/finalLogo.png";
const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Journey" },
  { href: "#research", label: "Research" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-5xl"
    >
      <div
        className={`glass rounded-full px-5 sm:px-8 py-3 flex items-center justify-between transition-all ${
          scrolled ? "glow-primary" : ""
        }`}
      >
        <a
  href="#home"
  className="flex items-center"
>
  <img
    src={logo}
    alt="Sanjana Logo"
    className="h-16 md:h-14 w-auto object-contain"
  />
</a>
        <div className="hidden md:flex items-center gap-7 text-xs font-semibold uppercase tracking-widest">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            aria-label="Toggle theme"
            onClick={toggle}
            className="size-9 grid place-items-center rounded-full glass hover:bg-brand-primary/20 hover:text-brand-primary transition-all"
          >
            {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
          <a
            href="#contact"
            className="hidden md:inline-flex bg-brand-primary hover:opacity-90 text-primary-foreground px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all glow-primary"
          >
            Hire Me
          </a>
          <button
            aria-label="Toggle menu"
            className="md:hidden text-foreground p-2"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="block w-5 h-0.5 bg-current mb-1.5" />
            <span className="block w-5 h-0.5 bg-current mb-1.5" />
            <span className="block w-3 h-0.5 bg-current ml-auto" />
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden mt-2 glass rounded-2xl p-4 flex flex-col gap-3 text-sm">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-white/5 uppercase tracking-widest text-xs font-semibold"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="bg-brand-primary text-primary-foreground px-4 py-2 rounded-full text-xs font-bold uppercase text-center"
          >
            Hire Me
          </a>
        </div>
      )}
    </motion.nav>
  );
}
