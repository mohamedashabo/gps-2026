import { ArrowRight, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

interface ArticleCardProps {
  title: string;
  excerpt: string;
  date: string;
  category?: string;
  image?: string;
  href: string;
  featured?: boolean;
}

export default function ArticleCard({
  title,
  excerpt,
  date,
  category,
  image,
  href,
  featured = false,
}: ArticleCardProps) {
  if (featured) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <Link to={href} className="group block">
          <div className="relative overflow-hidden bg-gps-gray-dark border border-white/5 hover:border-gps-gold/20 transition-colors">
            {image ? (
              <div className="aspect-[16/9] overflow-hidden">
                <img 
                  src={image} 
                  alt={title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            ) : (
              <div className="aspect-[16/9] bg-gradient-to-br from-gps-gray-dark to-gps-black-rich flex items-center justify-center">
                <span className="text-white/20 italic">Featured Article Image</span>
              </div>
            )}
            <div className="p-8">
              {category && (
                <span className="text-gps-gold text-xs uppercase tracking-widest mb-3 block">
                  {category}
                </span>
              )}
              <h3 className="font-serif text-3xl text-white group-hover:text-gps-gold transition-colors mb-4">
                {title}
              </h3>
              <p className="text-white/60 mb-4 line-clamp-2">{excerpt}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-white/40 text-sm">
                  <Calendar className="w-4 h-4" />
                  {date}
                </div>
                <span className="text-gps-gold flex items-center gap-2 text-sm uppercase tracking-widest group-hover:gap-3 transition-all">
                  Read More <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </div>
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <Link to={href} className="group block bg-gps-gray-dark border border-white/5 hover:border-gps-gold/20 transition-colors h-full">
        {image ? (
          <div className="aspect-[16/10] overflow-hidden">
            <img 
              src={image} 
              alt={title} 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        ) : (
          <div className="aspect-[16/10] bg-gradient-to-br from-gps-gray-dark to-gps-black-rich flex items-center justify-center">
            <span className="text-white/20 text-sm italic">Article Image</span>
          </div>
        )}
        <div className="p-6">
          {category && (
            <span className="text-gps-gold text-xs uppercase tracking-widest mb-2 block">
              {category}
            </span>
          )}
          <h3 className="font-serif text-xl text-white group-hover:text-gps-gold transition-colors mb-2">
            {title}
          </h3>
          <p className="text-white/60 text-sm mb-4 line-clamp-2">{excerpt}</p>
          <div className="flex items-center gap-2 text-white/40 text-xs">
            <Calendar className="w-3 h-3" />
            {date}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
