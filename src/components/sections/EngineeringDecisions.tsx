'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Database, ShieldAlert, Cpu, Terminal, Sparkles, 
  MessageSquareCode, Settings, HardDrive
} from 'lucide-react';

interface DecisionCard {
  id: string;
  tag: string;
  question: string;
  answer: React.ReactNode;
  tradeoff: string;
  footerBadge: string;
  icon: React.ReactNode;
  color: string;
}

export function EngineeringDecisions() {
  const decisions: DecisionCard[] = [
    {
      id: 'ADR-001',
      tag: 'Framework',
      question: 'Why Spring Boot?',
      answer: (
        <>
          <strong style={{ color: 'var(--text)' }}>Spring Boot</strong> provides a mature ecosystem for building scalable REST APIs with strong dependency injection, security framework integration, and production-ready features.
        </>
      ),
      tradeoff: 'Higher memory usage in exchange for faster development and maintainability.',
      footerBadge: 'Enterprise Pattern',
      icon: <Settings size={16} />,
      color: '#3b82f6'
    },
    {
      id: 'ADR-002',
      tag: 'Database',
      question: 'Why PostgreSQL?',
      answer: (
        <>
          <strong style={{ color: 'var(--text)' }}>PostgreSQL</strong> offers strong ACID compliance, advanced indexing, excellent query performance, and enterprise-grade relational database reliability.
        </>
      ),
      tradeoff: 'More configuration than lightweight databases but significantly stronger reliability.',
      footerBadge: 'Scalable',
      icon: <Database size={16} />,
      color: '#06b6d4'
    },
    {
      id: 'ADR-003',
      tag: 'Security',
      question: 'Why JWT Authentication?',
      answer: (
        <>
          <strong style={{ color: 'var(--text)' }}>JWT</strong> enables stateless authentication, making services easier to scale horizontally while maintaining secure API communication with refresh token rotation and RBAC.
        </>
      ),
      tradeoff: 'Stateless authentication requires refresh token lifecycle management.',
      footerBadge: 'Secure by Design',
      icon: <ShieldAlert size={16} />,
      color: '#ef4444'
    },
    {
      id: 'ADR-004',
      tag: 'Infrastructure',
      question: 'Why Docker?',
      answer: (
        <>
          <strong style={{ color: 'var(--text)' }}>Docker</strong> ensures consistent application environments across development, testing, and production phases, simplifying deployment pipelines.
        </>
      ),
      tradeoff: 'Additional deployment complexity for reproducible environments.',
      footerBadge: 'Production Ready',
      icon: <HardDrive size={16} />,
      color: '#f59e0b'
    },
    {
      id: 'ADR-005',
      tag: 'Architecture',
      question: 'Why Zero Trust?',
      answer: (
        <>
          Every request must be verified, authenticated, and authorized dynamically before access is granted, removing internal network security assumptions.
        </>
      ),
      tradeoff: 'Increased authorization overhead for substantially stronger security.',
      footerBadge: 'Secure by Design',
      icon: <Terminal size={16} />,
      color: '#10b981'
    },
    {
      id: 'ADR-006',
      tag: 'Intelligence',
      question: 'Why AI Integration?',
      answer: (
        <>
          Large Language Models enhance system logging by summarizing threat events, explaining anomalies, and assisting security analysts.
        </>
      ),
      tradeoff: 'Higher compute cost for improved threat analysis and incident investigation.',
      footerBadge: 'Enterprise Pattern',
      icon: <Sparkles size={16} />,
      color: '#8b5cf6'
    }
  ];

  return (
    <section id="engineering-decisions" className="section" style={{
      borderTop: '1px solid rgba(255, 255, 255, 0.05)',
      background: 'linear-gradient(180deg, rgba(9, 9, 11, 0.98) 0%, #09090b 100%)',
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
          style={{ marginBottom: '48px' }}
        >
          <div style={{ marginBottom: '16px' }}>
            <div style={{
              fontSize: '11px',
              fontWeight: 700,
              color: 'var(--accent)',
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              fontFamily: 'var(--font-mono)',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              marginBottom: '4px'
            }}>
              <MessageSquareCode size={12} /> Architectural Decision Records
            </div>
            <span style={{ fontSize: '11px', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>
              Inspired by Architecture Decision Records (ADR) commonly used in professional software engineering teams.
            </span>
          </div>
          <h2 style={{ fontSize: '28px', fontWeight: 900, color: 'var(--text)', marginBottom: '16px' }}>
            Engineering Decisions
          </h2>
          <p style={{ fontSize: '14px', color: 'var(--text-muted)', maxWidth: '640px', margin: 0, lineHeight: 1.55 }}>
            Every technology in this portfolio was selected after evaluating scalability, maintainability, security, and long-term engineering trade-offs.
          </p>
        </motion.div>

        {/* Decisions Grid Layout */}
        <div 
          className="decisions-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '24px',
            alignItems: 'stretch'
          }}
        >
          {decisions.map((decision, i) => (
            <motion.div
              key={decision.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ 
                y: -4,
                borderColor: 'rgba(255, 255, 255, 0.12)',
                boxShadow: '0 16px 36px rgba(0, 0, 0, 0.45)'
              }}
              style={{
                background: 'rgba(24, 24, 27, 0.45)',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                borderRadius: '16px',
                padding: '24px',
                backdropFilter: 'blur(12px)',
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                position: 'relative'
              }}
              className="decision-card"
            >
              {/* Header Details (ID + Status) */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--text-dim)' }}>
                <div>
                  <span>{decision.id}</span>
                  <span style={{ margin: '0 8px' }}>•</span>
                  <span>July 2026</span>
                </div>
                <span style={{
                  fontSize: '9px',
                  fontWeight: 700,
                  color: '#34d399',
                  background: 'rgba(52, 211, 153, 0.08)',
                  border: '1px solid rgba(52, 211, 153, 0.2)',
                  padding: '2px 6px',
                  borderRadius: '4px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.04em'
                }}>
                  Accepted
                </span>
              </div>

              {/* Question / Title */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
                <div 
                  className="decision-icon-badge"
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    background: 'rgba(255, 255, 255, 0.02)',
                    border: '1px solid rgba(255, 255, 255, 0.06)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: decision.color,
                    transition: 'transform 250ms, border-color 250ms, box-shadow 250ms'
                  }}
                >
                  {decision.icon}
                </div>
                <h3 style={{ fontSize: '14.5px', fontWeight: 800, color: 'var(--text)', margin: 0 }}>
                  {decision.question}
                </h3>
              </div>

              {/* Answer / Body Text */}
              <p style={{ 
                fontSize: '13px', 
                color: 'var(--text-muted)', 
                lineHeight: 1.6, 
                margin: 0
              }}>
                {decision.answer}
              </p>

              {/* Engineering Trade-off Section */}
              <div style={{ marginTop: '16px', paddingTop: '12px', borderTop: '1px solid rgba(255, 255, 255, 0.04)' }}>
                <strong style={{ color: 'var(--text)', display: 'block', fontSize: '9px', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px' }}>
                  Engineering Trade-off
                </strong>
                <p style={{ fontSize: '12px', color: 'var(--text-dim)', lineHeight: 1.5, margin: 0, fontStyle: 'italic' }}>
                  {decision.tradeoff}
                </p>
              </div>

              {/* Footer row with tag and footer badge */}
              <div style={{ marginTop: 'auto', paddingTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{
                  fontSize: '9px',
                  fontWeight: 700,
                  color: decision.color,
                  background: `${decision.color}0a`,
                  border: `1px solid ${decision.color}20`,
                  padding: '2px 8px',
                  borderRadius: '4px',
                  fontFamily: 'var(--font-mono)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em'
                }}>
                  {decision.tag}
                </span>
                
                <span style={{
                  fontSize: '9px',
                  fontWeight: 700,
                  color: 'var(--text-dim)',
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  padding: '2px 8px',
                  borderRadius: '4px',
                  fontFamily: 'var(--font-mono)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.04em'
                }}>
                  {decision.footerBadge}
                </span>
              </div>

            </motion.div>
          ))}
        </div>

      </div>

      <style>{`
        .decision-card {
          transition: border-color 250ms, box-shadow 250ms, transform 250ms;
        }
        .decision-card:hover .decision-icon-badge {
          transform: rotate(5deg) scale(1.03);
          border-color: rgba(255, 255, 255, 0.15) !important;
          box-shadow: 0 0 10px rgba(255, 255, 255, 0.05);
        }
        @media (max-width: 1024px) {
          .decisions-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 680px) {
          .decisions-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
