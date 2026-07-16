'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  GitBranch, Layers, ShieldCheck, Cpu, Lock, Film, ExternalLink,
  ChevronRight, AlertCircle, CheckCircle2, Server, Eye, Play, PieChart
} from 'lucide-react';
import Link from 'next/link';

interface CaseStudy {
  id: string;
  slug?: string;
  title: string;
  summary: string;
  tags: string[];
  githubUrl: string;
  archUrl: string;
  demoUrl: string;
  icon: React.ReactNode;
  color: string;
  featured?: boolean;
  badgeText: string;
}

export function ProjectCaseStudies() {
  const caseStudies: CaseStudy[] = [
    {
      id: 'CASE-01',
      slug: 'zero-trust-platform',
      title: 'AI-Powered Zero Trust Security Platform',
      summary: 'A production-inspired security platform implementing Zero Trust Architecture, AI-assisted threat analysis using Gemini, and tamper-evident audit logging.',
      tags: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'PostgreSQL', 'Docker', 'Gemini AI', 'RAG'],
      githubUrl: 'https://github.com/saipranav22-commits/zero-trust-platform',
      archUrl: '/projects/zero-trust-platform#architecture',
      demoUrl: '',
      icon: <ShieldCheck size={20} />,
      color: '#8b5cf6',
      featured: true,
      badgeText: 'Flagship Platform'
    },
    {
      id: 'CASE-02',
      slug: 'smart-expense-tracker',
      title: 'Smart Expense Tracker',
      summary: 'A production-ready full-stack financial platform with intelligent budgeting, automated recurring transactions, and interactive dashboards.',
      tags: ['Java 21', 'Spring Boot', 'React', 'PostgreSQL', 'Docker', 'JWT', 'Analytics'],
      githubUrl: 'https://github.com/saipranav22-commits',
      archUrl: '',
      demoUrl: '',
      icon: <PieChart size={20} />,
      color: '#06b6d4',
      badgeText: 'Full-Stack SaaS'
    },
    {
      id: 'CASE-03',
      slug: 'rfid-packaging',
      title: 'RFID Returnable Packaging Monitoring System',
      summary: 'An IoT-enabled industrial asset tracking system integrating NodeMCU microcontrollers, RFID technology, MongoDB, and a React dashboard.',
      tags: ['NodeMCU', 'IoT', 'RFID', 'MongoDB', 'React', 'REST APIs'],
      githubUrl: 'https://github.com/saipranav22-commits',
      archUrl: '/projects/rfid-packaging',
      demoUrl: '',
      icon: <Cpu size={20} />,
      color: '#f59e0b',
      badgeText: 'IoT Monitoring'
    },
    {
      id: 'CASE-04',
      slug: 'auth-system',
      title: 'User Authentication System',
      summary: 'A production-grade authentication API implementing Spring Security, stateless JWT verification, refresh token rotation, and RBAC.',
      tags: ['Spring Security', 'JWT', 'BCrypt', 'Spring Boot', 'REST APIs'],
      githubUrl: 'https://github.com/saipranav22-commits',
      archUrl: '/projects/auth-system',
      demoUrl: '',
      icon: <Lock size={20} />,
      color: '#10b981',
      badgeText: 'Security Core'
    }
  ];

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
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: '48px', textAlign: 'center' }}
        >
          <div style={{
            fontSize: '11px',
            fontWeight: 700,
            color: '#8b5cf6',
            textTransform: 'uppercase',
            letterSpacing: '0.15em',
            marginBottom: '12px',
            fontFamily: 'var(--font-mono)'
          }}>
            Systems Showcase
          </div>
          <h2 style={{ fontSize: '32px', fontWeight: 900, color: '#f4f4f5', marginBottom: '16px' }}>
            Project Case Studies
          </h2>
          <p style={{ fontSize: '15px', color: '#71717a', maxWidth: '640px', margin: '0 auto', lineHeight: 1.6 }}>
            Explore technical case studies mapping system design goals, critical engineering constraints, and architectural resolutions.
          </p>
        </motion.div>

        {/* Case Studies Layout */}
        <div className="case-studies-container">
          {caseStudies.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              style={{
                background: project.featured ? 'rgba(139, 92, 246, 0.03)' : 'rgba(24, 24, 27, 0.4)',
                border: project.featured ? '1px solid rgba(139, 92, 246, 0.25)' : '1px solid rgba(255, 255, 255, 0.05)',
                borderRadius: '20px',
                overflow: 'hidden',
                boxShadow: project.featured 
                  ? '0 20px 40px rgba(139, 92, 246, 0.05), inset 0 1px 0 rgba(255,255,255,0.05)'
                  : '0 20px 40px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.02)',
                display: 'flex',
                flexDirection: 'column',
                height: '100%'
              }}
              className="case-study-card"
            >
              {/* Top Banner Details */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '20px 32px',
                borderBottom: '1px solid rgba(255, 255, 255, 0.04)',
                background: 'rgba(255, 255, 255, 0.01)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '6px',
                    background: `${project.color}15`,
                    border: `1px solid ${project.color}25`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: project.color
                  }}>
                    {project.icon}
                  </div>
                  <span style={{ fontSize: '11px', fontWeight: 700, color: '#71717a', fontFamily: 'var(--font-mono)' }}>
                    {project.id}
                  </span>
                </div>
                <span style={{
                  fontSize: '9.5px',
                  fontWeight: 700,
                  color: project.color,
                  background: `${project.color}15`,
                  border: `1px solid ${project.color}25`,
                  padding: '3px 10px',
                  borderRadius: '4px',
                  fontFamily: 'var(--font-mono)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em'
                }}>
                  {project.badgeText}
                </span>
              </div>

              {/* Main Content Layout */}
              <div style={{ padding: '32px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                <h3 style={{ fontSize: '20px', fontWeight: 800, color: '#fff', marginBottom: '12px' }}>
                  {project.title}
                </h3>

                <p style={{ fontSize: '13.5px', color: '#a1a1aa', lineHeight: 1.6, marginBottom: '24px', margin: '0 0 24px 0' }}>
                  {project.summary}
                </p>

                {/* Tech Tags & Bottom Action Footer */}
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '20px',
                  paddingTop: '20px',
                  borderTop: '1px solid rgba(255, 255, 255, 0.04)',
                  marginTop: 'auto'
                }}>
                  {/* Tech Tags */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {project.tags.map((tag) => (
                      <span key={tag} style={{
                        fontSize: '11px',
                        fontWeight: 600,
                        color: '#a1a1aa',
                        background: 'rgba(255, 255, 255, 0.02)',
                        border: '1px solid rgba(255, 255, 255, 0.06)',
                        padding: '4px 10px',
                        borderRadius: '4px',
                        fontFamily: 'var(--font-mono)'
                      }}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '8px 16px',
                      borderRadius: '6px',
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      color: '#e4e4e7',
                      fontSize: '12.5px',
                      fontWeight: 600,
                      textDecoration: 'none'
                    }}>
                      <GitBranch size={13} /> GitHub Code
                    </a>

                    {project.slug ? (
                      <Link href={`/projects/${project.slug}`} style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '8px 16px',
                        borderRadius: '6px',
                        background: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
                        color: '#fff',
                        fontSize: '12.5px',
                        fontWeight: 600,
                        textDecoration: 'none'
                      }}>
                        <Layers size={13} /> Case Study
                      </Link>
                    ) : (
                      <button disabled style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '8px 16px',
                        borderRadius: '6px',
                        background: 'rgba(255, 255, 255, 0.02)',
                        border: '1px solid rgba(255, 255, 255, 0.04)',
                        color: '#52525b',
                        fontSize: '12.5px',
                        fontWeight: 600,
                        cursor: 'not-allowed'
                      }}>
                        <Layers size={13} /> Case Study
                      </button>
                    )}

                    <button disabled style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '8px 16px',
                      borderRadius: '6px',
                      background: 'rgba(255, 255, 255, 0.02)',
                      border: '1px solid rgba(255, 255, 255, 0.04)',
                      color: '#52525b',
                      fontSize: '12.5px',
                      fontWeight: 600,
                      cursor: 'not-allowed'
                    }}>
                      <Play size={13} /> Live Demo Coming Soon
                    </button>
                  </div>

                </div>

              </div>

            </motion.div>
          ))}
        </div>

      </div>

      <style>{`
        .case-studies-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          grid-auto-rows: 1fr;
          gap: 32px;
        }
        @media (max-width: 968px) {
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
