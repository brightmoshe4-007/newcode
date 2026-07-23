import { motion } from 'motion/react';

export function Footer() {
  return (
    <footer className="bg-[#050505] pt-32 pb-12 px-8 md:px-24 border-t border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col gap-24">
        
        {/* Top Footer Area */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-16">
          
          <div className="flex flex-col gap-8">
            {/* Logo */}
            <div className="text-white text-2xl tracking-widest font-thin flex items-center gap-1 select-none">
              <span className="w-0.5 h-6 bg-white rotate-12" />
              <span className="w-0.5 h-6 bg-white -rotate-12" />
            </div>
            
            <p className="text-white/40 text-sm max-w-xs font-light leading-relaxed">
              We define digital spaces through the lens of architectural minimalism and brutalist elegance.
            </p>
          </div>

          <div className="flex gap-16 md:gap-32 text-[10px] uppercase tracking-[0.2em] font-medium">
            <div className="flex flex-col gap-4 text-white/40">
              <span className="text-white mb-2">Social</span>
              <a href="#" className="hover:text-brand-accent transition-colors">Instagram</a>
              <a href="#" className="hover:text-brand-accent transition-colors">Twitter</a>
              <a href="#" className="hover:text-brand-accent transition-colors">LinkedIn</a>
              <a href="#" className="hover:text-brand-accent transition-colors">Behance</a>
            </div>
            
            <div className="flex flex-col gap-4 text-white/40">
              <span className="text-white mb-2">Sitemap</span>
              <a href="#" className="hover:text-brand-accent transition-colors">Studio</a>
              <a href="#" className="hover:text-brand-accent transition-colors">Journal</a>
              <a href="#" className="hover:text-brand-accent transition-colors">Work</a>
              <a href="#" className="hover:text-brand-accent transition-colors">Contact</a>
            </div>
          </div>
        </div>

        {/* Big Minimalissimo text & bottom bar */}
        <div className="flex flex-col gap-8">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="w-full text-center overflow-hidden"
          >
            <h1 className="text-[12vw] md:text-[14vw] font-serif italic text-white/5 leading-[0.8] tracking-tighter select-none">
              Minimalissimo
            </h1>
          </motion.div>
          
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-[10px] text-white/30 uppercase tracking-widest font-medium">
            <p>&copy; {new Date().getFullYear()} Minimalissimo Studio.</p>
            <div className="flex gap-8 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
