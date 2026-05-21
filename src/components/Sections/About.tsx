import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Code, Brain, Target } from 'lucide-react';

const About: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="about" className="py-20 bg-white dark:bg-[#1E2532] relative">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="max-w-4xl mx-auto"
        >
          <div className="text-center mb-12">
            <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              About Me
            </motion.h2>
            <motion.div variants={itemVariants} className="w-20 h-1 bg-accent mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div variants={itemVariants} className="space-y-6 text-slate-600 dark:text-slate-300 text-lg leading-relaxed">
              <p>
                Hello! I'm <span className="font-semibold text-slate-900 dark:text-white">Charles Andrei Sarmiento</span>, a driven 
                <span className="text-accent font-medium"> Fourth-year BS Computer Science student</span> majoring in 
                <span className="text-purple-500 font-medium dark:text-purple-400"> Data Science</span>.
              </p>
              <p>
                My academic journey and personal projects have fostered a deep interest in data analytics, machine learning, software development, and computer vision. I am passionate about bridging the gap between raw data and actionable insights to solve complex, real-world problems.
              </p>
              <p>
                I thrive in environments that challenge me to continuously learn and improve my technical skills. Whether it's building a deep learning model for sign language translation or designing a seamless user interface, I approach every project with curiosity and dedication.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="glass p-6 rounded-2xl flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center text-accent mb-4">
                  <Brain size={24} />
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Data Science</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">Machine Learning & Analytics</p>
              </div>

              <div className="glass p-6 rounded-2xl flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center text-purple-500 mb-4">
                  <Code size={24} />
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Development</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">Frontend & Backend</p>
              </div>

              <div className="glass p-6 rounded-2xl flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center text-green-500 mb-4">
                  <BookOpen size={24} />
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Continuous Learning</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">Always exploring new tech</p>
              </div>

              <div className="glass p-6 rounded-2xl flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center text-orange-500 mb-4">
                  <Target size={24} />
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Problem Solving</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">Tackling real-world challenges</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
