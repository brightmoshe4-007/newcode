import { motion } from 'motion/react';
import { Layers, Maximize2, Crosshair, Droplet } from 'lucide-react';

const features = [
  {
    icon: <Layers size={24} strokeWidth={1} />,
    title: 'Architectural Layouts',
    description: 'We construct interfaces like modern buildings—focused on strong foundations, spatial harmony, and enduring quality.'
  },
  {
    icon: <Maximize2 size={24} strokeWidth={1} />,
    title: 'Negative Space',
    description: 'Silence is as important as sound. We masterfully utilize whitespace to let your core message breathe and resonate.'
  },
  {
    icon: <Crosshair size={24} strokeWidth={1} />,
    title: 'Kinetic Typography',
    description: 'Words are not just meant to be read; they are meant to be felt. Our typographic motion brings copy to life.'
  },
  {
    icon: <Droplet size={24} strokeWidth={1} />,
    title: 'Fluid Interactions',
    description: 'Every hover, scroll, and click is choreographed to provide satisfying, tactile feedback to the user.'
  }
];

export function Features() {
  return (
    <section className="py-32 px-8 md:px-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-24 border-b border-white/10 pb-12 relative">
          <div className="absolute top-0 right-1/4 w-32 h-32 bg-brand-accent/10 blur-[80px] rounded-full z-0"></div>
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-light text-white tracking-tighter font-serif italic relative z-10"
          >
            Core Capabilities
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="hidden md:block text-white/40 text-[10px] tracking-[0.2em] uppercase font-bold max-w-xs text-right relative z-10"
          >
            Elevating digital presence through uncompromising design standards.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.8 }}
              className="group bg-[#0d0d0d] border border-white/5 rounded-2xl p-6 hover:border-brand-accent/50 transition-all duration-500"
            >
              <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center border border-white/10 mb-6 text-white/60 group-hover:text-brand-accent group-hover:border-brand-accent/30 transition-all duration-500">
                {feature.icon}
              </div>
              <h3 className="text-white text-sm font-medium mb-2">
                {feature.title}
              </h3>
              <p className="text-white/40 text-[11px] leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
