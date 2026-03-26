
import React, { useState, useEffect } from 'react';
import { motion as m, AnimatePresence, useScroll, useSpring } from 'framer-motion';

import Navbar from './components/Navbar.tsx';
import CustomCursor from './components/CustomCursor.tsx';
import Preloader from './sections/Preloader.tsx';
import Hero from './sections/Hero.tsx';
import Clients from './sections/Clients.tsx';
import About from './sections/About.tsx';
import Expertise from './sections/Expertise.tsx';
import Process from './sections/Process.tsx';
import Portfolio from './sections/Portfolio.tsx';
import WhyUs from './sections/WhyUs.tsx';
import TechStack from './sections/TechStack.tsx';
import Team from './sections/Team.tsx';
import Testimonials from './sections/Testimonials.tsx';
import Pricing from './sections/Pricing.tsx';
import FAQ from './sections/FAQ.tsx';
import CTA from './sections/CTA.tsx';
import Contact from './sections/Contact.tsx';
import Footer from './sections/Footer.tsx';
import StaticPage from './pages/StaticPage.tsx';

const motion = m as any;

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState('home');
  const [isDark, setIsDark] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setIsDark(true);
    }
    
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  const navigateTo = (page: string, shouldScrollToTop: boolean = true) => {
    setCurrentPage(page);
    if (shouldScrollToTop) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className={`min-h-screen ${isDark ? 'dark bg-slate-950 text-slate-100' : 'bg-white text-slate-900'} transition-colors duration-700 selection:bg-blue-600 selection:text-white`}>
      <CustomCursor />
      <AnimatePresence mode="wait">
        {loading ? (
          <Preloader key="preloader" isDark={isDark} />
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="relative"
          >
            <motion.div
              className="fixed top-0 left-0 right-0 h-[3px] bg-blue-600 z-[999] origin-left shadow-[0_0_15px_rgba(37,99,235,0.5)]"
              style={{ scaleX } as any}
            />

            <Navbar onNavigate={navigateTo} isDark={isDark} toggleTheme={toggleTheme} />
            
            <main>
              {currentPage === 'home' ? (
                <div className="overflow-hidden">
                  <Hero />
                  <Clients />
                  <About />
                  <Expertise />
                  <Process />
                  <Portfolio />
                  <WhyUs />
                  <TechStack />
                  <Team />
                  <Testimonials />
                  <Pricing />
                  <FAQ />
                  <CTA />
                  <Contact />
                </div>
              ) : (
                <StaticPage pageId={currentPage} isDark={isDark} onBack={() => navigateTo('home')} />
              )}
            </main>

            <Footer onNavigate={navigateTo} isDark={isDark} toggleTheme={toggleTheme} />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-[-20%] right-[-10%] w-[100%] h-[100%] bg-blue-50/40 dark:bg-blue-900/10 rounded-full blur-[200px] transition-colors" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[100%] h-[100%] bg-indigo-50/30 dark:bg-indigo-900/10 rounded-full blur-[200px] transition-colors" />
      </div>
    </div>
  );
};

export default App;
