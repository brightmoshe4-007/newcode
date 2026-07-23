import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="py-32 px-8 md:px-24 border-t border-white/10 bg-[#050505] relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-32">
        
        {/* Left Column - Sticky Heading */}
        <div className="lg:w-1/3">
          <div className="sticky top-32">
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-brand-accent text-[10px] uppercase tracking-[0.4em] font-bold mb-6"
            >
              The Philosophy
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-light text-white leading-tight tracking-tighter font-serif italic"
            >
              Beyond mere reduction, we seek absolute clarity.
            </motion.h2>
          </div>
        </div>

        {/* Right Column - Content */}
        <div className="lg:w-2/3 flex flex-col gap-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-white/50 font-light leading-relaxed max-w-2xl"
          >
            Minimalism is not the lack of something, but the perfect amount of something. 
            We partner with visionary brands to strip away the non-essential and reveal the profound. 
            Our digital experiences are crafted with mathematical precision and deeply rooted in editorial design principles.
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 pt-8 border-t border-white/10">
            {/* Value Prop 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="group cursor-pointer"
            >
              <h3 className="text-white text-lg font-light mb-4 flex items-center justify-between group-hover:text-brand-accent transition-colors">
                Brutalist Aesthetics
                <ArrowUpRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </h3>
              <p className="text-neutral-500 text-sm leading-relaxed font-medium">
                Embracing raw textures, sharp typography, and unapologetic layouts that command attention and respect.
              </p>
            </motion.div>
            
            {/* Value Prop 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="group cursor-pointer"
            >
              <h3 className="text-white text-lg font-light mb-4 flex items-center justify-between group-hover:text-brand-accent transition-colors">
                Performance First
                <ArrowUpRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </h3>
              <p className="text-neutral-500 text-sm leading-relaxed font-medium">
                Invisible complexities powering seamless, buttery-smooth interactions that feel utterly effortless to the user.
              </p>
            </motion.div>
          </div>
        </div>
        
      </div>
    </section>
  );
}
