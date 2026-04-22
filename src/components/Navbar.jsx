import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Sparkles, Menu, X } from 'lucide-react';

const Navbar = ({ setView, currentView }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Features', id: 'landing', section: 'features' },
    { name: 'Blueprints', id: 'landing', section: 'blueprints' },
    { name: 'AI Builder', id: 'builder' },
    { name: 'Resources', id: 'landing', section: 'resources' },
  ];

  const handleNavClick = (link) => {
    setView(link.id);
    if (link.section) {
      setTimeout(() => {
        const element = document.getElementById(link.section);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  };

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-[80px] py-4 transition-all duration-500 ${
        scrolled ? 'bg-black/60 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent py-8'
      }`}
    >
      {/* Logo */}
      <div 
        className="cursor-pointer group flex items-center gap-3"
        onClick={() => setView('landing')}
      >
        <div className="relative">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center group-hover:rotate-[15deg] transition-all duration-500 shadow-[0_0_20px_rgba(255,255,255,0.3)]">
            <Sparkles size={20} className="text-black" />
          </div>
          <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full blur-[2px]"
          />
        </div>
        <div className="flex flex-col -space-y-1">
          <span className="text-2xl font-heading font-black tracking-tighter text-white leading-none">RESUM<span className="text-white/40">AI</span></span>
          <span className="text-[10px] font-bold tracking-[0.2em] text-white/30 uppercase pl-0.5">Engineering</span>
        </div>
      </div>

      {/* Nav Links */}
      <div className="hidden md:flex items-center gap-10">
        {navLinks.map((link) => (
          <button
            key={link.name}
            onClick={() => handleNavClick(link)}
            className={`text-sm font-medium transition-all duration-300 hover:text-white ${
              currentView === link.id && link.name === 'AI Builder' ? 'text-white' : 'text-white/40'
            }`}
          >
            {link.name}
          </button>
        ))}
      </div>


      {/* CTA Button */}
      <div className="flex items-center gap-4">
        <button 
          onClick={() => setView('builder')}
          className="btn-primary flex items-center gap-2 scale-90 md:scale-100"
        >
          <Sparkles size={16} />
          <span>Launch AI</span>
        </button>
      </div>
    </motion.nav>
  );
};

export default Navbar;

