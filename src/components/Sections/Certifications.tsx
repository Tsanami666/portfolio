import React from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';

const certificationsData = [
  {
    issuer: 'IBM',
    title: 'Supervised Machine Learning',
    date: '2025',
    link: '#',
  },
  {
    issuer: 'IBM',
    title: 'Specialized Models: Time Series and Survival Analysis',
    date: '2025',
    link: '#',
  },
  {
    issuer: 'Johns Hopkins University',
    title: 'Getting and Cleaning Data',
    date: '2025',
    link: '#',
  },
  {
    issuer: 'Johns Hopkins University',
    title: 'R Programming',
    date: '2024',
    link: '#',
  },
  {
    issuer: 'DeepLearning.AI',
    title: 'Applied Statistics for Data Analytics',
    date: '2024',
    link: '#',
  },
  {
    issuer: 'Wadhwani Foundation',
    title: 'Employability Skills',
    date: '2024',
    link: '#',
  },
];

const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="py-20 relative">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4"
          >
            Certifications
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: 80 }}
            viewport={{ once: true }}
            className="h-1 bg-accent mx-auto rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificationsData.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass p-6 rounded-2xl flex flex-col h-full relative overflow-hidden group border border-slate-200 dark:border-slate-800"
            >
              <div className="absolute -right-6 -top-6 text-slate-100 dark:text-slate-800/50 transform group-hover:scale-110 transition-transform duration-500 z-0">
                <Award size={120} strokeWidth={1} />
              </div>
              
              <div className="relative z-10 flex-1 flex flex-col">
                <span className="text-accent text-sm font-bold uppercase tracking-wider mb-2">
                  {cert.issuer}
                </span>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                  {cert.title}
                </h3>
                
                <div className="mt-auto flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-700/50">
                  <span className="text-sm text-slate-500 dark:text-slate-400">
                    {cert.date}
                  </span>
                  <a
                    href={cert.link}
                    className="text-slate-400 hover:text-accent dark:hover:text-accent transition-colors"
                    aria-label="View Certificate"
                  >
                    <ExternalLink size={18} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
