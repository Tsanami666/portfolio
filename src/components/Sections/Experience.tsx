import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';

const experienceData = [
  {
    title: 'Datafication Seminar',
    organization: 'TIP Manila',
    date: '2025',
    type: 'Seminar',
  },
  {
    title: 'Tech Talk Series',
    organization: 'RPIUC, PSITES, CCMS',
    date: '2024',
    type: 'Talk Series',
  },
  {
    title: 'Unlocking Insights Seminar',
    organization: 'University',
    date: '2024',
    type: 'Seminar',
  },
  {
    title: 'ICONS Startup Roadshow',
    organization: 'DOST',
    date: '2023',
    type: 'Roadshow',
  },
];

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 bg-slate-50 dark:bg-[#1A202C] relative">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4"
          >
            Experience & Seminars
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: 80 }}
            viewport={{ once: true }}
            className="h-1 bg-accent mx-auto rounded-full"
          />
        </div>

        <div className="max-w-3xl mx-auto relative">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-slate-200 dark:bg-slate-700 transform md:-translate-x-1/2" />

          <div className="space-y-12">
            {experienceData.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row items-center justify-between group ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-accent border-4 border-slate-50 dark:border-[#1A202C] transform -translate-x-[7px] md:-translate-x-1/2 z-10 group-hover:scale-150 transition-transform duration-300" />

                <div className={`ml-12 md:ml-0 w-full md:w-[45%] ${index % 2 === 0 ? 'md:pl-8 lg:pl-12' : 'md:pr-8 lg:pr-12 md:text-right'}`}>
                  <div className="glass p-6 rounded-2xl border border-slate-200 dark:border-slate-700/50 hover:border-accent dark:hover:border-accent transition-colors duration-300">
                    <span className="inline-block px-3 py-1 bg-accent/10 text-accent rounded-full text-xs font-bold uppercase tracking-wider mb-3">
                      {item.type}
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                      {item.title}
                    </h3>
                    
                    <div className={`flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400 mt-4 ${index % 2 === 0 ? '' : 'md:justify-end'}`}>
                      <div className="flex items-center gap-1">
                        <MapPin size={16} />
                        <span>{item.organization}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar size={16} />
                        <span>{item.date}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
