import React from 'react';
import { motion } from 'framer-motion';
import chatbotImg from '../assets/project_ai_chatbot.jpg';
import calcImg from '../assets/project_calculator.jpg';
import houseImg from '../assets/project_house_prediction.jpg';
import androidImg from '../assets/project_android_ai.jpg';
import portfolioImg from '../assets/project_frontend_designs.jpg';

const projects = [
  {
    title: 'AI Chatbot',
    tech: ['Python', 'Natural Language Processing'],
    status: 'Completed',
    image: chatbotImg,
    codeLink: 'https://github.com/narkisbanu16',
    description: 'An intelligent AI assistant built with Python that can understand user queries, processes natural language, and offers smart responses.',
  },
  {
    title: 'Java Calculator',
    tech: ['Java', 'Java Swing / AWT'],
    status: 'Completed',
    image: calcImg,
    codeLink: 'https://github.com/narkisbanu16',
    description: 'A responsive graphical calculator program written in Java. Features full arithmetic capabilities with clean UI layouts.',
  },
  {
    title: 'House Price Prediction',
    tech: ['Machine Learning', 'Python', 'Scikit-Learn'],
    status: 'Completed',
    image: houseImg,
    codeLink: 'https://github.com/narkisbanu16',
    description: 'A data science application that estimates real estate market prices based on historical housing features and region data.',
  },
  {
    title: 'Android Dev with AI',
    tech: ['Android Studio', 'Java', 'AI API'],
    status: 'Ongoing',
    image: androidImg,
    codeLink: 'https://github.com/narkisbanu16',
    description: 'An ongoing mobile application that integrates artificial intelligence features on Android smartphones using modern APIs.',
  },
  {
    title: 'Frontend Portfolio Designs',
    tech: ['HTML', 'CSS', 'JavaScript'],
    status: 'Completed',
    image: portfolioImg,
    codeLink: 'https://github.com/narkisbanu16',
    description: 'A collection of modern, responsive website templates showcasing glassmorphism, flex layouts, and hover micro-animations.',
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-transparent">
      {/* Background shape */}
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-zinc-800/10 rounded-full blur-3xl pointer-events-none" />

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
            Featured Projects
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 bg-white mx-auto rounded-full"
          />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group glass-panel rounded-3xl border border-white/5 hover:border-white/20 overflow-hidden shadow-lg shadow-black/40 hover:-translate-y-2 transition-all duration-500 flex flex-col justify-between"
            >
              {/* Image Preview */}
              <div className="relative h-48 overflow-hidden bg-zinc-900">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Status Tag */}
                <span className={`absolute top-4 right-4 text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full shadow-sm ${
                  project.status === 'Completed'
                    ? 'bg-white/5 border border-white/10 text-white'
                    : 'bg-white/10 border border-white/20 text-white animate-pulse'
                }`}>
                  {project.status}
                </span>
              </div>

              {/* Project Info */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold font-display text-white mb-2 group-hover:text-zinc-300 transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-zinc-400 text-xs md:text-sm font-sans mb-4 leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                </div>

                {/* Tech Pills */}
                <div>
                  <div className="flex flex-wrap gap-1.5 mb-0">
                    {project.tech.map((t, idx) => (
                      <span
                        key={idx}
                        className="bg-white/5 text-[10px] font-bold text-zinc-300 px-2 py-0.5 rounded"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
