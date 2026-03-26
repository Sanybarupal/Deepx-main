
import React from 'react';
import { motion as m } from 'framer-motion';
import { Zap, ShieldCheck, Trophy, Target, Sparkles } from 'lucide-react';

// Cast motion to any to bypass strict type checking on motion props
const motion = m as any;

const WhyUs: React.FC = () => {
  const points = [
    { 
      icon: <Zap size={24} />, 
      title: "Ultra Fast", 
      desc: "Optimized performance that ensures your site loads in under 1s.",
      bgImage: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop"
    },
    { 
      icon: <ShieldCheck size={24} />, 
      title: "Secure UX", 
      desc: "Enterprise-grade security principles baked into every design.",
      bgImage: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800&auto=format&fit=crop"
    },
    { 
      icon: <Trophy size={24} />, 
      title: "Award Winning", 
      desc: "Our team has worked with Fortune 500 giants and top startups.",
      bgImage: "https://images.unsplash.com/photo-1569429593410-b498b3fb3387?q=80&w=800&auto=format&fit=crop"
    },
    { 
      icon: <Target size={24} />, 
      title: "Data Focused", 
      desc: "We design based on metrics, not just aesthetics.",
      bgImage: "https://images.unsplash.com/photo-1551288049-bbbda536ad80?q=80&w=800&auto=format&fit=crop"
    },
  ];

  return (
    <motion.section className="py-32 md:py-48 px-6 bg-white dark:bg-slate-950 overflow-hidden border-t border-slate-50 dark:border-white/5 transition-colors duration-700">
      <div className="max-w-7xl mx-auto">
        <motion.div className="text-center mb-24 md:mb-32">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center gap-3 mb-6"
          >
            <Sparkles size={16} className="text-blue-600 animate-pulse" />
            <motion.span className="text-blue-600 font-medium uppercase tracking-[0.4em] text-[10px]">The Advantage</motion.span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-[2.5rem] md:text-[4rem] font-medium text-slate-900 dark:text-white tracking-tight leading-[1.1] transition-colors"
          >
            Why Brands <span className="text-blue-600 italic font-serif font-normal">Choose</span> DeepX.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-8 text-slate-400 dark:text-slate-500 font-medium text-lg max-w-2xl mx-auto tracking-tight leading-relaxed transition-colors"
          >
            We combine artistic flair with technical rigor to deliver results that exceed expectations.
          </motion.p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
          {points.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative h-[380px] rounded-[22px] overflow-hidden border border-slate-100 dark:border-white/5 bg-slate-50/50 dark:bg-slate-900/50 shadow-xl transition-all duration-700 flex flex-col p-12"
            >
              <div className="absolute inset-0 z-0 overflow-hidden">
                <motion.img 
                  src={p.bgImage} 
                  alt="" 
                  className="w-full h-full object-cover scale-110 grayscale transition-all duration-1000 group-hover:scale-125 group-hover:grayscale-0 opacity-[0.03] dark:opacity-[0.05] group-hover:opacity-[0.08]" 
                />
                <div className="absolute inset-0 bg-gradient-to-b from-white dark:from-slate-900 via-white/95 dark:via-slate-900/95 to-white dark:to-slate-900 transition-colors duration-700" />
              </div>

              <div className="relative z-10 flex flex-col h-full">
                <motion.div 
                  className="w-14 h-14 rounded-2xl bg-white dark:bg-slate-800 text-slate-400 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center mb-8 shadow-inner transition-all duration-500 border border-slate-100 dark:border-white/5"
                >
                  {p.icon}
                </motion.div>
                <motion.h4 className="text-2xl font-medium text-slate-900 dark:text-white mb-4 tracking-tight transition-colors">{p.title}</motion.h4>
                <motion.p className="text-slate-400 dark:text-slate-500 font-medium leading-relaxed text-sm group-hover:text-slate-800 dark:group-hover:text-slate-200 transition-colors">
                  {p.desc}
                </motion.p>
                
                <div className="mt-auto pt-6 overflow-hidden">
                   <motion.div 
                    initial={{ x: '-100%' }}
                    whileInView={{ x: '100%' }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    className="w-1/2 h-0.5 bg-blue-600/30 rounded-full"
                   />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default WhyUs;
