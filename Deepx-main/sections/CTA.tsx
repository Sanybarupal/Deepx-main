
import React from 'react';
import { motion as m } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import PremiumButton from '../components/PremiumButton.tsx';

// Cast motion to any to bypass strict type checking on motion props
const motion = m as any;

const CTA: React.FC = () => {
  return (
    <motion.section className="py-24 px-6 bg-white dark:bg-slate-950 transition-colors duration-700">
      <motion.div className="max-w-7xl mx-auto">
        {/* Updated: Main banner radius set to strictly 22px */}
        <motion.div className="relative w-full bg-gradient-to-r from-[#2c40ff] via-[#3a52ff] to-[#7e8cff] rounded-[22px] overflow-hidden min-h-[380px] flex items-center shadow-2xl shadow-blue-500/15 border border-white/20 transition-all duration-700">
          
          <motion.div className="absolute right-0 top-0 h-full flex items-center pointer-events-none select-none overflow-hidden">
             <motion.span className="text-white font-medium text-[35rem] leading-none opacity-[0.08] translate-x-24 translate-y-5">X</motion.span>
          </motion.div>
          
          <motion.div className="relative z-10 w-full flex flex-col lg:grid lg:grid-cols-2 items-center gap-12 px-10 md:px-20 py-12">
            <motion.div className="text-center lg:text-left">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-[2.2rem] md:text-[3.5rem] font-medium text-white mb-6 tracking-tight leading-[1] transition-all"
              >
                Ready to Redefine <motion.br /> Your Brand?
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-white/90 text-lg font-medium mb-10 max-w-lg mx-auto lg:mx-0 leading-relaxed transition-all"
              >
                Our award-winning designers are ready to elevate your digital presence. Let's create something extraordinary together.
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-8"
              >
                <PremiumButton 
                  text="Start Your Project" 
                  variant="secondary"
                  className="!bg-[#0b0e2b] !pr-10"
                />
                <motion.a 
                  href="#portfolio"
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-2 text-white font-medium text-base group"
                >
                  View successes <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </motion.a>
              </motion.div>
            </motion.div>

            <motion.div className="hidden lg:flex justify-end items-end relative h-full min-h-[350px] -mb-12">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative w-[380px]"
              >
                <motion.img 
                  src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=800" 
                  alt="Lead Designer" 
                  className="w-full h-auto object-cover rounded-t-full"
                  style={{ 
                    maskImage: 'linear-gradient(to top, transparent 0%, black 20%)',
                    WebkitMaskImage: 'linear-gradient(to top, transparent 0%, black 20%)'
                  } as any}
                />
                
                <motion.div
                  animate={{ y: [0, -12, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-1/4 -left-6 glass bg-white/10 text-white p-5 rounded-[22px] border border-white/20 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.2)]"
                >
                  <motion.div className="text-2xl font-medium mb-0.5 tracking-tight">Premium</motion.div>
                  <motion.div className="text-[9px] font-medium uppercase tracking-[0.2em] opacity-70">Experience Only</motion.div>
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.section>
  );
};

export default CTA;
