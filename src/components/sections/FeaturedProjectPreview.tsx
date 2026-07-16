'use client';
import { motion } from 'framer-motion';
import { Shield, GitBranch, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

const TECH_LIST = [
  'Java 21', 'Spring Boot', 'Spring Security', 'PostgreSQL',
  'Redis', 'Kafka', 'FastAPI', 'LangChain', 'React', 'Docker', 'Kubernetes'
];

const SUMMARY_ITEMS = [
  { label: 'Architecture', value: 'Microservices' },
  { label: 'Security', value: 'Zero Trust' },
  { label: 'AI', value: 'RAG' },
  { label: 'ML', value: 'Isolation Forest' },
  { label: 'Deployment', value: 'Docker + Kubernetes' },
  { label: 'Database', value: 'PostgreSQL' },
  { label: 'Messaging', value: 'Kafka' },
];

const FEATURE_CHIPS = [
  'Zero Trust', 'JWT', 'RBAC', 'ABAC', 'AES Encryption', 'RSA',
  'Kafka', 'Redis', 'Threat Detection', 'Anomaly Detection', 'RAG',
  'LangChain', 'Docker', 'Kubernetes', 'React', 'PostgreSQL'
];

export function FeaturedProjectPreview() {
  return (
    <section id="featured-project" className="section" style={{ borderTop: '1px solid var(--border)', background: 'var(--bg)' }}>
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: '48px', maxWidth: '760px' }}
        >
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '12px',
            fontWeight: 700,
            color: 'var(--accent)',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            marginBottom: '12px',
            fontFamily: 'var(--font-mono)',
          }}>
            <Shield size={14} /> Flagship Project
          </div>
          <h2 style={{ fontSize: '32px', fontWeight: 800, color: 'var(--text)', marginBottom: '16px', letterSpacing: '-0.02em' }}>
            AI-Powered Zero Trust Data Protection Platform
          </h2>
          <p style={{ fontSize: '15px', color: 'var(--text-muted)', lineHeight: 1.6 }}>
            The most ambitious project I have built to demonstrate backend engineering, software security, distributed systems, AI integration, and production architecture.
          </p>
        </motion.div>

        {/* Two-Column Layout */}
        <div className="flagship-grid" style={{
          display: 'grid',
          gridTemplateColumns: '1.2fr 0.8fr',
          gap: '48px',
          alignItems: 'start',
          marginBottom: '36px',
        }}>
          {/* Left Column: Overview & Stack */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div style={{ marginBottom: '32px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--text)', marginBottom: '12px' }}>
                Project Overview
              </h3>
              <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '12px' }}>
                Modern applications require strong security mechanisms to protect sensitive data from unauthorized access, insider threats, and evolving cyber attacks.
              </p>
              <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.7 }}>
                This platform acts as an intelligent security layer between applications and databases using Zero Trust authorization, encryption, AI-driven threat detection, and real-time monitoring.
              </p>
            </div>

            <div>
              <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--text)', marginBottom: '12px' }}>
                Technology Stack
              </h3>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {TECH_LIST.map((tech) => (
                  <span
                    key={tech}
                    style={{
                      fontSize: '12px',
                      color: 'var(--text-muted)',
                      fontFamily: 'var(--font-mono)',
                      background: 'var(--bg-secondary)',
                      border: '1px solid var(--border)',
                      padding: '4px 10px',
                      borderRadius: '4px',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Project Summary Card */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="card" style={{ padding: '24px', border: '1px solid var(--border-strong)', background: 'var(--bg-secondary)' }}>
              <h3 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text)', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.05em', fontFamily: 'var(--font-mono)' }}>
                Project Summary
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {SUMMARY_ITEMS.map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: idx < SUMMARY_ITEMS.length - 1 ? '1px solid var(--border)' : 'none', paddingBottom: idx < SUMMARY_ITEMS.length - 1 ? '12px' : '0' }}>
                    <span style={{ fontSize: '13px', color: 'var(--text-dim)', fontWeight: 500 }}>{item.label}</span>
                    <span style={{ fontSize: '13px', color: 'var(--text)', fontWeight: 600 }}>{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Feature Chips (Bottom) */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          style={{
            paddingTop: '24px',
            borderTop: '1px solid var(--border)',
            marginBottom: '40px',
          }}
        >
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {FEATURE_CHIPS.map((feat) => (
              <span
                key={feat}
                style={{
                  fontSize: '11px',
                  fontWeight: 650,
                  color: 'var(--text-muted)',
                  border: '1px solid var(--border)',
                  padding: '3px 8px',
                  borderRadius: '99px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.04em',
                }}
              >
                {feat}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.35 }}
          style={{ display: 'flex', gap: '16px', alignItems: 'center' }}
        >
          <Link
            href="/projects/zero-trust-platform"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: '12px 24px',
              borderRadius: 'var(--radius)',
              background: 'var(--accent)',
              color: '#fff',
              textDecoration: 'none',
              fontWeight: 600,
              fontSize: '13px',
              transition: 'background 0.2s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--accent-hover)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'var(--accent)')}
          >
            View Complete Case Study
          </Link>

          <a
            href="https://github.com/saipranav22-commits/zero-trust-platform"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '12px 24px',
              borderRadius: 'var(--radius)',
              border: '1px solid var(--border-strong)',
              color: 'var(--text)',
              textDecoration: 'none',
              fontWeight: 600,
              fontSize: '13px',
              transition: 'background 0.2s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--bg-card)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
          >
            <GitBranch size={14} /> View Source Code <ArrowUpRight size={13} style={{ opacity: 0.6 }} />
          </a>
        </motion.div>
      </div>

      <style>{`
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
