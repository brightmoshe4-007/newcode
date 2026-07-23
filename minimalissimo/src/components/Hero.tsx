import { motion } from 'motion/react';
import { ArrowDownRight, Maximize, BarChart2 } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative w-full h-screen min-h-[800px] flex flex-col justify-between overflow-hidden bg-[#050505] p-8 md:p-12 z-0">
      {/* Background Image & Texture overlay */}
      <div className="absolute inset-0 z-[-2] flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 0.6, scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="relative w-[70vw] h-[85vh] max-w-[1200px]"
        >
          <img 
            src="https://images.unsplash.com/photo-1602498456745-e9503b30470b?q=80&w=1500&auto=format&fit=crop" 
            alt="Dark textured artwork" 
            className="w-full h-full object-cover object-center mix-blend-luminosity grayscale contrast-125"
          />
          {/* Subtle gradient to blend edges */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#050505_80%)]" />
        </motion.div>
      </div>

      {/* Gold Floating Frame */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-accent/10 blur-[100px] rounded-full z-[-1]"></div>
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-[20%] -translate-y-1/2 w-[80px] md:w-[140px] h-[300px] md:h-[450px] border border-white/10 rounded-2xl z-[-1]"
      />

      {/* Top Navigation */}
      <header className="flex justify-between items-start w-full relative z-10">
        {/* Logo */}
        <div className="text-white text-2xl tracking-widest font-thin flex items-center gap-1 select-none">
          <span className="w-0.5 h-6 bg-white rotate-12" />
          <span className="w-0.5 h-6 bg-white -rotate-12" />
        </div>

        {/* Nav Links */}
        <nav className="hidden md:flex items-center gap-12 text-[11px] uppercase tracking-[0.2em] text-white/60 font-medium">
          <a href="#about" className="hover:text-white transition-colors">About</a>
          <a href="#sponsors" className="hover:text-white transition-colors">Sponsors</a>
          <a href="#magazine" className="hover:text-white transition-colors">Magazine</a>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        </nav>

        {/* Top Right Icons */}
        <div className="flex items-center gap-6 text-neutral-500">
          <button className="hover:text-white transition-colors"><BarChart2 size={16} strokeWidth={1.5} /></button>
          <button className="hover:text-white transition-colors"><Maximize size={16} strokeWidth={1.5} /></button>
        </div>
      </header>

      {/* Main Content Layout */}
      <main className="flex-1 flex w-full relative z-10 pt-16">
        {/* Left Sidebar (Vertical Socials) */}
        <div className="w-16 hidden md:flex flex-col items-center justify-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex flex-col gap-16 text-[10px] uppercase tracking-[0.25em] text-neutral-500 font-medium"
          >
            <a href="#" className="writing-vertical-rl rotate-180 hover:text-white transition-colors">Twitter</a>
            <a href="#" className="writing-vertical-rl rotate-180 hover:text-white transition-colors">Instagram</a>
          </motion.div>
        </div>

        {/* Center/Right Content Area */}
        <div className="flex-1 flex flex-col justify-center items-end pr-4 md:pr-24 lg:pr-48">
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="text-right max-w-xl"
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-light text-white leading-none tracking-tighter mb-8 relative font-serif italic">
              <span className="block mb-2 text-white">Minimalis</span>
              <span className="block text-white/60 flex items-center justify-end gap-6">
                <span className="w-16 h-[1px] bg-white/20 block" /> simo
              </span>
            </h1>
            
            <p className="text-white/40 text-sm font-light tracking-wide max-w-xs ml-auto leading-relaxed text-left pl-8 border-l border-white/20">
              We aim to deliver a <span className="text-neutral-200 underline decoration-neutral-700 underline-offset-4">diverse understanding of minimalism</span> in many areas.
            </p>
          </motion.div>
        </div>

        {/* Right Sidebar (Pagination) */}
        <div className="w-12 hidden md:flex flex-col items-center justify-center relative">
          <div className="flex flex-col items-center gap-4 text-[10px] text-white/40 font-medium tracking-widest absolute right-0">
            <span className="text-white">01</span>
            <div className="w-[1px] h-12 bg-white/20" />
            <span>03</span>
          </div>
        </div>
      </main>

      {/* Footer Area */}
      <footer className="w-full flex justify-between items-end relative z-10 pb-4">
        {/* Scroll Indicator */}
        <div className="w-16 flex justify-center">
          <motion.button 
            whileHover={{ y: 5 }}
            className="w-10 h-10 rounded-full border border-neutral-700 flex items-center justify-center text-neutral-500 hover:text-white hover:border-neutral-500 transition-colors"
          >
            <ArrowDownRight size={14} strokeWidth={1.5} />
          </motion.button>
        </div>

        {/* Contact Info Grid */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="hidden md:flex gap-16 text-[10px] uppercase tracking-widest text-neutral-500 font-medium mr-12 lg:mr-32"
        >
          <div className="flex flex-col gap-2">
            <span className="text-white mb-2">Office</span>
            <span>Sandekra 240</span>
            <span>1396 Billingstad</span>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-white mb-2">Get In Touch</span>
            <span>T. +0085 3456 2188</span>
            <span className="normal-case tracking-wider">E. info@baygulov.com</span>
          </div>
        </motion.div>
      </footer>
    </section>
  );
}
