// src/App.jsx
// ─────────────────────────────────────────────
// Root App Component
// - Assembles all page sections in order
// - Manages dark/light mode state
// - Passes darkMode prop to Navbar
// ─────────────────────────────────────────────

import { useState, useEffect } from 'react';

// Components
import Navbar from './components/Navbar';

// Page Sections
import HeroSection     from './pages/HeroSection';
import ServicesSection from './pages/ServicesSection';
import PortfolioSection from './pages/PortfolioSection';
import ContactSection  from './pages/ContactSection';

// Global Styles
import './styles/global.css';

function App() {
  // Dark mode: true = dark (default), false = light
  const [darkMode, setDarkMode] = useState(true);

  // Apply/remove "light-mode" class on <body> when darkMode changes
  useEffect(() => {
    if (darkMode) {
      document.body.classList.remove('light-mode');
      document.body.style.background = '#050508';
    } else {
      document.body.classList.add('light-mode');
      document.body.style.background = '#f5f4f0';
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  return (
    <div className="app">
      {/*
        ── Navbar ──
        Fixed to top, always visible.
        Receives darkMode state and toggle function.
      */}
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

      {/*
        ── Page Sections ──
        Each section is a separate component in /pages.
        They stack vertically to form the single-page layout.
      */}
      <main>
        {/* 1. Hero — Full-screen intro with CTA */}
        <HeroSection />

        {/* 2. Services — 4 service cards */}
        <ServicesSection />

        {/* 3. Portfolio — 6 project cards grid */}
        <PortfolioSection />

        {/* 4. Contact — Form with validation */}
        <ContactSection />
      </main>
    </div>
  );
}

export default App;
