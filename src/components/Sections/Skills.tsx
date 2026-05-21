import React from 'react';
import { motion } from 'framer-motion';

const skillsData = [
  {
    category: 'Programming Languages',
    skills: ['Python', 'Java', 'JavaScript', 'TypeScript', 'SQL', 'R'],
  },
  {
    category: 'Data Science & Analytics',
    skills: [
      'Data Analytics',
      'Data Visualization',
      'Machine Learning',
      'Data Cleaning',
      'Statistical Analysis',
    ],
  },
  {
    category: 'Frameworks & Tools',
    skills: [
      'TensorFlow',
      'Pandas',
      'Power BI',
      'FastAPI',
      'React',
      'Vite',
      'MediaPipe',
      'GitHub',
      'Excel',
      'Figma',
    ],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20 relative">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4"
          >
            Technical Skills
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: 80 }}
            viewport={{ once: true }}
            className="h-1 bg-accent mx-auto rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillsData.map((category) => (
            <motion.div
              key={category.category}
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              className="glass p-8 rounded-3xl"
            >
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6 text-center border-b border-slate-200 dark:border-slate-700 pb-4">
                {category.category}
              </h3>
              <div className="flex flex-wrap gap-3 justify-center">
                {category.skills.map((skill) => (
                  <motion.div
                    key={skill}
                    variants={itemVariants}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="px-4 py-2 bg-slate-100 dark:bg-[#1A202C] text-slate-700 dark:text-slate-300 rounded-lg text-sm font-medium border border-slate-200 dark:border-slate-700/50 shadow-sm transition-colors hover:border-accent dark:hover:border-accent hover:text-accent dark:hover:text-accent cursor-default"
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
