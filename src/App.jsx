import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig, AnimatePresence } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import FloatingDock from './components/layout/FloatingDock';
import Preloader from './components/Preloader';
import Toast from './components/Toast';
import { ThemeProvider } from './context/ThemeContext';

import Home from './pages/Home';
import Projects from './pages/Projects';
import ProjectCaseStudy from './pages/ProjectCaseStudy';
import Experience from './pages/Experience';
import Achievements from './pages/Achievements';
import Contact from './pages/Contact';

export default function App() {
  const [toast, setToast] = useState(null);
  const [preloaderDone, setPreloaderDone] = useState(false);
  const location = useLocation();
  const isProjectCaseStudy = location.pathname.startsWith('/projects/') && location.pathname !== '/projects/';

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const showToast = (toastData) => {
    setToast(toastData);
    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <Preloader onComplete={() => setPreloaderDone(true)} />
        <div className="min-h-screen bg-[#f7f6f5] dark:bg-[#0a0404] bg-ambient text-[#110b0c] dark:text-white relative flex flex-col justify-between selection:bg-[#e6192e] selection:text-white transition-colors duration-300">
          <div className="relative z-10 flex flex-col min-h-screen justify-between">
            {!isProjectCaseStudy && <Navbar />}

            <main className="flex-1 w-full">
              <AnimatePresence mode="wait">
                <Routes location={location} key={location.pathname}>
                  <Route path="/" element={<Home onToast={showToast} preloaderDone={preloaderDone} />} />
                  <Route path="/projects" element={<Projects onToast={showToast} />} />
                  <Route path="/projects/:id" element={<ProjectCaseStudy />} />
                  <Route path="/design" element={<Projects initialTab="design" onToast={showToast} />} />
                  <Route path="/about" element={<Experience onToast={showToast} />} />
                  <Route path="/experience" element={<Experience onToast={showToast} />} />
                  <Route path="/achievements" element={<Achievements onToast={showToast} />} />
                  <Route path="/contact" element={<Contact onToast={showToast} />} />
                  <Route path="*" element={<Home onToast={showToast} />} />
                </Routes>
              </AnimatePresence>
            </main>

            <Footer />
            <FloatingDock />
          </div>

          <Toast toast={toast} onClose={() => setToast(null)} />
        </div>
      </MotionConfig>
    </ThemeProvider>
  );
}
