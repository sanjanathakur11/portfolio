import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { Stats } from "@/components/portfolio/Stats";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Projects } from "@/components/portfolio/Projects";
import { Experience } from "@/components/portfolio/Experience";
import { Achievements } from "@/components/portfolio/Achievements";
import { Publications } from "@/components/portfolio/Publications";
import { Testimonials } from "@/components/portfolio/Testimonials";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { ScrollProgress } from "@/components/portfolio/ScrollProgress";
import { CustomCursor } from "@/components/portfolio/CustomCursor";
import { AnimatedBackground } from "@/components/portfolio/AnimatedBackground";

export const Route = createFileRoute("/")({
  head: () => ({
  meta: [
    {
      title: "Sanjana Kumari Thakur | Portfolio"
    },

    {
      name: "description",
      content:
        "Explore full stack projects, publications, skills and achievements of Sanjana Kumari Thakur."
    }
  ],

  links: [
    {
      rel: "icon",
      type: "image/png",
      href: "/image.png"
    }
  ]
}),
  component: Index,
});

function Index() {
  return (
    <main className="relative min-h-screen overflow-x-clip">
      <AnimatedBackground />
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <Hero />
      <Stats />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Publications />
      <Achievements />
      <Testimonials />
      <Contact />
      <Footer />
      <Toaster position="top-right" theme="dark" richColors />
    </main>
  );
}
