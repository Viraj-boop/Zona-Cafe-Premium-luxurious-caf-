import { motion } from 'motion/react';
import { Wifi, Volume2, Users, Zap } from 'lucide-react';

const features = [
  {
    icon: <Volume2 className="w-6 h-6" />,
    title: "Curated Soundscapes",
    description: "Acoustically treated spaces with a premium sound system playing curated lo-fi and jazz."
  },
  {
    icon: <Wifi className="w-6 h-6" />,
    title: "High-Speed Connectivity",
    description: "Seamless, ultra-fast Wi-Fi perfect for remote work or casual browsing."
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Intimate Seating",
    description: "Plush velvet chairs and private booths designed for comfort and conversation."
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Swift Service",
    description: "Precision brewing combined with attentive, fast, and personalized service."
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32 relative bg-[#050505] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <h4 className="text-[#c49a6c] uppercase tracking-widest text-sm font-medium mb-4">The Experience</h4>
              <h2 className="text-4xl md:text-5xl font-serif text-white leading-tight">
                More than coffee. <br />
                <span className="italic text-gradient">A lifestyle.</span>
              </h2>
            </div>
            
            <p className="text-gray-400 text-lg font-light leading-relaxed">
              Every detail at Zona Cafe has been meticulously designed to elevate your daily ritual. From the lighting to the acoustics, we provide an environment that inspires.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="space-y-3"
                >
                  <div className="w-12 h-12 rounded-full bg-[#111] border border-white/10 flex items-center justify-center text-[#c49a6c]">
                    {feature.icon}
                  </div>
                  <h5 className="text-white font-serif text-xl">{feature.title}</h5>
                  <p className="text-gray-500 text-sm font-light leading-relaxed">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative h-[400px] md:h-[600px] lg:h-[800px] rounded-3xl overflow-hidden"
          >
            <img
              src="https://images.unsplash.com/photo-1559925393-8be0ec4767c8?q=80&w=2071&auto=format&fit=crop"
              alt="Cafe Experience"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-80" />
            
            {/* Glassmorphism Card */}
            <div className="absolute bottom-8 left-8 right-8 glass-panel p-6 rounded-2xl">
              <p className="text-white font-serif text-xl italic mb-2">"The perfect blend of luxury and comfort in Al-Dajeej."</p>
              <p className="text-[#c49a6c] text-sm uppercase tracking-widest font-medium">— Kuwait Times</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
