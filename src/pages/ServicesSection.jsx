// src/pages/ServicesSection.jsx
// ─────────────────────────────────────────────
// Services Section
// - 4 service cards
// - Each card: Icon, Title, Description, Tags
// - Hover animation on each card
// - Scroll-triggered fade-in using IntersectionObserver
// ─────────────────────────────────────────────

import { useState, useEffect, useRef } from 'react';
import './ServicesSection.css';

// ── Service Data ──────────────────────────────
// Each service has an icon, title, description, tags, and accent color
const SERVICES = [
  {
    icon: '◈',
    title: 'UI/UX Design',
    description:
      'We design intuitive, pixel-perfect interfaces that delight users and drive engagement through research-led design thinking.',
    tags: ['Figma', 'Prototyping', 'Research'],
    color: '#ff5733',
  },
  {
    icon: '⬡',
    title: 'Web Development',
    description:
      'From performant React apps to complex SaaS platforms — we build fast, scalable, and maintainable web experiences.',
    tags: ['React', 'Next.js', 'Node.js'],
    color: '#7c3aed',
  },
  {
    icon: '◎',
    title: 'Brand Identity',
    description:
      'Strategic branding that tells your story. Logos, systems, and guidelines that make your brand instantly recognizable.',
    tags: ['Logo', 'Typography', 'Guidelines'],
    color: '#0ea5e9',
  },
  {
    icon: '◉',
    title: 'Digital Marketing',
    description:
      'Data-driven campaigns across channels that grow your audience, boost conversions, and build lasting relationships.',
    tags: ['SEO', 'Ads', 'Analytics'],
    color: '#10b981',
  },
];

// ── Single Service Card ────────────────────────
function ServiceCard({ service, index }) {
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);
  const cardRef = useRef(null);

  // IntersectionObserver: trigger animation when card scrolls into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className={`service-card ${visible ? 'service-card--visible' : ''} ${hovered ? 'service-card--hovered' : ''}`}
      style={{
        // Staggered delay based on card index
        transitionDelay: `${index * 0.12}s`,
        borderColor: hovered ? service.color : 'rgba(255,255,255,0.08)',
        boxShadow: hovered ? `0 20px 60px ${service.color}22` : 'none',
        background: hovered ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.02)',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Icon */}
      <div
        className="service-card__icon"
        style={{
          color: service.color,
          background: `${service.color}18`,
          boxShadow: hovered ? `0 0 30px ${service.color}44` : 'none',
        }}
      >
        {service.icon}
      </div>

      {/* Title */}
      <h3 className="service-card__title">{service.title}</h3>

      {/* Description */}
      <p className="service-card__desc">{service.description}</p>

      {/* Tags */}
      <div className="service-card__tags">
        {service.tags.map((tag) => (
          <span
            key={tag}
            className="service-card__tag"
            style={{
              color: service.color,
              borderColor: `${service.color}44`,
              background: `${service.color}11`,
            }}
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Learn More arrow (visible on hover) */}
      <div
        className="service-card__arrow"
        style={{
          color: service.color,
          opacity: hovered ? 1 : 0,
          transform: hovered ? 'translateX(0)' : 'translateX(-10px)',
        }}
      >
        Learn More →
      </div>
    </div>
  );
}

// ── Section Component ──────────────────────────
function ServicesSection() {
  const [titleVisible, setTitleVisible] = useState(false);
  const titleRef = useRef(null);

  // Animate section header on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setTitleVisible(true); },
      { threshold: 0.2 }
    );
    if (titleRef.current) observer.observe(titleRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="services section-wrapper" id="services">

      {/* Section Header */}
      <div
        ref={titleRef}
        className={`section-header ${titleVisible ? 'animate-visible' : 'animate-hidden'}`}
      >
        <span className="section-label">✦ WHAT WE DO</span>
        <h2 className="section-title">
          Our <span className="highlight">Services</span>
        </h2>
        <p className="section-subtitle">
          End-to-end digital solutions crafted with precision, strategy, and creativity.
        </p>
      </div>

      {/* Cards Grid */}
      <div className="services__grid">
        {SERVICES.map((service, index) => (
          <ServiceCard
            key={service.title}
            service={service}
            index={index}
          />
        ))}
      </div>

    </section>
  );
}

export default ServicesSection;
