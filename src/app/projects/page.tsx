'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { projects } from '@/data/projects';
import Link from 'next/link';
import { 
  Layers, 
  Cpu, 
  Database, 
  Shield, 
  Cloud, 
  GitBranch,
  ExternalLink,
  Wrench
} from 'lucide-react';

const PROJECT_DETAILS_CONFIG: Record<string, {
  statusBadge: { label: string; color: string; bg: string; border: string };
  metadata: { label: string; value: string; icon: any }[];
  accentColor: string;
}> = {
  'zero-trust-platform': {
    statusBadge: { label: 'FLAGSHIP PROJECT', color: '#3b82f6', bg: 'rgba(59, 130, 246, 0.08)', border: 'rgba(59, 130, 246, 0.15)' },
    accentColor: '#3b82f6',
    metadata: [
      { label: 'ARCHITECTURE', value: 'Gateway / Core Services', icon: Layers },
      { label: 'BACKEND', value: 'Spring Boot (Java 21)', icon: Cpu },
      { label: 'DATABASE', value: 'PostgreSQL', icon: Database },
      { label: 'SECURITY', value: 'JWT / Access Filters', icon: Shield },
      { label: 'ORCHESTRATION', value: 'Docker Compose', icon: Cloud },
    ]
  },
  'smart-expense-tracker': {
    statusBadge: { label: 'PRODUCTION-INSPIRED', color: '#10b981', bg: 'rgba(16, 185, 129, 0.08)', border: 'rgba(16, 185, 129, 0.15)' },
    accentColor: '#10b981',
    metadata: [
      { label: 'ARCHITECTURE', value: 'REST Monolith', icon: Layers },
      { label: 'BACKEND', value: 'Spring Boot (Java 21)', icon: Cpu },
      { label: 'DATABASE', value: 'PostgreSQL', icon: Database },
      { label: 'SECURITY', value: 'JWT / BCrypt', icon: Shield },
      { label: 'DEPLOYMENT', value: 'Docker Containers', icon: Cloud },
    ]
  },
  'auth-system': {
    statusBadge: { label: 'PRODUCTION-INSPIRED', color: '#8b5cf6', bg: 'rgba(139, 92, 246, 0.08)', border: 'rgba(139, 92, 246, 0.15)' },
    accentColor: '#8b5cf6',
    metadata: [
      { label: 'ARCHITECTURE', value: 'Auth Service', icon: Layers },
      { label: 'BACKEND', value: 'Spring Boot (Java 21)', icon: Cpu },
      { label: 'DATABASE', value: 'PostgreSQL', icon: Database },
      { label: 'SECURITY', value: 'JWT / Token Rotation', icon: Shield },
      { label: 'BUILD', value: 'Maven', icon: Wrench },
    ]
  },
  'rfid-packaging': {
    statusBadge: { label: 'IOT PROTOTYPE', color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.08)', border: 'rgba(245, 158, 11, 0.15)' },
    accentColor: '#f59e0b',
    metadata: [
      { label: 'ARCHITECTURE', value: 'Client-Server IoT', icon: Layers },
      { label: 'BACKEND', value: 'Node.js (Express)', icon: Cpu },
      { label: 'DATABASE', value: 'MongoDB', icon: Database },
      { label: 'DEVICE', value: 'ESP8266 NodeMCU', icon: Cpu },
    ]
  }
};

