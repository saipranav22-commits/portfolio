'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  GitBranch, Database, ShieldAlert, Cpu, Terminal, Sparkles, 
  HelpCircle, MessageSquareCode, Quote, Settings, HardDrive
} from 'lucide-react';

interface DecisionCard {
  id: string;
  question: string;
  answer: React.ReactNode;
  icon: React.ReactNode;
  color: string;
  tag: string;
}

export function EngineeringDecisions() {
  const decisions: DecisionCard[] = [
    {
      id: 'ADR-001',
      tag: 'Framework',
      question: 'Why Spring Boot?',
      answer: (
        <>
          <strong style={{ color: 'var(--text)' }}>Spring Boot</strong> provides a mature ecosystem for building scalable REST APIs with strong dependency injection, security, database integration, and production-ready features. It allows me to focus on solving business problems rather than configuring infrastructure.
        </>
      ),
      icon: <Settings size={18} />,
      color: '#3b82f6'
    },
    {
      id: 'ADR-002',
      tag: 'Database',
      question: 'Why PostgreSQL?',
      answer: (
        <>
          <strong style={{ color: 'var(--text)' }}>PostgreSQL</strong> offers strong ACID compliance, advanced indexing, excellent performance, and enterprise-grade reliability, making it well suited for secure backend applications where data integrity is critical.
        </>
      ),
      icon: <Database size={18} />,
      color: '#06b6d4'
    },
    {
      id: 'ADR-003',
      tag: 'Security',
      question: 'Why JWT Authentication?',
      answer: (
        <>
          <strong style={{ color: 'var(--text)' }}>JWT</strong> enables stateless authentication, making applications easier to scale horizontally while keeping API communication secure. Combined with refresh token rotation and RBAC, it provides a robust authentication mechanism for modern web applications.
        </>
      ),
      icon: <ShieldAlert size={18} />,
      color: '#ef4444'
    },
    {
      id: 'ADR-004',
      tag: 'Infrastructure',
      question: 'Why Docker?',
      answer: (
        <>
          <strong style={{ color: 'var(--text)' }}>Docker</strong> ensures consistent environments across development and deployment. Containerization simplifies application setup, dependency management, and future cloud deployment.
        </>
      ),
      icon: <HardDrive size={18} />,
      color: '#f59e0b'
    },
    {
      id: 'ADR-005',
      tag: 'Architecture',
      question: 'Why Zero Trust?',
      answer: (
        <>
          Modern systems cannot assume that users or devices are trustworthy simply because they are inside the network. Every request must be verified, authenticated, and authorized before access is granted. The core objective of my platform is applying a <strong style={{ color: 'var(--text)' }}>Zero Trust</strong> security posture.
        </>
      ),
      icon: <Terminal size={18} />,
      color: '#10b981'
    },
    {
      id: 'ADR-006',
      tag: 'Intelligence',
      question: 'Why AI Integration?',
      answer: (
        <>
          Large Language Models and <strong style={{ color: 'var(--text)' }}>AI</strong> security components can enhance security platforms by explaining incidents, summarizing threats, and assisting analysts in understanding complex security events through natural language interactions.
        </>
      ),
      icon: <Sparkles size={18} />,
      color: '#8b5cf6'
    }
  ];

  return (
    <section id="engineering-decisions" className="section" style={{
      borderTop: '1px solid rgba(255, 255, 255, 0.05)',
      background: 'linear-gradient(180deg, rgba(9, 9, 11, 0.98) 0%, #09090b 100%)',
      position: 'relative',
      padding: '100px 0'
    }}>
      <div className="container" style={{ maxWidth: '1200px' }}>

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: '56px' }}
        >
          <div style={{
            fontSize: '11px',
            fontWeight: 700,
            color: '#8b5cf6',
            textTransform: 'uppercase',
            letterSpacing: '0.15em',
            marginBottom: '8px',
            fontFamily: 'var(--font-mono)',
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}>
            <MessageSquareCode size={12} /> Architectural Decision Records
          </div>
          <h2 style={{ fontSize: '28px', fontWeight: 900, color: '#f4f4f5', marginBottom: '12px' }}>
            Engineering Decisions
          </h2>
          <p style={{ fontSize: '15px', color: '#71717a', maxWidth: '640px', margin: 0, lineHeight: 1.6 }}>
            Every technical choice in my projects is driven by scalability, maintainability, security, and real-world engineering trade-offs.
          </p>
        </motion.div>

        {/* Decisions Grid Layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '20px',
          marginBottom: '32px'
        }}>
          {decisions.map((decision, i) => (
            <motion.div
              key={decision.id}
              whileHover={{ y: -4 }}
              style={{
                background: 'rgba(24, 24, 27, 0.4)',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                borderRadius: '16px',
                padding: '24px',
                backdropFilter: 'blur(12px)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: '220px',
                position: 'relative'
              }}
            >
              {/* Header Details (ID + Tag) */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <span style={{
                  fontSize: '10px',
                  fontWeight: 700,
                  color: '#71717a',
                  fontFamily: 'var(--font-mono)'
                }}>
                  {decision.id}
                </span>
                <span style={{
                  fontSize: '9px',
                  fontWeight: 700,
                  color: decision.color,
                  background: `${decision.color}12`,
                  border: `1px solid ${decision.color}25`,
                  padding: '2px 8px',
                  borderRadius: '4px',
                  fontFamily: 'var(--font-mono)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em'
                }}>
                  {decision.tag}
                </span>
              </div>

              {/* Question / Title */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '6px',
                  background: `${decision.color}12`,
                  border: `1px solid ${decision.color}25`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: decision.color
                }}>
                  {decision.icon}
                </div>
                <h3 style={{ fontSize: '14.5px', fontWeight: 800, color: '#f4f4f5', margin: 0 }}>
                  {decision.question}
                </h3>
              </div>

              {/* Answer / Body Text */}
              <p style={{ 
                fontSize: '13px', 
                color: '#94a3b8', 
                lineHeight: 1.6, 
                margin: 0,
                flex: 1
              }}>
                {decision.answer}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Full-Width Quote Card at Bottom */}
        <motion.div
          whileHover={{ scale: 1.01 }}
          style={{
            background: 'rgba(24, 24, 27, 0.2)',
            border: '1px solid rgba(255, 255, 255, 0.03)',
            borderRadius: '16px',
            padding: '28px 32px',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '16px',
            textAlign: 'center'
          }}
        >
          <Quote size={20} className="text-zinc-500 flex-shrink-0" />
          <p style={{
            fontSize: '14px',
            fontWeight: 500,
            fontStyle: 'italic',
            color: '#a1a1aa',
            lineHeight: 1.6,
            margin: 0,
            maxWidth: '680px'
          }}>
            &ldquo;Good developers learn technologies. Great engineers understand why a technology is the right choice.&rdquo;
          </p>
        </motion.div>

      </div>
    </section>
  );
}
