import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import RecruiterSnapshot from './components/RecruiterSnapshot';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Mindset from './components/Mindset';
import Achievements from './components/Achievements';
import GitHubSection from './components/GitHubSection';
import LeetCodeSection from './components/LeetCodeSection';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('dark');
    root.classList.remove('light', 'theme-violet', 'theme-orange', 'theme-lime');
    root.classList.add('theme-emerald');
    localStorage.removeItem('gokul_portfolio_theme');
    localStorage.removeItem('gokul_portfolio_color_theme');
  }, []);

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 transition-colors duration-300">
      
      {/* Navbar */}
      <Navbar openResumeModal={() => setIsResumeOpen(true)} />

      {/* Main Content Sections */}
      <main>
        <Hero openResumeModal={() => setIsResumeOpen(true)} />
        <RecruiterSnapshot />
        <Experience />
        <Projects />
        <Skills />
        <Mindset />
        <Achievements />
        <GitHubSection />
        <LeetCodeSection />
        <About />
        <Contact openResumeModal={() => setIsResumeOpen(true)} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Resume Viewer / Download Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

    </div>
  );
}
