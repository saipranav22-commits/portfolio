'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { 
  Shield, GitBranch, ArrowUpRight, Layers, Sparkles, 
  TrendingUp, Cloud, Database, Activity 
} from 'lucide-react';
import Link from 'next/link';

const TECH_LIST = [
  { name: 'Java', icon: '☕' },
  { name: 'Spring Boot', icon: '🍃' },
  { name: 'Spring Security', icon: '🔐' },
  { name: 'PostgreSQL', icon: '🐘' },
  { name: 'Kafka', icon: '⚡' },
  { name: 'Docker', icon: '🐳' },
  { name: 'Kubernetes', icon: '☸' },
  { name: 'LangChain', icon: '🤖' }
];

const SUMMARY_ITEMS = [
  { label: 'Architecture', value: 'Microservices', icon: <Layers size={14} /> },
  { label: 'Security', value: 'Zero Trust', icon: <Shield size={14} /> },
  { label: 'AI', value: 'RAG', icon: <Sparkles size={14} /> },
  { label: 'Machine Learning', value: 'Isolation Forest', icon: <TrendingUp size={14} /> },
  { label: 'Deployment', value: 'Docker + Kubernetes', icon: <Cloud size={14} /> },
  { label: 'Database', value: 'PostgreSQL', icon: <Database size={14} /> },
  { label: 'Messaging', value: 'Kafka', icon: <Activity size={14} /> },
];

const METRICS = [
  { label: 'REST APIs', value: '12+ Endpoints' },
  { label: 'Security Modules', value: '6 Filters' },
  { label: 'DB Tables', value: '14 Schemas' },
  { label: 'Microservices', value: '4 Services' },
  { label: 'Threat Rules', value: '8 Policies' }
];

const RECRUITER_HIGHLIGHTS = {
  Security: ['Zero Trust', 'RBAC', 'JWT', 'Audit Logging'],
  Infrastructure: ['Docker', 'Kubernetes', 'Kafka'],
  AI: ['AI Integration']
};

const FLOW_STEPS = [
  { label: 'React', desc: 'Client' },
  { label: 'Gateway', desc: 'Routing' },
  { label: 'Auth Filters', desc: 'JWT RBAC' },
  { label: 'Core Microservices', desc: 'Logic' },
  { label: 'Kafka', desc: 'Event Logs' },
  { label: 'PostgreSQL', desc: 'Data Store' },
  { label: 'Redis', desc: 'Session Cache' }
];

