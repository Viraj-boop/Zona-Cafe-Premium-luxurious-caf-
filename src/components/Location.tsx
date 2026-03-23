import { motion } from 'motion/react';
import { MapPin, Clock, Phone, ArrowRight } from 'lucide-react';

export default function Location() {
  return (
    <section id="location" className="py-24 md:py-32 relative bg-[#111] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-12"
          >
            <div>
              <h4 className="text-[#c49a6c] uppercase tracking-widest text-sm font-medium mb-4">Find Us</h4>
              <h2 className="text-4xl md:text-5xl font-serif text-white leading-tight mb-6">
                Your local <span className="italic text-gradient">sanctuary.</span>
              </h2>
              <p className="text-gray-400 text-lg font-light leading-relaxed max-w-lg">
                Located conveniently in Al-Dajeej, Zona Cafe is your perfect escape for premium coffee and relaxation.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-full bg-[#050505] border border-white/10 flex items-center justify-center text-[#c49a6c] flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="text-white font-serif text-xl mb-1">Address</h5>
                  <p className="text-gray-400 font-light text-sm">Zona Cafe, Al-Dajeej 80000, Kuwait</p>
                  <a href="https://www.google.com/maps/place/7X65%2BWV+Zona+Cafe,+Al-Dajeej+80000,+Kuwait/data=!4m2!3m1!1s0x3fcf999578e18c55:0xe1110ce13085df63!18m1!1e1" target="_blank" rel="noopener noreferrer" className="text-[#c49a6c] text-sm uppercase tracking-widest font-medium mt-2 inline-block hover:underline">Get Directions</a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-full bg-[#050505] border border-white/10 flex items-center justify-center text-[#c49a6c] flex-shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="text-white font-serif text-xl mb-1">Opening Hours</h5>
                  <p className="text-gray-400 font-light text-sm">Mon - Sun: 7:00 AM - 11:00 PM</p>
                  <p className="text-gray-500 font-light text-xs mt-1">Open daily for your convenience</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-full bg-[#050505] border border-white/10 flex items-center justify-center text-[#c49a6c] flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="text-white font-serif text-xl mb-1">Contact</h5>
                  <p className="text-gray-400 font-light text-sm">+965 0000 0000</p>
                  <a href="https://wa.me/96500000000" target="_blank" rel="noopener noreferrer" className="text-[#c49a6c] text-sm uppercase tracking-widest font-medium mt-2 flex items-center hover:text-white transition-colors group">
                    WhatsApp Us <ArrowRight size={14} className="ml-1 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="w-full h-[400px] md:h-[500px] lg:h-[700px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-black relative"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3478.718873787311!2d47.9545851!3d29.26125!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3fcf999578e18c55%3A0xe1110ce13085df63!2sZona%20Cafe!5e0!3m2!1sen!2sus!4v1715000000000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'grayscale(100%) invert(90%) contrast(1.2)' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Zona Cafe Location"
              className="absolute inset-0"
            ></iframe>
            <div className="absolute inset-0 pointer-events-none bg-[#c49a6c]/10 mix-blend-overlay" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
