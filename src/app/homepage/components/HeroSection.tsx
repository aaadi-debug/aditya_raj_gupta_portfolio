'use client';
import React, { useEffect, useRef, useState } from 'react';

const TYPING_STRINGS = [
  'Scalable Web Applications',
  'High-Performance UIs',
  'Full-Stack Solutions',
  'React & Next.js Apps',
  'AI Agnets & Chatbots',
];

export default function HeroSection() {
  const [displayText, setDisplayText] = useState('');
  const [stringIndex, setStringIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  // Typing effect
  useEffect(() => {
    const current = TYPING_STRINGS[stringIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && charIndex < current.length) {
      timeout = setTimeout(() => {
        setDisplayText(current.slice(0, charIndex + 1));
        setCharIndex((c) => c + 1);
      }, 60);
    } else if (!deleting && charIndex === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && charIndex > 0) {
      timeout = setTimeout(() => {
        setDisplayText(current.slice(0, charIndex - 1));
        setCharIndex((c) => c - 1);
      }, 35);
    } else if (deleting && charIndex === 0) {
      setDeleting(false);
      setStringIndex((s) => (s + 1) % TYPING_STRINGS.length);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, stringIndex]);

  // Cursor parallax
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const x = (clientX / innerWidth - 0.5) * 30;
      const y = (clientY / innerHeight - 0.5) * 20;

      const blobs = hero.querySelectorAll<HTMLElement>('.blob');
      blobs.forEach((blob, i) => {
        const factor = i === 0 ? 1 : i === 1 ? -0.7 : 0.5;
        blob.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
      });
    };

    hero.addEventListener('mousemove', handleMouseMove);
    return () => hero.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center pt-16 overflow-hidden animated-gradient-bg"
    >
      {/* Noise overlay */}
      <div className="noise-overlay" />

      {/* Blobs */}
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="blob blob-3" />

      {/* Grid lines */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(79,142,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(79,142,255,0.04) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 w-full py-20 lg:py-32">
        <div className="max-w-4xl">
          {/* Status badge */}
          <div className="inline-flex items-center gap-2.5 mb-8 px-4 py-2 rounded-full glass-card border border-white/10 float-badge">
            <span className="w-2 h-2 rounded-full bg-emerald-400 pulse-glow" />
            <span className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
              Available for remote opportunities
            </span>
          </div>

          {/* Main heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-6xl font-bold leading-[1.08] tracking-tight mb-4" style={{ color: 'var(--text-primary)' }}>
            Building{' '}
            <span className="gradient-text font-display italic">
              {displayText}
              <span className="typing-cursor" />
            </span>
          </h1>

          {/* Sub heading */}
          <p
            className="text-lg sm:text-xl lg:text-2xl font-light mt-6 mb-10 max-w-2xl leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
          >
            Hi, I'm{' '}
            <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
              Aditya Raj Gupta
            </span>{' '}
            — a Frontend &amp; Full-Stack Engineer specializing in{' '}
            <span className="gradient-text-blue font-medium">React, Next.js &amp; TypeScript</span>{' '}
            with 3+ years of delivering enterprise-grade applications.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 mb-16">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn-primary px-7 py-3.5 text-base flex items-center gap-2"
            >
              View Projects
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="7" y1="17" x2="17" y2="7" /><polyline points="7 7 17 7 17 17" />
              </svg>
            </a>
            {/* <a
              href="mailto:adityaraj51202@gmail.com"
              className="btn-secondary px-7 py-3.5 text-base flex items-center gap-2"
            >
              Hire Me
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
              </svg>
            </a> */}
            <a
              href="/assets/files/aditya_gupta_resume.pdf"           // ← Change this to your actual resume file path
              download="Aditya_Raj_Gupta_Resume.pdf"   // Optional: custom filename when downloaded
              className="btn-secondary px-7 py-3.5 text-base flex items-center gap-2"
            >
              Download Resume
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
            </a>
          </div>

          {/* Floating stat badges */}
          <div className="flex flex-wrap gap-4">
            {[
              { label: 'Projects Shipped', value: '8+', color: '#4F8EFF' },
              { label: 'Years Experience', value: '3+', color: '#9D7FEA' },
              { label: 'Performance Boost', value: '30%', color: '#34D399' },
            ].map(({ label, value, color }, i) => (
              <div
                key={label}
                className="glass-card px-5 py-3 rounded-xl flex items-center gap-3"
                style={{ animationDelay: `${i * 0.8}s` }}
              >
                <span
                  className="text-2xl font-bold font-display"
                  style={{ color }}
                >
                  {value}
                </span>
                <span className="text-sm" style={{ color: 'var(--text-muted)' }}>
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="text-xs font-mono-custom tracking-widest uppercase" style={{ color: 'var(--text-muted)' }}>
          scroll
        </span>
        <div className="w-px h-10" style={{ background: 'linear-gradient(to bottom, var(--text-muted), transparent)' }} />
      </div>
    </section>
  );
}