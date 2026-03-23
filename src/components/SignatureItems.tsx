import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const items = [
  {
    id: 1,
    name: "Zona Signature Latte",
    description: "Our secret blend of espresso, velvety milk, and a hint of Madagascar vanilla.",
    price: "2.500 KD",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?q=80&w=2071&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "Spanish Cortado",
    description: "A perfect balance of intense espresso and sweet condensed milk.",
    price: "2.250 KD",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1974&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "Truffle Chocolate Cake",
    description: "Decadent dark chocolate layers with a smooth ganache finish.",
    price: "3.500 KD",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1989&auto=format&fit=crop"
  },
  {
    id: 4,
    name: "V60 Pour Over",
    description: "Single-origin Ethiopian beans, hand-brewed for clarity and bright notes.",
    price: "3.000 KD",
    image: "https://images.unsplash.com/photo-1495474472207-464ba5231c2c?q=80&w=2071&auto=format&fit=crop"
  }
];

export default function SignatureItems() {
  return (
    <section id="menu" className="py-24 md:py-32 relative bg-[#111] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <h4 className="text-[#c49a6c] uppercase tracking-widest text-sm font-medium mb-4">Our Menu</h4>
            <h2 className="text-4xl md:text-5xl font-serif text-white leading-tight">
              Signature <span className="italic text-gradient">Creations.</span>
            </h2>
          </motion.div>
          
          <motion.a
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            href="https://wa.me/96500000000"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center text-[#c49a6c] hover:text-white transition-colors uppercase tracking-widest text-sm font-medium group"
          >
            View Full Menu <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
          </motion.a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative rounded-2xl overflow-hidden bg-[#050505] border border-white/5 hover:border-[#c49a6c]/30 transition-colors"
            >
              <div className="aspect-[4/5] overflow-hidden relative">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-serif text-white">{item.name}</h3>
                  <span className="text-[#c49a6c] font-medium text-sm whitespace-nowrap ml-4">{item.price}</span>
                </div>
                <p className="text-gray-400 text-sm font-light opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100 line-clamp-2">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center md:hidden"
        >
          <a
            href="https://wa.me/96500000000"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-[#c49a6c] hover:text-white transition-colors uppercase tracking-widest text-sm font-medium group"
          >
            View Full Menu <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
