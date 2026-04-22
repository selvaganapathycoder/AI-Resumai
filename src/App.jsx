import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BackgroundVideo from './components/BackgroundVideo';
import HowItWorks from './components/HowItWorks';
import Blueprints from './components/Templates';
import AiResumeBuilder from './components/AiResumeBuilder';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';

function App() {
  const [view, setView] = useState('landing'); // 'landing' or 'builder'

  // Scroll to top on view change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  const handleStartBuilder = () => setView('builder');

  return (
    <div className="relative min-h-screen bg-black overflow-x-hidden selection:bg-white selection:text-black">
      <div className="noise-bg" />
      <BackgroundVideo />
      <Navbar setView={setView} currentView={view} />
      
      <main className="relative z-10">
        <AnimatePresence mode="wait">
          {view === 'landing' ? (
            <motion.div
              key="landing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Hero onStart={handleStartBuilder} />
              <Blueprints onSelect={handleStartBuilder} />
              <HowItWorks />

              
              {/* Features section with glass cards */}
              <section id="features" className="py-32 px-6 md:px-[120px] bg-black/40 backdrop-blur-sm relative overflow-hidden">
                {/* Background glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white/5 rounded-full blur-[120px] pointer-events-none" />
                
                <div className="max-w-7xl mx-auto relative z-10">
                  <div className="text-center mb-20">
                    <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">Cutting-Edge <span className="text-white/40">Capabilities</span></h2>
                    <p className="text-white/40 max-w-xl mx-auto">Beyond just templates. We provide a full suite of AI tools to maximize your professional impact.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                      { 
                        title: "ATS-Optimized", 
                        desc: "Built with industry-standard formatting that passes every scanner.",
                        icon: <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center mb-6 border border-white/10 group-hover:bg-white group-hover:text-black transition-all duration-500"><Sparkles size={20} /></div>
                      },
                      { 
                        title: "AI-Powered", 
                        desc: "Leverage GPT-4o to articulate your accomplishments with precision.",
                        icon: <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center mb-6 border border-white/10 group-hover:bg-white group-hover:text-black transition-all duration-500"><motion.div animate={{ rotate: 360 }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }}><Sparkles size={20} /></motion.div></div>
                      },
                      { 
                        title: "Instant Export", 
                        desc: "Download high-fidelity resumes in PDF format ready for submission.",
                        icon: <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center mb-6 border border-white/10 group-hover:bg-white group-hover:text-black transition-all duration-500"><ArrowRight size={20} /></div>
                      }
                    ].map((feature, i) => (
                      <motion.div 
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className="glass-card p-8 hover:bg-white/[0.05] transition-all duration-500 group cursor-default border border-white/5 hover:border-white/20"
                      >
                        {feature.icon}
                        <h3 className="text-xl font-bold mb-3 group-hover:text-white transition-colors">{feature.title}</h3>
                        <p className="text-white/40 group-hover:text-white/60 transition-colors leading-relaxed">{feature.desc}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </section>
            </motion.div>
          ) : (
            <motion.div
              key="builder"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.5 }}
            >
              <AiResumeBuilder />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      
      {/* Footer minimal */}
      <footer className="relative z-10 py-10 px-6 md:px-[120px] border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-white/40 text-[12px]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
            <Sparkles size={16} className="text-black" />
          </div>
          <div className="flex flex-col -space-y-1">
            <span className="text-xl font-heading font-black tracking-tighter text-white leading-none">RESUM<span className="text-white/40">AI</span></span>
            <span className="text-[8px] font-bold tracking-[0.2em] text-white/30 uppercase">Engineering</span>
          </div>
          <p className="ml-4">© 2026. Global Excellence.</p>
        </div>
        <div className="flex gap-10">
          <a href="#" className="hover:text-white transition-colors">Instagram</a>
          <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-white transition-colors">X / Twitter</a>
        </div>
      </footer>
    </div>
  );
}

export default App;

