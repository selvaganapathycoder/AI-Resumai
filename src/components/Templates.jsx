import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Check, Sparkles } from 'lucide-react';

const templates = [
  {
    id: 'modern',
    name: 'The Modernist',
    tag: 'Popular',
    desc: 'Deep black accents with a clean sans-serif layout for tech and creative roles.',
    image: 'https://images.template.net/438259/Professional-ATS-Resume-Template-edit-online.png',
  },
  {
    id: 'minimal',
    name: 'Pure Minimal',
    tag: 'Elite',
    desc: 'High-contrast typography with maximum whitespace for executive clarity.',
    image: 'https://tse2.mm.bing.net/th/id/OIP.N4sOSV5jXKEsJvERPyMPDAHaKf?pid=ImgDet&w=191&h=271&c=7&o=7&rm=3',
  },
  {
    id: 'executive',
    name: 'Grand Executive',
    tag: 'Corporate',
    desc: 'Traditional serif elegance combined with contemporary hierarchy rules.',
    image: 'https://tse1.mm.bing.net/th/id/OIP.waeiLLZ2bNQh3yPwVLGCIwHaKf?pid=ImgDet&w=191&h=271&c=7&o=7&rm=3',
  }
];




const Blueprints = ({ onSelect }) => {
  return (
    <section id="blueprints" className="py-32 px-6 md:px-[120px] bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-2 mb-4"
          >
            <Layout size={16} className="text-white/40" />
            <span className="text-xs uppercase tracking-widest text-white/40 font-bold">Curated Blueprints</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-heading font-bold mb-6"
          >
            Elite AI <span className="font-serif italic font-normal text-white/60">Blueprints</span>
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/40 max-w-xl mx-auto"
          >
            Choose from our collection of industry-proven structures, then let RESUMAI fill in the brilliance.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {templates.map((template, i) => (
            <motion.div 
              key={template.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative"
            >
              {/* Image Preview Container */}
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02] mb-6 transition-all duration-500 group-hover:border-white/20 group-hover:shadow-[0_0_50px_rgba(255,255,255,0.05)]">
                <img 
                  src={template.image} 
                  alt={template.name}
                  className="w-full h-full object-cover opacity-40 grayscale group-hover:grayscale-0 group-hover:opacity-60 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
                
                {/* Hover Action Overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                   <button 
                    onClick={() => onSelect(template.id)}
                    className="btn-primary flex items-center gap-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500"
                   >
                     <Sparkles size={16} /> Choose Design
                   </button>
                </div>

                {/* Badge */}
                <div className="absolute top-4 left-4 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full border border-white/10">
                  <span className="text-[10px] font-bold tracking-widest uppercase text-white/80">{template.tag}</span>
                </div>
              </div>

              {/* Info */}
              <div className="space-y-2 px-2">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-bold group-hover:text-white transition-colors">{template.name}</h3>
                  <div className="w-5 h-5 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:border-white transition-all">
                    <Check size={10} className="text-white group-hover:text-black opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
                <p className="text-sm text-white/40 leading-relaxed group-hover:text-white/60 transition-colors">
                  {template.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blueprints;
