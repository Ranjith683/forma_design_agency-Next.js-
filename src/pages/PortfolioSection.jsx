// src/pages/PortfolioSection.jsx
// ─────────────────────────────────────────────
// Portfolio Section
// - 6 project cards in a grid layout
// - Each card: thumbnail, title, category
// - Hover effects with overlay animation
// - Scroll-triggered fade-in
// ─────────────────────────────────────────────

import { useState, useEffect, useRef } from 'react';
import './PortfolioSection.css';

// ── Project Data ──────────────────────────────
// span: "large" = takes 2 columns, "small" = 1 column
const PROJECTS = [
  {
    id: 1,
    title: 'Luminary App',
    category: 'UI/UX Design',
    emoji: '🌟',
    color: '#ff5733',
    accent: '#ff8c69',
    span: 'large',
  },
  {
    id: 2,
    title: 'Pulse Branding',
    category: 'Brand Identity',
    emoji: '⚡',
    color: '#7c3aed',
    accent: '#a78bfa',
    span: 'small',
  },
  {
    id: 3,
    title: 'Nexus Platform',
    category: 'Web Development',
    emoji: '🌐',
    color: '#0ea5e9',
    accent: '#38bdf8',
    span: 'small',
  },
  {
    id: 4,
    title: 'Vanta Commerce',
    category: 'Digital Marketing',
    emoji: '🛒',
    color: '#10b981',
    accent: '#34d399',
    span: 'small',
  },
  {
    id: 5,
    title: 'Orbit Dashboard',
    category: 'UI/UX Design',
    emoji: '📊',
    color: '#f59e0b',
    accent: '#fbbf24',
    span: 'small',
  },
  {
    id: 6,
    title: 'Echo Identity',
    category: 'Brand Identity',
    emoji: '🎨',
    color: '#ec4899',
    accent: '#f472b6',
    span: 'large',
  },
];

// ── Single Project Card ────────────────────────
function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);
  const cardRef = useRef(null);

  // Scroll-triggered visibility
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  const isLarge = project.span === 'large';

  return (
    <div
      ref={cardRef}
      className={`project-card ${isLarge ? 'project-card--large' : ''} ${visible ? 'project-card--visible' : ''}`}
      style={{
        transitionDelay: `${index * 0.1}s`,
        background: `linear-gradient(135deg, ${project.color}22 0%, ${project.accent}11 100%)`,
        borderColor: hovered ? project.color : 'rgba(255,255,255,0.08)',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Glow background on hover */}
      <div
        className="project-card__glow"
        style={{
          opacity: hovered ? 0.15 : 0.07,
          background: `radial-gradient(circle at 70% 50%, ${project.color} 0%, transparent 60%)`,
        }}
      />

      {/* Emoji decoration (top-right) */}
      <div
        className="project-card__emoji"
        style={{
          fontSize: isLarge ? '72px' : '52px',
          opacity: hovered ? 0.3 : 0.12,
          transform: hovered ? 'scale(1.1) rotate(10deg)' : 'scale(1) rotate(0deg)',
        }}
      >
        {project.emoji}
      </div>

      {/* Category pill (top-left) */}
      <div
        className="project-card__category"
        style={{
          color: project.accent,
          background: `${project.color}22`,
          border: `1px solid ${project.color}44`,
        }}
      >
        {project.category.toUpperCase()}
      </div>

      {/* Bottom content: title + CTA */}
      <div className="project-card__bottom">
        <h3
          className="project-card__title"
          style={{ fontSize: isLarge ? '28px' : '20px' }}
        >
          {project.title}
        </h3>

        {/* "View Case Study" link (shown on hover) */}
        <div
          className="project-card__cta"
          style={{
            opacity: hovered ? 1 : 0,
            transform: hovered ? 'translateY(0)' : 'translateY(8px)',
            color: project.accent,
          }}
        >
          View Case Study →
        </div>
      </div>

      {/* Hover border glow overlay */}
      <div
        className="project-card__border-glow"
        style={{
          borderColor: project.color,
          opacity: hovered ? 0.6 : 0,
        }}
      />
    </div>
  );
}

// ── Section Component ──────────────────────────
function PortfolioSection() {
  const [titleVisible, setTitleVisible] = useState(false);
  const titleRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setTitleVisible(true); },
      { threshold: 0.2 }
    );
    if (titleRef.current) observer.observe(titleRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="portfolio section-wrapper" id="portfolio">

      {/* Section Header */}
      <div
        ref={titleRef}
        className={`section-header ${titleVisible ? 'animate-visible' : 'animate-hidden'}`}
      >
        <span className="section-label">✦ OUR WORK</span>
        <h2 className="section-title">
          Selected <span className="highlight">Projects</span>
        </h2>
        <p className="section-subtitle">
          A curated showcase of work we're proud of — from startups to global brands.
        </p>
      </div>

      {/* Grid */}
      <div className="portfolio__grid">
        {PROJECTS.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
          />
        ))}
      </div>

    </section>
  );
}

export default PortfolioSection;
