import { motion } from 'motion/react';

const testimonials = [
  {
    quote: "Working with this team felt like working with architects rather than designers. They constructed our digital presence with a level of rigor and restraint that is entirely unique in the industry.",
    author: "Elena Rostov",
    role: "Creative Director, Vestra"
  },
  {
    quote: "Their uncompromising dedication to brutalist elegance transformed our brand. It's not just a website; it's a statement piece that commands authority.",
    author: "Julian Vance",
    role: "CEO, Monolith Architecture"
  },
  {
    quote: "The interface they built for us is eerily quiet in the best way possible. It gets out of the user's way completely, yet leaves a profound lasting impression.",
    author: "Sarah Chen",
    role: "Founder, Aether"
  }
];

export function Testimonials() {
  return (
    <section className="py-32 px-8 md:px-24 bg-gradient-to-br from-[#111] to-[#080808] border-y border-white/5 relative overflow-hidden">
      {/* Decorative large quote mark */}
      <div className="absolute top-12 right-12 text-brand-accent/5 text-[400px] leading-none font-serif select-none pointer-events-none">
        "
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-24 flex items-center gap-6">
          <div className="w-12 h-[1px] bg-brand-accent" />
          <span className="text-brand-accent text-[10px] uppercase tracking-[0.3em] font-bold">
            Selected Voices
          </span>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((test, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 0.8 }}
              className="flex flex-col bg-[#0d0d0d] border border-white/5 rounded-2xl p-8"
            >
              <p className="text-white/80 text-lg font-serif italic leading-relaxed mb-8 flex-grow">
                "{test.quote}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-white/10 rounded-full flex-shrink-0"></div>
                <div>
                  <h4 className="text-white text-[11px] font-bold uppercase tracking-tight">{test.author}</h4>
                  <p className="text-white/40 text-[10px] tracking-widest uppercase">{test.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
