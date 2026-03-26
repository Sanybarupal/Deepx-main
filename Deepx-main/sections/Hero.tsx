
import React, { useState, useEffect } from 'react';
import { motion as m, AnimatePresence } from 'framer-motion';
import { ArrowRight, MoveDown, Sparkles } from 'lucide-react';
import PremiumButton from '../components/PremiumButton.tsx';

const motion = m as any;

const Hero: React.FC = () => {
  const [imgIndex, setImgIndex] = useState(0);
  
  const heroImages = [
    "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1600&auto=format&fit=crop"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setImgIndex((prev) => (prev + 1) % heroImages.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 100;
      window.scrollTo({
        top: el.offsetTop - offset,
        behavior: 'smooth'
      });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <motion.section className="relative min-h-screen flex flex-col justify-center pt-48 pb-32 px-6 md:px-16 overflow-hidden bg-white dark:bg-slate-950 transition-colors duration-1000">
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-[1.3fr_1fr] gap-16 lg:gap-8 items-center relative">
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-20"
        >
          <motion.div 
            variants={itemVariants}
            className="flex items-center gap-3 mb-10 bg-slate-100/50 dark:bg-white/5 w-fit px-6 py-2 rounded-full border border-slate-200 dark:border-white/10"
          >
            <Sparkles size={14} className="text-blue-600 animate-pulse" />
            <span className="text-slate-900 dark:text-blue-400 font-black text-[9px] uppercase tracking-[0.4em]">DeepX Creative 2025</span>
          </motion.div>

          <motion.h1 
            variants={itemVariants}
            className="text-[3rem] md:text-[4.5rem] font-medium text-slate-950 dark:text-white tracking-tighter leading-[1] mb-12 transition-colors"
          >
            We Design <br /> 
            Digital Experiences <br />
            That <span className="text-blue-600 italic font-serif font-normal">Convert</span>.
          </motion.h1>

          <motion.div variants={itemVariants} className="space-y-4 mb-16">
            <p className="text-blue-600 dark:text-blue-400 text-sm md:text-base font-black uppercase tracking-[0.3em] transition-colors">
              UI/UX Design • Website Development • Custom Web Solutions
            </p>
            <p className="text-slate-600 dark:text-slate-400 text-xl md:text-2xl max-w-xl leading-relaxed font-light tracking-tight transition-colors">
              We help brands grow with clean design and powerful technology.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-8">
            <PremiumButton 
              text=" Get Started" 
              variant="secondary"
              onClick={() => handleScrollTo('contact')}
              className="w-full sm:w-auto shadow-2xl shadow-blue-500/10"
            />
            <motion.button 
              onClick={() => handleScrollTo('portfolio')}
              className="group flex items-center gap-5 text-slate-400 hover:text-blue-600 font-bold uppercase tracking-[0.3em] text-[11px] transition-all"
            >
               View Our Work <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
            </motion.button>
          </motion.div>
        </motion.div>

        <motion.div 
          className="relative h-full flex items-center justify-center lg:justify-end"
          initial={{ opacity: 0, scale: 0.9, x: 50 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
        >
          {/* Height reduced by changing aspect-[4/5] to aspect-[4/3] and fixed border radius to 22px */}
          <div className="relative w-full max-w-[550px] aspect-[4/3] rounded-[22px] overflow-hidden shadow-[0_100px_200px_-50px_rgba(0,0,0,0.12)] bg-slate-100 dark:bg-slate-900 transition-all group border border-slate-100 dark:border-white/5">
            <AnimatePresence mode="wait">
              <motion.img 
                key={imgIndex}
                src={heroImages[imgIndex]}
                initial={{ opacity: 0, scale: 1.2 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 2.5, ease: [0.4, 0, 0.2, 1] }}
                className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-1000 dark:opacity-60"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-white/20 dark:from-black/40 via-transparent to-transparent pointer-events-none" />
          </div>

          <motion.div 
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-8 -left-4 md:-left-12 glass p-8 md:p-10 rounded-[22px] shadow-[0_50px_100px_rgba(0,0,0,0.08)] border-white/90 dark:border-white/5 z-30 transition-all"
          >
            <div className="flex items-center gap-4 mb-3">
              <div className="flex -space-x-2">
                {[1,2,3].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-white dark:border-slate-800 bg-slate-200 overflow-hidden shadow-sm">
                    <img src={`https://i.pravatar.cc/100?u=${i}`} alt="avatar" />
                  </div>
                ))}
              </div>
              <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Global Team</div>
            </div>
            <div className="text-4xl font-medium text-blue-600 mb-1 tracking-tighter transition-colors">A++</div>
            <div className="text-[9px] font-black text-slate-900 dark:text-slate-400 uppercase tracking-[0.3em] leading-tight transition-colors">
              Elite Design <br /> Collective
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div 
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.5, repeat: Infinity }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-slate-300 dark:text-slate-700 pointer-events-none"
      >
        <span className="text-[8px] font-black uppercase tracking-[0.6em] mb-4 vertical-text">Explore</span>
        <MoveDown size={18} />
      </motion.div>

      <div className="absolute top-[5%] left-[-10%] w-[40%] h-[40%] bg-blue-50/50 dark:bg-blue-900/5 rounded-full blur-[180px] -z-10 transition-colors" />
    </motion.section>
  );
};

export default Hero;
