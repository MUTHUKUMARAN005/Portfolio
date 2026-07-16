import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import { LoadingScreen } from "./components/LoadingScreen";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { AuroraBackground } from "./components/effects/AuroraBackground";
import { CursorEffects } from "./components/effects/CursorEffects";
import { ScrollProgress } from "./components/effects/ScrollProgress";
import { Hero } from "./components/sections/Hero";
import { About } from "./components/sections/About";
import { Skills } from "./components/sections/Skills";
import { Experience } from "./components/sections/Experience";
import { Projects } from "./components/sections/Projects";
import { Certifications } from "./components/sections/Certifications";
import { Contact } from "./components/sections/Contact";

export default function App() {
  const [ready, setReady] = useState(false);
  const onLoaded = useCallback(() => setReady(true), []);

  return (
    <>
      <LoadingScreen onComplete={onLoaded} />
      <AuroraBackground />
      <div className="noise-overlay" aria-hidden />
      <CursorEffects />
      <ScrollProgress />

      <Navbar ready={ready} />

      <motion.main
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10"
      >
        <Hero ready={ready} />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Contact />
        <Footer />
      </motion.main>
    </>
  );
}
