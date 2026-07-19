'use client';
import { motion } from 'framer-motion';
import { ExternalLink, GitBranch, Zap, Shield, CheckCircle, Clock, Wrench } from 'lucide-react';
import { getFeaturedProjects } from '@/data/projects';
import Link from 'next/link';

const STATUS_CONFIG = {
  online: { icon: CheckCircle, color: '#10b981', label: 'Live' },
  building: { icon: Wrench, color: '#f59e0b', label: 'Building' },
  maintenance: { icon: Clock, color: '#ef4444', label: 'Maintenance' },
};

export function FeaturedProjects() {
  const projects = getFeaturedProjects();

  return (
    <section id="projects" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ marginBottom: '56px' }}
        >
          <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '12px' }}>
            Featured Work
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800 }}>
              Production-ready <span className="text-gradient">systems</span>
            </h2>
            <Link href="/projects" style={{
              fontSize: '14px', fontWeight: 600, color: 'var(--accent)',
              textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '6px',
            }}>
              All projects <ExternalLink size={14} />
            </Link>
          </div>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(520px, 1fr))', gap: '24px' }}>
          {projects.map((project, i) => {
            const status = STATUS_CONFIG[project.status];
            const StatusIcon = status.icon;

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6 }}
              >
                <Link href={`/projects/${project.slug}`} style={{ textDecoration: 'none' }}>
                  <div className="card" style={{ overflow: 'hidden', cursor: 'pointer', height: '100%' }}>
                    {/* Hero gradient banner */}
                    <div style={{
                      height: '120px',
                      background: `linear-gradient(135deg, ${project.heroColor.replace('from-', '').replace(' to-', ', ')})`,
                      position: 'relative',
                      overflow: 'hidden',
                    }}>
                      <div style={{
                        position: 'absolute', inset: 0,
                        background: 'rgba(0,0,0,0.3)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}>
                        <div style={{
                          fontFamily: 'var(--font-mono)', fontSize: '13px', color: 'rgba(255,255,255,0.8)',
                          textAlign: 'center',
                        }}>
                          {project.tech.slice(0, 4).map((t) => (
                            <span key={t} style={{
                              margin: '3px', display: 'inline-block',
                              padding: '3px 8px', borderRadius: '4px',
                              background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)',
                            }}>{t}</span>
                          ))}
                        </div>
                      </div>

                      {/* Status badge */}
                      <div style={{
                        position: 'absolute', top: '12px', right: '12px',
                        display: 'flex', alignItems: 'center', gap: '5px',
                        padding: '4px 10px', borderRadius: '99px',
                        background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(10px)',
                        fontSize: '11px', fontWeight: 700, color: status.color,
                      }}>
                        <StatusIcon size={11} />
                        {status.label}
                      </div>
                    </div>

                    {/* Content */}
                    <div style={{ padding: '24px' }}>
                      <h3 style={{ fontWeight: 800, fontSize: '20px', marginBottom: '8px', color: 'var(--text)' }}>
                        {project.title}
                      </h3>
                      <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '20px' }}>
                        {project.tagline}
                      </p>

                      {/* Metrics */}
                      {project.metrics.length > 0 && (
                        <div style={{
                          display: 'flex', gap: '16px', flexWrap: 'wrap',
                          padding: '12px', borderRadius: '8px', background: 'var(--bg)',
                          marginBottom: '20px',
                        }}>
                          {project.metrics.slice(0, 3).map((m) => (
                            <div key={m.label}>
                              <div style={{ fontSize: '10px', color: 'var(--text-dim)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{m.label}</div>
                              <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--accent)', fontFamily: 'var(--font-mono)', marginTop: '2px' }}>{m.value}</div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Security features */}
                      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '20px' }}>
                        {project.securityFeatures.slice(0, 4).map((f) => (
                          <span key={f} style={{
                            fontSize: '11px', padding: '3px 8px', borderRadius: '6px',
                            background: 'rgba(124,58,237,0.1)', color: 'var(--accent)',
                            border: '1px solid rgba(124,58,237,0.2)',
                            display: 'flex', alignItems: 'center', gap: '4px',
                          }}>
                            <Shield size={10} /> {f}
                          </span>
                        ))}
                      </div>

                      <div className="project-actions" style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', paddingTop: '16px', borderTop: '1px solid var(--border)' }}>
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          style={{
                            display: 'flex', alignItems: 'center', gap: '6px',
                            fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)',
                            textDecoration: 'none', padding: '6px 12px', borderRadius: '6px',
                            background: 'var(--border)', border: '1px solid var(--border-strong)',
                          }}
                        >
                          <GitBranch size={14} /> Code
                        </a>
                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            style={{
                              display: 'flex', alignItems: 'center', gap: '6px',
                              fontSize: '13px', fontWeight: 600, color: '#10b981',
                              textDecoration: 'none', padding: '6px 12px', borderRadius: '6px',
                              background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)',
                            }}
                          >
                            <Zap size={14} /> Live
                          </a>
                        ) : (
                          <button
                            disabled
                            onClick={(e) => e.stopPropagation()}
                            style={{
                              display: 'flex', alignItems: 'center', gap: '6px',
                              fontSize: '13px', fontWeight: 600, color: 'var(--text-dim)',
                              padding: '6px 12px', borderRadius: '6px',
                              background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border)',
                              cursor: 'not-allowed',
                            }}
                          >
                            Live Demo Coming Soon
                          </button>
                        )}
                        <span style={{
                          marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '6px',
                          fontSize: '13px', fontWeight: 600, color: 'var(--accent)',
                        }}>
                          Case Study →
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #projects > div > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
