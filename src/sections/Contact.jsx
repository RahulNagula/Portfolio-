import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay },
});

const contactItems = [
  { icon: '📧', label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
  { icon: '💼', label: 'LinkedIn', value: 'linkedin.com/in/rahulnagula', href: personalInfo.linkedin },
  { icon: '🐙', label: 'GitHub', value: 'github.com/rahulnagula', href: personalInfo.github },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    const mailtoLink = `mailto:${personalInfo.email}?subject=${encodeURIComponent(form.subject || 'Portfolio Contact')}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`;
    window.open(mailtoLink);
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact">
      <div className="container">
        <motion.div {...fadeUp()}>
          <p className="section-label">05. Contact</p>
          <h2 className="section-title">Get In Touch</h2>
          <div className="section-line" />
          <p style={{ color: 'var(--text-secondary)', maxWidth: 520, marginBottom: 48, lineHeight: 1.8 }}>
            I'm currently open to data analyst opportunities and collaborations.
            Whether you have a question, a project idea, or just want to say hi — my inbox is always open!
          </p>
        </motion.div>

        <div className="contact-grid">
          {/* Contact info */}
          <motion.div className="contact-info" {...fadeUp(0.1)}>
            {contactItems.map((c, i) => (
              <motion.div key={i} className="glass-card contact-item" {...fadeUp(0.08 * i + 0.15)}>
                <div className="contact-item-icon">{c.icon}</div>
                <div>
                  <div className="contact-item-label">{c.label}</div>
                  <div className="contact-item-value">
                    {c.href ? <a href={c.href} target="_blank" rel="noreferrer">{c.value}</a> : c.value}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Form */}
          <motion.form className="glass-card contact-form" style={{ padding: 36 }} onSubmit={handleSubmit} {...fadeUp(0.2)}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="contact-name">Your Name</label>
                <input id="contact-name" name="name" placeholder="John Doe" value={form.name} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label htmlFor="contact-email">Your Email</label>
                <input id="contact-email" name="email" type="email" placeholder="john@example.com" value={form.email} onChange={handleChange} required />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="contact-subject">Subject</label>
              <input id="contact-subject" name="subject" placeholder="Job Opportunity / Collaboration" value={form.subject} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label htmlFor="contact-message">Message</label>
              <textarea id="contact-message" name="message" rows={5} placeholder="Hi Rahul, I'd like to discuss..." value={form.message} onChange={handleChange} required />
            </div>
            <button type="submit" className="btn btn-primary form-submit" id="contact-submit">
              {sent ? '✅ Message Sent!' : '📨 Send Message'}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
