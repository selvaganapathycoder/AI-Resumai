import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

const Hero = ({ onStart }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-[120px] pb-[100px] px-6 text-center z-10">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-col items-center max-w-5xl mx-auto"
      >


        {/* Headline */}
        <motion.h1 
          variants={itemVariants}
          className="text-5xl md:text-8xl font-heading font-extrabold leading-[0.95] tracking-tighter mb-8"
        >
          <span className="text-gradient">ENGINEER YOUR</span><br />
          <span className="font-serif italic font-normal text-white/90">Perfect Career</span>
        </motion.h1>

        {/* Subtext */}
        <motion.p 
          variants={itemVariants}
          className="text-lg md:text-xl text-white/50 font-normal leading-relaxed max-w-2xl mb-12"
        >
          Stop struggling with formatting. Our advanced neural engine constructs professional, ATS-ready resumes in seconds.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div variants={itemVariants} className="flex flex-col md:flex-row items-center gap-6">
          <button
            onClick={onStart}
            className="btn-primary flex items-center gap-3 px-10 py-4 text-lg group"
          >
            Start Building Now
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button 
            onClick={() => document.getElementById('blueprints')?.scrollIntoView({ behavior: 'smooth' })}
            className="text-white/40 hover:text-white transition-all text-sm font-medium flex items-center gap-2"
          >
            View Sample Templates <ArrowRight size={14} />
          </button>
        </motion.div>

        {/* Visual Decoration */}
        <motion.div 
          variants={itemVariants}
          className="mt-24 w-full max-w-4xl glass-card aspect-video border-white/5 relative overflow-hidden animate-float"
        >
           <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent flex items-center justify-center">
              <div className="text-white/5 font-serif text-[10vw]">RESUMAI</div>
           </div>
           {/* Decorative elements to simulate a UI */}
           <div className="absolute top-0 left-0 w-full p-4 border-b border-white/5 flex gap-2">
              <div className="w-2 h-2 rounded-full bg-white/10" />
              <div className="w-2 h-2 rounded-full bg-white/10" />
              <div className="w-2 h-2 rounded-full bg-white/10" />
           </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;

