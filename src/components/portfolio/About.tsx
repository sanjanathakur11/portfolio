import { motion } from "framer-motion";
import profileImg from "@/assets/profile1.png";

export function About() {
  return (
    <section
      id="about"
      className="py-28 px-6 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">

        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          {/* About badge */}
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-brand-primary/10 border border-brand-primary/30 mb-6">
            <span className="text-xs font-bold tracking-widest text-brand-primary">
              ABOUT ME
            </span>
          </div>

          {/* Name */}
          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-2">
            Sanjana Kumari Thakur
          </h1>

          {/* Degree in next line */}
          <h2 className="text-4xl font-bold gradient-text mb-8">
            B.Tech CSE | KIIT University
          </h2>

          {/* Description */}
          <p className="text-lg text-muted-foreground leading-relaxed">
            Computer Science and Engineering graduate from KIIT University
            with strong foundations in object-oriented programming,
            data structures, and modern web technologies.
            Experienced in full-stack development and applied machine
            learning research, with an IEEE-published paper on
            CNN-based biometric identification. Passionate about
            building scalable, user-centric applications that combine
            innovation with practical problem-solving.
          </p>
        </motion.div>

        {/* Right Side Image */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex justify-center"
        >
          <div className="relative">

            {/* Glow */}
            <div className="absolute inset-0 rounded-full bg-brand-primary/30 blur-3xl"></div>

            {/* Profile image */}
            <img
              src={profileImg}
              alt="Sanjana Kumari Thakur"
              className="relative w-[320px] md:w-[380px] h-[320px] md:h-[380px]
              rounded-full object-cover border-4 border-brand-primary
              shadow-2xl"
            />

          </div>
        </motion.div>
      </div>
    </section>
  );
}