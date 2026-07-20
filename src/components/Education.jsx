import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, Award } from 'lucide-react';

const educationData = [
  {
    institution: 'Adhiparasakthi Engineering College',
    degree: 'Bachelor of Engineering',
    field: 'Computer Science Engineering (Artificial Intelligence & Machine Learning)',
    period: 'Expected Graduation 2027',
    grade: 'CGPA 8.9',
    details: 'Acquiring robust knowledge in Artificial Intelligence models, Machine Learning pipelines, Data Structures, Cloud Platforms, and Software Engineering practices.',
  },
  {
    institution: 'St. Francis Matriculation Higher Secondary School',
    degree: 'Higher Secondary Certificate (HSC)',
    field: 'Completed 2023',
    period: 'Completed 2023',
    grade: '91%',
    details: 'Focused on Mathematics, Physics, Chemistry, and Computer Science. Graduated with academic distinction.',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: 'easeOut' },
  },
};

const Education = () => {
  return (
    <section id="education" className="py-24 relative overflow-hidden bg-transparent">
      {/* Background blurs */}
      <div className="absolute bottom-1/4 right-0 w-72 h-72 bg-zinc-800/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-zinc-900/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        {/* Section Title */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold font-display text-indigo-950 mb-3"
          >
            Academic Journey
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 bg-purple-600 mx-auto rounded-full"
          />
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="relative pl-8 md:pl-12 border-l-2 border-white/10 py-4 text-left"
        >
          {educationData.map((item, index) => (
            <div key={index} className="relative mb-12 last:mb-0">
              {/* Timeline dot */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 200, delay: index * 0.2 }}
                className="absolute -left-[41px] md:-left-[57px] top-1.5 w-6 h-6 rounded-full bg-white border-4 border-zinc-950 flex items-center justify-center shadow-lg shadow-white/5"
              >
                <div className="w-1.5 h-1.5 bg-zinc-950 rounded-full" />
              </motion.div>

              {/* Card Container */}
              <motion.div
                variants={cardVariants}
                className="glass-panel p-6 md:p-8 rounded-3xl border border-white/5 shadow-xl shadow-black/40 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-white/5 to-transparent rounded-tr-3xl pointer-events-none" />

                {/* Card Header */}
                <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold font-display text-white">
                      {item.institution}
                    </h3>
                    <p className="text-zinc-400 font-semibold text-sm mt-1">
                      {item.degree} — {item.field}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 text-white font-semibold px-3 py-1 rounded-full text-xs font-display shadow-sm shadow-black/20">
                    <Award size={14} />
                    {item.grade}
                  </div>
                </div>

                {/* Card Sub-Info */}
                <div className="flex items-center gap-2 text-gray-500 text-xs mb-4">
                  <Calendar size={14} className="text-purple-500" />
                  <span className="font-medium">{item.period}</span>
                </div>

                {/* Description */}
                <p className="text-gray-600 text-sm leading-relaxed font-sans">
                  {item.details}
                </p>
              </motion.div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
