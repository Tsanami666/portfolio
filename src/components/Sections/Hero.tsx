import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { Download, ArrowRight, Mail } from 'lucide-react';
import { TypeAnimation } from 'react-type-animation';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background animated gradients */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
            x: [0, 50, 0],
            y: [0, 30, 0]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute top-[20%] left-[10%] w-[40vw] h-[40vw] rounded-full bg-blue-500/20 dark:bg-blue-500/10 blur-[100px]"
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.5, 1],
            opacity: [0.2, 0.4, 0.2],
            x: [0, -50, 0],
            y: [0, -40, 0]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[10%] right-[10%] w-[35vw] h-[35vw] rounded-full bg-purple-500/20 dark:bg-purple-500/10 blur-[100px]"
        />
      </div>

      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-8 xl:gap-16">
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-block py-1 px-3 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-sm font-medium mb-6">
                Hello, World! 👋
              </span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-6xl xl:text-7xl font-bold text-slate-900 dark:text-white mb-6 tracking-tight"
            >
              I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-purple-500">Charles Andrei</span> Sarmiento
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 mb-8 h-[32px] md:h-[40px]"
            >
              <TypeAnimation
                sequence={[
                  'Aspiring Data Analyst',
                  2000,
                  'Software Developer',
                  2000,
                  'Machine Learning Enthusiast',
                  2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="font-medium"
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-base md:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto lg:mx-0 mb-10 leading-relaxed"
            >
              Computer Science student specializing in Data Science. Passionate about solving complex real-world problems through innovative software solutions, machine learning, and actionable data insights.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <Link
                to="projects"
                smooth={true}
                duration={300}
                offset={-80}
                className="w-full sm:w-auto px-8 py-3 rounded-full bg-accent hover:bg-blue-600 text-white font-medium flex items-center justify-center gap-2 transition-all hover:scale-105 cursor-pointer shadow-lg shadow-blue-500/25"
              >
                View Projects
                <ArrowRight size={18} />
              </Link>
              
              <a
                href="#"
                className="w-full sm:w-auto px-8 py-3 rounded-full bg-white dark:bg-[#1E2532] border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-900 dark:text-white font-medium flex items-center justify-center gap-2 transition-all hover:scale-105 shadow-sm"
              >
                <Download size={18} />
                Download Resume
              </a>
              
              <Link
                to="contact"
                smooth={true}
                duration={300}
                offset={-80}
                className="w-full sm:w-auto px-8 py-3 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-medium flex items-center justify-center gap-2 transition-all hover:scale-105 cursor-pointer"
              >
                <Mail size={18} />
                Contact Me
              </Link>
            </motion.div>
          </div>

          {/* Image Content */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, type: "spring", stiffness: 100 }}
            className="flex-1 w-full max-w-sm md:max-w-md lg:max-w-lg relative"
          >
            {/* Glassmorphism backing for the image */}
            <div className="absolute inset-0 bg-gradient-to-tr from-accent/20 to-purple-500/20 rounded-[2rem] transform rotate-6 scale-105 blur-lg opacity-50 dark:opacity-70 animate-pulse"></div>
            <div className="relative glass p-3 md:p-4 rounded-[2rem] rotate-0 transition-transform duration-500 hover:rotate-2 hover:scale-[1.02]">
              <img 
                src="/Mypic.png" 
                alt="Charles Andrei Sarmiento" 
                className="w-full h-auto aspect-square object-cover object-top rounded-2xl shadow-xl border border-white/20 dark:border-white/10"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
