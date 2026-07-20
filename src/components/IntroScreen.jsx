import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const IntroScreen = ({ onExplore }) => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      onClick={onExplore}
      className="fixed inset-0 bg-[#000000] z-[9999] flex flex-col justify-center items-center p-8 md:p-12 select-none overflow-hidden cursor-pointer"
    >
      {/* Background Subtle Tech Shapes */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-zinc-800/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-zinc-900/20 rounded-full blur-[120px] pointer-events-none" />

      {/* Centered Main Cinematic Text & Action */}
      <div className="flex flex-col items-center justify-center text-center max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10"
        >
          {/* Main Statement */}
          <motion.h1
            initial={{ letterSpacing: '0.02em', y: 20, opacity: 0 }}
            animate={{ letterSpacing: '0.05em', y: 0, opacity: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light font-display text-white leading-tight font-sans"
          >
            Creating innovation for people.
          </motion.h1>
        </motion.div>

        {/* Explore Action Button with glowing pulse ring */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
          className="relative group"
        >
          {/* Pulsing ring indicator */}
          <div className="absolute -inset-1 rounded-full bg-white/30 blur-sm animate-pulse group-hover:bg-white/50 transition-all duration-300" />

          <button
            onClick={(e) => {
              e.stopPropagation();
              onExplore();
            }}
            className="relative px-10 py-4 bg-white text-black font-bold text-xs tracking-[0.35em] uppercase rounded-full shadow-2xl shadow-white/20 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-3 cursor-pointer"
          >
            <span>EXPLORE</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default IntroScreen;
