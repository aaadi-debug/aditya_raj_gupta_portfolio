'use client';
import React, { useEffect, useRef, useState } from 'react';
import AppImage from '@/components/ui/AppImage';

interface Project {
  title: string;
  description: string;
  longDesc: string;
  stack: string[];
  image: string;
  imageAlt: string;
  liveUrl: string;
  githubUrl: string;
  accentColor: string;
  label: string;
}

const PROJECTS: Project[] = [
  {
    title: 'Craftorium',
    description: 'Multivendor E-Commerce Platform',
    longDesc:
      'A full-featured multivendor marketplace enabling vendors to manage their storefronts, products, and orders. Built with real-time inventory, Stripe integration, and an admin dashboard for platform governance.',
    stack: ['Next.js', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Tailwind'],
    image: "/assets/images/craftorium.png",
    imageAlt: 'Bright e-commerce storefront interface on laptop screen, clean white background, product grid layout, well-lit office environment',
    liveUrl: 'https://craftoriumindia.in/',
    githubUrl: 'https://craftoriumindia.in/',
    accentColor: '#4F8EFF',
    label: 'E-Commerce'
  },
  {
    title: 'Siksha Helpline',
    description: 'Learning Management System',
    longDesc:
      'A comprehensive LMS for educational institutions featuring course creation, video streaming, live quizzes, progress tracking, and a student portal. Reduced page load times by 28% through Next.js SSR.',
    stack: ['React', 'Next.js', 'Express', 'MySQL', 'TypeScript'],
    image: "/assets/images/siksha_helpline.png",
    imageAlt: 'Student studying at desk with laptop showing course content, bright airy room, warm natural light from window, open books',
    liveUrl: 'https://www.sikshahelpline.com/',
    githubUrl: 'https://www.sikshahelpline.com/',
    accentColor: '#9D7FEA',
    label: 'EdTech'
  },
  {
    title: 'International Gift Store',
    description: 'Global Gift E-Commerce',
    longDesc:
      'Cross-border gift delivery platform with multi-currency checkout, country-specific gift curation, and automated shipping calculations. Achieved 35% improvement in SEO rankings through structured data and SSR.',
    stack: ['Next.js', 'Node.js', 'MongoDB', 'Tailwind', 'REST APIs'],
    image: "/assets/images/international_gift.png",
    imageAlt: 'Colorful gift boxes and wrapped presents on bright white surface, warm festive lighting, cheerful product display',
    liveUrl: 'https://internationalgift.in/',
    githubUrl: 'https://internationalgift.in/',
    accentColor: '#34D399',
    label: 'Global Commerce'
  },
  {
    title: 'Date Delight',
    description: 'Premium Dry Fruits & Dates E-Commerce',
    longDesc:
      'A modern e-commerce platform specializing in premium quality dates and dry fruits. Features clean product categorization, smooth browsing experience, and mobile-first design. Focused on brand storytelling, high-conversion product pages, and trust-building UI for health-conscious consumers.',
    stack: ['WordPress', 'WooCommerce', 'Elementor', 'CSS', 'JavaScript'],
    image: "/assets/images/date_delight.png",
    imageAlt: 'Premium dry fruits and dates displayed in elegant bowls, warm lighting, minimal luxury food branding aesthetic',
    liveUrl: 'https://datedelight.co.in/',
    githubUrl: 'https://datedelight.co.in/',
    accentColor: '#C08457',
    label: 'E-Commerce'
  },
  {
    title: 'Trip Makers',
    description: 'Travel Booking & Destination Platform',
    longDesc:
      'A dynamic travel website offering curated tour packages, destination exploration, and booking inquiry system. Includes interactive destination pages, itinerary presentation, and customer engagement features like reviews and inquiry forms. Built for scalability with backend integration and dynamic content handling.',
    stack: ['WordPress', 'Elementor', 'Custom CSS', 'JavaScript'],
    image: "/assets/images/tripmakers.png",
    imageAlt: 'Travel website showing scenic destinations, mountains and beaches on laptop screen, vibrant colors, wanderlust theme',
    liveUrl: 'https://tripmakers.in/',
    githubUrl: 'https://tripmakers.in/',
    accentColor: '#38BDF8',
    label: 'Travel Tech'
  },
  {
    title: 'Gehen',
    description: 'Luxury Jewelry E-Commerce',
    longDesc:
      'A premium jewelry e-commerce platform showcasing elegant collections with a focus on aesthetics and user experience. Includes product variations, refined UI design, and high-end branding. Optimized for showcasing luxury products with attention to typography, spacing, and visual storytelling.',
    stack: ['Shopify', 'Vue.js', 'Svelte', 'Custom CSS'],
    image: "/assets/images/gehen.png",
    imageAlt: 'Luxury jewelry pieces including rings and necklaces on soft neutral background, high-end fashion photography style',
    liveUrl: 'https://gehen.in/',
    githubUrl: 'https://gehen.in/',
    accentColor: '#EAB308',
    label: 'Luxury E-Commerce'
  }
];


function ProjectCard({ project, index }: { project: Project; index: number; }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / centerY * -5;
    const rotateY = (x - centerX) / centerX * 5;
    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) translateY(0)';
  };

  return (
    <div
      ref={cardRef}
      className={`project-card tilt-card reveal reveal-delay-${index + 1}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transition: 'transform 0.15s ease, border-color 0.35s ease, box-shadow 0.35s ease' }}>

      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <AppImage
          src={project.image}
          alt={project.imageAlt}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105" />

        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to bottom, transparent 40%, rgba(8,11,20,0.85) 100%)`
          }} />

        {/* Label */}
        <div className="absolute top-4 left-4">
          <span
            className="text-xs font-mono-custom font-bold px-3 py-1 rounded-full"
            style={{
              background: `${project.accentColor}`,
              color: ' #ffffff',
              border: `1px solid ${project.accentColor}40`
            }}>

            {project.label}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold mb-1" style={{ color: 'var(--text-primary)' }}>
          {project.title}
        </h3>
        <p
          className="text-xs font-mono-custom mb-3"
          style={{ color: project.accentColor }}>

          {project.description}
        </p>
        <p className="text-sm leading-relaxed mb-5" style={{ color: 'var(--text-secondary)' }}>
          {project.longDesc}
        </p>

        {/* Stack badges */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.stack.map((tech) =>
            <span key={tech} className="tech-badge">{tech}</span>
          )}
        </div>

        {/* Action buttons */}
        <div className="flex gap-3">
          <a
            href={project.liveUrl}
            className="btn-primary flex-1 py-2.5 text-sm flex items-center justify-center gap-1.5"
            target="_blank"
            rel="noopener noreferrer">

            Live Demo
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="7" y1="17" x2="17" y2="7" /><polyline points="7 7 17 7 17 17" />
            </svg>
          </a>
          <a
            href={project.githubUrl}
            className="btn-secondary flex-1 py-2.5 text-sm flex items-center justify-center gap-1.5"
            target="_blank"
            rel="noopener noreferrer">

            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
            </svg>
            GitHub
          </a>
        </div>
      </div>
    </div>);

}

export default function ProjectsSection() {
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
      id="projects"
      ref={sectionRef}
      className="py-24 lg:py-32 px-5 sm:px-8">

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 reveal">
          <p className="section-label mb-3">// selected work</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
            Projects That{' '}
            <span className="gradient-text font-display italic">Ship</span>
          </h2>
          <p className="text-base max-w-xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            Real-world applications built with production-grade architecture, performance-first mindset, and measurable outcomes.
          </p>
          <div className="section-divider mt-4" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, i) =>
            <ProjectCard key={project.title} project={project} index={i} />
          )}
        </div>

        {/* <div className="text-center mt-12 reveal">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-2 px-8 py-3.5 text-sm">
            
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
            </svg>
            View All on GitHub
          </a>
        </div> */}
      </div>
    </section>);

}