
import React, { useState, useEffect } from 'react';
import { motion as m, AnimatePresence, LayoutGroup } from 'framer-motion';
import { Menu, X, Moon, Sun, ArrowRight, MousePointer2, Circle } from 'lucide-react';
import PremiumButton from './PremiumButton.tsx';

const motion = m as any;

interface NavbarProps {
  onNavigate: (page: string, shouldScroll?: boolean) => void;
  isDark?: boolean;
  toggleTheme?: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, isDark, toggleTheme }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'Expertise', href: '#expertise' },
    { name: 'Work', href: '#portfolio' },
    { name: 'Process', href: '#process' },
    { name: 'Team', href: '#team' },
    { name: 'Pricing', href: '#pricing' },
  ];

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate('home', false);
    
    setTimeout(() => {
      const id = href.substring(1);
      const el = document.getElementById(id);
      if (el) {
        const offset = 100;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = el.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }, 400);
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-[120] pointer-events-none flex justify-center pt-6 px-6">
      <motion.nav 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className={`pointer-events-auto relative flex items-center justify-between w-full max-w-7xl h-[84px] px-3 rounded-full transition-all duration-700 ${
          scrolled 
          ? 'bg-white/90 dark:bg-slate-950/90 backdrop-blur-3xl border border-slate-200 dark:border-white/5 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.08)]' 
          : 'bg-white/10 dark:bg-transparent border border-transparent'
        }`}
      >
        {/* Brand with Status Pulse */}
        <motion.div 
          onClick={() => onNavigate('home')}
          className="flex items-center gap-4 cursor-pointer pl-2 group"
        >
          <div className="w-[64px] h-[64px] rounded-full bg-slate-950 flex items-center justify-center shadow-2xl relative overflow-hidden transition-all duration-500 group-hover:scale-105">
             <div className="absolute inset-0 bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
             <span className="text-white text-xl font-black relative z-10 tracking-tighter">DX</span>
          </div>
          <div className="hidden sm:flex flex-col">
            <div className="flex items-center gap-2">
              <span className="text-slate-950 dark:text-white text-xl font-bold tracking-tighter leading-none">DeepX</span>
              <div className="flex items-center gap-1.5 bg-green-500/10 px-2 py-0.5 rounded-full border border-green-500/20">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
                <span className="text-[7px] font-black text-green-600 uppercase tracking-widest">Online</span>
              </div>
            </div>
            <span className="text-blue-600 text-[8px] font-black uppercase tracking-[0.4em] mt-1.5">Design Studio</span>
          </div>
        </motion.div>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1 bg-slate-100/50 dark:bg-white/5 rounded-full p-1 border border-slate-200/50 dark:border-white/5">
          <LayoutGroup id="nav-pill-group">
            {navLinks.map((link) => (
              <motion.a
                key={link.name}
                href={link.href}
                onMouseEnter={() => setHoveredLink(link.name)}
                onMouseLeave={() => setHoveredLink(null)}
                onClick={(e) => handleNavClick(e, link.href)}
                className="relative px-7 py-3.5 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 transition-colors"
              >
                <span className={`relative z-20 transition-colors duration-300 ${hoveredLink === link.name ? 'text-white' : ''}`}>
                  {link.name}
                </span>
                {hoveredLink === link.name && (
                  <motion.div
                    layoutId="magnetic-hover-pill"
                    transition={{ type: 'spring', bounce: 0.3, duration: 0.6 }}
                    className="absolute inset-0 bg-slate-950 dark:bg-blue-600 rounded-full z-10 shadow-xl"
                  />
                )}
              </motion.a>
            ))}
          </LayoutGroup>
        </div>

        {/* Action Suite */}
        <div className="flex items-center gap-3 pr-2">
          <button 
            onClick={toggleTheme}
            className="hidden sm:flex w-[64px] h-[64px] items-center justify-center rounded-full bg-slate-100/80 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-950 dark:text-yellow-400 hover:bg-slate-200 dark:hover:bg-white/10 transition-all"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <motion.a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="h-[64px] px-9 rounded-full bg-slate-950 text-white flex items-center justify-center cursor-pointer transition-all shadow-xl hidden sm:flex group overflow-hidden relative"
          >
            <div className="absolute inset-0 bg-blue-600 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            <span className="text-[10px] font-black uppercase tracking-widest mr-3 relative z-10">Start Your Brief</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform relative z-10" />
          </motion.a>

          <motion.button 
            whileTap={{ scale: 0.9 }}
            className="lg:hidden w-[64px] h-[64px] flex items-center justify-center rounded-full bg-slate-950 text-white shadow-xl"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[130] bg-white dark:bg-slate-950 flex flex-col p-10 pointer-events-auto"
          >
            <div className="flex justify-between items-center mb-16">
               <div className="flex items-center gap-4">
                 <div className="w-12 h-12 rounded-2xl bg-slate-950 flex items-center justify-center text-white text-lg font-black tracking-tighter">DX</div>
                 <span className="text-2xl font-bold tracking-tighter dark:text-white">DeepX</span>
               </div>
               <button onClick={() => setMobileMenuOpen(false)} className="w-14 h-14 bg-slate-100 dark:bg-slate-900 rounded-full flex items-center justify-center">
                 <X size={24} className="dark:text-white" />
               </button>
            </div>
            
            <div className="flex flex-col gap-6">
              {navLinks.map((link, i) => (
                <motion.a 
                  key={i} 
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                  href={link.href} 
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-6xl font-medium tracking-tighter text-slate-950 dark:text-white hover:text-blue-600 transition-colors"
                >
                  {link.name}<span className="text-blue-600">.</span>
                </motion.a>
              ))}
            </div>

            <div className="mt-auto pb-10">
               <div className="flex items-center gap-6 mb-10">
                 <a href="#" className="text-slate-400 hover:text-blue-600 font-bold uppercase tracking-widest text-[10px]">Instagram</a>
                 <a href="#" className="text-slate-400 hover:text-blue-600 font-bold uppercase tracking-widest text-[10px]">Behance</a>
                 <a href="#" className="text-slate-400 hover:text-blue-600 font-bold uppercase tracking-widest text-[10px]">LinkedIn</a>
               </div>
               <PremiumButton text="Start Project" variant="primary" className="w-full justify-center" onClick={() => setMobileMenuOpen(false)} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Navbar;
