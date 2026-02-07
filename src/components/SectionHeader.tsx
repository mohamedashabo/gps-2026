import { motion } from 'framer-motion';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
  light?: boolean;
}

export default function SectionHeader({ 
  title, 
  subtitle, 
  align = 'center',
  light = false 
}: SectionHeaderProps) {
  const alignmentClasses = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`mb-12 ${alignmentClasses[align]}`}
    >
      <h2 className={`font-serif text-4xl md:text-5xl mb-4 ${light ? 'text-gps-black' : 'text-gps-gold'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-lg max-w-2xl ${align === 'center' ? 'mx-auto' : ''} ${light ? 'text-gray-600' : 'text-white/70'}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
