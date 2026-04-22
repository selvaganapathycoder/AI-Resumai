import React from 'react';
import { motion } from 'framer-motion';
import { UserPlus, Cpu, FileCheck } from 'lucide-react';

const steps = [
  {
    icon: <UserPlus className="w-6 h-6" />,
    title: "Upload Profile",
    description: "Connect your LinkedIn or upload your existing resume to get started."
  },
  {
    icon: <Cpu className="w-6 h-6" />,
    title: "AI Analysis",
    description: "Our AI analyzes your skills, experience, and the target job description."
  },
  {
    icon: <FileCheck className="w-6 h-6" />,
    title: "Generate Resume",
    description: "Get a high-impact, ATS-optimized resume tailored for success."
  }
];

const HowItWorks = () => {
  return (
    <section id="resources" className="py-32 px-6 md:px-[120px] bg-black text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto"
      >
        <h2 className="text-3xl md:text-4xl font-medium mb-20 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/40">
          How it Works
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="flex flex-col items-center gap-6"
            >
              <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/80">
                {step.icon}
              </div>
              <h3 className="text-xl font-medium text-white">{step.title}</h3>
              <p className="text-white/40 text-sm leading-relaxed max-w-[240px]">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default HowItWorks;
