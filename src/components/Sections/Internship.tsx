import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Calendar, MapPin, Briefcase, Lock, CheckCircle2 } from 'lucide-react';

const projects = [
  {
    title: 'Room Reservation System',
    type: 'Collaborative Team Project',
    description: 'Contributed to the development of a web-based room reservation and scheduling system used for managing company facilities and booking workflows.',
    responsibilities: [
      'Assisted in feature evaluation and workflow improvements',
      'Provided UI/UX feedback and functionality suggestions',
      'Helped identify missing system requirements and logic issues',
      'Supported collaborative testing and validation',
    ],
    features: ['Room scheduling and booking', 'Reservation management', 'Calendar-based interface', 'Administrative controls', 'Availability monitoring'],
    technologies: ['React', 'Firebase', 'Tailwind CSS'],
  },
  {
    title: 'Fleet Monitoring & Vehicle Reservation System',
    type: 'Collaborative Team Project',
    description: 'Participated in the development of a fleet monitoring and company vehicle reservation system designed to manage transportation scheduling and operational tracking.',
    responsibilities: [
      'Contributed ideas for improving workflows and usability',
      'Reviewed functionality and suggested missing operational features',
      'Assisted in testing and overall project coordination',
    ],
    features: ['Vehicle reservation scheduling', 'Fleet monitoring dashboard', 'Status tracking', 'Administrative management', 'Reporting tools'],
    technologies: ['React', 'Firebase', 'Tailwind CSS'],
  },
  {
    title: 'XISCO Utility Dashboard System',
    type: 'Solo Development Project',
    description: 'Designed and developed a web-based administrative utility dashboard system for internal operational monitoring and centralized management. The dashboard focused on providing administrators with organized analytics, summaries, and utility management tools.',
    responsibilities: [
      'Independently designed and developed the dashboard system',
      'Created dashboard layouts and admin-focused interfaces',
      'Implemented Excel automation workflows',
      'Conducted data handling and exploratory data analysis (EDA) using Python',
      'Integrated data visualization and reporting components',
      'Managed deployment using Firebase',
    ],
    features: ['Admin dashboard interface', 'KPI and operational summaries', 'Data visualization panels', 'Utility monitoring', 'Automated reporting workflows', 'Administrative management tools'],
    technologies: ['React', 'Tailwind CSS', 'Firebase', 'Python', 'Excel Automation'],
    isInternal: true,
  },
];

