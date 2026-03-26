
import React from 'react';
import { motion as m } from 'framer-motion';
import PremiumButton from '../components/PremiumButton.tsx';
import { Sparkles } from 'lucide-react';

// Cast motion to any to bypass strict type checking on motion props
const motion = m as any;

const About: React.FC = () => {
  return (
    <motion.section id="about" className="py-24 md:py-48 px-6 md:px-16 bg-white dark:bg-slate-950 overflow-hidden transition-colors duration-700">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-32 items-center">
          
          {/* Left Side: Image with Floating Stats */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            {/* Strictly enforced rounded-[22px] for the image container */}
            <div className="relative aspect-[4/5] md:aspect-[1.1/1] rounded-[22px] overflow-hidden shadow-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-white/10 transition-all duration-700">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop" 
                alt="DeepX Creative Workspace" 
                className="w-full h-full object-cover grayscale-[0.1] hover:grayscale-0 transition-all duration-1000 dark:opacity-80"
                loading="eager"
              />
              
              {/* Floating Satisfaction Card with rounded-[22px] */}
              <motion.div 
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-10 -right-4 md:-right-8 glass p-8 md:p-10 rounded-[22px] shadow-[0_40px_80px_rgba(0,0,0,0.1)] border-white/60 dark:border-white/10 min-w-[220px] z-20 transition-all duration-700"
              >
                <div className="text-5xl font-semibold text-blue-600 dark:text-blue-500 mb-2 tracking-tighter">98%</div>
                <div className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] leading-tight">
                  Global Retention <br /> Strategy
                </div>
              </motion.div>
            </div>
            
            {/* Background Blur Decor */}
            <div className="absolute -top-10 -left-10 w-72 h-72 bg-blue-100/50 dark:bg-blue-900/10 rounded-full blur-[100px] -z-10 transition-colors duration-700" />
          </motion.div>

          {/* Right Side: Editorial Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <Sparkles size={16} className="text-blue-600 animate-pulse" />
              <span className="text-blue-600 dark:text-blue-500 font-bold uppercase tracking-[0.4em] text-[12px] transition-colors">
                Who We Are
              </span>
            </div>
            
            <h2 className="text-4xl md:text-[4rem] font-semibold text-slate-900 dark:text-white mb-10 leading-[1] tracking-tight transition-colors">
              A Collective of <br /> <span className="text-blue-600 italic font-serif font-normal text-blue-600">Digital Visionaries</span>.
            </h2>
            
            <p className="text-slate-500 dark:text-slate-400 text-lg md:text-xl mb-12 leading-relaxed font-medium tracking-tight transition-colors">
              Founded by industry veterans, DeepX Design was born from the desire to bridge the gap between complex technology and human-centric experience. We don't just build websites; we craft immersive digital ecosystems that command attention.
            </p>
            
            {/* Features Row */}
            <div className="grid sm:grid-cols-2 gap-10 mb-16">
              <div className="flex items-start gap-5">
                <div className="w-2.5 h-2.5 bg-blue-600 dark:bg-blue-500 rounded-full mt-2.5 shrink-0 shadow-[0_0_15px_rgba(37,99,235,0.6)] transition-all" />
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-lg tracking-tight mb-2 transition-colors">Obsidian Core</h4>
                  <p className="text-sm text-slate-400 dark:text-slate-500 font-medium leading-relaxed transition-colors">
                    Proprietary tech stacks engineered for performance.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-5">
                <div className="w-2.5 h-2.5 bg-blue-600 dark:bg-blue-500 rounded-full mt-2.5 shrink-0 shadow-[0_0_15px_rgba(37,99,235,0.6)] transition-all" />
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-lg tracking-tight mb-2 transition-colors">Elite Scalability</h4>
                  <p className="text-sm text-slate-400 dark:text-slate-500 font-medium leading-relaxed transition-colors">
                    Data-driven designs that grow with your ambitions.
                  </p>
                </div>
              </div>
            </div>

            {/* Action Button */}
            <PremiumButton 
              text="Our Studio Story" 
              variant="secondary"
              className="!bg-slate-950 dark:!bg-white dark:!text-slate-950 hover:!bg-blue-600 dark:hover:!bg-blue-600 dark:hover:!text-white"
            />
          </motion.div>

        </div>
      </div>
    </motion.section>
  );
};

export default About;
