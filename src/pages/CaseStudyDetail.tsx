import { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { CASE_STUDIES } from '@/src/data/portfolioData';
import { ArrowLeft, Share2, ExternalLink } from 'lucide-react';

export function CaseStudyDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const study = CASE_STUDIES.find(s => s.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!study) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-24">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">Case Study Not Found</h2>
          <Link to="/" className="text-brand-accent hover:underline">Return Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-32">
      {/* Floating Back Button for Desktop */}
      <div className="fixed top-32 left-8 z-40 hidden xl:block">
        <button 
          onClick={() => navigate("/")}
          className="p-4 rounded-full glass border border-brand-border hover:border-brand-accent/50 hover:bg-brand-accent/10 transition-all group"
          title="Back to Home"
        >
          <ArrowLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Top Banner / Hero */}
      <div className="relative h-[50vh] min-h-[400px] w-full mb-20">
        <img 
          src={study.image} 
          alt={study.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-brand-bg via-brand-bg/40 to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 px-6 py-12">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <button 
                onClick={() => navigate("/")}
                className="flex items-center text-brand-muted hover:text-brand-text mb-8 transition-colors group"
              >
                <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" /> Back to Work
              </button>
              <div className="flex items-center space-x-3 mb-6">
                <span className="px-3 py-1 rounded-full text-xs font-semibold glass text-brand-accent">
                  {study.tag}
                </span>
                <span className="text-brand-muted text-sm tracking-widest uppercase">Product Case Study</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-display font-bold leading-tight">
                {study.title}
              </h1>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="px-6 max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Main Content */}
          <div className="md:col-span-3 space-y-16 case-study-content">
            {study.content ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="prose prose-invert max-w-none prose-headings:font-display prose-headings:text-brand-text prose-p:text-brand-muted prose-p:leading-relaxed prose-strong:text-brand-accent"
              >
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {study.content}
                </ReactMarkdown>
              </motion.div>
            ) : (
              <>
                <motion.section
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <h2 className="text-brand-accent uppercase tracking-widest text-xs font-bold mb-4">The Context</h2>
                  <p className="text-xl text-brand-text font-medium leading-relaxed">
                    {study.context}
                  </p>
                </motion.section>
    
                <motion.section
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <h2 className="text-brand-accent uppercase tracking-widest text-xs font-bold mb-4">The Problem</h2>
                  <p>{study.problem}</p>
                </motion.section>
    
                <motion.section
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <h2 className="text-brand-accent uppercase tracking-widest text-xs font-bold mb-4">Approach & Strategy</h2>
                  <p>{study.approach}</p>
                </motion.section>
    
                <motion.section
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <h2 className="text-brand-accent uppercase tracking-widest text-xs font-bold mb-4">The Solution</h2>
                  <p>{study.solution}</p>
                </motion.section>
    
                <motion.section
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="p-8 rounded-3xl bg-linear-to-br from-brand-accent/10 to-brand-purple/10 border border-brand-accent/20"
                >
                  <h2 className="text-brand-accent uppercase tracking-widest text-xs font-bold mb-4">Final Impact</h2>
                  <p className="text-2xl font-display font-medium text-brand-text leading-snug">
                    {study.impact}
                  </p>
                </motion.section>
              </>
            )}
          </div>

          {/* Sidebar Info */}
          <div className="md:col-span-1 space-y-8">
            <div className="sticky top-32">
               <div className="mb-8">
                <h4 className="text-xs uppercase tracking-widest text-brand-muted font-bold mb-2">Role</h4>
                <p className="text-brand-text font-medium">{study.role || "Lead PM"}</p>
              </div>
              <div className="mb-8">
                <h4 className="text-xs uppercase tracking-widest text-brand-muted font-bold mb-2">Duration</h4>
                <p className="text-brand-text font-medium">{study.duration || "4 Months"}</p>
              </div>
              <div className="mb-8">
                <h4 className="text-xs uppercase tracking-widest text-brand-muted font-bold mb-2">Timeline</h4>
                <p className="text-brand-text font-medium">{study.timeline || "Q3 2023"}</p>
              </div>
              
              <div className="pt-8 border-t border-brand-border flex gap-4">
                <button className="p-3 rounded-full glass hover:bg-brand-accent/10 transition-colors">
                  <Share2 size={18} />
                </button>
                <button className="flex-1 flex items-center justify-center p-3 rounded-xl glass hover:bg-brand-accent/10 transition-colors text-sm font-bold">
                  View Demo <ExternalLink size={14} className="ml-2" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Footer */}
        <div className="mt-32 pt-12 border-t border-brand-border flex justify-between items-center">
           <Link to="/" className="text-brand-muted hover:text-brand-text transition-colors flex items-center">
            <ArrowLeft className="mr-2" size={16} /> Previous Story
           </Link>
           <button 
             onClick={() => navigate("/")}
             className="px-8 py-4 rounded-full bg-brand-text text-brand-bg font-bold hover:bg-white transition-all active:scale-95"
           >
             More Case Studies
           </button>
        </div>
      </div>
    </div>
  );
}
