import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { personalInfo } from '../data/portfolioData';
import profileImg from '../assets/profile.jpg';

const floatingIcons = [
  { emoji: '🐍', top: '12%', left: '4%', delay: 0 },
  { emoji: '📊', top: '72%', left: '6%', delay: 0.4 },
  { emoji: '🗄️', top: '18%', right: '4%', delay: 0.2 },
  { emoji: '💡', top: '76%', right: '4%', delay: 0.6 },
];

export default function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="hero">
      <div className="hero-bg" />

      {/* Floating ambient icons */}
      {floatingIcons.map((ic, i) => (
        <motion.div
          key={i}
          style={{ position: 'absolute', top: ic.top, left: ic.left, right: ic.right, fontSize: '1.6rem', opacity: 0.2, zIndex: 0 }}
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut', delay: ic.delay }}
        >
          {ic.emoji}
        </motion.div>
      ))}

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="hero-grid">
          {/* Left – Text */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="hero-greeting">Hello, World!</p>

            <h1 className="hero-name">
              I'm <span>{personalInfo.name}</span>
            </h1>

            <p className="hero-role">
              <span style={{ color: 'var(--accent)' }}>{'< '}</span>
              {personalInfo.title}
              <span style={{ color: 'var(--accent)' }}>{' />'}</span>
            </p>

            <p className="hero-desc">{personalInfo.tagline}</p>

            <div className="hero-actions">
              <Link to="projects" smooth offset={-70} duration={600}>
                <button className="btn btn-primary" id="hero-view-work">
                  View My Work ↓
                </button>
              </Link>
              <Link to="contact" smooth offset={-70} duration={600}>
                <button className="btn btn-outline" id="hero-contact">
                  Get In Touch
                </button>
              </Link>
            </div>

            {/* Quick chips */}
            <motion.div
              style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 28 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              {['Python', 'SQL', 'Power BI', 'MySQL', 'Excel'].map(s => (
                <span key={s} className="tag">{s}</span>
              ))}
            </motion.div>
          </motion.div>

          {/* Right – Profile Photo */}
          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            <div className="profile-photo-wrapper">
              {/* Decorative rings */}
              <div className="profile-ring profile-ring-1" />
              <div className="profile-ring profile-ring-2" />
              {/* Floating skill badges */}
              <motion.div
                className="profile-badge profile-badge-tl"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              >
                🐍 Python
              </motion.div>
              <motion.div
                className="profile-badge profile-badge-br"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              >
                📊 Power BI
              </motion.div>
              <motion.div
                className="profile-badge profile-badge-bl"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              >
                🤖 AI
              </motion.div>
              {/* Photo */}
              <div className="profile-photo-frame">
                {imgError ? (
                  <div className="profile-photo-fallback">RN</div>
                ) : (
                  <img
                    src={profileImg}
                    alt="Rahul Nagula"
                    className="profile-photo"
                    onError={() => setImgError(true)}
                  />
                )}
              </div>
              {/* Status dot */}
              <div className="profile-status">
                <span className="status-dot" />
                Available for hire
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="scroll-hint">
        <span>Scroll</span>
        <div className="scroll-arrow" />
      </div>
    </section>
  );
}
