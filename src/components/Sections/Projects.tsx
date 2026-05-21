import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import clsx from 'clsx';

const projectsData = [
  {
    id: 1,
    title: 'Filipino Sign Language Translator',
    description: 'A web-based Filipino Sign Language Translator using CNN, Computer Vision, MediaPipe, ResNet-18, and Hybrid TCN + Attention for static and dynamic gesture recognition.',
    technologies: ['Python', 'TensorFlow', 'MediaPipe', 'FastAPI', 'React', 'TypeScript'],
    category: 'AI/ML',
    github: '#',
    demo: '#',
    image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 2,
    title: 'Flood Control Dashboard',
    description: 'A Power BI dashboard project focused on data visualization, KPI analysis, and project monitoring.',
    technologies: ['Power BI', 'Excel', 'Data Cleaning'],
    category: 'Data Analytics',
    github: '#',
    demo: '#',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 3,
    title: 'VetConnect',
    description: 'A veterinary assistance and emergency support application with modern UI/UX design.',
    technologies: ['UI/UX Design', 'Mobile Development'],
    category: 'Software Dev',
    github: '#',
    demo: '#',
    image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 4,
    title: 'Fixify',
    description: 'A client-technician service management platform with payment and transaction handling features.',
    technologies: ['React Native', 'Testing', 'Software Development'],
    category: 'Software Dev',
    github: '#',
    demo: '#',
    image: '/Fixify.png',
  },
];

const categories = ['All', 'AI/ML', 'Data Analytics', 'Software Dev'];

const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = projectsData.filter(
    (project) => activeCategory === 'All' || project.category === activeCategory
  );

  return (
    <section id="projects" className="py-20 bg-slate-50 dark:bg-[#1A202C]">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4"
          >
            Featured Projects
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: 80 }}
            viewport={{ once: true }}
            className="h-1 bg-accent mx-auto rounded-full mb-8"
          />

          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={clsx(
                  'px-6 py-2 rounded-full text-sm font-medium transition-all duration-150',
                  activeCategory === category
                    ? 'bg-accent text-white shadow-md shadow-blue-500/25'
                    : 'bg-white dark:bg-[#2D3748] text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#3A4556]'
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.15 }}
                className="group glass rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-accent/10 transition-all duration-300"
              >
                <div className="relative h-64 overflow-hidden bg-slate-200 dark:bg-slate-800">
                  <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors z-10" />
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 z-20 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <a
                      href={project.github}
                      className="p-2 rounded-full bg-white/90 dark:bg-slate-900/90 text-slate-900 dark:text-white hover:text-accent dark:hover:text-accent transition-colors"
                    >
                      <FaGithub size={20} />
                    </a>
                    <a
                      href={project.demo}
                      className="p-2 rounded-full bg-white/90 dark:bg-slate-900/90 text-slate-900 dark:text-white hover:text-accent dark:hover:text-accent transition-colors"
                    >
                      <ExternalLink size={20} />
                    </a>
                  </div>
                </div>

                <div className="p-8">
                  <span className="text-xs font-semibold text-accent uppercase tracking-wider mb-2 block">
                    {project.category}
                  </span>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
                    {project.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-6 line-clamp-3">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-slate-100 dark:bg-[#1A202C] text-slate-600 dark:text-slate-300 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700/50"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
