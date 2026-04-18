'use client';
import React, { useEffect, useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/app/homepage/components/HeroSection';
import AboutSection from '@/app/homepage/components/AboutSection';
import TechStackSection from '@/app/homepage/components/TechStackSection';
import ProjectsSection from '@/app/homepage/components/ProjectsSection';
import ExperienceSection from '@/app/homepage/components/ExperienceSection';
import AchievementsSection from '@/app/homepage/components/AchievementsSection';
import ServicesSection from '@/app/homepage/components/ServicesSection';
import ContactSection from '@/app/homepage/components/ContactSection';

export default function Homepage() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  // Load saved theme
  useEffect(() => {
    const saved = localStorage.getItem('aditya-theme') as 'dark' | 'light' | null;
    if (saved) {
      setTheme(saved);
    }
  }, []);

  // Apply theme class to <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('light');
    } else {
      root.classList.remove('light');
    }
    localStorage.setItem('aditya-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  return (
    <div style={{ background: 'var(--bg-primary)', color: 'var(--text-primary)', minHeight: '100vh' }}>
      {/* Noise texture overlay */}
      <div className="noise-overlay" aria-hidden="true" />

      <Header theme={theme} onToggleTheme={toggleTheme} />

      <main>
        <HeroSection />
        <AboutSection />
        <TechStackSection />
        <ProjectsSection />
        <ExperienceSection />
        <AchievementsSection />
        <ServicesSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}