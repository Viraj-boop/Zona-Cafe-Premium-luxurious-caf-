import { motion } from 'motion/react';
import { Instagram, Twitter, Facebook, ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative bg-[#050505] pt-24 pb-12 overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="col-span-1 lg:col-span-2 pr-8"
          >
            <a href="#" className="text-3xl font-serif font-bold tracking-wider text-white mb-6 block">
              ZONA<span className="text-[#c49a6c]">.</span>
            </a>
            <p className="text-gray-400 font-light leading-relaxed max-w-md mb-8">
              A premium coffee experience in Al-Dajeej, Kuwait. Where every cup is crafted with precision and passion.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#c49a6c] hover:border-[#c49a6c] transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#c49a6c] hover:border-[#c49a6c] transition-all">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#c49a6c] hover:border-[#c49a6c] transition-all">
                <Facebook size={18} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-white font-serif text-xl mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {['About Us', 'Our Menu', 'Experience', 'Gallery', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(' ', '-')}`} className="text-gray-400 hover:text-[#c49a6c] transition-colors font-light text-sm uppercase tracking-widest">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h4 className="text-white font-serif text-xl mb-6">Newsletter</h4>
            <p className="text-gray-400 font-light text-sm mb-4">Subscribe for updates on new blends and exclusive events.</p>
            <form className="relative">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full bg-[#111] border border-white/10 rounded-full py-3 px-6 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#c49a6c] transition-colors"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-[#c49a6c] rounded-full flex items-center justify-center text-black hover:bg-white transition-colors"
              >
                <ArrowRight size={14} />
              </button>
            </form>
          </motion.div>

        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.6 }}
          className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center"
        >
          <p className="text-gray-500 text-xs uppercase tracking-widest mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Zona Cafe. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-gray-500 hover:text-white text-xs uppercase tracking-widest transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-500 hover:text-white text-xs uppercase tracking-widest transition-colors">Terms of Service</a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
