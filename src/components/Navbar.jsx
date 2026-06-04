import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <div className="navbar-logo">
          <span className="logo-anim">ANIM</span>
          <span className="logo-highlight">A</span>
          <span className="logo-anim">L</span>
          <span className="logo-sub"> PLANET</span>
        </div>

        <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          {['Home', 'About us', 'Get Involved', 'Visit', 'Wildlife'].map((item) => (
            <li key={item}>
              <a href="#!" onClick={() => setMenuOpen(false)}>
                {item}
              </a>
            </li>
          ))}
        </ul>

        <button
          className={`hamburger ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
