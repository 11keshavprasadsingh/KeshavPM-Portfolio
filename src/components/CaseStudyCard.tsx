import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { CaseStudy } from '@/src/data/portfolioData';
import { ArrowRight } from 'lucide-react';

interface CaseStudyCardProps {
  study: CaseStudy;
  index: number;
}

export function CaseStudyCard({ study, index }: CaseStudyCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link 
        to={`/project/${study.id}`}
        className="group flex flex-col bg-brand-card border border-brand-border rounded-3xl overflow-hidden card-shadow transition-all duration-300 hover:border-brand-accent/50 hover:-translate-y-1"
      >
        <div className="h-44 bg-linear-to-br from-[#FFFDF7] to-[#F1E8D1] relative p-6 overflow-hidden">
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-brand-accent/10 rounded-full blur-3xl group-hover:bg-brand-accent/20 transition-colors"></div>
          <div className="w-full h-full border border-black/5 rounded-2xl bg-white/50 shadow-sm flex items-center justify-center p-6 overflow-hidden">
             <img 
               src={study.image} 
               alt={study.title}
               className="w-full h-full object-cover rounded-xl opacity-80 group-hover:opacity-100 transition-all duration-700 group-hover:scale-110"
             />
          </div>
        </div>
        
        <div className="p-6 flex-1 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-bold text-brand-accent uppercase tracking-widest">
              {study.tag}
            </span>
          </div>
          <h3 className="text-xl font-bold mb-2 group-hover:text-brand-accent transition-colors">
            {study.title}
          </h3>
          <p className="text-sm text-brand-muted line-clamp-2 leading-relaxed mb-6">
            {study.description}
          </p>
          
          <div className="mt-auto flex items-center text-[10px] font-bold uppercase tracking-widest text-brand-muted group-hover:text-brand-text transition-colors">
            Full Case Study <ArrowRight size={12} className="ml-2 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
