import { motion } from 'motion/react';

const works = [
  {
    id: 1,
    title: 'Obsidian Archive',
    category: 'Digital Exhibition',
    image: 'https://images.unsplash.com/photo-1549490349-8643362247b5?q=80&w=1500&auto=format&fit=crop',
    size: 'lg:col-span-8 lg:row-span-2'
  },
  {
    id: 2,
    title: 'Silent Structure',
    category: 'E-Commerce',
    image: 'https://images.unsplash.com/photo-1582561424760-0d1cbdd3ba4c?q=80&w=1500&auto=format&fit=crop',
    size: 'lg:col-span-4 lg:row-span-1'
  },
  {
    id: 3,
    title: 'Monochrome Echo',
    category: 'Brand Identity',
    image: 'https://images.unsplash.com/photo-1615800098774-7bad9127b73b?q=80&w=1500&auto=format&fit=crop',
    size: 'lg:col-span-4 lg:row-span-1'
  }
];

export function Gallery() {
  return (
    <section className="py-24 bg-[#050505]">
      <div className="w-full px-4 md:px-8 max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 auto-rows-[300px] md:auto-rows-[450px] gap-4 md:gap-8">
          {works.map((work, idx) => (
            <motion.div
              key={work.id}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: idx * 0.15 }}
              className={`relative group overflow-hidden bg-[#0d0d0d] border border-white/5 rounded-2xl ${work.size}`}
            >
              <img 
                src={work.image} 
                alt={work.title} 
                className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000 ease-out"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              
              <div className="absolute bottom-0 left-0 p-8 md:p-12 translate-y-8 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-700 ease-out">
                <p className="text-brand-accent text-[10px] uppercase tracking-[0.2em] font-bold mb-3">
                  {work.category}
                </p>
                <h3 className="text-3xl md:text-4xl text-white font-serif italic tracking-tight">
                  {work.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
