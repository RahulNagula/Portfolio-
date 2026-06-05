import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projects } from '../data/portfolioData';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay },
});

const categories = ['All', ...new Set(projects.map(p => p.category))];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [expanded, setExpanded] = useState(null);

  const filtered = activeFilter === 'All' ? projects : projects.filter(p => p.category === activeFilter);

  return (
    <section id="projects" style={{ background: 'linear-gradient(180deg, var(--bg-secondary) 0%, var(--bg-primary) 100%)' }}>
      <div className="container">
        <motion.div {...fadeUp()}>
          <p className="section-label">03. Projects</p>
          <h2 className="section-title">Things I've Built</h2>
          <div className="section-line" />
        </motion.div>

        {/* Filter tabs */}
        <motion.div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 40 }} {...fadeUp(0.1)}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              style={{
                padding: '8px 20px',
                borderRadius: 50,
                border: '1px solid',
                fontSize: '0.85rem',
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'all 0.25s ease',
                fontFamily: "'Fira Code', monospace",
                background: activeFilter === cat ? 'var(--accent)' : 'var(--accent-dim)',
                color: activeFilter === cat ? 'var(--bg-primary)' : 'var(--accent)',
                borderColor: activeFilter === cat ? 'var(--accent)' : 'var(--accent-border)',
              }}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        <div className="projects-grid">
          <AnimatePresence mode="wait">
            {filtered.map((p, i) => (
              <motion.div
                key={p.id}
                className="glass-card project-card"
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <div className="project-top">
                  <div className="project-icon">{p.icon}</div>
                  <div className="project-links">
                    <a href={p.github} className="project-link" title="GitHub" id={`project-github-${p.id}`}>
                      <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                      </svg>
                    </a>
                  </div>
                </div>

                <span className="tag tag-purple" style={{ width: 'fit-content' }}>{p.category}</span>
                <h3 className="project-title">{p.title}</h3>
                <p className="project-desc">{p.description}</p>

                {/* Bullet points — expandable */}
                {p.points && (
                  <div>
                    <button
                      onClick={() => setExpanded(expanded === p.id ? null : p.id)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--accent)',
                        fontSize: '0.82rem',
                        fontFamily: "'Fira Code', monospace",
                        cursor: 'pointer',
                        padding: '4px 0',
                        marginBottom: 8,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 6,
                      }}
                    >
                      {expanded === p.id ? '▾' : '▸'} {expanded === p.id ? 'Hide details' : 'View key highlights'}
                    </button>
                    <AnimatePresence>
                      {expanded === p.id && (
                        <motion.ul
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          style={{ listStyle: 'none', padding: 0, marginBottom: 8, overflow: 'hidden' }}
                        >
                          {p.points.map((pt, pi) => (
                            <li key={pi} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginBottom: 6, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                              <span style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }}>▹</span>
                              {pt}
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>
                )}

                <div className="project-tags">
                  {p.tech.map(t => <span key={t} className="tag">{t}</span>)}
                </div>
              </motion.div>
            ))}

            {/* Coming Soon */}
            <motion.div
              className="glass-card project-card"
              style={{ borderStyle: 'dashed', opacity: 0.55, justifyContent: 'center', alignItems: 'center', textAlign: 'center', minHeight: 240 }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 0.55, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
            >
              <div style={{ fontSize: '2.5rem', marginBottom: 16 }}>🚀</div>
              <h3 className="project-title" style={{ marginBottom: 8 }}>More Coming Soon</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                Currently working on new data analytics &amp; deep learning projects. Stay tuned!
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
