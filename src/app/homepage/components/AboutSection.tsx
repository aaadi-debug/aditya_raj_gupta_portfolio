'use client';
import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';
import Image from 'next/image';

const STATS = [
{ value: '8+', label: 'Projects Shipped', icon: '🚀', color: '#4F8EFF' },
{ value: '3+', label: 'Years Experience', icon: '⚡', color: '#9D7FEA' },
{ value: '30%', label: 'Avg Performance Boost', icon: '📈', color: '#34D399' },
{ value: '20+', label: 'Tech Stack Items', icon: '🛠', color: '#F59E0B' }];


export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el) => {
              el.classList.add('visible');
            });
          }
        });
      },
      { threshold: 0.15 }
    );
    if (sectionRef?.current) observer?.observe(sectionRef?.current);
    return () => observer?.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-24 lg:py-32 px-5 sm:px-8">
      
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16 reveal">
          <p className="section-label mb-3">// about me</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
            The Engineer Behind the{' '}
            <span className="gradient-text font-display italic">Code</span>
          </h2>
          <div className="section-divider mt-4" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Photo + decorative */}
          <div className="reveal reveal-delay-1 relative">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] max-w-sm mx-auto lg:mx-0">
              <Image
                src="/assets/images/Aditya Raj Gupta.png"
                alt="Developer at desk with dual monitors, dark room with blue LED ambient light, coding environment"
                fill
                className="object-cover"
                priority />
              
              {/* Gradient overlay */}
              <div
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(to top, rgba(8,11,20,0.7) 0%, transparent 50%)'
                }} />
              
              {/* Floating badge */}
              <div className="absolute bottom-6 left-6 right-6 glass-card px-4 py-3 rounded-xl flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 pulse-glow flex-shrink-0" />
                <div>
                  <p className="text-xs font-mono-custom" style={{ color: 'var(--text-muted)' }}>Current Role</p>
                  <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>Software Developer @ TCS</p>
                </div>
              </div>
            </div>
            {/* Decorative glow */}
            <div
              className="absolute -top-8 -left-8 w-48 h-48 rounded-full pointer-events-none"
              style={{ background: 'radial-gradient(circle, rgba(79,142,255,0.12), transparent 70%)' }} />
            
          </div>

          {/* Right: Content */}
          <div className="space-y-6">
            <div className="reveal reveal-delay-2">
              <h3 className="text-2xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
                Crafting Digital Experiences That Scale
              </h3>
              <p className="text-base leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
                I'm a Frontend &amp; Full-Stack Engineer with 3+ years of experience in total. Currently, working at{' '}
                <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>Tata Consultancy Services (TCS)</span>,
                where I've contributed to enterprise-scale systems serving thousands of users daily.
              </p>
              <p className="text-base leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
                My specialization in <span className="gradient-text-blue font-medium">React, Next.js, and TypeScript</span> lets
                me build fast, accessible, and maintainable UIs. I've improved API response times by{' '}
                <span className="font-semibold" style={{ color: '#34D399' }}>20–30%</span> in my current organization and delivered 8+ client projects
                with measurable SEO and performance improvements as a freelancer.
              </p>
              <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Based in <span className="font-medium" style={{ color: 'var(--text-primary)' }}>India</span>,
                I'm open to remote opportunities worldwide and thrive in collaborative, product-focused teams.
              </p>
            </div>

            {/* Quick facts */}
            {/* <div className="reveal reveal-delay-3 flex flex-wrap gap-2 pt-2">
              {['Java', 'JavaScript', 'React', 'Next.js', 'TypeScript']?.map((tag) =>
              <span key={tag} className="tech-badge">{tag}</span>
              )}
            </div> */}

            {/* CTA row */}
            <div className="reveal reveal-delay-4 flex flex-wrap gap-3 pt-2">
              <a
                href="#contact"
                onClick={(e) => {
                  e?.preventDefault();
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-primary px-6 py-3 text-sm flex items-center gap-2">
                
                Get In Touch
              </a>
              <a
                href="#projects"
                onClick={(e) => {
                  e?.preventDefault();
                  document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-secondary px-6 py-3 text-sm">
                
                View Work
              </a>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-16">
          {STATS?.map(({ value, label, icon, color }, i) =>
          <div
            key={label}
            className={`stat-card-aditya p-6 text-center reveal reveal-delay-${i + 1}`}>
            
              <div className="text-3xl mb-2">{icon}</div>
              <div
              className="text-3xl font-bold font-display mb-1"
              style={{ color }}>
              
                {value}
              </div>
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                {label}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>);

}