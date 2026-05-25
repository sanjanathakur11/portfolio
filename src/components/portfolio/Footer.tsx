import { Github, Linkedin, Code2, Globe, ArrowUp } from "lucide-react";

export function Footer() {
  return (
    <footer className="px-6 pt-16 pb-10 border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10 mb-10">
        <div>
          <div className="font-display font-bold text-2xl tracking-tight mb-3">
            SKT<span className="text-brand-primary">.</span>
          </div>
          <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
            Sanjana Kumari Thakur — Full Stack Developer building thoughtful, performant
            web experiences.
          </p>
        </div>
        <div>
          <div className="text-xs font-bold uppercase tracking-widest text-brand-secondary mb-4">
            Quick Links
          </div>
          <ul className="space-y-2 text-sm">
            {[
              ["About", "#about"],
              ["Skills", "#skills"],
              ["Projects", "#projects"],
              ["Contact", "#contact"],
            ].map(([l, h]) => (
              <li key={h}>
                <a href={h} className="text-muted-foreground hover:text-foreground transition-colors">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="text-xs font-bold uppercase tracking-widest text-brand-secondary mb-4">
            Connect
          </div>
          <div className="flex gap-3">
            {[
              { icon: Github, href: "https://github.com/sanjanathakur11" },
              { icon: Linkedin, href: "https://www.linkedin.com/in/sanjana-thakur-92128b269/" },
              { icon: Code2, href: "https://leetcode.com/u/sanjana93/" },
              { icon: Globe, href: "https://app.netlify.com/teams/sanjanathakur-bee/projects" },
            ].map(({ icon: Icon, href }, i) => (
              <a
                key={i}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="size-10 grid place-items-center rounded-full glass hover:bg-brand-primary/20 hover:text-brand-primary transition-all"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/5">
        <p className="text-xs text-muted-foreground font-semibold uppercase tracking-widest">
          © {new Date().getFullYear()} Sanjana Kumari Thakur · Built with passion
        </p>
        <a
          href="#home"
          aria-label="Back to top"
          className="size-10 grid place-items-center rounded-full bg-brand-primary text-primary-foreground glow-primary hover:opacity-90 transition-all"
        >
          <ArrowUp className="size-4" />
        </a>
      </div>
    </footer>
  );
}
