import { motion } from 'motion/react';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Features } from './components/Features';
import { Gallery } from './components/Gallery';
import { Testimonials } from './components/Testimonials';
import { FAQContact } from './components/FAQContact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-[#e5e5e5] overflow-x-hidden selection:bg-blue-500/30 selection:text-blue-200">
      <Hero />
      <About />
      <Features />
      <Gallery />
      <Testimonials />
      <FAQContact />
      <Footer />
    </div>
  );
}
