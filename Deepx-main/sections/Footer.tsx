import React from 'react';
import { motion as m } from 'framer-motion';
import { Facebook, Instagram, Linkedin, Youtube, Send, Moon, Sun } from 'lucide-react';
import PremiumButton from '../components/PremiumButton.tsx';

// Cast motion to any to bypass strict type checking on motion props
const motion = m as any;

interface FooterProps {
  onNavigate: (page: string, shouldScroll?: boolean) => void;
  isDark?: boolean;
  toggleTheme?: () => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate, isDark, toggleTheme }) => {
  const footerLinks = {
    usefulLinks: [
      { name: 'About Us', id: 'about', isSection: true },
      { name: 'Contact Us', id: 'contact', isSection: true },
      { name: 'FAQs', id: 'faqs' },
      { name: 'Terms of Service', id: 'terms-of-service' },
      { name: 'Privacy Policy', id: 'privacy-policy' },
    ],
    careers: [
      { name: 'Blog', id: 'blog' },
      { name: 'Press', id: 'press' },
      { name: 'Partnerships', id: 'partnerships' },
      { name: 'Support', id: 'support' },
      { name: 'Help Center', id: 'help-center' },
    ],
    resources: [
      { name: 'Events', id: 'events' },
      { name: 'Community', id: 'community' },
      { name: 'Social Media', id: 'social-media' },
      { name: 'Newsletter', id: 'newsletter' },
      { name: 'Subscribe', id: 'subscribe' },
    ]
  };

  const handleLinkClick = (e: React.MouseEvent, id: string, isSection?: boolean) => {
    e.preventDefault();
    if (isSection) {
      onNavigate('home', false);
      // Consistent settle delay with Navbar (400ms)
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          const offset = 100;
          const bodyRect = document.body.getBoundingClientRect().top;
          const elementRect = el.getBoundingClientRect().top;
          const elementPosition = elementRect - bodyRect;
          const offsetPosition = elementPosition - offset;
          window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        }
      }, 400);
    } else {
      onNavigate(id);
    }
  };

  return (
    <motion.footer className="pt-24 pb-12 px-6 bg-white dark:bg-slate-950 overflow-hidden border-t border-slate-50 dark:border-slate-900 transition-colors duration-700">
      <motion.div className="max-w-7xl mx-auto">
        <motion.div className="grid md:grid-cols-12 gap-16 mb-24">
          <motion.div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
            <motion.div>
              <motion.h4 className="text-slate-900 dark:text-white font-black text-xl mb-10 tracking-tight">Useful Links</motion.h4>
              <motion.ul className="space-y-4">
                {footerLinks.usefulLinks.map(link => (
                  <motion.li key={link.id}>
                    <motion.a 
                      href="#" 
                      onClick={(e) => handleLinkClick(e, link.id, link.isSection)}
                      className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors text-base"
                    >
                      {link.name}
                    </motion.a>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
            <motion.div>
              <motion.h4 className="text-slate-900 dark:text-white font-black text-xl mb-10 tracking-tight">Careers</motion.h4>
              <motion.ul className="space-y-4">
                {footerLinks.careers.map(link => (
                  <motion.li key={link.id}>
                    <motion.a 
                      href="#" 
                      onClick={(e) => handleLinkClick(e, link.id)}
                      className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors text-base"
                    >
                      {link.name}
                    </motion.a>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
            <motion.div>
              <motion.h4 className="text-slate-900 dark:text-white font-black text-xl mb-10 tracking-tight">Resources</motion.h4>
              <motion.ul className="space-y-4">
                {footerLinks.resources.map(link => (
                  <motion.li key={link.id}>
                    <motion.a 
                      href="#" 
                      onClick={(e) => handleLinkClick(e, link.id)}
                      className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors text-base"
                    >
                      {link.name}
                    </motion.a>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          </motion.div>

          <motion.div className="md:col-span-4 bg-slate-50/50 dark:bg-slate-900/50 p-10 rounded-[22px] md:rounded-[3rem] border border-slate-100 dark:border-slate-800 transition-colors">
            <motion.h4 className="text-slate-900 dark:text-white font-black text-2xl mb-4 tracking-tight">Stay Updated</motion.h4>
            <motion.p className="text-slate-500 dark:text-slate-400 font-medium mb-8">Join our elite community for weekly design insights.</motion.p>
            
            <motion.div className="flex flex-col gap-4 w-full">
              <motion.input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full py-4 px-6 focus:ring-2 focus:ring-blue-500/20 text-slate-700 dark:text-slate-200 font-medium placeholder:text-slate-400 outline-none"
              />
              <PremiumButton 
                text="Subscribe Now"
                variant="primary"
                icon={Send}
                className="w-full justify-center !py-3"
              />
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div className="border-t border-slate-100 dark:border-slate-900 pt-16 pb-6">
          <motion.div className="flex flex-col lg:flex-row items-center justify-between gap-10">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="text-[2.5rem] font-black text-slate-900 dark:text-white tracking-tighter cursor-pointer flex items-center gap-2"
              onClick={() => onNavigate('home')}
            >
              <motion.div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white text-xl font-black">DX</motion.div>
              DeepX<motion.span className="text-blue-600">.</motion.span>
            </motion.div>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleTheme}
              className="flex items-center gap-3 px-6 py-3 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm transition-all group"
            >
              {isDark ? (
                <Sun className="w-5 h-5 text-yellow-400 transition-transform group-hover:rotate-45" />
              ) : (
                <Moon className="w-5 h-5 text-blue-600 transition-transform group-hover:-rotate-12" />
              )}
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                {isDark ? 'Light Mode' : 'Dark Mode'}
              </span>
            </motion.button>
            
            <motion.div className="flex items-center gap-10">
              {[Facebook, Instagram, Linkedin, Youtube].map((Icon, i) => (
                <motion.a key={i} href="#" className="text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all transform hover:scale-110">
                  <Icon size={22} strokeWidth={2.5} />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
          
          <motion.div className="mt-20 flex flex-col md:flex-row items-center justify-between gap-8 text-slate-400 dark:text-slate-500 text-[13px] font-bold uppercase tracking-widest">
            <motion.div className="flex flex-wrap justify-center gap-10">
              <motion.a href="#" onClick={(e) => handleLinkClick(e, 'privacy-policy')} className="hover:text-blue-600 transition-colors">Privacy Policy</motion.a>
              <motion.a href="#" onClick={(e) => handleLinkClick(e, 'terms-of-service')} className="hover:text-blue-600 transition-colors">Terms of Service</motion.a>
              <motion.a href="#" onClick={(e) => handleLinkClick(e, 'cookie-policy')} className="hover:text-blue-600 transition-colors">Cookie Policy</motion.a>
            </motion.div>
            <motion.p>© {new Date().getFullYear()} DeepX Design Collective</motion.p>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.footer>
  );
};

export default Footer;