import { motion } from 'motion/react';
import { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';

const faqs = [
  {
    question: "Do you take on early-stage startups?",
    answer: "We partner with entities at any stage, provided there is a mutual alignment on aesthetic rigor and strategic vision. We look for ambition over maturity."
  },
  {
    question: "What is your typical engagement timeline?",
    answer: "A standard digital flagship project requires 8 to 12 weeks of focused execution. We do not rush perfection; we architect it methodically."
  },
  {
    question: "How do you handle post-launch maintenance?",
    answer: "We offer continuous retainer partnerships for select clients to ensure the digital product evolves and remains technically pristine over time."
  }
];

export function FAQContact() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(0);

  return (
    <section className="py-32 px-8 md:px-24 bg-[#050505]">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-24">
        
        {/* FAQ Column */}
        <div className="lg:w-1/2">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-light text-white tracking-tighter mb-16 font-serif italic"
          >
            Inquiries
          </motion.h2>

          <div className="flex flex-col border-t border-white/10">
            {faqs.map((faq, idx) => (
              <div key={idx} className="border-b border-white/10 overflow-hidden">
                <button 
                  onClick={() => setOpenFAQ(openFAQ === idx ? null : idx)}
                  className="w-full py-8 flex justify-between items-center text-left focus:outline-none group"
                >
                  <span className={`text-lg transition-colors duration-300 font-light ${openFAQ === idx ? 'text-brand-accent' : 'text-neutral-300 group-hover:text-white'}`}>
                    {faq.question}
                  </span>
                  <ChevronDown 
                    className={`text-neutral-500 transition-transform duration-500 ${openFAQ === idx ? 'rotate-180 text-brand-accent' : ''}`} 
                    size={20} strokeWidth={1} 
                  />
                </button>
                <motion.div 
                  initial={false}
                  animate={{ height: openFAQ === idx ? 'auto' : 0, opacity: openFAQ === idx ? 1 : 0 }}
                  transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
                  className="overflow-hidden"
                >
                  <p className="pb-8 text-white/50 text-sm leading-relaxed pr-8 font-light">
                    {faq.answer}
                  </p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Form Column */}
        <div className="lg:w-1/2">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#0d0d0d] p-8 md:p-12 border border-white/5 rounded-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-brand-accent/5 blur-[80px] rounded-full pointer-events-none"></div>
            <h3 className="text-2xl text-white font-serif italic tracking-tight mb-2">Initiate a dialogue</h3>
            <p className="text-white/50 text-sm mb-12 font-light">Leave your details and we will reach out shortly.</p>

            <form className="flex flex-col gap-8 relative z-10" onSubmit={(e) => e.preventDefault()}>
              <div className="relative group">
                <input 
                  type="text" 
                  id="name"
                  className="w-full bg-transparent border-b border-white/20 py-3 text-white text-sm focus:outline-none focus:border-brand-accent transition-colors peer placeholder-transparent"
                  placeholder="Name"
                />
                <label htmlFor="name" className="absolute left-0 top-3 text-white/40 text-sm transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-widest peer-focus:text-brand-accent peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-white/40">
                  Name
                </label>
              </div>

              <div className="relative group">
                <input 
                  type="email" 
                  id="email"
                  className="w-full bg-transparent border-b border-white/20 py-3 text-white text-sm focus:outline-none focus:border-brand-accent transition-colors peer placeholder-transparent"
                  placeholder="Email Address"
                />
                <label htmlFor="email" className="absolute left-0 top-3 text-white/40 text-sm transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-widest peer-focus:text-brand-accent peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-white/40">
                  Email Address
                </label>
              </div>

              <div className="relative group">
                <input 
                  type="text" 
                  id="project"
                  className="w-full bg-transparent border-b border-white/20 py-3 text-white text-sm focus:outline-none focus:border-brand-accent transition-colors peer placeholder-transparent"
                  placeholder="Project Overview"
                />
                <label htmlFor="project" className="absolute left-0 top-3 text-white/40 text-sm transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-widest peer-focus:text-brand-accent peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-white/40">
                  Project Overview
                </label>
              </div>

              <button className="mt-8 group w-full py-3 bg-white text-black rounded-lg text-sm uppercase tracking-widest font-bold hover:scale-[1.02] transition-transform flex justify-center items-center gap-2">
                <span>Submit Request</span>
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </button>
            </form>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
