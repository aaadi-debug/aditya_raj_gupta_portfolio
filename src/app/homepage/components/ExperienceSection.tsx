'use client';
import React, { useEffect, useRef } from 'react';

interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  type: string;
  highlights: string[];
  accentColor: string;
  logo: string;
}

const EXPERIENCES: Experience[] = [
  {
    company: 'Tata Consultancy Services (TCS)',
    role: 'Software Engineer',
    period: 'Jan 2022 – Present',
    location: 'India (Hybrid)',
    type: 'Full-Time',
    accentColor: '#4F8EFF',
    logo: '🏢',
    highlights: [
      'Reduced API response time by 20–30% through targeted query optimization and request batching, directly improving page load performance for end users.',
      'Integrated complex frontend modules with backend REST APIs across a multi-team enterprise project spanning 5+ application modules.',
      'Collaborated with cross-functional teams (QA, backend, DevOps) to debug and resolve high-priority production incidents, maintaining system stability.',
      'Handled Linux server deployments and monitoring for production environments, ensuring uptime and environment configuration consistency.',
    ],
  },
  {
    company: 'Rapid Digital Growth',
    role: 'Frontend Developer',
    period: 'Mar 2021 – Dec 2021',
    location: 'Remote',
    type: 'Contract',
    accentColor: '#9D7FEA',
    logo: '🚀',
    highlights: [
      'Architected and shipped scalable, responsive frontend applications in React.js, Next.js, and Tailwind CSS for 8+ client projects, from requirements to production deployment',
      'Implemented Next.js SSR/SSG for SEO-optimized pages, improving Lighthouse scores by 20–35% and reducing time-to-interactive for content-heavy sites.',
      'Built a reusable UI component library used across 4+ projects, cutting average feature development time by approximately 30% and improving cross-project consistency.',
      'Integrated REST APIs, implemented JWT/OAuth authentication flows, and optimized client-side state management using React Context and hooks.',
      'Collaborated directly with designers and backend engineers in an agile setup, delivering production-grade features on tight startup timelines.',
    ],
  },
];

export default function ExperienceSection() {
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
      id="experience"
      ref={sectionRef}
      className="py-24 lg:py-32 px-5 sm:px-8"
      style={{ background: 'var(--bg-surface)' }}
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 reveal">
          <p className="section-label mb-3">// work history</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
            Where I've Made an{' '}
            <span className="gradient-text font-display italic">Impact</span>
          </h2>
          <div className="section-divider mt-4" />
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-6 top-0 bottom-0 w-px hidden sm:block"
            style={{ background: 'linear-gradient(to bottom, rgba(79,142,255,0.4), rgba(157,127,234,0.2), transparent)' }}
          />

          <div className="space-y-10">
            {EXPERIENCES.map((exp, i) => (
              <div key={exp.company} className={`reveal reveal-delay-${i + 1} relative`}>
                {/* Timeline dot */}
                <div
                  className="hidden sm:block absolute left-[18px] top-6 w-4 h-4 rounded-full -translate-x-1/2 z-10 pulse-glow"
                  style={{
                    background: `linear-gradient(135deg, ${exp.accentColor}, #9D7FEA)`,
                    boxShadow: `0 0 0 4px ${exp.accentColor}20`,
                  }}
                />

                {/* Card */}
                <div
                  className="sm:ml-16 gradient-border p-6 lg:p-8 relative"
                  style={{ background: 'var(--bg-card)' }}
                >
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
                    <div className="flex items-start gap-4">
                      <div
                        className="text-2xl w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ background: `${exp.accentColor}15`, border: `1px solid ${exp.accentColor}30` }}
                      >
                        {exp.logo}
                      </div>
                      <div>
                        <h3 className="text-lg font-bold mb-0.5" style={{ color: 'var(--text-primary)' }}>
                          {exp.role}
                        </h3>
                        <p className="font-semibold text-sm" style={{ color: exp.accentColor }}>
                          {exp.company}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col sm:items-end gap-1.5 flex-shrink-0">
                      <span
                        className="text-xs font-mono-custom font-bold px-3 py-1 rounded-full w-fit"
                        style={{
                          background: `${exp.accentColor}15`,
                          color: exp.accentColor,
                          border: `1px solid ${exp.accentColor}30`,
                        }}
                      >
                        {exp.type}
                      </span>
                      <p className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                        {exp.period}
                      </p>
                      <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                        📍 {exp.location}
                      </p>
                    </div>
                  </div>

                  {/* Highlights */}
                  <ul className="space-y-3">
                    {exp.highlights.map((point, j) => (
                      <li key={j} className="flex gap-3 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                        <span
                          className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                          style={{ background: exp.accentColor }}
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}