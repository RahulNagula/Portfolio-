import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { personalInfo, stats, softSkills } from '../data/portfolioData';
import profileImg from '../assets/profile.jpg';

const highlights = [
  { icon: '🎯', title: 'Objective', desc: personalInfo.objective },
  { icon: '📍', title: 'Location', desc: personalInfo.location },
  { icon: '🎓', title: 'Education', desc: 'B.Tech — Jyothishmathi Institute of Technology & Science (2022–2026)' },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay },
});

export default function About() {
  const [imgError, setImgError] = useState(false);
  return (
    <section id="about">
      <div className="container">
        <motion.div {...fadeUp()}>
          <p className="section-label">01. About</p>
          <h2 className="section-title">Who I Am</h2>
          <div className="section-line" />
        </motion.div>

        <div className="about-grid">
          {/* Left */}
          <motion.div className="about-text" {...fadeUp(0.15)}>
            {/* Profile photo in about section */}
            <div className="about-photo-wrap">
              {imgError ? null : (
                <img
                  src={profileImg}
                  alt="Rahul Nagula"
                  className="about-photo"
                  onError={() => setImgError(true)}
                />
              )}
              {!imgError && <div className="about-photo-glow" />}
            </div>

            <p>
              Hi! I'm <strong style={{ color: 'var(--accent)' }}>Rahul Nagula</strong>, a passionate AI Generalist
              and B.Tech student from Karimnagar, Telangana. I love exploring data, finding patterns,
              and transforming raw numbers into actionable insights.
            </p>
            <p>
              With a strong foundation in Python, SQL, and data visualization tools like Power BI and Excel,
              I strive to bridge the gap between data and decision-making — helping organizations grow smarter
              and faster.
            </p>
            <p>
              I'm a quick learner who thrives in collaborative environments, always eager to take on
              new challenges that push my analytical and technical boundaries.
            </p>

            <div className="about-stats">
              {stats.map((s, i) => (
                <motion.div
                  key={i}
                  className="stat-card"
                  {...fadeUp(0.1 * i + 0.3)}
                >
                  <div className="stat-value">{s.value}</div>
                  <div className="stat-label">{s.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right */}
          <motion.div className="about-highlights" {...fadeUp(0.3)}>
            {highlights.map((h, i) => (
              <motion.div key={i} className="glass-card highlight-card" {...fadeUp(0.1 * i + 0.2)}>
                <div className="highlight-icon">{h.icon}</div>
                <div>
                  <div className="highlight-title">{h.title}</div>
                  <div className="highlight-desc">{h.desc}</div>
                </div>
              </motion.div>
            ))}

            {/* Soft skills mini section */}
            <motion.div className="glass-card highlight-card" style={{ flexDirection: 'column', gap: 12 }} {...fadeUp(0.5)}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div className="highlight-icon">🤝</div>
                <div className="highlight-title">Soft Skills</div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {softSkills.map((s, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.87rem', color: 'var(--text-secondary)' }}>
                    <span style={{ color: 'var(--accent)' }}>▹</span> {s}
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
