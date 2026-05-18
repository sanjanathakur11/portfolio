import { useEffect, useRef, useState } from "react";
import { useInView } from "react-intersection-observer";
import {
  Code,
  GraduationCap,
  Book,
  ToolCaseIcon,
  Trophy,
} from "lucide-react";

const stats = [
  { icon: Code, value: 15, suffix: "+", label: "Projects Built" },
  { icon: ToolCaseIcon, value: 12, suffix: "+", label: "Technologies" },
  { icon: Book, value: 2, suffix: "+", label: "Learning Experiences" },
  { icon: GraduationCap, value: 400, suffix: "+", label: "Problems Solved" },
];

const codingProfiles = [
  {
    name: "LeetCode",
    solved: "400+",
    link: "https://leetcode.com/u/sanjana93/",
  },
  {
    name: "GeeksforGeeks",
    solved: "400+",
    link: "https://www.geeksforgeeks.org/profile/sanjanathakur93",
  },
  {
    name: "CodeChef",
    solved: "400+",
    link: "https://www.codechef.com/users/sanjana66",
  },
];

function Counter({ to }: { to: number }) {
  const [n, setN] = useState(0);
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  const started = useRef(false);

  useEffect(() => {
    if (!inView || started.current) return;

    started.current = true;

    const dur = 1400;
    const start = performance.now();

    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);

      setN(
        Math.floor(
          to * (1 - Math.pow(1 - p, 3))
        )
      );

      if (p < 1) requestAnimationFrame(tick);
      else setN(to);
    };

    requestAnimationFrame(tick);
  }, [inView, to]);

  return <span ref={ref}>{n}</span>;
}

export function Stats() {
  return (
    <section className="px-6 -mt-6">
      <div className="max-w-7xl mx-auto">

        {/* Top stats */}
        <div className="glass rounded-3xl p-8 md:p-10 grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {stats.map(
            ({
              icon: Icon,
              value,
              suffix,
              label,
            }) => (
              <div
                key={label}
                className="text-center"
              >
                <Icon className="size-6 mx-auto mb-3 text-brand-secondary" />

                <div className="font-display text-4xl md:text-5xl font-bold text-foreground mb-1">
                  <Counter to={value} />
                  {suffix}
                </div>

                <div className="text-[11px] uppercase tracking-widest text-muted-foreground font-semibold">
                  {label}
                </div>
              </div>
            )
          )}
        </div>

        {/* Coding Profiles */}
        <h3 className="text-2xl font-bold mb-6">
          Coding{" "}
          <span className="gradient-text">
            Profiles
          </span>
        </h3>

        <div className="grid md:grid-cols-3 gap-6">
          {codingProfiles.map((profile) => (
            <a
              key={profile.name}
              href={profile.link}
              target="_blank"
              rel="noopener noreferrer"
              className="glass rounded-2xl p-6 hover:bg-white/[0.07] transition-all group"
            >
              <div className="size-12 rounded-xl bg-brand-primary/15 grid place-items-center text-brand-primary mb-4">
                <Trophy className="size-6" />
              </div>

              <h4 className="text-lg font-semibold mb-2">
                {profile.name}
              </h4>

              <p className="text-brand-secondary font-bold text-3xl">
                {profile.solved}
              </p>

              <p className="text-sm text-muted-foreground mt-2">
                Problems Solved
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}