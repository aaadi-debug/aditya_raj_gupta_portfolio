'use client';
import Image from 'next/image';
import React, { useEffect, useRef } from 'react';

interface TechItem {
  name: string;
  category: string;
  color: string;
  bgColor: string;
  icon: string;
}

const TECH_STACK: TechItem[] = [
  // Frontend
  {
    name: 'React', category: 'Frontend', color: '#61DAFB', bgColor: 'rgba(97,218,251,0.1)',
    icon: '/assets/icons/react.svg',
  },
  {
    name: 'Next.js (SSR/SSG)', category: 'Frontend', color: '#FFFFFF', bgColor: 'rgba(255,255,255,0.08)',
    icon: '/assets/icons/nextjs.svg',
  },
  {
    name: 'TypeScript', category: 'Frontend', color: '#3178C6', bgColor: 'rgba(49,120,198,0.1)',
    icon: '/assets/icons/typescript.svg',
  },
  {
    name: 'JavaScript', category: 'Frontend', color: '#F7DF1E', bgColor: 'rgba(247,223,30,0.1)',
    icon: '/assets/icons/javascript.svg',
  },
  {
    name: 'HTML', category: 'Frontend', color: '#E34F26', bgColor: 'rgba(227,79,38,0.1)',
    icon: '/assets/icons/html-5.svg',
  },
  {
    name: 'CSS', category: 'Frontend', color: '#1572B6', bgColor: 'rgba(21,114,182,0.1)',
    icon: '/assets/icons/css-3.svg',
  },
  {
    name: 'Tailwind', category: 'Frontend', color: '#38BDF8', bgColor: 'rgba(56,189,248,0.1)',
    icon: '/assets/icons/tailwind.svg',

  },
  {
    name: 'Bootstrap', category: 'Frontend', color: '#7952B3', bgColor: 'rgba(121,82,179,0.1)',
    icon: '/assets/icons/bootstrap.svg',
  },
  {
    name: 'jQuery', category: 'Frontend', color: '#0769AD', bgColor: 'rgba(7,105,173,0.1)',
    icon: '/assets/icons/jquery.svg',
  },
  {
    name: 'Angular', category: 'Frontend', color: '#DD0031', bgColor: 'rgba(221,0,49,0.1)',
    icon: '/assets/icons/angular.svg',
  },

  // Backend
  {
    name: 'Node.js', category: 'Backend', color: '#68A063', bgColor: 'rgba(104,160,99,0.1)',
    icon: '/assets/icons/node-js.svg',
  },
  {
    name: 'Express', category: 'Backend', color: '#FFFFFF', bgColor: 'rgba(255,255,255,0.06)',
    icon: '/assets/icons/express-js.svg',
  },
  {
    name: 'Java', category: 'Backend', color: '#ED8B00', bgColor: 'rgba(237,139,0,0.1)',
    icon: '/assets/icons/java.svg',
  },
  {
    name: 'Spring Boot', category: 'Backend', color: '#6DB33F', bgColor: 'rgba(109,179,63,0.1)',
    icon: '/assets/icons/springboot.svg',
  },

  // Database
  {
    name: 'MongoDB', category: 'Database', color: '#47A248', bgColor: 'rgba(71,162,72,0.1)',
    icon: '/assets/icons/mongodb.svg',
  },
  {
    name: 'MySQL', category: 'Database', color: '#4479A1', bgColor: 'rgba(68,121,161,0.1)',
    icon: '/assets/icons/mysql.svg',
  },

  // Tools
  {
    name: 'WordPress', category: 'Tools', color: '#21759B', bgColor: 'rgba(33,117,155,0.1)',
    icon: '/assets/icons/wordpress.svg',
  },
  {
    name: 'Shopify', category: 'Tools', color: '#95BF47', bgColor: 'rgba(149,191,71,0.1)',
    icon: '/assets/icons/shopify.svg',
  },
  {
    name: 'GitHub', category: 'Tools', color: '#F05032', bgColor: 'rgba(240,80,50,0.1)',
    icon: '/assets/icons/github.svg',
  },
  {
    name: 'Linux', category: 'Tools', color: '#FCC624', bgColor: 'rgba(252,198,36,0.1)',
    icon: '/assets/icons/linux.svg',
  },
  {
    name: 'Postman', category: 'Tools', color: '#FF6C37', bgColor: 'rgba(255,108,55,0.1)',
    icon: '/assets/icons/postman.svg',
  },
  {
    name: 'n8n', category: 'Tools', color: '#EA4B71', bgColor: 'rgba(234,75,113,0.1)',
    icon: '/assets/icons/n8n.svg',
  },
  {
    name: 'Figma', category: 'Tools', color: '#F24E1E', bgColor: 'rgba(242,78,30,0.1)',
    icon: '/assets/icons/figma.svg',
  },
];

const CATEGORIES = ['Frontend', 'Backend', 'Database', 'Tools'];

export default function TechStackSection() {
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
      id="stack"
      ref={sectionRef}
      className="py-24 px-5 sm:px-8"
      style={{ background: 'var(--bg-surface)' }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 reveal">
          <p className="section-label mb-3">// tech stack</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
            Tools I Build With
          </h2>
          <p className="text-base max-w-xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            A curated set of technologies I use to build fast, scalable, and maintainable software.
          </p>
          <div className="section-divider mt-4" />
        </div>

        {CATEGORIES.map((category, catIdx) => (
          <div key={category} className={`mb-12 reveal reveal-delay-${catIdx + 1}`}>
            <div className="flex items-center gap-3 mb-6">
              <span
                className="font-mono-custom text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full"
                style={{
                  color: '#4F8EFF',
                  background: 'rgba(79,142,255,0.1)',
                  border: '1px solid rgba(79,142,255,0.2)',
                }}
              >
                {category}
              </span>
              <div className="flex-1 h-px" style={{ background: 'var(--border-subtle)' }} />
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3">
              {TECH_STACK.filter((t) => t.category === category).map((tech) => (
                <div
                  key={tech.name}
                  className="tech-item"
                  style={{ '--tech-color': tech.color } as React.CSSProperties}
                >
                  <div
                    className="tech-icon-glow w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300"
                    style={{ background: tech.bgColor }}
                  >
                    {/* {tech.icon} */}
                    <Image
                      src={tech.icon}
                      alt={`${tech.name} logo`}
                      width={48}
                      height={48}
                      className="object-contain"
                      // Optional: if you want the color to affect it (works better with some SVGs)
                      style={{ filter: `drop-shadow(0 0 8px ${tech.color})` }}
                    />
                  </div>
                  <span
                    className="text-xs font-semibold text-center"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}