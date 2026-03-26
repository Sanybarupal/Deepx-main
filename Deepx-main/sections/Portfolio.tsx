
import React from 'react';
import { motion as m } from 'framer-motion';
import PremiumButton from '../components/PremiumButton.tsx';
import { Sparkles, ArrowUpRight } from 'lucide-react';

const motion = m as any;

const Portfolio: React.FC = () => {
  const projects = [
    {
      title: "Urmi Swap",
      category: "DeFi Exchange",
      img: "https://images.unsplash.com/photo-1612831660010-8dcf1d8da3cf?q=80&w=1600&auto=format&fit=crop",
      url: "https://swap-zeta.vercel.app/"
    },
    {
      title: "Urmi NFT",
      category: "NFT Platform",
      img: "https://images.unsplash.com/photo-1615880448605-0b1c6d0ba0dc?q=80&w=1600&auto=format&fit=crop",
      url: "https://nft.vercel.app/"
    },
    {
      title: "Urmi Wallet",
      category: "Wallet Interface",
      img: "https://images.unsplash.com/photo-1588776814546-1d5126510f46?q=80&w=1600&auto=format&fit=crop",
      url: "https://wallet.vercel.app/"
    },
    {
      title: "Urmi Exchange",
      category: "Crypto Trading",
      img: "https://images.unsplash.com/photo-1624282176612-a0f0f9b4a056?q=80&w=1600&auto=format&fit=crop",
      url: "https://exchange.vercel.app/"
    },
  ];

  return (
    <motion.section id="portfolio" className="py-32 md:py-64 px-6 bg-white dark:bg-slate-950 transition-colors duration-700">
      <motion.div className="max-w-7xl mx-auto">
        <motion.div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-24 md:mb-40 gap-10">
          <motion.div className="max-w-2xl">
             <motion.div 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />
              <motion.span className="text-blue-600 dark:text-blue-500 font-black uppercase tracking-[0.5em] text-[9px]">The Visual Archive</motion.span>
            </motion.div>
            <motion.h2 className="text-[3.5rem] md:text-[6.5rem] font-medium text-slate-950 dark:text-white leading-[0.85] tracking-tighter transition-colors">
              Impact <span className="text-blue-600 dark:text-blue-500 italic font-serif font-normal">Defined</span>.
            </motion.h2>
          </motion.div>
          <div className="w-full md:w-auto">
            <PremiumButton 
              text="View Full Portfolio" 
              variant="outline"
              className="dark:!bg-white dark:!text-slate-950 group"
              icon={ArrowUpRight}
            />
          </div>
        </motion.div>

        <motion.div className="grid md:grid-cols-2 gap-12 md:gap-24">
          {projects.map((project, i) => (
            <a
              key={i}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <motion.div
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="cursor-pointer"
              >
              <div className="relative rounded-[22px] overflow-hidden aspect-[16/11] mb-10 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-white/5 shadow-2xl transition-all duration-1000 group-hover:shadow-[0_40px_80px_-20px_rgba(37,99,235,0.15)]">
                <motion.img 
                  src={project.img} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-all duration-[2000ms] group-hover:scale-110 grayscale group-hover:grayscale-0 dark:opacity-60 group-hover:opacity-100"
                  loading="lazy"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                
                <div className="absolute bottom-8 right-8 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-slate-900 shadow-2xl">
                     <ArrowUpRight size={20} className="text-blue-600" />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <span className="text-slate-400 font-black uppercase text-[9px] tracking-[0.4em] block mb-3">
                    {project.category}
                  </span>
                  <h3 className="text-3xl md:text-5xl font-medium text-slate-950 dark:text-white tracking-tighter group-hover:text-blue-600 transition-colors">
                    {project.title}
                  </h3>
                </div>
                <div className="hidden md:block w-12 h-[1px] bg-slate-100 group-hover:w-20 group-hover:bg-blue-600 transition-all duration-700" />
              </div>
            </motion.div>
            </a>
          ))}
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-32 pt-20 border-t border-slate-100 dark:border-white/5 flex flex-col md:flex-row items-center justify-between gap-10"
        >
          <p className="text-slate-400 font-medium text-lg max-w-md text-center md:text-left">
            Every project is a deep collaboration aimed at pushing the boundaries of what's possible on the web.
          </p>
          <div className="flex items-center gap-8">
            <div className="text-center">
              <div className="text-4xl font-medium text-slate-950 dark:text-white">120+</div>
              <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">Live Units</div>
            </div>
            <div className="w-px h-10 bg-slate-100" />
            <div className="text-center">
              <div className="text-4xl font-medium text-slate-950 dark:text-white">15+</div>
              <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">Countries</div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </motion.section>
  );
};

export default Portfolio;
