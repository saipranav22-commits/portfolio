'use client';
import { motion } from 'framer-motion';
import { User, ArrowRight } from 'lucide-react';
import { profile } from '@/data/profile';

export function AboutMe() {
  return (
    <section id="about" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
            <User size={18} style={{ color: 'var(--accent)' }} />
            <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>About Me</span>
          </div>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.1, marginBottom: '48px' }}>
            Engineer by choice,
            <br />
            <span className="text-gradient">backend by passion</span>
          </h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', alignItems: 'start' }}>
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {profile.about.paragraphs.map((p, i) => (
              <p key={i} style={{ fontSize: '16px', lineHeight: 1.8, color: 'var(--text-muted)', marginBottom: '20px' }}>{p}</p>
            ))}

            <a
              href="#contact"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                marginTop: '8px', padding: '12px 24px', borderRadius: '10px',
                background: 'var(--accent)', color: '#fff', textDecoration: 'none',
                fontWeight: 600, fontSize: '14px', transition: 'all 0.2s',
              }}
            >
              Let&apos;s talk <ArrowRight size={16} />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
          >
            {[
              { q: '\ud83e\udd14 Why Backend?', a: 'I love the invisible complexity \u2014 the systems users trust but never see. Data pipelines, auth flows, database schemas. That\'s where real engineering lives.' },
              { q: '\ud83d\udcda How do you learn?', a: 'Project-first. I pick something hard, break it, understand why, then rebuild it right. Documentation and source code over tutorials.' },
              { q: '\ud83c\udfaf What type of engineer?', a: 'One who can own the full stack of complexity: schema design, API architecture, deployment, performance. A builder, not just a coder.' },
            ].map((item, i) => (
              <div key={i} className="card" style={{ padding: '20px' }}>
                <div style={{ fontWeight: 700, marginBottom: '8px', fontSize: '15px' }}>{item.q}</div>
                <div style={{ fontSize: '14px', lineHeight: 1.7, color: 'var(--text-muted)' }}>{item.a}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #about > div > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
