import { useEffect } from 'react';
import { motion } from 'motion/react';
import { useLocation } from 'react-router-dom';
import { PERSONAL_INFO, CASE_STUDIES, EXPERIENCE, SKILLS, INDUSTRIES, CERTIFICATIONS, EDUCATION } from '@/src/data/portfolioData';
import { SectionHeader } from '@/src/components/SectionHeader';
import { CaseStudyCard } from '@/src/components/CaseStudyCard';
import { ArrowDown, Mail, Linkedin, Briefcase, Award, Zap, BookOpen, ShieldCheck } from 'lucide-react';

export function Home() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [hash]);

  return (
    <div className="pt-24 px-6 md:px-8 max-w-7xl mx-auto pb-12">
      <main className="flex flex-col lg:flex-row gap-6 relative">
        
        {/* Left Column: Hero & Bio */}
        <div className="lg:w-1/3 flex flex-col gap-6 lg:sticky lg:top-24 h-fit">
          <div className="flex items-center gap-6">
            {/* Profile Photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="relative w-32 h-32 lg:ml-0 group"
            >
              <div className="absolute inset-0 bg-brand-accent/20 blur-3xl rounded-full group-hover:bg-brand-accent/30 transition-colors duration-500"></div>
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-10 w-full h-full rounded-2xl overflow-hidden border border-brand-border bg-brand-card/50 card-shadow backdrop-blur-sm"
              >
                <img 
                  src="https://i.ibb.co/Z1MFnxYV/DSC-0095.jpg" 
                  alt="Keshav Singh"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-brand-bg/40 to-transparent"></div>
              </motion.div>
              
              <motion.div 
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="absolute -bottom-1 -right-1 z-20 bg-brand-card border border-brand-border rounded-lg p-1.5 shadow-2xl"
              >
                <Zap className="text-brand-accent h-3.5 w-3.5" />
              </motion.div>
            </motion.div>

            {/* Quick Socials */}
            <div className="flex flex-col gap-3">
              <motion.a 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                href="https://www.linkedin.com/in/singh-keshav23/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-3 bg-brand-card border border-brand-border rounded-xl text-brand-muted hover:text-brand-accent hover:border-brand-accent/30 transition-all card-shadow group"
                title="LinkedIn"
              >
                <Linkedin className="h-5 w-5 group-hover:scale-110 transition-transform" />
              </motion.a>
              <motion.a 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                href="mailto:Keshav_nitrkl@yahoo.com" 
                className="p-3 bg-brand-card border border-brand-border rounded-xl text-brand-muted hover:text-brand-accent hover:border-brand-accent/30 transition-all card-shadow group"
                title="Email"
              >
                <Mail className="h-5 w-5 group-hover:scale-110 transition-transform" />
              </motion.a>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-brand-card border border-brand-border rounded-3xl p-8 flex flex-col justify-center relative overflow-hidden card-shadow"
          >
            <div className="absolute -top-12 -left-12 w-48 h-48 bg-brand-accent/20 blur-[80px] rounded-full pointer-events-none"></div>
            <div className="relative z-10">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-brand-accent/10 border border-brand-accent/20 text-brand-accent text-[10px] font-bold uppercase tracking-wider mb-6">
                Available for new opportunities
              </div>
              <h1 className="text-4xl md:text-5xl font-bold leading-[1.1] mb-6 tracking-tight font-display text-brand-text">
                Building products that <span className="gradient-text">move people.</span>
              </h1>
              <p className="text-brand-muted text-lg leading-relaxed mb-8">
                {PERSONAL_INFO.heroSubtitle}
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a href="#projects" className="px-6 py-3 bg-linear-to-r from-brand-accent to-brand-purple rounded-xl font-bold text-sm shadow-xl shadow-brand-accent/20 active:scale-95 transition-transform text-center">
                  View Case Studies
                </a>
                <a href="#contact" className="px-6 py-3 bg-brand-bg border border-brand-border rounded-xl font-bold text-sm hover:bg-brand-accent/5 transition-colors text-center">
                  Get in Touch
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-brand-card border border-brand-border rounded-3xl p-6 flex flex-col justify-between card-shadow"
          >
            <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-accent mb-4">My Philosophy</h3>
            <p className="text-sm text-brand-muted leading-relaxed italic">
              "{PERSONAL_INFO.about.split('.')[0]}."
            </p>
          </motion.div>
        </div>

        {/* Right Column: Case Studies & Details */}
        <div className="lg:w-2/3 flex flex-col gap-6">
          {/* Case Study Grid */}
          <div id="projects" className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CASE_STUDIES.map((study, idx) => (
              <div key={study.id}>
                <CaseStudyCard study={study} index={idx} />
              </div>
            ))}
          </div>

          {/* Secondary Bento Items: Experience & Skills */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-brand-card border border-brand-border rounded-3xl p-6 flex flex-col card-shadow"
            >
              <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-muted mb-6">Core Toolkit</h3>
              <div className="flex flex-wrap gap-2">
                {[...SKILLS.product, ...SKILLS.tools].slice(0, 8).map(skill => (
                  <span key={skill} className="px-3 py-1.5 bg-brand-bg rounded-lg text-xs font-medium border border-brand-border hover:border-brand-accent/30 transition-colors">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-brand-card border border-brand-border rounded-3xl p-6 flex flex-col card-shadow"
            >
              <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-muted mb-4">Recent Impact</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Enterprise Adoption</span>
                  <span className="text-sm text-brand-accent font-bold">+30%</span>
                </div>
                <div className="w-full bg-brand-bg h-1.5 rounded-full overflow-hidden border border-brand-border">
                  <motion.div 
                    initial={{ width: 0 }} 
                    whileInView={{ width: '75%' }} 
                    className="h-full bg-linear-to-r from-brand-accent to-brand-purple" 
                  />
                </div>
                <div className="flex justify-between items-center mt-4">
                  <span className="text-sm font-medium">Deployment Friction</span>
                  <span className="text-sm text-brand-purple font-bold">-15%</span>
                </div>
                <div className="w-full bg-brand-bg h-1.5 rounded-full overflow-hidden border border-brand-border">
                  <motion.div 
                    initial={{ width: 0 }} 
                    whileInView={{ width: '85%' }} 
                    className="h-full bg-linear-to-r from-brand-accent to-brand-purple" 
                  />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Full Width Impact: Experience Timeline */}
          <div id="experience" className="bg-brand-card border border-brand-border rounded-3xl p-8 card-shadow">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-accent mb-8">Career Trajectory</h3>
            <div className="space-y-12">
              {EXPERIENCE.map((exp, idx) => (
                <div key={idx} className="relative pl-8 border-l border-brand-border group">
                  <div className="absolute -left-[5px] top-0 w-2 h-2 rounded-full bg-brand-accent shadow-[0_0_10px_rgba(245,158,11,0.3)] group-hover:scale-150 transition-transform" />
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                    <h4 className="text-lg font-bold">{exp.role} @ {exp.company}</h4>
                    <span className="text-[10px] font-mono text-brand-muted">{exp.period}</span>
                  </div>
                  <p className="text-sm text-brand-muted leading-relaxed">
                    {exp.impact[0]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

          {/* Extended CV Data: Industries & Certs & Education */}
      <section className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div 
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="bg-brand-card border border-brand-border rounded-3xl p-8 card-shadow"
        >
          <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-accent mb-6 flex items-center">
            <ShieldCheck size={14} className="mr-2" /> Certifications
          </h3>
          <div className="space-y-6">
            {CERTIFICATIONS.map((cert, idx) => (
              <div key={idx}>
                <h4 className="text-sm font-bold text-brand-text">{cert.name}</h4>
                <p className="text-xs text-brand-muted">{cert.issuer} • {cert.period}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div 
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ delay: 0.1 }}
           className="bg-brand-card border border-brand-border rounded-3xl p-8 card-shadow"
        >
          <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-accent mb-6 flex items-center">
            <Zap size={14} className="mr-2" /> Industries
          </h3>
          <div className="flex flex-wrap gap-2">
            {INDUSTRIES.map(industry => (
              <span key={industry} className="px-3 py-1.5 bg-brand-bg rounded-full text-xs font-medium border border-brand-border">
                {industry}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div 
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ delay: 0.2 }}
           className="bg-brand-card border border-brand-border rounded-3xl p-8 card-shadow"
        >
          <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-accent mb-6 flex items-center">
            <BookOpen size={14} className="mr-2" /> Education
          </h3>
          <div>
            <h4 className="text-sm font-bold text-brand-text">{EDUCATION.school}</h4>
            <p className="text-xs text-brand-muted mb-2">{EDUCATION.period}</p>
            <p className="text-sm font-medium gradient-text">{EDUCATION.degree}</p>
            <p className="text-xs text-brand-muted">{EDUCATION.major}</p>
          </div>
        </motion.div>
      </section>

      {/* Footer Section */}
      <footer id="contact" className="mt-12 h-20 px-8 flex flex-col md:flex-row items-center justify-between text-[10px] text-brand-muted border-t border-brand-border bg-brand-card/50 rounded-3xl">
        <div className="flex space-x-6 py-4 md:py-0">
          <a href="https://www.linkedin.com/in/singh-keshav23/" target="_blank" rel="noopener noreferrer" className="hover:text-brand-text transition-colors">LinkedIn / singh-keshav23</a>
          <a href="mailto:Keshav_nitrkl@yahoo.com" className="hover:text-brand-text transition-colors">Email / Keshav_nitrkl@yahoo.com</a>
        </div>
        <div className="flex items-center space-x-2 py-4 md:py-0">
          <div className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-pulse"></div>
          <span className="uppercase tracking-widest font-bold">Live Portfolio 2026</span>
        </div>
      </footer>
    </div>
  );
}
