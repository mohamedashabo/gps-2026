import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <div className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0 animate-slow-zoom"
        style={{ backgroundImage: "url('/assets/hero-bg.svg')" }}
      >
        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/90" />
      </div>

      {/* Fallback gradient if no image */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-gps-black-rich via-gps-black to-gps-gray-dark" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center mt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="inline-block border border-gps-gold/30 bg-black/40 backdrop-blur-sm px-4 py-1 mb-8 rounded-full"
        >
          <span className="text-gps-gold text-xs uppercase tracking-[0.2em] font-bold">Orlando 2026 • The Premier Event</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl text-white mb-6 leading-tight"
        >
          <span className="block text-gps-gold">GLOBAL PROPERTY</span>
          <span className="block font-light">SHOWCASE</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-12 font-light leading-relaxed"
        >
          A global platform connecting real estate, capital, and opportunity.
          <br/>Where visionary developers meet the world's elite investors.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="flex flex-col md:flex-row items-center justify-center gap-6"
        >
          <Link 
            to="/about" 
            className="px-10 py-4 bg-gps-gold text-black font-bold uppercase tracking-widest hover:bg-white transition-all duration-300 min-w-[200px]"
          >
            Discover More
          </Link>
          <Link 
            to="/exhibit" 
            className="px-10 py-4 border border-white/30 text-white font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300 min-w-[200px] flex items-center justify-center gap-2 group"
          >
            For Exhibitors <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>

      {/* Bottom Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-white/30"
      >
        <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-gps-gold to-transparent" />
      </motion.div>
    </div>
  );
}
