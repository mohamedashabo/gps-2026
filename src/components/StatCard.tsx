import { motion } from 'framer-motion';

interface StatCardProps {
  number: string;
  label: string;
  suffix?: string;
}

export default function StatCard({ number, label, suffix = '' }: StatCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="text-center p-6"
    >
      <div className="font-serif text-5xl md:text-6xl text-gps-gold mb-2">
        {number}<span className="text-3xl">{suffix}</span>
      </div>
      <div className="text-sm uppercase tracking-widest text-white/60">
        {label}
      </div>
    </motion.div>
  );
}
