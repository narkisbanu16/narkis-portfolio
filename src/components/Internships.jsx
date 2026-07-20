import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, Clock } from 'lucide-react';

const internships = [
  {
    company: 'Vel Tech',
    role: 'Internet of Things (IoT) Internship',
    duration: '1 Month',
    status: 'Completed',
    color: 'border-white/5 hover:border-white/20',
    iconColor: 'bg-white/10 text-white',
    description: 'Explored core IoT protocols, sensor integration, data acquisition pipelines, and basic automation scripts. Built practical smart-device prototypes.',
  },
  {
    company: 'GB Tech',
    role: 'Java Development Internship',
    duration: '1 Month',
    status: 'Completed',
    color: 'border-white/5 hover:border-white/20',
    iconColor: 'bg-white/10 text-white',
    description: 'Developed object-oriented applications, streamlined data management with Java Collections framework, and conducted thorough modular debugging.',
  },
  {
    company: 'Pentagon Space',
    role: 'Software Testing with Java',
    duration: '3 Months',
    status: 'Currently Pursuing',
    color: 'border-white/5 hover:border-white/20',
    iconColor: 'bg-white/10 text-white',
    description: 'Focusing on Java application logic, automated test suites development, manual quality assurance checks, and bug report tracking methodologies.',
  },
  {
    company: 'Internshala',
    role: 'Android Development with AI',
    duration: '2 Months',
    status: 'Currently Pursuing',
    color: 'border-white/5 hover:border-white/20',
    iconColor: 'bg-white/10 text-white',
    description: 'Designing mobile applications within Android Studio, integrating Gemini/AI API functionalities, and writing clean, scalable Java codebase.',
  },
];

const Internships = () => {
  return (
    <section id="internships" className="py-24 relative overflow-hidden bg-transparent">
      {/* Background decoration */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-zinc-800/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Title */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold font-display text-white"
          >
            Professional Internships
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 bg-white mx-auto rounded-full"
          />
        </div>

        {/* Internships Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          {internships.map((intern, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`glass-panel p-8 rounded-3xl border border-white/5 shadow-lg shadow-black/40 hover:border-white/20 hover:-translate-y-2 transition-all duration-300 relative group overflow-hidden`}
            >
              {/* Highlight Background Glow */}
              <div className="absolute -top-12 -right-12 w-28 h-28 bg-white/5 rounded-full group-hover:scale-150 transition-transform duration-500 blur-lg" />

              <div className="flex items-start justify-between gap-4 mb-5">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-2xl ${intern.iconColor} flex items-center justify-center`}>
                    <Briefcase size={22} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold font-display text-white">
                      {intern.company}
                    </h3>
                    <p className="text-zinc-400 font-semibold text-sm mt-0.5">
                      {intern.role}
                    </p>
                  </div>
                </div>

                {/* Status Badge */}
                {intern.status === 'Completed' ? (
                  <span className="flex items-center gap-1 bg-white/5 border border-white/10 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-sm">
                    <CheckCircle2 size={12} />
                    {intern.status}
                  </span>
                ) : (
                  <span className="flex items-center gap-1 bg-white/10 border border-white/25 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-sm animate-pulse">
                    <Clock size={12} />
                    {intern.status}
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="text-zinc-400 text-sm leading-relaxed mb-6 font-sans">
                {intern.description}
              </p>

              {/* Duration Info */}
              <div className="flex items-center gap-2 border-t border-purple-500/10 pt-4 text-xs font-semibold text-gray-500">
                <Calendar size={14} className="text-purple-500" />
                <span>Duration:</span>
                <span className="text-indigo-950 font-bold">{intern.duration}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Internships;
