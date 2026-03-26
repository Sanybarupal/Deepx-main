
import React from 'react';
import { motion as m } from 'framer-motion';
import { Linkedin, Twitter, Sparkles } from 'lucide-react';

// Cast motion to any to bypass strict type checking on motion props
const motion = m as any;

const Team: React.FC = () => {
  const members = [
    { 
      name: 'Sandeep Barupal', 
      role: 'Founder & Design Lead', 
      // Updated to a high-quality professional portrait matching the user's vision
      img: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=800&auto=format&fit=crop',
      social: { twitter: '#', linkedin: '#' },
      featured: true
    },
    { 
      name: 'Jaspal Byavat', 
      role: 'Backend Architect', 
      img: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?q=80&w=800&auto=format&fit=crop', 
      social: { twitter: '#', linkedin: '#' }
    },
    { 
      name: 'Gagan Chouhan', 
      role: 'Lead Motion Designer', 
      img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800&auto=format&fit=crop',
      social: { twitter: '#', linkedin: '#' }
    },
    { 
      name: 'Pawan Meghwal', 
      role: 'Full-Stack Engineer', 
      img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=800&auto=format&fit=crop',
      social: { twitter: '#', linkedin: '#' }
    }
  ];

  return (
    <motion.section id="team" className="py-32 md:py-48 px-6 bg-white dark:bg-slate-950 overflow-hidden border-t border-slate-50 dark:border-slate-900 transition-colors duration-700">
      <div className="max-w-7xl mx-auto">
        <motion.div className="text-center mb-24 md:mb-32">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center gap-3 mb-6"
          >
            <Sparkles size={16} className="text-blue-600 animate-pulse" />
            <motion.span className="text-blue-600 font-medium uppercase tracking-[0.4em] text-[10px]">The Collective</motion.span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-[2.5rem] md:text-[4rem] font-medium text-slate-900 dark:text-white tracking-tight leading-[1.1] transition-colors"
          >
            Elite Minds Behind the <span className="text-blue-600 italic font-serif font-normal">Magic</span>.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-8 text-slate-400 dark:text-slate-500 font-medium text-lg max-w-2xl mx-auto tracking-tight leading-relaxed transition-colors"
          >
            A diverse team of visionaries dedicated to pushing boundaries and building future-proof experiences.
          </motion.p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
          {members.map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative flex flex-col items-center"
            >
              <div className={`relative p-2 rounded-[22px] mb-10 border shadow-2xl transition-all duration-700 w-full ${
                'bg-slate-50 dark:bg-slate-900/50 border-slate-100 dark:border-slate-800'
              }`}>
                <div className="overflow-hidden rounded-[18px] aspect-[4/5] relative bg-slate-200 dark:bg-slate-800">
                  <img 
                    src={member.img} 
                    alt={member.name} 
                    className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-110 dark:opacity-85" 
                    crossOrigin="anonymous"
                    loading="eager"
                  />
                  {member.featured && (
                    <div className="absolute top-4 left-4">
                      <div className="bg-blue-600 text-white px-3 py-1.5 rounded-full flex items-center gap-2 shadow-2xl border border-white/20">
                        <Sparkles size={10} className="text-white animate-spin-slow" />
                        <span className="text-[7px] font-bold uppercase tracking-widest">Leadership</span>
                      </div>
                    </div>
                  )}
                  {/* Unified Social Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                    <div className="flex justify-center gap-3">
                      <a href="#" className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-white hover:text-blue-600 transition-all shadow-xl"><Twitter size={18} /></a>
                      <a href="#" className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-white hover:text-blue-600 transition-all shadow-xl"><Linkedin size={18} /></a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-center">
                <h4 className="text-2xl font-medium text-slate-900 dark:text-white tracking-tight group-hover:text-blue-600 transition-colors">{member.name}</h4>
                <p className="text-slate-400 dark:text-slate-500 font-medium uppercase tracking-[0.3em] text-[10px] mt-2 transition-colors">{member.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Team;
