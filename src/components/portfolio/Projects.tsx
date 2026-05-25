import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { ExternalLink, Github } from "lucide-react";

import weather from "@/assets/project-weather.jpg";
import healthLens from "@/assets/project-healthlens.jpg";
import ear from "@/assets/project-ear.jpg";
import commerce from "@/assets/project-Ecommerce.png";
import movie from "@/assets/project-movie.jpg";
import management from "@/assets/project-system.png";

const projects = [
  {
    title: "Weather Application",
    tags: ["JavaScript", "HTML", "CSS", "API Integration"],
    desc: "A real-time weather application displaying live temperature, humidity, and weather conditions using API integration.",
    image: weather,

    live: "https://weatherapp-san.netlify.app/",
    github: "https://github.com/sanjanathakur11/Weather-App",
  },

  {
    title: "HealthLens Dashboard",
    tags: ["Python", "Charts", "Machine Learning"],
    desc: "A real-time analytics dashboard visualizing patient vitals, trends, and anomalies with interactive charts.",
    image: healthLens,

    github: "https://github.com/sanjanathakur11/Health-DashBoard",
  },

  {
    title: "Ear Based Person Identification System",
    tags: [
      "Python",
      "CNN",
      "TensorFlow",
      "Machine Learning",
      "Transfer Learning",
      "DenseNet121",
      "ResNet50",
    ],
    desc: "A deep-learning biometric identification system reaching high accuracy across diverse ear datasets.",
    image: ear,

    github: "https://github.com/sanjanathakur11/Comparative-Study-of-CNN-Architectures-for-Ear-Biometric-Based-Person-Identification",
  },

  {
    title: "E-Commerce Application",
    tags: [
      "JavaScript",
      "React",
      "API Integration",
      "Tailwind CSS",
      "React Hooks",
    ],
    desc: "A full-stack e-commerce platform with product management and shopping cart functionality.",
    image: commerce,

    live: "https://san-e-commerce.netlify.app/",
    github: "https://github.com/sanjanathakur11/e-commerce",
  },

  {
    title: "Movie Review App",
    tags: ["React", "JavaScript", "API Integration"],
    desc: "A dynamic movie review app with real-time movie information.",
    image: movie,

    live: "https://react-movie-review-san.netlify.app/",
    github: "https://github.com/sanjanathakur11/Movie-Review",
  },

  {
    title: "Employee Management System",
    tags: ["CRUD", "PostgreSQL", "Spring Boot", "Java"],
    desc: "A full-stack Employee Management System built using Spring Boot, Java, PostgreSQL, and CRUD operations.",
    image: management,

    github: "https://github.com/sanjanathakur11/Employee-Management-CRUD-Application-full-Stack",
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Featured Work"
          title={
            <>
              <span className="gradient-text">Projects</span>
            </>
          }
        
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
              className="group glass rounded-2xl overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              <div className="p-6 flex flex-col flex-1">
                <div className="flex flex-wrap gap-2 mb-3">
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 rounded-full bg-white/10 text-[10px]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-2">
                  {p.title}
                </h3>

                <p className="text-sm text-muted-foreground flex-1">
                  {p.desc}
                </p>

                <div className="flex gap-4 pt-4 border-t border-white/10 mt-4">

                  {p.live && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-brand-primary"
                    >
                      <ExternalLink className="size-4" />
                      Live
                    </a>
                  )}

                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1"
                  >
                    <Github className="size-4" />
                    Code
                  </a>

                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}