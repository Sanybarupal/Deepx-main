
import React, { useState } from 'react';
import { motion as m, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Sparkles, CheckCircle, RefreshCcw } from 'lucide-react';
import PremiumButton from '../components/PremiumButton.tsx';
import { GoogleGenAI } from "@google/genai";

const motion = m as any;

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [aiResponse, setAiResponse] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [{ parts: [{ text: `You are DeepX Design Studio's lead strategist. A high-value prospect named ${formData.name} (${formData.email}) wrote: "${formData.message}". Write a concise, professional, and slightly futuristic reply (max 3 sentences) acknowledging their vision and promising a call from our CEO within 2 hours.` }] }],
      });

      setAiResponse(response.text || "Vision received. Our lead strategist is auditing your inquiry and will reach out shortly.");
      setIsSuccess(true);
    } catch (error) {
      setAiResponse("Vision received. Our team will review your project and connect with you within 2 hours.");
      setIsSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({ name: '', email: '', message: '' });
    setIsSuccess(false);
    setAiResponse('');
  };

  return (
    <motion.section id="contact" className="py-32 md:py-48 px-6 bg-white dark:bg-slate-950 overflow-hidden relative border-t border-slate-100 dark:border-white/5 transition-colors duration-700">
      <div className="max-w-7xl mx-auto">
        <motion.div className="grid lg:grid-cols-2 gap-20 lg:gap-32 items-center">
          
          <motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="flex items-center gap-3 mb-8"
            >
              <Sparkles size={16} className="text-blue-600" />
              <motion.span className="text-blue-600 font-bold uppercase tracking-[0.4em] text-[10px]">Open for Partnerships</motion.span>
            </motion.div>
            <motion.h2 className="text-[3.5rem] md:text-[5rem] font-medium text-slate-900 dark:text-white tracking-tighter leading-[0.9] mb-12">
              Ready to scale <br /> your <span className="text-blue-600 italic font-serif font-normal">Ambition</span>?
            </motion.h2>

            <div className="space-y-12">
              {[
                { icon: <Mail size={24} />, title: "Strategy Inquiry", value: "hello@deepx.design" },
                { icon: <MapPin size={24} />, title: "Global Hub", value: "Studio DX, San Francisco" }
              ].map((item, i) => (
                <motion.div key={i} className="flex items-center gap-8 group">
                  <div className="w-16 h-16 rounded-2xl bg-slate-50 dark:bg-slate-900 text-slate-400 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center shadow-xl transition-all duration-500 border border-slate-100 dark:border-white/5">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-400 uppercase tracking-widest text-[9px] mb-1">{item.title}</h4>
                    <p className="text-2xl font-medium text-slate-900 dark:text-white tracking-tight">{item.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <div className="relative min-h-[500px]">
            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="p-10 md:p-16 rounded-[22px] border border-slate-100 dark:border-white/5 shadow-2xl bg-slate-50/50 dark:bg-slate-900/50 backdrop-blur-3xl"
                >
                  <form className="space-y-8" onSubmit={handleSubmit}>
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-4">Full Name</label>
                        <input 
                          type="text" 
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          className="w-full bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 px-8 py-5 rounded-2xl text-slate-900 dark:text-white font-medium focus:ring-2 focus:ring-blue-600 transition-all" 
                          placeholder="Jane Doe" 
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-4">Executive Email</label>
                        <input 
                          type="email" 
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="w-full bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 px-8 py-5 rounded-2xl text-slate-900 dark:text-white font-medium focus:ring-2 focus:ring-blue-600 transition-all" 
                          placeholder="jane@company.com" 
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-4">Project Brief</label>
                        <textarea 
                          rows={4} 
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          required
                          className="w-full bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 px-8 py-6 rounded-2xl text-slate-900 dark:text-white font-medium focus:ring-2 focus:ring-blue-600 transition-all resize-none" 
                          placeholder="What extraordinary thing are we building?"
                        ></textarea>
                      </div>
                    </div>
                    
                    <PremiumButton 
                      text="Secure Inquiry" 
                      variant="primary" 
                      icon={Send}
                      type="submit"
                      isLoading={isSubmitting}
                      className="w-full shadow-2xl" 
                    />
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full p-10 md:p-16 rounded-[22px] border-2 border-blue-600/30 shadow-2xl bg-white dark:bg-slate-900 flex flex-col items-center justify-center text-center"
                >
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center text-white mb-10 shadow-2xl"
                  >
                    <CheckCircle size={48} />
                  </motion.div>
                  
                  <h3 className="text-3xl font-medium text-slate-900 dark:text-white mb-6 tracking-tight">Strategy Logged.</h3>
                  <div className="w-full p-8 bg-slate-50 dark:bg-white/5 rounded-2xl border border-slate-100 dark:border-white/10 mb-10">
                    <p className="text-slate-600 dark:text-slate-300 font-medium italic leading-relaxed text-lg">
                      "{aiResponse}"
                    </p>
                  </div>
                  
                  <button 
                    onClick={resetForm}
                    className="flex items-center gap-2 text-blue-600 font-bold uppercase tracking-widest text-[10px] hover:opacity-70 transition-opacity"
                  >
                    <RefreshCcw size={14} /> Refine Vision
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Contact;
