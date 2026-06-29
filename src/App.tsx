import { motion, useScroll, useSpring } from "framer-motion";
import { AmbientBackground } from "./components/background/AmbientBackground";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./components/sections/Hero";
import { Impact } from "./components/sections/Impact";
import { About } from "./components/sections/About";
import { Projects } from "./components/sections/Projects";
import { Research } from "./components/sections/Research";
import { Experience } from "./components/sections/Experience";
import { Skills } from "./components/sections/Skills";
import { Leadership } from "./components/sections/Leadership";
import { Certifications } from "./components/sections/Certifications";
import { Contact } from "./components/sections/Contact";

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[55] h-0.5 origin-left bg-gradient-to-r from-violet via-violet-light to-cyan"
    />
  );
}

export default function App() {
  return (
    <>
      <AmbientBackground />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Impact />
        <About />
        <Projects />
        <Research />
        <Experience />
        <Skills />
        <Leadership />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
