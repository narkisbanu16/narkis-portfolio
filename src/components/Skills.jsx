import React from 'react';
import { motion } from 'framer-motion';
import { Code, Terminal, Server, Cloud, Database, Cpu, Wrench, Sparkles, Star } from 'lucide-react';

const skillCategories = [
  {
    title: 'Programming Languages',
    icon: <Terminal className="text-purple-600" size={20} />,
    skills: ['Python', 'Java', 'C'],
    color: 'from-purple-500/10 to-indigo-500/10',
  },
  {
    title: 'Frontend Development',
    icon: <Code className="text-pink-600" size={20} />,
    skills: ['HTML', 'CSS', 'JavaScript'],
    color: 'from-pink-500/10 to-purple-500/10',
  },
  {
    title: 'Backend & Databases',
    icon: <Server className="text-indigo-600" size={20} />,
    skills: ['Node.js', 'MySQL'],
    color: 'from-indigo-500/10 to-purple-500/10',
  },
  {
    title: 'Cloud Architectures',
    icon: <Cloud className="text-purple-600" size={20} />,
    skills: ['AWS', 'Google Cloud'],
    color: 'from-purple-500/10 to-pink-500/10',
  },
  {
    title: 'Developer Tools',
    icon: <Wrench className="text-indigo-600" size={20} />,
    skills: ['Git', 'GitHub', 'VS Code', 'XAMPP'],
    color: 'from-indigo-500/10 to-pink-500/10',
  },
  {
    title: 'Specialized Domains',
    icon: <Cpu className="text-purple-600" size={20} />,
    skills: [
      'Cloud Computing',
      'Artificial Intelligence',
      'Machine Learning',
      'Android Development',
      'Web Development',
      'IoT',
      'Software Testing',
    ],
    color: 'from-purple-500/15 to-indigo-500/15',
  },
  {
    title: 'Professional Attributes',
    icon: <Star className="text-pink-600" size={20} />,
    skills: [
      'Communication',
      'Leadership',
      'Problem Solving',
      'Team Player',
      'Quick Learner',
    ],
    color: 'from-pink-500/10 to-indigo-500/10',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

const Skills = () => {
  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-transparent">
      {/* Decorative Blur */}
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-zinc-800/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Title */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold font-display text-white mb-3"
          >
            My Technical Arsenal
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 bg-white mx-auto rounded-full"
          />
        </div>

        {/* Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left"
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className={`glass-panel p-6 rounded-3xl border border-white/5 shadow-md shadow-black/40 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between`}
            >
              {/* Category Header */}
              <div>
                <div className="flex items-center gap-2.5 mb-5 border-b border-white/5 pb-3">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                    {category.icon}
                  </div>
                  <h3 className="font-bold font-display text-lg text-white">
                    {category.title}
                  </h3>
                </div>

                {/* Skills Pills */}
                <div className="flex flex-wrap gap-2.5 mb-2">
                  {category.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/10 text-white text-xs font-semibold px-3 py-1.5 rounded-full transition-colors duration-300 cursor-none"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
