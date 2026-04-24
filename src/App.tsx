import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navigation } from '@/src/components/Navigation';
import { Home } from '@/src/pages/Home';
import { CaseStudyDetail } from '@/src/pages/CaseStudyDetail';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-brand-bg text-brand-text selection:bg-brand-accent selection:text-white">
        <Navigation />
        
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/project/:id" element={<CaseStudyDetail />} />
          </Routes>
        </AnimatePresence>
      </div>
    </Router>
  );
}
