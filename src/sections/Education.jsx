import React from 'react';
import { motion } from 'framer-motion';
import { education, certifications, hobbies } from '../data/portfolioData';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay },
});

const hobbyEmoji = { 'Watching Anime': '🎌', 'Listening to Music': '🎵', 'Playing Games': '🎮' };

export default function Education() {
  return (
    <section id="education">
      <div className="container">
        <motion.div {...fadeUp()}>
          <p className="section-label">04. Education</p>
          <h2 className="section-title">Academic Journey</h2>
          <div className="section-line" />
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 48, alignItems: 'start' }}>
          {/* Timeline */}
          <motion.div {...fadeUp(0.1)}>
            <h3 style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: 28, fontFamily: "'Fira Code', monospace", fontSize: '0.85rem' }}>
              // education_history
            </h3>
            <div className="timeline">
              {education.map((e, i) => (
                <motion.div key={i} className="timeline-item" {...fadeUp(0.1 * i + 0.2)}>
                  <div className="timeline-dot" />
                  <div className="glass-card timeline-card">
                    <div className="timeline-year">{e.year}</div>
                    <div className="timeline-degree">{e.degree}</div>
                    <div className="timeline-inst">{e.institution}</div>
                    <span className="timeline-pct">Score: {e.percentage}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Certs + Hobbies */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
            <motion.div {...fadeUp(0.2)}>
              <h3 style={{ fontFamily: "'Fira Code', monospace", fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 20 }}>
                // certifications
              </h3>
              <div className="cert-grid">
                {certifications.map((c, i) => (
                  <motion.div key={i} className="glass-card cert-card" {...fadeUp(0.1 * i + 0.3)}>
                    <div className="cert-icon">🏆</div>
                    <div>
                      <div className="cert-name">{c.name}</div>
                      <div className="cert-issuer">@ {c.issuer}</div>
                      <div className="cert-desc">{c.description}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div {...fadeUp(0.35)}>
              <h3 style={{ fontFamily: "'Fira Code', monospace", fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 20 }}>
                // hobbies &amp; interests
              </h3>
              <div className="hobby-list">
                {hobbies.map((h, i) => (
                  <motion.span
                    key={i}
                    className="hobby-badge"
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    {hobbyEmoji[h.name] || '✨'} {h.name}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
