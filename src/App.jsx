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
import ThemeSwitcher from './components/ThemeSwitcher';

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('gokul_portfolio_theme') || 'dark';
  });

  const [colorTheme, setColorTheme] = useState(() => {
    return localStorage.getItem('gokul_portfolio_color_theme') || 'emerald';
  });

  const [isResumeOpen, setIsResumeOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
    localStorage.setItem('gokul_portfolio_theme', theme);
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('theme-violet', 'theme-emerald', 'theme-orange', 'theme-lime');
    root.classList.add(`theme-${colorTheme}`);
    localStorage.setItem('gokul_portfolio_color_theme', colorTheme);
  }, [colorTheme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 dark:bg-zinc-950 dark:text-zinc-100 light:bg-slate-50 light:text-slate-900 transition-colors duration-300">
      
      {/* Navbar */}
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        colorTheme={colorTheme}
        openResumeModal={() => setIsResumeOpen(true)}
      />

      {/* Main Content Sections */}
      <main>
        <Hero colorTheme={colorTheme} openResumeModal={() => setIsResumeOpen(true)} />
        <RecruiterSnapshot colorTheme={colorTheme} />
        <Experience colorTheme={colorTheme} />
        <Projects colorTheme={colorTheme} />
        <Skills colorTheme={colorTheme} />
        <Mindset colorTheme={colorTheme} />
        <Achievements colorTheme={colorTheme} />
        <GitHubSection colorTheme={colorTheme} />
        <LeetCodeSection colorTheme={colorTheme} />
        <About colorTheme={colorTheme} />
        <Contact colorTheme={colorTheme} openResumeModal={() => setIsResumeOpen(true)} />
      </main>

      {/* Footer */}
      <Footer colorTheme={colorTheme} />

      {/* Interactive Live Color Theme Switcher */}
      <ThemeSwitcher
        currentTheme={colorTheme}
        onSelectTheme={setColorTheme}
      />

      {/* Resume Viewer / Download Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

    </div>
  );
}
