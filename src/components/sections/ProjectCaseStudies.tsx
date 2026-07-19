'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { GitBranch, Layers, Play, Shield, PieChart, Cpu, Lock, Quote } from 'lucide-react';
import Link from 'next/link';

interface CaseStudy {
  id: string;
  slug?: string;
  title: string;
  summary: string;
  techGroups: Record<string, string[]>;
  meta: {
    category: string;
    arch: string;
    stack: string;
  };
  highlights: string[];
  archLabel: 'Enterprise Backend' | 'Modular Monolith' | 'IoT System' | 'Secure Authentication Platform';
  githubUrl: string;
  demoUrl: string;
  demoButtonLabel: 'Demo Coming Soon' | 'Private Demo';
  color: string;
  badgeText: 'FLAGSHIP PROJECT' | 'Production Ready' | 'Completed' | 'Foundation Project';
  screenshotUrl: string;
  icon: React.ReactNode;
}

export function ProjectCaseStudies() {
  const caseStudies: CaseStudy[] = [
    {
      id: 'CASE-01',
      slug: 'zero-trust-platform',
      title: 'AI-Powered Zero Trust Security Platform',
      summary: 'Enterprise-grade Zero Trust security platform with AI-powered threat detection and secure authentication.',
      techGroups: {
        Backend: ['Spring Boot', 'JWT', 'PostgreSQL'],
        Infrastructure: ['Docker', 'Redis'],
        AI: ['Gemini']
      },
      meta: {
        category: 'Security',
        arch: 'Zero Trust',
        stack: 'Spring Boot'
      },
      highlights: ['Zero Trust Architecture', 'AI Threat Detection', 'Immutable Logging'],
      archLabel: 'Enterprise Backend',
      githubUrl: 'https://github.com/saipranav22-commits/zero-trust-platform',
      demoUrl: '',
      demoButtonLabel: 'Private Demo',
      color: '#8b5cf6',
      badgeText: 'FLAGSHIP PROJECT',
      screenshotUrl: '/projects/zero-trust-thumbnail.webp',
      icon: <Shield size={18} />
    },
    {
      id: 'CASE-02',
      slug: 'smart-expense-tracker',
      title: 'Smart Expense Tracker',
      summary: 'Built a production-ready full-stack expense management application featuring budgeting, recurring expenses, and analytics dashboards.',
      techGroups: {
        Backend: ['Spring Boot', 'PostgreSQL', 'JWT'],
        Infrastructure: ['Docker', 'Redis']
      },
      meta: {
        category: 'Finance',
        arch: 'MVC',
        stack: 'Spring Boot'
      },
      highlights: ['REST APIs', 'JWT Session Handling', 'Analytical Heatmaps'],
      archLabel: 'Modular Monolith',
      githubUrl: 'https://github.com/saipranav22-commits',
      demoUrl: '',
      demoButtonLabel: 'Demo Coming Soon',
      color: '#06b6d4',
      badgeText: 'Production Ready',
      screenshotUrl: '/projects/expense-tracker-thumbnail.webp',
      icon: <PieChart size={18} />
    },
    {
      id: 'CASE-03',
      slug: 'rfid-packaging',
      title: 'RFID Returnable Packaging Monitoring System',
      summary: 'IoT-enabled RFID monitoring system that automates industrial asset tracking using embedded hardware, REST APIs, and a real-time React dashboard.',
      techGroups: {
        Backend: ['Node.js', 'REST APIs', 'MongoDB'],
        Infrastructure: ['ESP8266', 'MFRC522']
      },
      meta: {
        category: 'IoT',
        arch: 'Client-Server',
        stack: 'Node.js'
      },
      highlights: ['IoT Integration', 'Real-Time Socket Updates', 'Hardware Parsing'],
      archLabel: 'IoT System',
      githubUrl: 'https://github.com/saipranav22-commits',
      demoUrl: '',
      demoButtonLabel: 'Private Demo',
      color: '#f59e0b',
      badgeText: 'Completed',
      screenshotUrl: '/projects/rfid-packaging-thumbnail.webp',
      icon: <Cpu size={18} />
    },
    {
      id: 'CASE-04',
      slug: 'auth-system',
      title: 'Secure User Authentication System',
      summary: 'Implemented a secure authentication platform using Spring Security, JWT, refresh token rotation, email verification, and role-based access control.',
      techGroups: {
        Backend: ['Spring Boot', 'Spring Security', 'JWT', 'PostgreSQL'],
        Infrastructure: ['Docker']
      },
      meta: {
        category: 'Security',
        arch: 'Filters',
        stack: 'Spring Boot'
      },
      highlights: ['Spring Security Filter Chain', 'Refresh Token Rotation', 'BCrypt Hashing'],
      archLabel: 'Secure Authentication Platform',
      githubUrl: 'https://github.com/saipranav22-commits',
      demoUrl: '',
      demoButtonLabel: 'Demo Coming Soon',
      color: '#10b981',
      badgeText: 'Foundation Project',
      screenshotUrl: '/projects/auth-system-thumbnail.webp',
      icon: <Lock size={18} />
    }
  ];

  const getBadgeColor = (badge: string) => {
    switch (badge) {
      case 'FLAGSHIP PROJECT': return '#8b5cf6';
      case 'Production Ready': return '#10b981';
      case 'Completed': return '#3b82f6';
      case 'Foundation Project': return '#71717a';
      default: return '#71717a';
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <section id="project-case-studies" className="section" style={{
      borderTop: '1px solid rgba(255, 255, 255, 0.05)',
      background: 'linear-gradient(180deg, #09090b 0%, rgba(9, 9, 11, 0.95) 100%)',
      position: 'relative',
      padding: '80px 0'
    }}>
      <div className="container" style={{ maxWidth: '1200px' }}>
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          style={{ marginBottom: '48px', textAlign: 'center' }}
        >
          <div style={{
            fontSize: '11px',
            fontWeight: 700,
            color: 'var(--accent)',
            textTransform: 'uppercase',
            letterSpacing: '0.15em',
            marginBottom: '16px',
            fontFamily: 'var(--font-mono)'
          }}>
            Systems Showcase
          </div>
          <h2 style={{ fontSize: '32px', fontWeight: 900, color: 'var(--text)', marginBottom: '16px', letterSpacing: '-0.03em' }}>
            Featured Projects
          </h2>
          <p style={{ fontSize: '15px', color: 'var(--text-muted)', maxWidth: '640px', margin: '0 auto', lineHeight: 1.6 }}>
            A collection of production-inspired systems demonstrating secure backend engineering, scalable architecture, and real-world software design.
          </p>
        </motion.div>

        {/* Case Studies Layout Grid */}
        <div className="case-studies-container">
          {caseStudies.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              whileHover="hover"
              onMouseMove={handleMouseMove}
              style={{
                background: 'rgba(20, 20, 23, 0.45)',
                // Highlight the Flagship card top border with subtle purple glow
                border: '1px solid rgba(255, 255, 255, 0.05)',
                borderTop: project.badgeText === 'FLAGSHIP PROJECT' 
                  ? '2px solid rgba(139, 92, 246, 0.65)' 
                  : '1px solid rgba(255, 255, 255, 0.05)',
                borderRadius: '16px',
                overflow: 'hidden',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                willChange: 'transform, border-color, box-shadow'
              }}
              className="case-study-card"
            >
              {/* Radial spotlight effect following mouse */}
              <div className="card-glow" style={{
                position: 'absolute',
                inset: 0,
                background: `radial-gradient(400px circle at var(--mouse-x, 0px) var(--mouse-y, 0px), ${project.color}12, transparent 60%)`,
                opacity: 0,
                transition: 'opacity 0.4s ease',
                pointerEvents: 'none',
                zIndex: 0
              }} />

              {/* Main Content Layout */}
              <div style={{ padding: '28px', display: 'flex', flexDirection: 'column', flexGrow: 1, justifyContent: 'space-between', zIndex: 1, position: 'relative' }}>
                <div>
                  
                  {/* Compact project screenshot area cover */}
                  <div style={{
                    position: 'relative',
                    width: '100%',
                    height: '180px',
                    overflow: 'hidden',
                    borderRadius: '12px',
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                    background: 'var(--bg-secondary)',
                    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.35)',
                    marginBottom: '18px'
                  }} className="project-screenshot-area">
                    {/* The image */}
                    <img
                      src={project.screenshotUrl}
                      alt={`${project.title} Screenshot`}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 250ms ease'
                      }}
                      className="project-screenshot-image"
                      onError={(e) => {
                        // Fallback to CSS pattern if image doesn't exist
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                    
                    {/* Clean CSS fallback */}
                    <div style={{
                      position: 'absolute',
                      inset: 0,
                      background: `linear-gradient(135deg, ${project.color}12, rgba(9, 9, 11, 0.85))`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexDirection: 'column',
                      gap: '8px'
                    }}>
                      <div style={{
                        width: '42px',
                        height: '42px',
                        borderRadius: '50%',
                        background: 'rgba(255, 255, 255, 0.02)',
                        border: '1px solid rgba(255, 255, 255, 0.06)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: project.color
                      }}>
                        {project.icon}
                      </div>
                      <span style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        Screenshot Placeholder
                      </span>
                    </div>

                    {/* Overlay on hover */}
                    <div style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'rgba(9, 9, 11, 0.76)',
                      backdropFilter: 'blur(3px)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      opacity: 0,
                      transition: 'opacity 250ms ease',
                      color: '#fff',
                      fontSize: '11px',
                      fontWeight: 700,
                      fontFamily: 'var(--font-mono)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em'
                    }} className="project-screenshot-overlay">
                      View Case Study ↗
                    </div>
                  </div>

                  {/* Top line with title and status badge */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px', marginBottom: '8px' }}>
                    <h3 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text)', margin: 0, lineHeight: 1.35, letterSpacing: '-0.02em' }}>
                      {project.title}
                    </h3>
                    
                    {/* Animated Pulsing Status Badge */}
                    <div style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      fontSize: '9px',
                      fontWeight: 700,
                      color: getBadgeColor(project.badgeText),
                      background: `${getBadgeColor(project.badgeText)}10`,
                      border: `1px solid ${getBadgeColor(project.badgeText)}20`,
                      padding: '4px 10px',
                      borderRadius: '99px',
                      fontFamily: 'var(--font-mono)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      whiteSpace: 'nowrap',
                      flexShrink: 0
                    }}>
                      <span className="pulse-dot" style={{
                        display: 'inline-block',
                        width: '6px',
                        height: '6px',
                        borderRadius: '50%',
                        marginRight: '6px',
                        background: getBadgeColor(project.badgeText),
                        boxShadow: `0 0 8px ${getBadgeColor(project.badgeText)}`
                      }} />
                      {project.badgeText}
                    </div>
                  </div>

                  {/* Compact Metadata Row */}
                  <div style={{
                    display: 'flex',
                    gap: '10px',
                    flexWrap: 'wrap',
                    fontSize: '10.5px',
                    fontFamily: 'var(--font-mono)',
                    color: 'var(--text-dim)',
                    marginBottom: '14px'
                  }}>
                    <span>Category: {project.meta.category}</span>
                    <span>•</span>
                    <span>Arch: {project.meta.arch}</span>
                    <span>•</span>
                    <span>Stack: {project.meta.stack}</span>
                  </div>

                  {/* Description */}
                  <p style={{ fontSize: '13.5px', color: 'var(--text-muted)', lineHeight: 1.55, margin: '0 0 16px 0' }}>
                    {project.summary}
                  </p>

                  {/* Key Highlights Section */}
                  <div style={{ marginBottom: '16px' }}>
                    <span style={{ fontSize: '9px', fontWeight: 700, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '6px' }}>
                      Key Highlights
                    </span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                      {project.highlights.map((h) => (
                        <span key={h} style={{ fontSize: '10px', color: 'var(--text-muted)', background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.06)', padding: '2px 8px', borderRadius: '4px', fontWeight: 550 }}>
                          ✓ {h}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Tech Groups & Bottom Action Footer */}
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px',
                  paddingTop: '16px',
                  borderTop: '1px solid rgba(255, 255, 255, 0.04)'
                }}>
                  {/* Grouped Technologies */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {Object.entries(project.techGroups).map(([groupName, groupTechs]) => (
                      <div key={groupName} style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                        <span style={{ fontSize: '9px', fontWeight: 700, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', width: '84px', flexShrink: 0 }}>
                          {groupName}
                        </span>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                          {groupTechs.map((t) => (
                            <span key={t} className="tech-chip" style={{
                              fontSize: '10.5px',
                              color: 'var(--text-muted)',
                              background: 'rgba(255, 255, 255, 0.01)',
                              border: '1px solid rgba(255, 255, 255, 0.04)',
                              padding: '2px 8px',
                              borderRadius: '4px',
                              fontFamily: 'var(--font-mono)',
                              transition: 'all 250ms ease'
                            }}>
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Architecture Label */}
                  <div style={{
                    fontSize: '11px',
                    fontFamily: 'var(--font-mono)',
                    color: 'var(--text-dim)',
                    marginTop: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}>
                    <span style={{ fontWeight: 700 }}>Architecture:</span>
                    <span style={{ color: 'var(--accent)' }}>{project.archLabel}</span>
                  </div>

                  {/* Actions (Moves upward 2px on hover) */}
                  <motion.div 
                    className="project-actions" 
                    variants={{
                      initial: { y: 2, opacity: 0.9 },
                      hover: { y: 0, opacity: 1, transition: { duration: 0.25, ease: 'easeOut' } }
                    }}
                    style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '4px' }}
                  >
                    {/* Secondary: GitHub */}
                    <a 
                      href={project.githubUrl} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="btn btn-secondary btn-premium-action" 
                      style={{ flexGrow: 1, fontSize: '12px', padding: '0 10px', height: '38px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <GitBranch size={13} className="btn-icon-animate" style={{ marginRight: '6px' }} /> Code
                    </a>

                    {/* Primary: Case Study */}
                    {project.slug ? (
                      <Link 
                        href={`/projects/${project.slug}`} 
                        className="btn btn-primary btn-premium-action" 
                        style={{ flexGrow: 1.5, fontSize: '12px', padding: '0 10px', height: '38px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                      >
                        <Layers size={13} className="btn-icon-animate" style={{ marginRight: '6px' }} /> Case Study
                      </Link>
                    ) : (
                      <button 
                        disabled 
                        className="btn btn-primary btn-premium-action" 
                        style={{ flexGrow: 1.5, fontSize: '12px', padding: '0 10px', height: '38px' }}
                      >
                        <Layers size={13} className="btn-icon-animate" style={{ marginRight: '6px' }} /> Case Study
                      </button>
                    )}

                    {/* Outline: Live Demo Fallbacks */}
                    {project.demoUrl ? (
                      <a 
                        href={project.demoUrl} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="btn btn-outline btn-premium-action" 
                        style={{ flexGrow: 1, fontSize: '12px', padding: '0 10px', height: '38px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Play size={13} className="btn-icon-animate" style={{ marginRight: '6px' }} /> Live
                      </a>
                    ) : (
                      <button 
                        disabled 
                        className="btn btn-outline btn-premium-action" 
                        style={{ 
                          flexGrow: 1, 
                          fontSize: '11px', 
                          padding: '0 8px', 
                          height: '38px', 
                          display: 'inline-flex', 
                          alignItems: 'center', 
                          justifyContent: 'center',
                          cursor: 'not-allowed',
                          opacity: 0.5,
                          background: 'transparent',
                          border: '1px solid var(--border)'
                        }}
                        onClick={(e) => e.stopPropagation()}
                      >
                        {project.demoButtonLabel}
                      </button>
                    )}
                  </motion.div>

                </div>

              </div>

            </motion.div>
          ))}
        </div>

        {/* Engineering Principle Quote Card at Bottom */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          style={{
            marginTop: '40px',
            padding: '24px 32px',
            background: 'rgba(255, 255, 255, 0.01)',
            border: '1px solid rgba(255, 255, 255, 0.03)',
            borderLeft: '4px solid var(--accent)',
            borderRadius: '12px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
            textAlign: 'center'
          }}
        >
          <div style={{ fontSize: '9px', fontWeight: 700, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '2px' }}>
            Engineering Principle
          </div>
          <p style={{ fontSize: '13.5px', fontStyle: 'italic', color: 'var(--text-muted)', margin: 0, lineHeight: 1.6, maxWidth: '640px' }}>
            &ldquo;Good developers learn technologies. Great engineers understand why a technology is the right choice.&rdquo;
          </p>
        </motion.div>

      </div>

      <style>{`
        .case-studies-container {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          grid-auto-rows: 1fr;
          gap: 40px;
        }

        .case-study-card {
          transition: border-color 250ms, box-shadow 250ms, transform 250ms;
        }

        .case-study-card:hover {
          transform: translateY(-6px) !important;
          background: rgba(26, 26, 30, 0.5) !important;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3) !important;
        }

        .case-study-card:hover .project-screenshot-image {
          transform: scale(1.04);
        }

        .case-study-card:hover .project-screenshot-overlay {
          opacity: 1 !important;
        }

        .case-study-card:hover .card-glow {
          opacity: 1 !important;
        }

        .case-study-card:hover .tech-chip {
          border-color: rgba(255, 255, 255, 0.12) !important;
          color: #ffffff !important;
          background: rgba(255, 255, 255, 0.04) !important;
        }

        /* Pulsing Status dot keyframe */
        @keyframes pulse-badge-dot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(1.3); }
        }
        .pulse-dot {
          animation: pulse-badge-dot 2.5s infinite ease-in-out;
        }

        /* Action buttons animations */
        .btn-premium-action {
          position: relative;
          overflow: hidden;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1) !important;
        }
        
        .btn-icon-animate {
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        
        .btn-premium-action:hover:not(:disabled) .btn-icon-animate {
          transform: translateY(-1px) scale(1.1);
        }

        @media (max-width: 968px) {
          .case-studies-container {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 24px !important;
          }
        }

        @media (max-width: 640px) {
          .case-studies-container {
            grid-template-columns: 1fr !important;
            grid-auto-rows: auto !important;
            gap: 24px !important;
          }
        }
      `}</style>
    </section>
  );
}
