
import React, { useState, useEffect } from 'react';
import { motion as m, AnimatePresence } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

// Cast motion to any to bypass strict type checking on motion props
const motion = m as any;

const Testimonials: React.FC = () => {
  const [index, setIndex] = useState(0);

  const reviews = [
    { 
      name: "John Smith", 
      role: "CEO, NexaCloud", 
      text: "DeepX transformed our vision into a stunning reality. Their attention to detail in the UI is unmatched and their workflow is incredibly efficient.",
      avatar: "https://i.pravatar.cc/150?u=john"
    },
    { 
      name: "Emily Davis", 
      role: "Product Mgr, StellarPay", 
      text: "Working with the DeepX team was seamless. They understood our brand immediately and delivered a product that exceeded our conversion goals.",
      avatar: "https://i.pravatar.cc/150?u=emily"
    },
    { 
      name: "David Chen", 
      role: "Founder, QuantumUI", 
      text: "The Web3 dashboard they built for us reduced user friction by 40%. Their expertise in blockchain UX is truly industry-leading.",
      avatar: "https://i.pravatar.cc/150?u=david"
    },
    { 
      name: "Sarah Jenkins", 
      role: "Director, ApexSaaS", 
      text: "Elite level design. They don't just make things look pretty; they build strategic tools that actually move the needle for our business.",
      avatar: "https://i.pravatar.cc/150?u=sarah"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [reviews.length]);

  return (
    <motion.section id="testimonials" className="py-40 px-6 bg-white dark:bg-slate-950 relative overflow-hidden transition-colors duration-700">
      <motion.div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-blue-50/50 dark:bg-blue-900/10 rounded-full blur-3xl -z-10 transition-colors" />
      <motion.div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-50/30 dark:bg-indigo-900/10 rounded-full blur-3xl -z-10 transition-colors" />

      <motion.div className="max-w-5xl mx-auto">
        <motion.div className="text-center mb-24">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-blue-600 dark:text-blue-400 font-medium uppercase tracking-[0.4em] text-xs block mb-6"
          >
            Success Stories
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-[2.5rem] md:text-[4rem] font-medium text-slate-900 dark:text-white tracking-tight leading-[1.1] transition-colors"
          >
            What our clients <motion.br /> are <span className="text-blue-600 italic font-serif font-normal">saying</span>.
          </motion.h2>
        </motion.div>

        <motion.div className="relative min-h-[450px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 1.1, x: -20 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="w-full"
            >
              {/* Updated: Main testimonial container radius set to strictly 22px */}
              <motion.div className="glass p-12 md:p-20 rounded-[22px] border border-white/80 dark:border-white/5 shadow-2xl bg-white/50 dark:bg-slate-900/80 transition-all">
                <Quote className="absolute -top-10 -right-10 w-64 h-64 text-blue-50/50 dark:text-white/5 -rotate-12 pointer-events-none transition-colors" />
                
                <motion.div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
                  <motion.div className="shrink-0">
                    <motion.div className="w-32 h-32 md:w-48 md:h-48 rounded-[22px] overflow-hidden border-4 border-white dark:border-slate-800 shadow-xl rotate-3">
                      <motion.img 
                        src={reviews[index].avatar} 
                        alt={reviews[index].name} 
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                  </motion.div>

                  <motion.div className="flex-1 text-center md:text-left">
                    <motion.div className="flex justify-center md:justify-start gap-1 mb-8 text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={20} fill="currentColor" />
                      ))}
                    </motion.div>
                    
                    <motion.blockquote className="text-2xl md:text-3xl font-medium text-slate-800 dark:text-slate-200 leading-relaxed mb-10 italic transition-colors">
                      "{reviews[index].text}"
                    </motion.blockquote>
                    
                    <motion.div>
                      <motion.h4 className="text-2xl font-medium text-slate-900 dark:text-white tracking-tight mb-1 transition-colors">
                        {reviews[index].name}
                      </motion.h4>
                      <motion.p className="text-blue-600 dark:text-blue-400 font-medium uppercase tracking-widest text-xs transition-colors">
                        {reviews[index].role}
                      </motion.p>
                    </motion.div>
                  </motion.div>
                </motion.div>
              </motion.div>
            </motion.div>
          </AnimatePresence>

          <motion.div className="absolute -bottom-12 left-1/2 -translate-x-1/2 flex gap-3">
            {reviews.map((_, i) => (
              <motion.button
                key={i}
                onClick={() => setIndex(i)}
                className={`transition-all duration-500 rounded-full h-2 ${
                  index === i ? 'w-10 bg-blue-600' : 'w-2 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700'
                }`}
                aria-label={`Go to review ${i + 1}`}
              />
            ))}
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.section>
  );
};

export default Testimonials;
