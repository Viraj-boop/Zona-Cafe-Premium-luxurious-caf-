import { motion } from 'motion/react';
import { Coffee, Star, Clock } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 relative bg-[#050505] overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#c49a6c]/20 to-transparent" />
      <div className="absolute top-1/4 -right-64 w-96 h-96 bg-[#c49a6c]/10 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Image Grid */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="relative grid grid-cols-2 gap-4 h-[400px] md:h-[600px]"
        >
          <div className="space-y-4 h-full flex flex-col pt-12">
            <img
              src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=1937&auto=format&fit=crop"
              alt="Coffee Beans"
              className="w-full h-1/2 object-cover rounded-2xl shadow-2xl shadow-black/50"
              referrerPolicy="no-referrer"
            />
            <img
              src="https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=1974&auto=format&fit=crop"
              alt="Latte Art"
              className="w-full h-1/2 object-cover rounded-2xl shadow-2xl shadow-black/50"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="h-full pb-12">
            <img
              src="https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?q=80&w=2070&auto=format&fit=crop"
              alt="Cafe Interior"
              className="w-full h-full object-cover rounded-2xl shadow-2xl shadow-black/50"
              referrerPolicy="no-referrer"
            />
          </div>
          
          {/* Floating Badge */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#111] p-6 rounded-full border border-[#c49a6c]/30 shadow-2xl shadow-black">
            <div className="w-24 h-24 rounded-full border border-dashed border-[#c49a6c] flex flex-col items-center justify-center text-center">
              <span className="text-[#c49a6c] font-serif text-2xl">Est.</span>
              <span className="text-white text-xs tracking-widest uppercase">Kuwait</span>
            </div>
          </div>
        </motion.div>

        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-8"
        >
          <div>
            <h4 className="text-[#c49a6c] uppercase tracking-widest text-sm font-medium mb-4">Our Story</h4>
            <h2 className="text-4xl md:text-5xl font-serif text-white leading-tight">
              Crafting moments of <span className="italic text-gradient">pure indulgence.</span>
            </h2>
          </div>

          <p className="text-gray-400 text-lg font-light leading-relaxed">
            Located in the heart of Al-Dajeej, Zona Cafe is more than just a coffee shop. It's a sanctuary for those who appreciate the finer things in life. We blend premium, ethically sourced beans with an atmosphere designed for comfort and luxury.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-white/10">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 rounded-full bg-[#111] border border-[#c49a6c]/20 flex items-center justify-center flex-shrink-0">
                <Coffee className="text-[#c49a6c]" size={20} />
              </div>
              <div>
                <h5 className="text-white font-serif text-xl mb-2">Premium Beans</h5>
                <p className="text-gray-500 text-sm font-light">Sourced from the world's finest coffee estates, roasted to perfection.</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 rounded-full bg-[#111] border border-[#c49a6c]/20 flex items-center justify-center flex-shrink-0">
                <Star className="text-[#c49a6c]" size={20} />
              </div>
              <div>
                <h5 className="text-white font-serif text-xl mb-2">Luxury Ambience</h5>
                <p className="text-gray-500 text-sm font-light">A sophisticated environment designed for relaxation and connection.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
