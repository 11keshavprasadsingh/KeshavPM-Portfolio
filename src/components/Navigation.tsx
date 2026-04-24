import { useState, useEffect, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/src/lib/utils';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Projects', href: '/#projects' },
  { name: 'Experience', href: '/#experience' },
  { name: 'Contact', href: '/#contact' },
];

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHome = location.pathname === '/';

  const scrollToSection = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('/#') && isHome) {
      e.preventDefault();
      const id = href.replace('/#', '');
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
      setIsOpen(false);
    }
  };

  return (
    <nav 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-8 flex items-center justify-between",
        scrolled ? "h-16 bg-brand-bg/80 backdrop-blur-md border-b border-brand-border" : "h-20 bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-3 group">
          <div className="w-8 h-8 rounded-lg bg-linear-to-tr from-brand-accent to-brand-purple flex items-center justify-center font-bold text-white shadow-lg shadow-orange-500/20 group-hover:scale-110 transition-transform">
            KS
          </div>
          <span className="font-display font-medium tracking-tight text-brand-text">
            Keshav Prasad Singh <span className="text-brand-muted ml-1 font-normal">/ PM</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              onClick={(e) => scrollToSection(e, link.href)}
              className="text-sm font-medium text-brand-muted hover:text-brand-text transition-colors relative"
            >
              {link.name}
            </Link>
          ))}
          <a 
            href="https://drive.google.com/file/d/1Lo8HMxtW0J4XmYtyl_Qrm1bJWMDyNCTP/view?usp=sharing" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="px-4 py-2 bg-brand-accent/10 border border-brand-accent/20 rounded-full text-sm font-medium text-brand-accent hover:bg-brand-accent/20 transition-all active:scale-95 inline-block"
          >
            Resume.pdf
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-brand-text"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 glass border-t border-brand-border p-6 md:hidden"
          >
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className="text-lg font-medium text-brand-muted hover:text-brand-text transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <a 
                href="https://drive.google.com/file/d/1Lo8HMxtW0J4XmYtyl_Qrm1bJWMDyNCTP/view?usp=sharing" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-lg font-medium text-brand-accent hover:text-brand-text transition-colors"
              >
                Resume.pdf
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
