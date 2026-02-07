import { Check } from 'lucide-react';
import { motion } from 'framer-motion';
import CTAButton from './CTAButton';

interface TierCardProps {
  name: string;
  price?: string;
  description: string;
  features: string[];
  featured?: boolean;
  ctaText?: string;
  ctaHref?: string;
}

export default function TierCard({
  name,
  price,
  description,
  features,
  featured = false,
  ctaText = 'Get Started',
  ctaHref = '/contact',
}: TierCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      whileHover={{ y: featured ? 0 : -5 }}
      className={`relative p-8 rounded-sm transition-all duration-300 ${
        featured 
          ? 'bg-gps-gold text-black border-2 border-gps-gold scale-105 shadow-2xl shadow-gps-gold/20 z-10' 
          : 'bg-gps-gray-dark border border-white/10 hover:border-gps-gold/30'
      }`}
    >
      {featured && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-black text-gps-gold text-xs uppercase tracking-widest px-4 py-1">
          Most Popular
        </div>
      )}
      
      <h3 className={`font-serif text-2xl mb-2 ${featured ? 'text-black' : 'text-gps-gold'}`}>
        {name}
      </h3>
      
      {price && (
        <div className={`text-3xl font-bold mb-4 ${featured ? 'text-black' : 'text-white'}`}>
          {price}
        </div>
      )}
      
      <p className={`mb-6 ${featured ? 'text-black/70' : 'text-white/60'}`}>
        {description}
      </p>
      
      <ul className="space-y-3 mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3">
            <Check className={`w-5 h-5 mt-0.5 flex-shrink-0 ${featured ? 'text-black' : 'text-gps-gold'}`} />
            <span className={featured ? 'text-black/80' : 'text-white/80'}>{feature}</span>
          </li>
        ))}
      </ul>
      
      <CTAButton 
        href={ctaHref} 
        variant={featured ? 'secondary' : 'primary'}
        className="w-full"
      >
        {ctaText}
      </CTAButton>
    </motion.div>
  );
}
