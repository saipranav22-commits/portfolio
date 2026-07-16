'use client';
import { motion } from 'framer-motion';

export function CurrentMission() {
  const missions = [
    { label: 'Core Focus', value: 'Building secure, normalized relational backend systems' },
    { label: 'Learning Path', value: 'Docker containerization & AWS Cloud Fundamentals' },
    { label: 'System Design', value: 'Exploring distributed systems & asynchronous message queues' },
    { label: 'Career Goal', value: 'Preparing for Software Engineering and Backend Engineering roles' },
  ];

  return (
    <section id="current-mission" className="section" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
      <div className="container">
        <div style={{ maxWidth: '720px' }}>
          <h2 style={{
            fontSize: '13px',
            fontWeight: 600,
            color: 'var(--accent)',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            marginBottom: '24px',
          }}>
            Current Status
          </h2>

          <div className="card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {missions.map((m, i) => (
              <div key={m.label} style={{ display: 'flex', gap: '24px', alignItems: 'flex-start' }} className="flex-mobile">
                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '12px',
                  fontWeight: 600,
                  color: 'var(--text-dim)',
                  minWidth: '120px',
                  paddingTop: '2px',
                }}>
                  {m.label}
                </div>
                <div style={{ fontSize: '15px', color: 'var(--text)', fontWeight: 500 }}>
                  {m.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 640px) {
          .flex-mobile {
            flex-direction: column !important;
            gap: 4px !important;
          }
        }
      `}</style>
    </section>
  );
}
