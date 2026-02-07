import { Quote } from 'lucide-react';
import { motion } from 'framer-motion';

interface TestimonialCardProps {
  quote: string;
  author: string;
  title?: string;
  company?: string;
  image?: string;
}

export default function TestimonialCard({
  quote,
  author,
  title,
  company,
  image,
}: TestimonialCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="bg-gps-gray-dark border border-white/10 p-8 relative hover:border-gps-gold/20 transition-colors"
    >
      <Quote className="w-10 h-10 text-gps-gold/20 absolute top-6 right-6" />
      
      <p className="text-white/80 text-lg leading-relaxed mb-6 italic">
        "{quote}"
      </p>
      
      <div className="flex items-center gap-4">
        {image ? (
          <img 
            src={image} 
            alt={author} 
            className="w-12 h-12 rounded-full object-cover border-2 border-gps-gold"
          />
        ) : (
          <div className="w-12 h-12 rounded-full bg-gps-gold/20 flex items-center justify-center">
            <span className="text-gps-gold font-serif text-xl">{author[0]}</span>
          </div>
        )}
        
        <div>
          <div className="font-semibold text-white">{author}</div>
          {(title || company) && (
            <div className="text-sm text-white/50">
              {title}{title && company && ', '}{company}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
