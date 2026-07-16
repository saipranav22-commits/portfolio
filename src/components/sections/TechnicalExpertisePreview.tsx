'use client';
import { motion } from 'framer-motion';

const SKILL_DOMAINS = [
  {
    domain: 'Languages',
    skills: ['Java', 'SQL', 'TypeScript', 'JavaScript', 'HTML/CSS'],
    level: 'Proficient',
  },
  {
    domain: 'Backend',
    skills: ['Spring Boot', 'Spring Security', 'REST APIs', 'JPA / Hibernate'],
    level: 'Proficient',
  },
  {
    domain: 'Database',
    skills: ['PostgreSQL', 'MySQL', 'Redis', 'Database Design'],
    level: 'Proficient',
  },
  {
    domain: 'Security',
    skills: ['JWT / Auth Rotation', 'BCrypt Hashing', 'RBAC Permissioning'],
    level: 'Comfortable',
  },
  {
    domain: 'Frontend',
    skills: ['React', 'Next.js', 'Tailwind CSS'],
    level: 'Comfortable',
  },
  {
    domain: 'Learning Focus',
    skills: ['Docker Containerization', 'AWS Infrastructure', 'Distributed Systems'],
    level: 'Learning',
  },
];

const LEVEL_COLORS: Record<string, string> = {
  Proficient: '#10b981',
  Comfortable: '#2563eb',
  Learning: '#f59e0b',
};

export function TechnicalExpertisePreview() {
  return (
    <section id="skills" className="section" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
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
            Technical Expertise
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {SKILL_DOMAINS.map((domain) => (
              <div
                key={domain.domain}
                className="card flex-mobile"
                style={{
                  padding: '20px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '16px',
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <div style={{ fontWeight: 700, fontSize: '15px', color: 'var(--text)' }}>
                    {domain.domain}
                  </div>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {domain.skills.map((s) => (
                      <span
                        key={s}
                        style={{
                          fontSize: '12px',
                          color: 'var(--text-muted)',
                        }}
                      >
                        {s} ·
                      </span>
                    ))}
                  </div>
                </div>

                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    padding: '4px 10px',
                    borderRadius: '99px',
                    background: LEVEL_COLORS[domain.level] + '12',
                    color: LEVEL_COLORS[domain.level],
                    border: `1px solid ${LEVEL_COLORS[domain.level]}24`,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    flexShrink: 0,
                  }}
                >
                  {domain.level}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 640px) {
          .flex-mobile {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 12px !important;
          }
        }
      `}</style>
    </section>
  );
}