function TechStackReveal({ tech, sectionId }: { tech: string[], sectionId: string }) {
  const [expanded, setExpanded] = useState(false);
  
  // Prioritized technologies that recruiters search for
  const PRIORITY_TECH = ['java', 'spring boot', 'spring security', 'postgresql', 'react', 'docker', 'rest apis', 'jwt'];
  
  // Sort/partition the tech list so priority technologies come first
  const sortedTech = [...tech].sort((a, b) => {
    const aPri = PRIORITY_TECH.includes(a.toLowerCase()) ? 1 : 0;
    const bPri = PRIORITY_TECH.includes(b.toLowerCase()) ? 1 : 0;
    return bPri - aPri;
  });

  const limit = 6;
  const hasMore = sortedTech.length > limit;
  const visibleTech = expanded ? sortedTech : sortedTech.slice(0, limit);

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' }}>
      {visibleTech.map((t) => (
        <span key={t} className="tech-pill">
          {t}
        </span>
      ))}
      {hasMore && (
        <button
          onClick={(e) => {
            e.preventDefault();
            setExpanded(!expanded);
          }}
          aria-expanded={expanded}
          aria-controls={`tech-list-${sectionId}`}
          className="tech-more-btn"
        >
          {expanded ? 'Show less' : `+${sortedTech.length - limit} more`}
        </button>
      )}
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <section className="section" style={{ paddingTop: '140px', minHeight: '90vh', position: 'relative' }}>
      <style>{`
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 32px;
        }
        
        .premium-project-card {
          position: relative;
          background: rgba(24, 24, 27, 0.45);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: var(--radius-lg);
          backdrop-filter: blur(8px);
          padding: 32px;
          display: flex;
          flex-direction: column;
          height: 100%;
          transition: transform 0.22s ease, 
                      border-color 0.22s ease, 
                      box-shadow 0.22s ease;
          overflow: hidden;
        }

        .premium-project-card:hover {
          transform: translateY(-3px);
          border-color: rgba(255, 255, 255, 0.1);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3), 0 0 15px rgba(255, 255, 255, 0.02);
        }

        .premium-project-card.flagship {
          border-color: rgba(59, 130, 246, 0.18);
          background: linear-gradient(180deg, rgba(30, 41, 59, 0.2) 0%, rgba(24, 24, 27, 0.45) 100%);
          box-shadow: 0 4px 30px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(59, 130, 246, 0.04);
        }

        .premium-project-card.flagship:hover {
          border-color: rgba(59, 130, 246, 0.35);
          box-shadow: 0 12px 40px rgba(0, 0, 0, 0.35), 0 0 20px rgba(59, 130, 246, 0.08);
        }

        .metadata-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
        }

        .metadata-item {
          display: flex;
          flex-direction: column;
          padding: 10px 14px;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.04);
          border-radius: 6px;
          transition: background 0.2s ease;
        }

        .premium-project-card:hover .metadata-item {
          background: rgba(255, 255, 255, 0.03);
        }

        .metadata-label {
          font-size: 10px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-dim);
          margin-bottom: 4px;
        }

        .metadata-value {
          font-size: 12px;
          font-weight: 500;
          color: var(--text-muted);
          font-family: var(--font-mono);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .tech-pill {
          font-size: 11px;
          font-family: var(--font-mono);
          color: var(--text-muted);
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.05);
          padding: 3px 8px;
          border-radius: 4px;
          transition: all 0.2s ease;
          font-weight: 500;
        }

        .premium-project-card:hover .tech-pill {
          border-color: rgba(255, 255, 255, 0.08);
          color: var(--text);
        }

        .dev-pill {
          font-size: 11px;
          font-family: var(--font-mono);
          color: rgba(255, 255, 255, 0.5);
          background: rgba(59, 130, 246, 0.02);
          border: 1px dashed rgba(59, 130, 246, 0.25);
          padding: 3px 8px;
          border-radius: 4px;
          font-weight: 400;
        }

        .planned-pill {
          font-size: 11px;
          font-family: var(--font-mono);
          color: rgba(255, 255, 255, 0.35);
          background: rgba(255, 255, 255, 0.01);
          border: 1px dashed rgba(255, 255, 255, 0.08);
          padding: 3px 8px;
          border-radius: 4px;
          font-weight: 400;
        }

        .tech-more-btn {
          background: none;
          border: none;
          color: var(--accent);
          font-size: 11px;
          font-family: var(--font-mono);
          font-weight: 600;
          cursor: pointer;
          padding: 2px 6px;
          transition: all 0.2s ease;
          outline: none;
          display: inline-flex;
          align-items: center;
        }

        .tech-more-btn:hover {
          color: #60a5fa !important;
          text-decoration: underline;
        }

        .btn-github {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 13px;
          font-weight: 600;
          color: var(--text-dim);
          text-decoration: none;
          padding: 8px 16px;
          border-radius: 6px;
          background: transparent;
          border: 1px solid rgba(255, 255, 255, 0.08);
          transition: all 0.2s ease;
        }

        .btn-github:hover {
          background: rgba(255, 255, 255, 0.03);
          border-color: rgba(255, 255, 255, 0.15);
          color: var(--text-muted);
        }

        .btn-case {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 13px;
          font-weight: 600;
          color: var(--text);
          background: rgba(59, 130, 246, 0.08);
          border: 1px solid rgba(59, 130, 246, 0.20);
          padding: 8px 16px;
          border-radius: 6px;
          text-decoration: none;
          transition: all 0.2s ease;
        }

        .btn-case:hover {
          background: rgba(59, 130, 246, 0.15);
          border-color: rgba(59, 130, 246, 0.35);
          color: #60a5fa;
        }

        .btn-github:focus-visible, .btn-case:focus-visible, .tech-more-btn:focus-visible {
          outline: 2px solid var(--accent);
          outline-offset: 2px;
        }

        .premium-project-card:hover .arrow-anim {
          transform: translateX(4px);
        }

        @media (prefers-reduced-motion: reduce) {
          .premium-project-card, .arrow-anim, .btn-case, .btn-github, .tech-more-btn {
            transition: none !important;
            transform: none !important;
          }
          .premium-project-card:hover {
            transform: none !important;
          }
        }

        @media (max-width: 900px) {
          .projects-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 24px;
          }
        }
        
        @media (max-width: 768px) {
          .projects-grid {
            grid-template-columns: 1fr;
            gap: 24px;
          }
        }

        @media (max-width: 600px) {
          .metadata-grid {
            grid-template-columns: 1fr;
            gap: 8px;
          }
          .premium-project-card {
            padding: 24px;
          }
          .project-actions {
            flex-direction: column-reverse;
            align-items: stretch !important;
            gap: 10px;
          }
          .btn-github, .btn-case {
            width: 100%;
            justify-content: center;
            padding: 10px 0;
          }
        }
      `}</style>
      
      <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem' }}>
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          style={{ marginBottom: '60px', maxWidth: '740px' }}
        >
          <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '12px' }}>
            Technical Showcase
          </div>
          <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', fontWeight: 900, marginBottom: '16px', letterSpacing: '-0.03em', lineHeight: 1.1 }}>
            Engineering <span className="text-gradient">Portfolio</span>
          </h1>
          <p style={{ fontSize: '16px', color: 'var(--text-muted)', lineHeight: 1.7, margin: 0 }}>
            Software systems designed and built using Java, Spring Boot, modern backend architecture, and secure engineering practices. Focused on building reliable backend systems with clear architecture, secure APIs, and production-oriented engineering practices.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {projects.map((project, i) => {
            const config = PROJECT_DETAILS_CONFIG[project.slug] || {
              statusBadge: { label: project.status, color: 'var(--text-dim)', bg: 'var(--bg-secondary)', border: 'var(--border)' },
              accentColor: 'var(--accent)',
              metadata: []
            };

            const isFlagship = project.slug === 'zero-trust-platform';

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <div className={`premium-project-card ${isFlagship ? 'flagship' : ''}`}>
                  {/* Title and status badge */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', marginBottom: '18px' }}>
                    <h2 style={{ fontSize: '20px', fontWeight: 800, color: 'var(--text)', margin: 0, lineHeight: 1.3 }}>
                      {project.title}
                    </h2>
                    <span style={{
                      fontSize: '10px',
                      fontWeight: 700,
                      padding: '4px 10px',
                      borderRadius: '99px',
                      background: config.statusBadge.bg,
                      border: `1px solid ${config.statusBadge.border}`,
                      color: config.statusBadge.color,
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      whiteSpace: 'nowrap',
                      fontFamily: 'var(--font-mono)',
                      flexShrink: 0
                    }}>
                      {config.statusBadge.label}
                    </span>
                  </div>

                  {/* Description */}
                  <p style={{ fontSize: '14.5px', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '28px' }}>
                    {project.slug === 'auth-system'
                      ? 'A secure authentication service implementing Spring Security, JWT authentication, refresh-token rotation, email verification, and role-based access control.'
                      : project.tagline
                    }
                  </p>

                  {/* Metadata Row */}
                  {config.metadata.length > 0 && (
                    <div className="metadata-grid" style={{ marginBottom: '22px' }}>
                      {config.metadata.map((item) => {
                        const MetaIcon = item.icon;
                        return (
                          <div key={item.label} className="metadata-item">
                            <span className="metadata-label">{item.label}</span>
                            <span className="metadata-value" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                              <MetaIcon size={12} style={{ color: config.accentColor, flexShrink: 0 }} />
                              {item.value}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Tech stack */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', marginBottom: '28px' }}>
                    <div>
                      <div style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-dim)', marginBottom: '8px' }}>
                        IMPLEMENTED STACK
                      </div>
                      <TechStackReveal tech={project.tech} sectionId={`${project.slug}-implemented`} />
                    </div>

                    {project.inDevelopment && project.inDevelopment.length > 0 && (
                      <div>
                        <div style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: config.accentColor, marginBottom: '8px' }}>
                          IN DEVELOPMENT
                        </div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                          {project.inDevelopment.map((item) => (
                            <span key={item} className="dev-pill" style={{ borderColor: `${config.accentColor}40` }}>
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {project.planned && project.planned.length > 0 && (
                      <div>
                        <div style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'rgba(255, 255, 255, 0.4)', marginBottom: '8px' }}>
                          PLANNED ENHANCEMENTS
                        </div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                          {project.planned.map((item) => (
                            <span key={item} className="planned-pill">
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', flexWrap: 'wrap', paddingTop: '20px', borderTop: '1px solid var(--border)', marginTop: 'auto' }} className="project-actions">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-github"
                      aria-label={`View ${project.title} source code on GitHub (opens in new tab)`}
                    >
                      GitHub Repository <ExternalLink size={12} />
                    </a>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="btn-case"
                      aria-label={`Read ${project.title} engineering case study`}
                    >
                      View Case Study 
                      <span className="arrow-anim" style={{ display: 'inline-block', transition: 'transform 0.2s cubic-bezier(0.16, 1, 0.3, 1)' }}>
                        →
                      </span>
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Minimal Closing CTA */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          style={{
            marginTop: '80px',
            padding: '40px',
            background: 'rgba(24, 24, 27, 0.25)',
            border: '1px solid rgba(255, 255, 255, 0.03)',
            borderRadius: '12px',
            textAlign: 'center',
            maxWidth: '640px',
            marginLeft: 'auto',
            marginRight: 'auto',
          }}
        >
          <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--text)', marginBottom: '8px', letterSpacing: '-0.01em' }}>
            Interested in how these systems were engineered?
          </h3>
          <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '24px', lineHeight: 1.5 }}>
            Explore the repositories, architecture decisions, and implementation details behind my work.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a
              href="https://github.com/saipranav22-commits"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-github"
              style={{ padding: '10px 20px' }}
              aria-label="Explore my repositories on GitHub (opens in new tab)"
            >
              Explore GitHub <ExternalLink size={12} style={{ marginLeft: '4px' }} />
            </a>
            <Link
              href="/#contact"
              className="btn-case"
              style={{ padding: '10px 20px' }}
            >
              Contact Me <span style={{ marginLeft: '4px' }}>→</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
