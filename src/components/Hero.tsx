import { motion } from 'motion/react';
import { ArrowRight, Coffee } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2047&auto=format&fit=crop"
          alt="Zona Cafe Atmosphere"
          className="w-full h-full object-cover scale-105"
          style={{ filter: 'brightness(0.4) contrast(1.1)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/50" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-6 flex items-center space-x-3 text-[#c49a6c]"
        >
          <div className="h-[1px] w-12 bg-[#c49a6c]" />
          <span className="uppercase tracking-[0.3em] text-xs font-medium">Al-Dajeej, Kuwait</span>
          <div className="h-[1px] w-12 bg-[#c49a6c]" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-6 leading-tight"
        >
          Where Coffee Meets <br />
          <span className="italic text-gradient">Elegance.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-gray-300 max-w-2xl mx-auto text-lg md:text-xl font-light mb-12"
        >
          Experience the finest blends and a luxurious atmosphere crafted for those who appreciate the art of coffee.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 w-full px-4 sm:px-0"
        >
          <a
            href="https://wa.me/96500000000"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative px-8 py-4 bg-[#c49a6c] text-black font-medium uppercase tracking-widest text-sm overflow-hidden rounded-full flex items-center justify-center w-full sm:w-auto"
          >
            <span className="relative z-10 flex items-center">
              Order on WhatsApp <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
          </a>
          
          <a
            href="#location"
            className="px-8 py-4 border border-white/20 text-white font-medium uppercase tracking-widest text-sm hover:bg-white/5 transition-colors rounded-full flex items-center justify-center w-full sm:w-auto"
          >
            Visit Us <Coffee size={16} className="ml-2 opacity-70" />
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
      >
        <span className="text-xs uppercase tracking-widest text-gray-400 mb-2">Scroll</span>
        <div className="w-[1px] h-12 bg-white/20 relative overflow-hidden">
          <motion.div
            animate={{ y: ['-100%', '100%'] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
            className="absolute top-0 left-0 w-full h-full bg-[#c49a6c]"
          />
        </div>
      </motion.div>
    </section>
  );
}
