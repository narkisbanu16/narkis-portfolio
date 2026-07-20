import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Trophy, Star, FileSpreadsheet, Calendar, Sparkles, BookOpen } from 'lucide-react';

const certifications = [
  {
    title: 'Java Programming',
    issuer: 'NPTEL (National Programme on Technology Enhanced Learning)',
    score: '89%',
    category: 'NPTEL Coursework',
  },
  {
    title: 'Python Programming',
    issuer: 'NPTEL (National Programme on Technology Enhanced Learning)',
    score: null,
    category: 'NPTEL Coursework',
  },
  {
    title: 'Web Development',
    issuer: 'NPTEL (National Programme on Technology Enhanced Learning)',
    score: null,
    category: 'NPTEL Coursework',
  },
  {
    title: 'IoT Internship Certificate',
    issuer: 'Vel Tech',
    score: null,
    category: 'Internship Qualification',
  },
  {
    title: 'Java Development Certificate',
    issuer: 'GB Tech',
    score: null,
    category: 'Internship Qualification',
  },
  {
    title: 'Software Testing with Java',
    issuer: 'Pentagon Space',
    score: null,
    category: 'Internship Qualification',
  },
  {
    title: 'Android Development with AI',
    issuer: 'Internshala',
    score: null,
    category: 'Internship Qualification',
  },
];

const achievements = [
  {
    title: 'First Prize - Paper Presentation',
    event: 'RoboNexus',
    type: 'Competition Winner',
    icon: <Trophy className="text-white" size={20} />,
    color: 'bg-white/10',
    description: 'Secured first place for presenting a research proposal on integrating ML optimizations to IoT microcontrollers.',
  },
  {
    title: 'Second Prize - Conference Paper Presentation',
    event: 'Academic Symposium',
    type: 'Runner Up',
    icon: <Award className="text-white" size={20} />,
    color: 'bg-white/10',
    description: 'Awarded second prize for a research paper on AI predictive modeling frameworks.',
  },
  {
    title: 'Hackathon Participant',
    event: 'State-Level Tech Hackathon',
    type: 'Innovation Challenge',
    icon: <Star className="text-white" size={20} />,
    color: 'bg-white/10',
    description: 'Co-developed a functional software solution prototype addressing local community challenges within a 24-hour sprint.',
  },
  {
    title: 'Speech Competition Participant',
    event: 'Oratorical Contest',
    type: 'Extra-Curricular',
    icon: <Star className="text-white" size={20} />,
    color: 'bg-white/10',
    description: 'Delivered a presentation on ethical implications of AI models in modern technology ecosystems.',
  },
  {
    title: 'Technical Workshop Participant',
    event: 'AI & Cloud Computing Series',
    type: 'Professional Development',
    icon: <FileSpreadsheet className="text-white" size={20} />,
    color: 'bg-white/10',
    description: 'Participated in hands-on workshops on AWS serverless scaling and deep learning network models.',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

const CertificatesAchievements = () => {
  const [activeTab, setActiveTab] = useState('certificates');

  return (
    <section id="certificates" className="py-24 relative overflow-hidden bg-transparent">
      {/* Background blurs */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-zinc-800/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-zinc-900/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Title */}
        <div className="text-center mb-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold font-display text-white mb-3"
          >
            Certificates & Achievements
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 bg-white mx-auto rounded-full"
          />
        </div>

        {/* Tab Switcher Buttons */}
        <div className="flex justify-center gap-4 mb-16">
          <button
            onClick={() => setActiveTab('certificates')}
            className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 relative ${
              activeTab === 'certificates'
                ? 'bg-white text-black shadow-lg shadow-white/5 animate-none'
                : 'bg-white/5 text-zinc-300 hover:bg-white/10 border border-white/5'
            }`}
          >
            Certificates
            {activeTab === 'certificates' && (
              <motion.span
                layoutId="activeTabGlow"
                className="absolute inset-0 rounded-full bg-white -z-10"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            )}
          </button>
          <button
            onClick={() => setActiveTab('achievements')}
            className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 relative ${
              activeTab === 'achievements'
                ? 'bg-white text-black shadow-lg shadow-white/5 animate-none'
                : 'bg-white/5 text-zinc-300 hover:bg-white/10 border border-white/5'
            }`}
          >
            Achievements
            {activeTab === 'achievements' && (
              <motion.span
                layoutId="activeTabGlow"
                className="absolute inset-0 rounded-full bg-white -z-10"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            )}
          </button>
        </div>

        {/* Tab Panel Render */}
        <AnimatePresence mode="wait">
          {activeTab === 'certificates' ? (
            <motion.div
              key="certs"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left"
            >
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="glass-panel p-6 rounded-2xl border border-white/5 hover:border-white/20 hover:shadow-lg hover:shadow-black/40 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    {/* Header Category */}
                    <div className="flex items-center justify-between gap-4 mb-4">
                      <span className="text-[10px] font-bold tracking-widest uppercase text-white bg-white/5 px-2.5 py-1 rounded-full border border-white/10">
                        {cert.category}
                      </span>
                      <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white">
                        <BookOpen size={16} />
                      </div>
                    </div>

                    {/* Info */}
                    <h3 className="text-lg font-bold font-display text-indigo-950 mb-1 leading-snug">
                      {cert.title}
                    </h3>
                    <p className="text-gray-500 text-xs font-sans leading-relaxed mb-4">
                      {cert.issuer}
                    </p>
                  </div>

                  {/* Score */}
                  {cert.score && (
                    <div className="flex items-center gap-1.5 border-t border-white/5 pt-4 mt-2">
                      <span className="text-xs font-semibold text-gray-500">Grade Score:</span>
                      <span className="text-sm font-bold text-white font-display">{cert.score}</span>
                    </div>
                  )}
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="achievements"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left"
            >
              {achievements.map((ach, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="glass-panel p-6 rounded-2xl border border-white/5 hover:border-white/20 hover:shadow-lg hover:shadow-black/40 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    {/* Header */}
                    <div className="flex items-center justify-between gap-4 mb-4">
                      <span className="text-[10px] font-bold tracking-widest uppercase text-white bg-white/5 px-2.5 py-1 rounded-full border border-white/10">
                        {ach.type}
                      </span>
                      <div className={`w-8 h-8 rounded-full ${ach.color} flex items-center justify-center shrink-0`}>
                        {ach.icon}
                      </div>
                    </div>

                    {/* Info */}
                    <h3 className="text-lg font-bold font-display text-white mb-1 leading-snug">
                      {ach.title}
                    </h3>
                    <p className="text-zinc-400 font-semibold text-xs mb-3">
                      Event: {ach.event}
                    </p>
                    <p className="text-zinc-400 text-xs md:text-sm font-sans leading-relaxed">
                      {ach.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default CertificatesAchievements;
