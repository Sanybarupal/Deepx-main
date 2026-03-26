
import React from 'react';
import { motion as m } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import PremiumButton from '../components/PremiumButton.tsx';

// Cast motion to any to bypass strict type checking on motion props
const motion = m as any;

const Process: React.FC = () => {
  const steps = [
    {
      num: "01.",
      title: "Strategy & Discovery",
      desc: "We deep-dive into your brand DNA to uncover hidden opportunities and define a winning product strategy."
    },
    {
      num: "02.",
      title: "High-Fidelity Design",
      desc: "Crafting pixel-perfect interfaces that balance high-end aesthetics with world-class usability standards."
    },
    {
      num: "03.",
      title: "Iterative Refinement",
      desc: "Continuous feedback loops ensure every detail aligns perfectly with your vision and specific business goals."
    },
    {
      num: "04.",
      title: "Growth & Launch",
      desc: "Seamless handoff and post-launch optimization to ensure your product scales and dominates the market."
    }
  ];

  const avatars = [
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop",
  ];

  return (
    <motion.section id="process" className="py-24 px-6 bg-white dark:bg-slate-950 overflow-hidden transition-colors duration-700">
      <motion.div className="max-w-7xl mx-auto">
        {/* Responsive Container */}
        <motion.div className="bg-transparent md:bg-slate-50/40 md:dark:bg-slate-900/20 border-0 md:border md:border-slate-100 md:dark:border-slate-800 rounded-[22px] p-0 md:p-20 relative transition-colors">
          
          {/* Section Header */}
          <motion.div className="mb-16 md:mb-24">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-6"
            >
              <motion.div className="w-2.5 h-2.5 rounded-full bg-blue-600 dark:bg-blue-500 animate-pulse shadow-lg shadow-blue-500/50" />
              <motion.span className="text-blue-600 dark:text-blue-500 font-medium uppercase tracking-[0.3em] text-[10px]">4 Simple Steps</motion.span>
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-7xl font-medium text-slate-900 dark:text-white tracking-tight leading-[0.9] max-w-3xl transition-colors"
            >
              Effortless Process, <motion.br />
              Continuous Success
            </motion.h2>
            
            <motion.div className="w-full h-px bg-slate-200 dark:bg-slate-800 mt-12 max-w-xl opacity-60" />
          </motion.div>

          {/* Steps Grid */}
          <motion.div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 md:mb-24">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="group p-10 rounded-[22px] bg-white dark:bg-slate-900 border border-slate-100/80 dark:border-slate-800 hover:border-blue-200 dark:hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-500/5 transition-all duration-500 flex flex-col min-h-[380px]"
              >
                <motion.div className="text-2xl font-medium text-slate-200 dark:text-slate-800 mb-6 group-hover:text-blue-600 dark:group-hover:text-blue-500 group-hover:-translate-y-1 transition-all duration-300">
                  {step.num}
                </motion.div>
                <motion.h3 className="text-2xl font-medium text-slate-900 dark:text-white mb-6 tracking-tight group-hover:text-blue-600 dark:group-hover:text-blue-500 transition-colors">
                  {step.title}
                </motion.h3>
                <motion.p className="text-slate-400 dark:text-slate-500 font-medium leading-relaxed mt-auto text-sm lg:text-base transition-colors">
                  {step.desc}
                </motion.p>
              </motion.div>
            ))}
          </motion.div>

          {/* Bottom Trust Bar */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-100 dark:border-slate-800 p-4 md:p-5 pl-8 md:pl-10 rounded-[22px] flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl shadow-slate-200/20 dark:shadow-black/20 transition-all"
          >
            <motion.div className="flex items-center gap-6">
              <motion.div className="flex -space-x-3">
                {avatars.map((url, i) => (
                  <motion.div 
                    key={i} 
                    whileHover={{ y: -5, zIndex: 10 }}
                    className="w-11 h-11 rounded-full border-2 border-white dark:border-slate-800 overflow-hidden shadow-md"
                  >
                    <motion.img src={url} alt="Expert Team" className="w-full h-full object-cover" />
                  </motion.div>
                ))}
              </motion.div>
              <motion.div className="h-8 w-px bg-slate-100 dark:bg-slate-800 hidden md:block" />
              <motion.p className="text-slate-500 dark:text-slate-400 font-medium text-sm md:text-base transition-colors">
                Align with Businesses that <motion.span className="text-slate-900 dark:text-white font-medium">Choose Quality</motion.span>
              </motion.p>
            </motion.div>

            <PremiumButton 
              text="Start Now"
              variant="secondary"
              icon={ArrowRight}
              className="!py-2 !px-8 dark:!bg-slate-100 dark:!text-slate-950"
            />
          </motion.div>

          <motion.div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-100/30 dark:bg-blue-900/10 blur-[120px] rounded-full -z-10" />
        </motion.div>
      </motion.div>
    </motion.section>
  );
};

export default Process;
