
import React from 'react';
import { motion as m } from 'framer-motion';
import { Palette, Code, Layout, Zap, LifeBuoy, Sparkles, ChevronRight } from 'lucide-react';

const motion = m as any;

const Expertise: React.FC = () => {
  const categories = [
    { 
      title: "UI / UX Design", 
      icon: <Palette size={24} />, 
      desc: "Luxury aesthetics fused with behavioral science to command user attention and drive conversion.",
      skills: ["Visual Systems", "Figma Architecture", "High-Fi Prototyping", "UX Audit"]
    },
    { 
      title: "Website & Web Application Design", 
      icon: <Layout size={24} />, 
      desc: "Architecting responsive, high-fidelity digital platforms tailored for seamless and intuitive user journeys.",
      skills: ["SaaS Interface", "E-commerce UX", "Corporate Identity", "Responsive Logic"]
    },
    { 
      title: "Frontend & Backend Development", 
      icon: <Code size={24} />, 
      desc: "Ultra-fast Next.js infrastructures engineered for zero-latency interactions and robust server-side logic.",
      skills: ["React / Next.js", "TypeScript", "Node.js Architecture", "Performance Tuning"]
    },
    { 
      title: "Custom Web Solutions", 
      icon: <Zap size={24} />, 
      desc: "Bespoke digital tools and unique integrations built to solve specific enterprise challenges.",
      skills: ["AI Integration", "API Orchestration", "Scalable Systems", "Web3 Protocols"]
    },
    { 
      title: "Maintenance & Support Services", 
      icon: <LifeBuoy size={24} />, 
      desc: "Continuous sentinel monitoring and proactive performance audits to ensure your product remains flawless.",
      skills: ["24/7 Monitoring", "Security Audits", "Feature Iterations", "Cloud Management"]
    }
  ];

  return (
    <motion.section id="expertise" className="py-32 md:py-64 px-6 bg-white dark:bg-slate-950 transition-colors duration-700">
      <div className="max-w-7xl mx-auto">
        <motion.div className="grid lg:grid-cols-[1fr_1.5fr] gap-20 items-end mb-32">
          <div className="max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="flex items-center gap-4 mb-8"
            >
              <div className="w-8 h-[1px] bg-blue-600" />
              <span className="text-blue-600 dark:text-blue-400 font-black uppercase tracking-[0.5em] text-[9px]">The Studio Logic</span>
            </motion.div>
            <motion.h2 className="text-[3.5rem] md:text-[6.5rem] font-medium text-slate-950 dark:text-white tracking-tighter leading-[0.85] transition-colors">
              Artisan <br /> <span className="text-blue-600 italic font-serif font-normal">Precision</span>.
            </motion.h2>
          </div>
          <motion.p className="text-slate-500 dark:text-slate-400 font-light text-2xl md:text-3xl max-w-xl leading-relaxed transition-colors pb-4">
            We don't just build websites. We engineer high-performance digital artifacts that define categories.
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {categories.map((cat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="group p-12 md:p-16 rounded-[22px] border border-slate-100 dark:border-white/5 bg-slate-50/50 dark:bg-slate-900/50 hover:bg-white dark:hover:bg-slate-900 hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.06)] hover:-translate-y-2 transition-all duration-700"
            >
              <div className="w-20 h-20 rounded-2xl bg-white dark:bg-slate-800 text-slate-950 dark:text-blue-400 flex items-center justify-center mb-12 shadow-xl border border-slate-100 dark:border-white/5 group-hover:bg-blue-600 group-hover:text-white group-hover:scale-110 transition-all duration-500">
                {cat.icon}
              </div>
              <h3 className="text-3xl font-medium text-slate-950 dark:text-white mb-8 tracking-tighter">{cat.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 font-medium text-lg mb-12 leading-relaxed">{cat.desc}</p>
              
              <div className="space-y-5">
                {cat.skills.map((skill, j) => (
                  <div key={j} className="flex items-center justify-between group/skill">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] group-hover/skill:text-blue-600 transition-colors">{skill}</span>
                    <ChevronRight size={14} className="text-slate-200 group-hover/skill:text-blue-600 group-hover/skill:translate-x-1 transition-all" />
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Expertise;
