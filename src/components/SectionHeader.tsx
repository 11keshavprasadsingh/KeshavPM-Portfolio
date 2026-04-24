import { motion } from 'motion/react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export function SectionHeader({ title, subtitle, className = "" }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`mb-12 ${className}`}
    >
      <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">{title}</h2>
      {subtitle && <p className="text-brand-muted text-lg max-w-2xl">{subtitle}</p>}
      <div className="w-12 h-1 bg-linear-to-r from-brand-accent to-brand-purple mt-6 rounded-full" />
    </motion.div>
  );
}
