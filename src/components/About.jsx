import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Code2, Award, Calendar } from 'lucide-react';

const stats = [
  {
    icon: <GraduationCap className="text-purple-600" size={24} />,
    value: '8.9',
    label: 'CGPA Grade',
    color: 'bg-purple-100/50',
  },
  {
    icon: <Calendar className="text-indigo-600" size={24} />,
    value: '2027',
    label: 'Graduation Year',
    color: 'bg-indigo-100/50',
  },
  {
    icon: <Code2 className="text-pink-600" size={24} />,
    value: '5+',
    label: 'Projects Built',
    color: 'bg-pink-100/50',
  },
  {
    icon: <Award className="text-purple-600" size={24} />,
    value: '5+',
    label: 'Achievements',
    color: 'bg-purple-100/50',
  },
];

const About = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-transparent">
      {/* Background shape */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-zinc-800/10 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Title */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold font-display text-indigo-950 mb-3"
          >
            About Me
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 bg-purple-600 mx-auto rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main Narrative Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 text-left"
          >
            <div className="glass-panel p-8 md:p-10 rounded-3xl border border-white shadow-xl shadow-purple-500/5">
              <h3 className="text-2xl font-bold font-display text-indigo-950 mb-6">
                My Story & Ambitions
              </h3>
              <p className="text-gray-600 font-sans leading-relaxed mb-6">
                I am a final-year B.E. Computer Science Engineering (Artificial Intelligence & Machine Learning) student at Adhiparasakthi Engineering College with a CGPA of 8.9. I have a strong interest in Cloud Computing, Artificial Intelligence, Web Development, Android Development, and Software Testing.
              </p>
              <p className="text-gray-600 font-sans leading-relaxed">
                I continuously improve my technical skills through internships, projects, certifications, and practical learning. I thrive on translating complex requirements into highly clean, optimized code and designing outstanding, premium user experiences.
              </p>
            </div>
          </motion.div>

          {/* Stats Cards Grid */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-panel p-6 rounded-2xl text-center border border-white/80 shadow-md shadow-purple-900/2 hover:shadow-lg hover:shadow-purple-500/10 hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className={`w-12 h-12 rounded-full ${stat.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  {stat.icon}
                </div>
                <h4 className="text-3xl font-extrabold font-display text-indigo-950 mb-1">
                  {stat.value}
                </h4>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
