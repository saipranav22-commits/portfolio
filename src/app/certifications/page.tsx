'use client';
import { motion } from 'framer-motion';

const CERTS = [
  {
    title: 'Programming in Java (NPTEL)',
    score: 'NPTEL Certification',
    learned: 'Deepened my understanding of Java OOP, multithreading mechanisms, standard collections API, and interface design.',
    date: '2023',
    link: '',
  },
  {
    title: 'Database Management Systems (NPTEL)',
    score: 'NPTEL Certification',
    learned: 'Mastered SQL queries, normalization rules (1NF to BCNF), indexing concepts, transaction management, and crash recovery strategies.',
    date: '2023',
    link: '',
  },
  {
    title: 'The Joy of Computing using Python (NPTEL)',
    score: 'NPTEL Certification',
    learned: 'Learned fundamental algorithms, problem-solving techniques, and script writing for simple automation processes.',
    date: '2023',
    link: '',
  },
];

export default function CertificationsPage() {
  return (
    <section className="section" style={{ paddingTop: '120px', minHeight: '80vh' }}>
      <div className="container" style={{ maxWidth: '720px' }}>
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          style={{ marginBottom: '40px' }}
        >
          <h1 style={{ fontSize: '32px', fontWeight: 800, marginBottom: '12px', color: 'var(--text)' }}>
            Certifications
          </h1>
          <p style={{ fontSize: '15px', color: 'var(--text-muted)' }}>
            Formal verification of my skills in Java programming and database design.
          </p>
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {CERTS.map((cert, i) => (
            <motion.div
              key={cert.title}
              className="card"
              style={{ padding: '24px' }}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
                <div>
                  <h2 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--text)' }}>
                    {cert.title}
                  </h2>
                  <div style={{ fontSize: '12px', color: 'var(--accent)', fontWeight: 600, marginTop: '2px' }}>
                    {cert.score}
                  </div>
                </div>
                
                <span style={{
                  fontSize: '11px',
                  fontWeight: 600,
                  color: 'var(--text-dim)',
                  fontFamily: 'var(--font-mono)',
                }}>
                  {cert.date}
                </span>
              </div>

              <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '16px' }}>
                {cert.learned}
              </p>

              <span
                style={{
                  fontSize: '13px',
                  fontWeight: 600,
                  color: 'var(--text-dim)',
                  opacity: 0.6,
                  cursor: 'not-allowed'
                }}
              >
                Verification link unavailable
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
