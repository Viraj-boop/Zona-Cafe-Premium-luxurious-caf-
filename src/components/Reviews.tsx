import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    id: 1,
    name: "Ahmad Al-Mutairi",
    role: "Local Guide",
    content: "The best coffee in Al-Dajeej. The atmosphere is incredibly luxurious, and the Spanish Cortado is a must-try. Highly recommended for meetings or just relaxing.",
    rating: 5
  },
  {
    id: 2,
    name: "Sarah K.",
    role: "Food Blogger",
    content: "Zona Cafe sets a new standard for coffee shops in Kuwait. The attention to detail, from the interior design to the presentation of the desserts, is flawless.",
    rating: 5
  },
  {
    id: 3,
    name: "Fahad R.",
    role: "Regular Customer",
    content: "Fast service, amazing V60, and the seating is very comfortable. It's my go-to place every weekend. The staff is always welcoming.",
    rating: 5
  }
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 md:py-32 relative bg-[#050505] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h4 className="text-[#c49a6c] uppercase tracking-widest text-sm font-medium mb-4">Testimonials</h4>
            <h2 className="text-4xl md:text-5xl font-serif text-white leading-tight mb-6">
              What they <span className="italic text-gradient">say.</span>
            </h2>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="glass-panel p-8 rounded-3xl relative group hover:border-[#c49a6c]/30 transition-colors"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-white/5 group-hover:text-[#c49a6c]/10 transition-colors" />
              
              <div className="flex mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-[#c49a6c] fill-[#c49a6c] mr-1" />
                ))}
              </div>
              
              <p className="text-gray-300 font-light leading-relaxed mb-8 italic">
                "{review.content}"
              </p>
              
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-[#1a1a1a] border border-white/10 flex items-center justify-center text-[#c49a6c] font-serif font-bold mr-4">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h5 className="text-white font-medium text-sm">{review.name}</h5>
                  <p className="text-gray-500 text-xs uppercase tracking-widest">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