const Internship: React.FC = () => {
  return (
    <section id="internship" className="py-20 relative bg-white dark:bg-[#1E2532]">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4"
          >
            Internship Experience
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: 80 }}
            viewport={{ once: true }}
            className="h-1 bg-accent mx-auto rounded-full"
          />
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Main Internship Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-8 md:p-12 border border-slate-200 dark:border-slate-700/50 hover:border-accent/50 dark:hover:border-accent/50 transition-colors duration-500 shadow-xl relative overflow-hidden group"
          >
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 dark:bg-accent/10 rounded-full blur-[80px] -mr-32 -mt-32 transition-transform duration-700 group-hover:scale-150 pointer-events-none" />

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-8 relative z-10 border-b border-slate-200 dark:border-slate-800 pb-8">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-3">
                  <Building2 className="text-accent" size={28} />
                  Xcpetional International Services and Safety Inc. (XISCO)
                </h3>
                <h4 className="text-xl text-accent font-medium flex items-center gap-2 mb-4">
                  <Briefcase size={20} />
                  IT Support & Systems Development Intern
                </h4>
                <p className="text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
                  Completed a multi-disciplinary internship involving IT support, system development, data handling, dashboard creation, and process automation. Contributed to both collaborative and solo web-based projects designed to improve company operations, scheduling workflows, monitoring systems, and administrative reporting.
                </p>
              </div>
              
              <div className="flex flex-col gap-3 min-w-max">
                <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800/50 px-4 py-2 rounded-lg">
                  <Calendar size={18} className="text-accent" />
                  <span className="font-medium text-sm">Feb 2026 – Jun 2026</span>
                </div>
                <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800/50 px-4 py-2 rounded-lg">
                  <MapPin size={18} className="text-accent" />
                  <span className="font-medium text-sm">Philippines</span>
                </div>
              </div>
            </div>

            {/* Overall Experience & Skills Grid */}
            <div className="mb-12 relative z-10">
              <h5 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Core Responsibilities & Skills</h5>
              <div className="flex flex-wrap gap-2 mb-8">
                {['IT Support', 'System Development', 'Excel Automation', 'Data Handling & Reporting', 'UI/UX Feedback', 'Web Dashboard Development', 'Operational Support'].map(skill => (
                  <span key={skill} className="px-4 py-2 bg-slate-100 dark:bg-[#1A202C] text-slate-700 dark:text-slate-300 rounded-lg text-sm font-medium border border-slate-200 dark:border-slate-700/50 shadow-sm">
                    {skill}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-slate-600 dark:text-slate-400">
                {[
                  'Developed and deployed web-based internal systems using modern technologies',
                  'Worked collaboratively on reservation and monitoring platforms',
                  'Independently designed and developed an admin utility dashboard system',
                  'Automated Excel-based workflows and reporting processes',
                  'Assisted in identifying missing system features, usability issues, and workflow improvements',
                  'Participated in testing, debugging, and feature evaluation',
                  'Improved operational efficiency through automation and centralized dashboards',
                  'Experienced real-world collaborative development workflows'
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-accent mt-1 shrink-0" />
                    <span className="text-sm leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Projects Showcase */}
            <div className="relative z-10">
              <h5 className="text-2xl font-bold text-slate-900 dark:text-white mb-8 border-t border-slate-200 dark:border-slate-800 pt-8">Key Projects Delivered</h5>
              
              <div className="space-y-8">
                {projects.map((project, idx) => (
                  <motion.div
                    key={project.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-white/50 dark:bg-slate-800/30 rounded-2xl p-6 md:p-8 border border-slate-200 dark:border-slate-700/50 hover:shadow-lg hover:shadow-accent/5 transition-all duration-300 group/card"
                  >
                    <div className="flex flex-col lg:flex-row gap-8">
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                          <h6 className="text-xl font-bold text-slate-900 dark:text-white">
                            {project.title}
                          </h6>
                          <span className="px-3 py-1 bg-accent/10 text-accent text-xs font-bold uppercase tracking-wider rounded-full">
                            {project.type}
                          </span>
                        </div>
                        
                        <p className="text-slate-600 dark:text-slate-400 mb-6 text-sm leading-relaxed">
                          {project.description}
                        </p>

                        <div className="mb-6">
                          <strong className="text-sm text-slate-900 dark:text-slate-200 block mb-2">Key Responsibilities:</strong>
                          <ul className="list-disc list-inside text-sm text-slate-600 dark:text-slate-400 space-y-1">
                            {project.responsibilities.map((resp, i) => (
                              <li key={i}>{resp}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="mb-6">
                          <strong className="text-sm text-slate-900 dark:text-slate-200 block mb-2">Features:</strong>
                          <div className="flex flex-wrap gap-2">
                            {project.features.map(feature => (
                              <span key={feature} className="text-xs px-2 py-1 bg-slate-200/50 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 rounded">
                                {feature}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div>
                          <strong className="text-sm text-slate-900 dark:text-slate-200 block mb-2">Technologies:</strong>
                          <div className="flex flex-wrap gap-2">
                            {project.technologies.map(tech => (
                              <span key={tech} className="text-xs font-medium px-3 py-1 bg-slate-100 dark:bg-[#1A202C] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700/50 rounded-md">
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                      
                      {project.isInternal && (
                        <div className="lg:w-64 shrink-0 flex flex-col justify-center items-center p-6 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700/50 text-center">
                          <Lock className="text-slate-400 mb-3" size={32} />
                          <h6 className="font-semibold text-slate-900 dark:text-white mb-2">Internal Company Project</h6>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                            Source code is not public. Repository available upon request.
                          </p>
                          <button disabled className="w-full py-2 bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400 rounded-lg text-sm font-medium cursor-not-allowed flex items-center justify-center gap-2">
                            <Lock size={14} /> Private Repo
                          </button>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Internship;
