'use client';
import { motion } from 'framer-motion';

const PRINCIPLES = [
  {
    title: 'Build secure systems',
    description: 'Design applications with security as a first-class concern.',
  },
  {
    title: 'Think before coding',
    description: 'Understand the problem before writing code.',
  },
  {
    title: 'Clean architecture',
    description: 'Write maintainable and modular software.',
  },
  {
    title: 'Continuous learning',
    description: 'Improve consistently through projects, DSA, and engineering concepts.',
  },
  {
    title: 'Production mindset',
    description: 'Focus on scalability, testing, documentation, and reliability.',
  },
];

const CHIPS = [
  'Java',
  'Spring Boot',
  'REST APIs',
  'Backend Security',
  'System Design',
  'Docker',
  'AWS Fundamentals',
  'Redis',
  'Kafka',
];

export function EngineeringIdentity() {
  return (
    <section id="engineering-identity" className="section" style={{ borderTop: '1px solid var(--border)', background: 'var(--bg)' }}>
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: '48px' }}
        >
          <div style={{
            fontSize: '12px',
            fontWeight: 700,
            color: 'var(--accent)',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            marginBottom: '8px',
            fontFamily: 'var(--font-mono)',
          }}>
            Engineering Identity
          </div>
          <h2 style={{ fontSize: '28px', fontWeight: 800, color: 'var(--text)' }}>
            How I approach building software.
          </h2>
        </motion.div>

        {/* Two Column Layout */}
        <div className="identity-grid" style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '48px',
          alignItems: 'start',
          marginBottom: '48px',
        }}>
          {/* Left Column: Philosophy */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '16px', color: 'var(--text)' }}>
              Engineering Philosophy
            </h3>
            <div style={{ fontSize: '15px', color: 'var(--text-muted)', lineHeight: 1.7, display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <p>
                &ldquo;I enjoy designing backend systems that are secure, scalable, maintainable, and built with long-term reliability in mind.
              </p>
              <p>
                My focus is not just on making software work, but on understanding why architectural decisions matter and how different components interact to build production-ready systems.
              </p>
              <p>
                I believe continuous learning, clean architecture, and problem-solving are the foundations of becoming a great software engineer.&rdquo;
              </p>
            </div>
          </motion.div>

          {/* Right Column: Principles */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
          >
            <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '16px', color: 'var(--text)' }}>
              Core Engineering Principles
            </h3>
            {PRINCIPLES.map((p, idx) => (
              <div key={idx} className="card" style={{ padding: '16px', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <span style={{ color: 'var(--accent)', fontWeight: 700, fontSize: '15px', lineHeight: 1 }}>✓</span>
                <div>
                  <h4 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text)', marginBottom: '4px' }}>{p.title}</h4>
                  <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.5 }}>{p.description}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Current Engineering Focus Chips */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          style={{
            paddingTop: '32px',
            borderTop: '1px solid var(--border)',
          }}
        >
          <h3 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '16px', fontFamily: 'var(--font-mono)' }}>
            Current Engineering Focus
          </h3>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {CHIPS.map((chip) => (
              <span
                key={chip}
                style={{
                  padding: '6px 12px',
                  borderRadius: '6px',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  color: 'var(--text)',
                  fontSize: '13px',
                  fontWeight: 500,
                }}
              >
                {chip}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .identity-grid {
            grid-template-columns: 1fr !important;
            gap: 36px !important;
          }
        }
      `}</style>
    </section>
  );
}
