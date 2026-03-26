
import React from 'react';
import { motion as m } from 'framer-motion';

const motion = m as any;

interface PreloaderProps {
  isDark: boolean;
}

const Preloader: React.FC<PreloaderProps> = ({ isDark }) => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ 
        y: "-100%",
        transition: { duration: 1.4, ease: [0.85, 0, 0.15, 1] }
      }}
      className={`fixed inset-0 z-[1000] flex items-center justify-center ${isDark ? 'bg-slate-950 text-white' : 'bg-white text-slate-900'}`}
    >
      <div className="relative flex flex-col items-center">
        <motion.div
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.3, 0.1, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute -inset-24 bg-blue-500/20 blur-[100px] rounded-full"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-7xl md:text-[12rem] font-black tracking-tighter"
        >
          DX<span className="text-blue-600">.</span>
        </motion.div>

        <div className="mt-8 overflow-hidden">
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex flex-col items-center"
          >
            <div className="w-48 h-[1px] bg-slate-100 dark:bg-slate-800 relative overflow-hidden">
              <motion.div
                initial={{ left: "-100%" }}
                animate={{ left: "100%" }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute h-full w-1/2 bg-blue-600"
              />
            </div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 0.8 }}
              className="mt-6 text-[9px] font-black uppercase tracking-[1em] text-slate-400"
            >
              Establishing Connection
            </motion.p>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default Preloader;
