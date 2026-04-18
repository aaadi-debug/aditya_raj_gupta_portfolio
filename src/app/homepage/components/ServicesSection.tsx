'use client';
import React, { useEffect, useRef } from 'react';

interface Service {
  icon: React.ReactNode;
  title: string;
  description: string;
  tags: string[];
  color: string;
}

const SERVICES: Service[] = [
  {
    title: 'Frontend Development',
    description: 'Pixel-perfect, accessible UIs built with React and Next.js. Fast load times, smooth animations, and responsive designs that work on every device.',
    tags: ['React', 'Next.js', 'TypeScript/JavaScript', 'Tailwind'],
    color: '#4F8EFF',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
      </svg>
    ),
  },
  {
    title: 'Full-Stack Development',
    description: 'End-to-end product development — from database schema to deployed frontend. Node.js APIs, authentication, and cloud deployment.',
    tags: ['Node.js', 'Express', 'MongoDB', 'MySQL'],
    color: '#9D7FEA',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
      </svg>
    ),
  },
  {
    title: 'Performance Optimization',
    description: 'Diagnose and fix slow web apps. Code splitting, lazy loading, caching, Core Web Vitals tuning — delivering 20–30% speed improvements.',
    tags: ['Lighthouse', 'Web Vitals', 'Caching', 'SSR'],
    color: '#34D399',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
      </svg>
    ),
  },
  {
    title: 'Website Redesign',
    description: 'Transform outdated websites into modern, conversion-focused experiences. Improved UX, updated visual systems, and measurable engagement lifts.',
    tags: ['UI/UX', 'Figma', 'React', 'SEO'],
    color: '#F59E0B',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>
      </svg>
    ),
  },
  {
    title: 'API Integration',
    description: 'Seamlessly connect your product to third-party services. Payment gateways, CMS platforms, analytics tools, and custom REST or GraphQL APIs.',
    tags: ['REST', 'Stripe', 'Postman'],
    color: '#F87171',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
      </svg>
    ),
  },
];

export default function ServicesSection() {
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
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="py-24 lg:py-32 px-5 sm:px-8"
      style={{ background: 'var(--bg-surface)' }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 reveal">
          <p className="section-label mb-3">// what I offer</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
            Services &amp;{' '}
            <span className="gradient-text font-display italic">Expertise</span>
          </h2>
          <p className="text-base max-w-xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            From concept to deployment, I cover the full engineering stack with a focus on quality and performance.
          </p>
          <div className="section-divider mt-4" />
        </div>

        {/* Asymmetric grid: 2 + 3 */}
        <div className="grid md:grid-cols-2 gap-5 mb-5">
          {SERVICES.slice(0, 2).map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {SERVICES.slice(2).map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i + 2} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <div className={`service-card p-6 lg:p-8 reveal reveal-delay-${(index % 5) + 1}`}>
      {/* Icon */}
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
        style={{
          background: `${service.color}15`,
          color: service.color,
          border: `1px solid ${service.color}30`,
        }}
      >
        {service.icon}
      </div>

      <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
        {service.title}
      </h3>
      <p className="text-sm leading-relaxed mb-5" style={{ color: 'var(--text-secondary)' }}>
        {service.description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5">
        {service.tags.map((tag) => (
          <span key={tag} className="tech-badge">{tag}</span>
        ))}
      </div>
    </div>
  );
}