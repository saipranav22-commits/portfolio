'use client';
import { motion } from 'framer-motion';
import { profile } from '@/data/profile';

export default function AboutPage() {
  return (
    <section className="section" style={{ paddingTop: '120px', minHeight: '80vh' }}>
      <div className="container" style={{ maxWidth: '720px' }}>
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h1 style={{ fontSize: '32px', fontWeight: 800, marginBottom: '24px', color: 'var(--text)' }}>
            About Me
          </h1>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', fontSize: '16px', lineHeight: 1.8, color: 'var(--text-muted)' }}>
            {profile.about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div style={{ marginTop: '48px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '16px', color: 'var(--text)' }}>
              My Philosophy
            </h2>
            <p style={{ fontSize: '15px', lineHeight: 1.7, color: 'var(--text-muted)' }}>
              I choose backend engineering because I love managing data flows, system security, and reliable services. 
              My goal is to design simple, predictable, and robust code. I believe in learning by building, testing edge cases, and continuous improvement.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
