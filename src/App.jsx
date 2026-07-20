import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Component imports
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import CertificatesAchievements from './components/CertificatesAchievements';
import Internships from './components/Internships';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import IntroScreen from './components/IntroScreen';

function App() {
  const [introEntered, setIntroEntered] = useState(false);

  // Manage body scroll during intro screen active state
  useEffect(() => {
    if (!introEntered) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [introEntered]);

  return (
    <>
      {/* Custom Premium Cursor */}
      <CustomCursor />

      {/* Cinematic Intro Overlay */}
      <AnimatePresence>
        {!introEntered && (
          <IntroScreen onExplore={() => setIntroEntered(true)} />
        )}
      </AnimatePresence>

      {/* Main Content Layout */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: introEntered ? 1 : 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative min-h-screen text-indigo-950 bg-transparent selection:bg-purple-100 selection:text-purple-900"
      >
        {/* Global Premium Dynamic Mesh Background */}
        <div className="gradient-mesh" />

        {/* Core App Components */}
        <Navbar />

        <main className="relative z-10">
          <Hero />
          <About />
          <Education />
          <CertificatesAchievements />
          <Internships />
          <Skills />
          <Projects />
          <Contact />
        </main>

        <Footer />
      </motion.div>
    </>
  );
}

export default App;