export function FeaturedProjectPreview() {
  return (
    <section id="featured-project" className="section" style={{ 
      borderTop: '1px solid rgba(255, 255, 255, 0.05)', 
      background: 'linear-gradient(180deg, #09090b 0%, rgba(9, 9, 11, 0.98) 100%)',
      padding: '80px 0'
    }}>
      <div className="container" style={{ maxWidth: '1100px' }}>
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          style={{ marginBottom: '40px' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '11px',
              fontWeight: 700,
              color: '#8b5cf6',
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              fontFamily: 'var(--font-mono)',
            }}>
              <Shield size={12} /> FLAGSHIP PROJECT
            </div>
            
            {/* Second Premium Outlined Badge */}
            <span style={{
              fontSize: '9px',
              fontWeight: 700,
              color: 'var(--text-dim)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              background: 'rgba(255, 255, 255, 0.02)',
              padding: '2px 8px',
              borderRadius: '99px',
              fontFamily: 'var(--font-mono)',
              textTransform: 'uppercase',
              letterSpacing: '0.04em'
            }}>
              Production Architecture
            </span>
          </div>
          
          <h2 style={{ fontSize: '32px', fontWeight: 900, color: 'var(--text)', marginBottom: '16px', letterSpacing: '-0.03em' }}>
            AI-Powered Zero Trust Data Protection Platform
          </h2>
        </motion.div>

        {/* Two-Column Layout */}
        <div className="flagship-grid" style={{
          display: 'grid',
          gridTemplateColumns: '1.2fr 0.8fr',
          gap: '40px',
          alignItems: 'start',
          marginBottom: '36px',
        }}>
          {/* Left Column: Factual Overview & Flow & Highlights */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            
            {/* Overview block with 3 clearly separated sections */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.05 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
            >
              <div>
                <span style={{ fontSize: '9px', fontWeight: 700, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '4px' }}>
                  Problem Statement
                </span>
                <p style={{ fontSize: '13.5px', color: 'var(--text-muted)', lineHeight: 1.6, margin: 0 }}>
                  Traditional network-perimeter security models fail once an adversary bypasses the firewall. Enterprise data protection requires a Zero Trust posture where every access request is authenticated, authorized, and continuously monitored.
                </p>
              </div>

              <div>
                <span style={{ fontSize: '9px', fontWeight: 700, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '4px' }}>
                  Engineered Solution
                </span>
                <p style={{ fontSize: '13.5px', color: 'var(--text-muted)', lineHeight: 1.6, margin: 0 }}>
                  Developing a secure security gateway architecture featuring role-based and attribute-based access control (RBAC/ABAC), token rotation, live event stream logging via Kafka, and ML anomaly detection.
                </p>
              </div>

              <div>
                <span style={{ fontSize: '9px', fontWeight: 700, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '4px' }}>
                  Project Impact
                </span>
                <p style={{ fontSize: '13.5px', color: 'var(--text-muted)', lineHeight: 1.6, margin: 0 }}>
                  Designed an enterprise-inspired secure backend architecture implementing Zero Trust principles, secure REST APIs, AI-assisted security analysis, and production-ready engineering practices.
                </p>
              </div>
            </motion.div>

            {/* Architecture Flow Visualization */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <span style={{ fontSize: '9px', fontWeight: 700, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '8px' }}>
                Architecture Flow Preview
              </span>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '8px',
                background: 'rgba(255, 255, 255, 0.01)',
                border: '1px solid rgba(255, 255, 255, 0.03)',
                borderRadius: '12px',
                padding: '16px 20px',
                overflowX: 'auto'
              }} className="architecture-flow">
                {FLOW_STEPS.map((step, idx) => (
                  <React.Fragment key={step.label}>
                    <div style={{ textAlign: 'center', minWidth: '94px', flexShrink: 0 }}>
                      <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text)', fontFamily: 'var(--font-mono)' }}>{step.label}</div>
                      <div style={{ fontSize: '9px', color: 'var(--text-dim)', marginTop: '2px' }}>{step.desc}</div>
                    </div>
                    {idx < FLOW_STEPS.length - 1 && (
                      <span style={{ color: 'rgba(255,255,255,0.15)', fontSize: '11px', flexShrink: 0 }}>→</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </motion.div>

            {/* Recruiter Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.15 }}
            >
              <span style={{ fontSize: '9px', fontWeight: 700, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '10px' }}>
                Recruiter Highlights
              </span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {Object.entries(RECRUITER_HIGHLIGHTS).map(([group, tags]) => (
                  <div key={group} style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '9.5px', fontWeight: 700, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', width: '94px', flexShrink: 0 }}>
                      {group}
                    </span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                      {tags.map((t) => (
                        <span key={t} style={{
                          fontSize: '11px',
                          color: '#8b5cf6',
                          background: 'rgba(139, 92, 246, 0.03)',
                          border: '1px solid rgba(139, 92, 246, 0.15)',
                          padding: '2px 8px',
                          borderRadius: '4px',
                          fontFamily: 'var(--font-mono)'
                        }}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Project Summary, Metrics & Technology Chips */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            
            {/* Summary Panel with Monochrome Icons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 }}
            >
              <div className="card" style={{ 
                padding: '24px', 
                border: '1px solid rgba(255, 255, 255, 0.05)', 
                background: 'rgba(24, 24, 27, 0.45)',
                borderRadius: '16px'
              }}>
                <h3 style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text)', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.05em', fontFamily: 'var(--font-mono)' }}>
                  Project Summary
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {SUMMARY_ITEMS.map((item, idx) => (
                    <div key={idx} style={{ 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      alignItems: 'center',
                      borderBottom: idx < SUMMARY_ITEMS.length - 1 ? '1px solid rgba(255, 255, 255, 0.03)' : 'none', 
                      paddingBottom: idx < SUMMARY_ITEMS.length - 1 ? '14px' : '0' 
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-dim)' }}>
                        {item.icon}
                        <span style={{ fontSize: '13px', fontWeight: 500 }}>{item.label}</span>
                      </div>
                      <span style={{ fontSize: '13px', color: 'var(--text)', fontWeight: 600 }}>{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Engineering Metrics Grid */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.25 }}
            >
              <h3 style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '12px', fontFamily: 'var(--font-mono)' }}>
                System Metrics
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                {METRICS.map((metric) => (
                  <div key={metric.label} style={{
                    background: 'rgba(255, 255, 255, 0.01)',
                    border: '1px solid rgba(255, 255, 255, 0.03)',
                    borderRadius: '8px',
                    padding: '12px 16px',
                    textAlign: 'left'
                  }}>
                    <div style={{ fontSize: '9px', fontWeight: 700, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>
                      {metric.label}
                    </div>
                    <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text)', marginTop: '4px' }}>
                      {metric.value}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Tech chips with icons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 }}
            >
              <h3 style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '12px', fontFamily: 'var(--font-mono)' }}>
                Core Technologies
              </h3>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {TECH_LIST.map((tech) => (
                  <span
                    key={tech.name}
                    className="flagship-tech-chip"
                    style={{
                      fontSize: '11.5px',
                      color: 'var(--text-muted)',
                      fontFamily: 'var(--font-mono)',
                      background: 'rgba(255, 255, 255, 0.01)',
                      border: '1px solid rgba(255, 255, 255, 0.04)',
                      padding: '4px 10px',
                      borderRadius: '4px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      transition: 'transform 250ms, border-color 250ms, box-shadow 250ms'
                    }}
                  >
                    <span>{tech.icon}</span>
                    <span>{tech.name}</span>
                  </span>
                ))}
              </div>
            </motion.div>

          </div>
        </div>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.35 }}
          style={{ display: 'flex', gap: '16px', alignItems: 'center', marginTop: '32px' }}
        >
          <Link
            href="/projects/zero-trust-platform"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '12px 24px',
              borderRadius: '6px',
              background: 'var(--accent)',
              color: '#fff',
              textDecoration: 'none',
              fontWeight: 600,
              fontSize: '13px',
              transition: 'all 250ms ease',
              boxShadow: '0 0 0 rgba(139, 92, 246, 0)'
            }}
            className="btn-flagship-primary"
          >
            <span>View Complete Case Study</span>
            <span style={{ transition: 'transform 200ms' }} className="arrow-icon">→</span>
          </Link>

          <a
            href="https://github.com/saipranav22-commits/zero-trust-platform"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '12px 24px',
              borderRadius: '6px',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              color: 'var(--text)',
              textDecoration: 'none',
              fontWeight: 600,
              fontSize: '13px',
              transition: 'all 250ms ease',
              background: 'transparent'
            }}
            className="btn-flagship-secondary"
          >
            <GitBranch size={14} /> 
            <span>View Source Code</span> 
            <ArrowUpRight size={13} style={{ opacity: 0.6 }} />
          </a>
        </motion.div>
      </div>

      <style>{`
        .flagship-tech-chip:hover {
          transform: translateY(-2px);
          border-color: rgba(255, 255, 255, 0.12) !important;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.35);
          color: #fff !important;
        }
        .btn-flagship-primary:hover {
          background: var(--accent-hover) !important;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(139, 92, 246, 0.25) !important;
        }
        .btn-flagship-primary:hover .arrow-icon {
          transform: translateX(3px);
        }
        .btn-flagship-secondary:hover {
          background: rgba(255, 255, 255, 0.02) !important;
          transform: translateY(-2px);
          border-color: rgba(255, 255, 255, 0.15) !important;
        }
        @media (max-width: 900px) {
          .flagship-grid {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
        }
      `}</style>
    </section>
  );
}
