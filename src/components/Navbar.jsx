// src/components/Navbar.jsx
// ─────────────────────────────────────────────
// Navbar Component
// - Fixed top navigation bar
// - Smooth scroll to sections
// - Dark / Light mode toggle
// - Mobile hamburger menu
// ─────────────────────────────────────────────

import { useState, useEffect } from 'react';
import './Navbar.css';

function Navbar({ darkMode, toggleDarkMode }) {
  // Controls mobile menu open/close
  const [menuOpen, setMenuOpen] = useState(false);

  // Adds background blur when user scrolls down
  const [scrolled, setScrolled] = useState(false);

  // Listen to scroll position
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll to a section by its id
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false); // close mobile menu after click
  };

  const navItems = [
    { label: 'Home',      id: 'hero' },
    { label: 'Services',  id: 'services' },
    { label: 'Portfolio', id: 'portfolio' },
    { label: 'Contact',   id: 'contact' },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      {/* ── Logo ── */}
      <div className="navbar__logo" onClick={() => scrollToSection('hero')}>
        VORTEX<span className="navbar__logo-dot">.</span>
      </div>

      {/* ── Desktop Links ── */}
      <ul className="navbar__links">
        {navItems.map((item) => (
          <li key={item.id}>
            <button
              className="navbar__link"
              onClick={() => scrollToSection(item.id)}
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>

      {/* ── Right Controls ── */}
      <div className="navbar__controls">
        {/* Dark / Light toggle */}
        <button
          className="navbar__theme-btn"
          onClick={toggleDarkMode}
          title={darkMode ? 'Switch to Light' : 'Switch to Dark'}
        >
          {darkMode ? '☀️' : '🌙'}
        </button>

        {/* CTA button */}
        <button
          className="navbar__cta"
          onClick={() => scrollToSection('contact')}
        >
          Let's Talk
        </button>

        {/* Hamburger (mobile only) */}
        <button
          className="navbar__hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={menuOpen ? 'bar bar--open' : 'bar'} />
          <span className={menuOpen ? 'bar bar--open' : 'bar'} />
          <span className={menuOpen ? 'bar bar--open' : 'bar'} />
        </button>
      </div>

      {/* ── Mobile Dropdown Menu ── */}
      {menuOpen && (
        <div className="navbar__mobile-menu">
          {navItems.map((item) => (
            <button
              key={item.id}
              className="navbar__mobile-link"
              onClick={() => scrollToSection(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
