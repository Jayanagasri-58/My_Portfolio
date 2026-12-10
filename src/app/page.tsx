import { MotionConfig } from "framer-motion";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Achievements from "@/components/Achievements";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { ScrollProgress } from "@/components/ScrollEffects";

export default function HomePage() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#04060d] text-slate-100">
        <div aria-hidden="true" className="site-ambient-background pointer-events-none fixed inset-0 z-0" />
        <div className="relative z-10">
          <ScrollProgress />
          <Navbar />
          <main className="mx-auto max-w-6xl space-y-12 px-4 pb-16 pt-4 sm:space-y-16 sm:px-6 lg:px-8">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Achievements />
            <Education />
            <Contact />
          </main>
          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}
