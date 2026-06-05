import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = ['About', 'Skills', 'Projects', 'Education', 'Contact'];

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner">
        <Link to="hero" smooth spy className="nav-logo" style={{ cursor: 'pointer' }}>
          RN<span style={{ color: 'var(--accent)' }}>.</span>
        </Link>

        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {links.map(l => (
            <li key={l}>
              <Link
                to={l.toLowerCase()}
                smooth
                spy
                offset={-70}
                duration={600}
                onClick={() => setMenuOpen(false)}
              >
                {l}
              </Link>
            </li>
          ))}
          <li>
            <Link
              to="contact"
              smooth
              spy
              offset={-70}
              duration={600}
              className="nav-hire"
              onClick={() => setMenuOpen(false)}
            >
              Hire Me
            </Link>
          </li>
        </ul>

        <button
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          id="hamburger-btn"
        >
          <span style={{ transform: menuOpen ? 'rotate(45deg) translate(5px,5px)' : 'none' }} />
          <span style={{ opacity: menuOpen ? 0 : 1 }} />
          <span style={{ transform: menuOpen ? 'rotate(-45deg) translate(5px,-5px)' : 'none' }} />
        </button>
      </div>
    </nav>
  );
}
