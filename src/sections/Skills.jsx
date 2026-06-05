import React from 'react';
import { motion } from 'framer-motion';
import { technicalSkills } from '../data/portfolioData';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay },
});

export default function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <motion.div {...fadeUp()}>
          <p className="section-label">02. Skills</p>
          <h2 className="section-title">Technical Expertise</h2>
          <div className="section-line" />
        </motion.div>

        <div className="skills-grid">
          {technicalSkills.map((group, gi) => (
            <motion.div key={gi} className="glass-card skill-group" {...fadeUp(0.1 * gi + 0.1)}>
              <div className="skill-group-title">{group.category}</div>
              {group.skills.map((sk, si) => (
                <div key={si} className="skill-item">
                  <div className="skill-header">
                    <span className="skill-name">{sk.name}</span>
                    <span className="skill-pct">{sk.level}%</span>
                  </div>
                  <div className="skill-bar">
                    <motion.div
                      className="skill-fill"
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: si * 0.15 + gi * 0.1, ease: 'easeOut' }}
                      style={{ width: `${sk.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
