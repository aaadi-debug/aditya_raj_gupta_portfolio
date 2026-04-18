'use client';
import React, { useEffect, useRef, useState } from 'react';

interface Achievement {
  value: number;
  suffix: string;
  prefix?: string;
  label: string;
  description: string;
  icon: string;
  color: string;
}

const ACHIEVEMENTS: Achievement[] = [
  {
    value: 8,
    suffix: '+',
    label: 'Projects Shipped',
    description: 'Production-ready apps across e-commerce, EdTech, and enterprise domains',
    icon: '🚀',
    color: '#4F8EFF',
  },
  {
    value: 30,
    suffix: '%',
    label: 'Faster Development',
    description: 'Reusable component libraries and design systems cut iteration cycles by 30%',
    icon: '⚡',
    color: '#9D7FEA',
  },
  {
    value: 30,
    suffix: '%',
    label: 'Performance Boost',
    description: 'API optimizations and frontend tuning delivering 20–30% speed improvements',
    icon: '📈',
    color: '#34D399',
  },
  {
    value: 35,
    suffix: '%',
    label: 'SEO Improvement',
    description: 'Technical SEO and Core Web Vitals optimization lifting organic rankings',
    icon: '🎯',
    color: '#F59E0B',
  },
];

function AnimatedCounter({ target, suffix, prefix, color, duration = 1800 }: {
  target: number;
  suffix: string;
  prefix?: string;
  color: string;
  duration?: number;
}) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let startTime: number;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // cubic ease-out
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [started, target, duration]);

  return (
    <span
      ref={ref}
      className="text-5xl lg:text-6xl font-bold font-display"
      style={{ color }}
    >
      {prefix}{count}{suffix}
    </span>
  );
}

export default function AchievementsSection() {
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
      id="achievements"
      ref={sectionRef}
      className="py-24 lg:py-32 px-5 sm:px-8 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 50% at 50% 50%, rgba(79,142,255,0.05) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16 reveal">
          <p className="section-label mb-3">// by the numbers</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
            Measurable Results,{' '}
            <span className="gradient-text font-display italic">Every Time</span>
          </h2>
          <p className="text-base max-w-xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            Numbers that reflect real engineering decisions, not estimates.
          </p>
          <div className="section-divider mt-4" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ACHIEVEMENTS.map((item, i) => (
            <div
              key={item.label}
              className={`stat-card-aditya p-8 text-center reveal reveal-delay-${i + 1} relative overflow-hidden`}
            >
              {/* Background glow */}
              <div
                className="absolute inset-0 pointer-events-none opacity-0 hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(ellipse at center, ${item.color}10 0%, transparent 70%)`,
                }}
              />

              <div className="text-4xl mb-4">{item.icon}</div>

              <AnimatedCounter
                target={item.value}
                suffix={item.suffix}
                prefix={item.prefix}
                color={item.color}
              />

              <h3 className="text-base font-bold mt-2 mb-2" style={{ color: 'var(--text-primary)' }}>
                {item.label}
              </h3>

              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}