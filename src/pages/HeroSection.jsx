// src/pages/HeroSection.jsx
// ─────────────────────────────────────────────
// Hero Section (Home Page Section)
// - Agency name + tagline
// - CTA buttons (View Work / Get Started)
// - Animated background orbs (mouse parallax)
// - Stats row
// ─────────────────────────────────────────────

import { useState, useEffect } from 'react';
import './HeroSection.css';

function HeroSection() {
  // Track mouse position for parallax background effect
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  // Controls entrance animation on mount
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Trigger fade-in animation after mount
    const timer = setTimeout(() => setVisible(true), 100);

    // Track mouse for parallax orb movement
    const handleMouseMove = (e) => {
      setMouse({
        x: (e.clientX / window.innerWidth - 0.5) * 30,
        y: (e.clientY / window.innerHeight - 0.5) * 30,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // Smooth scroll helper
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  // Stats displayed at bottom of hero
  const stats = [
    { number: '150+', label: 'Projects Done' },
    { number: '8+',   label: 'Years Active' },
    { number: '98%',  label: 'Client Satisfaction' },
  ];

  return (
    <section className="hero" id="hero">

      {/* ── Animated Background Orbs (parallax) ── */}
      <div
        className="orb orb--red"
        style={{
          transform: `translate(${mouse.x * 0.4}px, ${mouse.y * 0.4}px)`,
        }}
      />
      <div
        className="orb orb--purple"
        style={{
          transform: `translate(${-mouse.x * 0.2}px, ${-mouse.y * 0.2}px)`,
        }}
      />
      <div
        className="orb orb--blue"
        style={{
          transform: `translate(${mouse.x * 0.3}px, ${-mouse.y * 0.3}px)`,
        }}
      />

      {/* ── Grid Overlay ── */}
      <div className="hero__grid-overlay" />

      {/* ── Main Content ── */}
      <div className={`hero__content ${visible ? 'hero__content--visible' : ''}`}>

        {/* Badge */}
        <div className="hero__badge">
          ✦ Award-Winning Design Studio
        </div>

        {/* Main heading */}
        <h1 className="hero__title">
          We Craft<br />
          <span className="hero__title-gradient">Digital</span><br />
          Experiences
        </h1>

        {/* Tagline */}
        <p className="hero__tagline">
          Transforming bold ideas into unforgettable brand identities,
          immersive interfaces, and digital products that convert.
        </p>

        {/* CTA Buttons */}
        <div className="hero__buttons">
          <button
            className="btn-primary"
            onClick={() => scrollTo('portfolio')}
          >
            View Our Work →
          </button>
          <button
            className="btn-secondary"
            onClick={() => scrollTo('contact')}
          >
            Get Started
          </button>
        </div>

        {/* Stats Row */}
        <div className="hero__stats">
          {stats.map((stat) => (
            <div key={stat.label} className="hero__stat">
              <span className="hero__stat-number">{stat.number}</span>
              <span className="hero__stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Scroll Indicator ── */}
      <div className="hero__scroll">
        <div className="hero__scroll-line" />
        <span className="hero__scroll-text">SCROLL</span>
      </div>

    </section>
  );
}

export default HeroSection;
