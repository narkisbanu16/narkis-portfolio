import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowRight, Download, Award, Briefcase, GraduationCap } from 'lucide-react';
import { Linkedin, Github } from './Icons';
import profileImage from '../assets/profile_image.jpg';

const roles = [
  'Cloud Computing Enthusiast',
  'AI Learner',
  'Web Developer',
  'Python Developer',
  'Computer Science Student',
];

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter effect
  useEffect(() => {
    let timer;
    const currentFullText = roles[roleIndex];

    if (isDeleting) {
      // Deleting speed
      timer = setTimeout(() => {
        setDisplayText(currentFullText.substring(0, displayText.length - 1));
      }, 40);
    } else {
      // Typing speed
      timer = setTimeout(() => {
        setDisplayText(currentFullText.substring(0, displayText.length + 1));
      }, 100);
    }

    // Toggle states
    if (!isDeleting && displayText === currentFullText) {
      timer = setTimeout(() => setIsDeleting(true), 1500); // Wait before delete
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  // Function to trigger direct print layout for resume
  const handleDownloadResume = () => {
    window.print();
  };

  return (
    <section id="home" className="min-h-screen relative flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Dynamic Glowing Blur Circles */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-zinc-800/10 rounded-full blur-3xl animate-pulse-slow pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] bg-zinc-900/5 rounded-full blur-3xl animate-spin-slow pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
        {/* Left Side Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="lg:col-span-7 text-left flex flex-col justify-center"
        >
          <span className="text-purple-600 font-semibold tracking-wider uppercase text-sm mb-3 block">
            Hello, I'm
          </span>
          <h1 className="text-5xl md:text-7xl font-bold font-display tracking-tight text-indigo-950 mb-4">
            S. Narkis Banu
          </h1>

          {/* Typing dynamic subtitle */}
          <div className="h-8 md:h-10 mb-6 flex items-center">
            <span className="text-xl md:text-2xl font-display font-medium text-zinc-300 bg-white/5 px-3 py-1.5 rounded-lg border border-white/5 shadow-sm shadow-black/20">
              {displayText}
              <span className="inline-block w-[2px] h-[1em] bg-white ml-1 animate-pulse" />
            </span>
          </div>

          <p className="text-zinc-400 text-base md:text-lg max-w-xl mb-8 leading-relaxed font-sans">
            I am a final-year Computer Science Engineering (Artificial Intelligence & Machine Learning) student passionate about Cloud Computing, Web Development, Artificial Intelligence, and continuous learning. I enjoy building innovative applications and solving real-world problems through technology while continuously improving my technical skills.
          </p>

          {/* Call to Action Buttons */}
          <div className="flex flex-wrap gap-4 mb-8">
            <button
              onClick={() => scrollToSection('contact')}
              className="px-8 py-3.5 bg-white hover:bg-zinc-200 text-black font-semibold rounded-full shadow-lg shadow-white/5 hover:shadow-white/10 transition-all duration-300 flex items-center gap-2 cursor-none"
            >
              Hire Me <ArrowRight size={18} />
            </button>
            <button
              onClick={() => scrollToSection('projects')}
              className="px-8 py-3.5 bg-transparent border border-white/20 hover:border-white text-white hover:bg-white/5 font-semibold rounded-full shadow-md transition-all duration-300 cursor-none"
            >
              View Projects
            </button>
          </div>

          {/* Social Row */}
          <div className="flex items-center gap-5">
            <span className="text-sm font-semibold tracking-wider uppercase text-zinc-500">
              Follow Me
            </span>
            <div className="h-[1px] w-12 bg-white/10" />
            <div className="flex items-center gap-3">
              <a
                href="https://www.linkedin.com/in/narkis-banu16/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:border-white hover:bg-white/10 transition-all duration-300 cursor-none"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="https://github.com/narkisbanu16"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:border-white hover:bg-white/10 transition-all duration-300 cursor-none"
              >
                <Github size={18} />
              </a>
              <a
                href="mailto:narkisbanu402@gmail.com"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:border-white hover:bg-white/10 transition-all duration-300 cursor-none"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right Side Composition (Profile image + animations) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="lg:col-span-5 relative flex justify-center items-center h-[450px]"
        >
          {/* Animated glowing backdrop ring */}
          <div className="absolute w-80 h-80 rounded-full bg-gradient-to-tr from-zinc-600 via-zinc-800 to-zinc-700 animate-spin-slow opacity-25 blur-xl" />

          {/* Glowing orbiting ring borders */}
          <div className="absolute w-80 h-80 rounded-full border border-dashed border-white/15 animate-spin-slow" />
          <div className="absolute w-[360px] h-[360px] rounded-full border border-dashed border-white/10 animate-spin-slow [animation-direction:reverse]" />

          {/* Main profile frame */}
          <div className="relative w-72 h-72 rounded-full overflow-hidden border-[6px] border-white/20 shadow-2xl shadow-black/80 bg-zinc-950 group flex justify-center items-center animate-float-slow z-20">
            <img
              src={profileImage}
              alt="S. Narkis Banu Profile"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>

          {/* FLOATING CARD 1: CGPA */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="absolute top-10 left-0 glass-panel px-4 py-2.5 rounded-2xl flex items-center gap-2.5 shadow-xl shadow-black/30 animate-float-medium border border-white/5 z-30"
          >
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white">
              <Award size={16} />
            </div>
            <div className="text-left">
              <p className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold">CGPA</p>
              <p className="text-sm font-bold text-white font-display">8.9 Grade</p>
            </div>
          </motion.div>

          {/* FLOATING CARD 2: Graduation */}
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="absolute bottom-12 right-2 glass-panel px-4 py-2.5 rounded-2xl flex items-center gap-2.5 shadow-xl shadow-black/30 animate-float-slow border border-white/5 z-30"
          >
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white">
              <GraduationCap size={16} />
            </div>
            <div className="text-left">
              <p className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold">Graduate</p>
              <p className="text-sm font-bold text-white font-display">Batch 2027</p>
            </div>
          </motion.div>

          {/* FLOATING CARD 3: Status */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="absolute bottom-4 left-6 glass-panel px-4 py-2 rounded-full flex items-center gap-2 shadow-lg shadow-black/20 border border-white/5 z-30"
          >
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-zinc-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-zinc-200"></span>
            </span>
            <span className="text-xs font-semibold text-white font-display">
              Available for Internship
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
