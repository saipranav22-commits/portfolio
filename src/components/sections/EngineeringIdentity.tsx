'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Shield, Layers, Zap, BookOpen, Rocket, Check, 
  Cpu, Terminal, GitBranch, HardDrive, Cloud, Database, Activity 
} from 'lucide-react';

interface Principle {
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

export function EngineeringIdentity() {
  const principles: Principle[] = [
    {
      title: 'Build Secure Systems',
      description: 'Design applications with security as a first-class concern using JWT, RBAC, and secure hashing.',
      icon: <Shield size={16} />,
      color: '#3b82f6'
    },
    {
      title: 'Think Before Coding',
      description: 'Deconstruct complex backend requirements and system specifications before writing any code.',
      icon: <Layers size={16} />,
      color: '#06b6d4'
    },
    {
      title: 'Clean Architecture',
      description: 'Write maintainable, modular, and testable code adhering to SOLID and clean design patterns.',
      icon: <Zap size={16} />,
      color: '#f59e0b'
    },
    {
      title: 'Continuous Learning',
      description: 'Constantly refine problem-solving abilities through DSA and deep backend systems exploration.',
      icon: <BookOpen size={16} />,
      color: '#10b981'
    },
    {
      title: 'Production Mindset',
      description: 'Focus on performance metrics, deployment environments, testing setups, and logging.',
      icon: <Rocket size={16} />,
      color: '#8b5cf6'
    }
  ];

  const chips = [
    { name: 'Java', icon: <Cpu size={11} /> },
    { name: 'Spring Boot', icon: <Layers size={11} /> },
    { name: 'REST APIs', icon: <Terminal size={11} /> },
    { name: 'Backend Security', icon: <Shield size={11} /> },
    { name: 'System Design', icon: <GitBranch size={11} /> },
    { name: 'Docker', icon: <HardDrive size={11} /> },
    { name: 'AWS Fundamentals', icon: <Cloud size={11} /> },
    { name: 'Redis', icon: <Database size={11} /> },
    { name: 'Kafka', icon: <Activity size={11} /> }
  ];

  return (
    <section id="engineering-identity" className="section" style={{
      borderTop: '1px solid rgba(255, 255, 255, 0.05)',
      background: 'linear-gradient(180deg, #09090b 0%, rgba(9, 9, 11, 0.98) 100%)',
      position: 'relative',
      padding: '80px 0'
    }}>
      <div className="container" style={{ maxWidth: '1100px' }}>
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: '48px' }}
        >
          <div style={{
            fontSize: '11px',
            fontWeight: 700,
            color: 'var(--accent)',
            textTransform: 'uppercase',
            letterSpacing: '0.15em',
            marginBottom: '12px',
            fontFamily: 'var(--font-mono)'
          }}>
            Engineering Philosophy
          </div>
          <h2 style={{ fontSize: '32px', fontWeight: 900, color: 'var(--text)' }}>
            Engineering Philosophy
          </h2>
        </motion.div>

        {/* Two Column Layout */}
        <div className="identity-grid" style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '40px',
          alignItems: 'start',
          marginBottom: '48px'
        }}>
          {/* Left Column: Philosophy terminal-style container */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div style={{
              background: 'rgba(24, 24, 27, 0.45)',
              border: '1px solid rgba(255, 255, 255, 0.05)',
              borderRadius: '16px',
              padding: '28px',
              fontFamily: 'var(--font-mono)',
              fontSize: '13px',
              lineHeight: 1.6,
              color: 'var(--text-muted)',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.25)'
            }}>
              {/* Terminal window buttons */}
              <div style={{ display: 'flex', gap: '6px', marginBottom: '20px', borderBottom: '1px solid rgba(255, 255, 255, 0.04)', paddingBottom: '12px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'rgba(255, 255, 255, 0.15)' }} />
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'rgba(255, 255, 255, 0.15)' }} />
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'rgba(255, 255, 255, 0.15)' }} />
              </div>
              
              <div style={{ color: 'var(--text-dim)', marginBottom: '14px', fontSize: '12px' }}>
                $ engineering-philosophy
              </div>
              
              <p style={{ color: 'var(--text)', fontFamily: 'inherit', marginBottom: '24px', fontSize: '13.5px', lineHeight: 1.6 }}>
                I design and build backend systems focused on scalability, maintainability, and absolute reliability. My target is constructing production-grade software backed by rigorous decisions, clean patterns, and zero-compromise security.
              </p>
              
              <ul style={{ margin: 0, paddingLeft: '16px', display: 'flex', flexDirection: 'column', gap: '12px', listStyleType: 'disc', color: 'var(--text-muted)' }}>
                <li><strong style={{ color: 'var(--text)' }}>Security first</strong>: Design applications with security as a primary concern rather than an afterthought.</li>
                <li><strong style={{ color: 'var(--text)' }}>Scalable by design</strong>: Architect components to scale horizontally and handle traffic efficiently.</li>
                <li><strong style={{ color: 'var(--text)' }}>Maintainability over shortcuts</strong>: Write clean, self-documenting code following SOLID and OOP principles.</li>
                <li><strong style={{ color: 'var(--text)' }}>Performance with simplicity</strong>: Optimize bottlenecks but prioritize clean architecture over premature complexity.</li>
                <li><strong style={{ color: 'var(--text)' }}>Continuous learning</strong>: Regularly tackle complex data structures, algorithms, and system design patterns.</li>
              </ul>
            </div>
          </motion.div>

          {/* Right Column: Principles list */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
          >
            <h3 style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text)', marginBottom: '10px', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Core Principles
            </h3>
            {principles.map((p, idx) => (
              <div 
                key={idx} 
                className="principle-card" 
                style={{ 
                  padding: '18px 24px', 
                  display: 'flex', 
                  gap: '16px', 
                  alignItems: 'center',
                  background: 'rgba(24, 24, 27, 0.45)',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  borderRadius: '12px',
                  cursor: 'default'
                }}
              >
                {/* Custom Icon Wrapper */}
                <div 
                  className="principle-icon"
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    background: `${p.color}0a`,
                    border: `1px solid ${p.color}20`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: p.color,
                    flexShrink: 0,
                    transition: 'transform 250ms, color 250ms'
                  }}
                >
                  {p.icon}
                </div>
                
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <Check size={11} className="philosophy-check-icon" style={{ opacity: 0.3, color: p.color, marginRight: '6px', transition: 'opacity 250ms' }} />
                    <h4 style={{ fontSize: '14px', fontWeight: 800, color: 'var(--text)', margin: 0 }}>
                      {p.title}
                    </h4>
                  </div>
                  <p style={{ fontSize: '12.5px', color: 'var(--text-muted)', lineHeight: 1.5, margin: '2px 0 0 0' }}>
                    {p.description}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Current Engineering Focus */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          style={{
            paddingTop: '32px',
            borderTop: '1px solid rgba(255, 255, 255, 0.04)',
            marginBottom: '40px'
          }}
        >
          <h3 style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '16px', fontFamily: 'var(--font-mono)' }}>
            Current Engineering Focus
          </h3>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {chips.map((chip) => (
              <span
                key={chip.name}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0px',
                  padding: '6px 14px',
                  borderRadius: '6px',
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  color: 'var(--text-muted)',
                  fontSize: '12.5px',
                  fontWeight: 550,
                  cursor: 'default',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                className="tech-focus-chip"
              >
                <span className="shimmer-line" />
                <span className="tech-chip-icon" style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '0px',
                  opacity: 0,
                  overflow: 'hidden',
                  transition: 'all 250ms ease',
                  color: '#3b82f6'
                }}>
                  {chip.icon}
                </span>
                <span className="tech-chip-text" style={{ transition: 'all 250ms ease' }}>
                  {chip.name}
                </span>
              </span>
            ))}
          </div>
        </motion.div>

        {/* Centered Engineering Quote */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.35 }}
          style={{
            textAlign: 'center',
            marginTop: '32px',
            paddingTop: '16px',
            borderTop: '1px solid rgba(255, 255, 255, 0.03)'
          }}
        >
          <p style={{
            fontSize: '13px',
            fontStyle: 'italic',
            color: 'var(--text-dim)',
            margin: 0,
            letterSpacing: '0.02em',
            fontFamily: 'var(--font-mono)'
          }}>
            &ldquo;Simple systems scale better than clever systems.&rdquo;
          </p>
        </motion.div>

      </div>

      <style>{`
        .principle-card {
          transition: transform 250ms, border-color 250ms, box-shadow 250ms;
        }
        .principle-card:hover {
          transform: translateY(-4px) !important;
          border-color: rgba(255, 255, 255, 0.12) !important;
          box-shadow: 0 12px 28px rgba(0, 0, 0, 0.45);
        }
        .principle-card:hover .principle-icon {
          transform: scale(1.05) rotate(3deg);
          color: var(--accent) !important;
        }
        .principle-card:hover .philosophy-check-icon {
          animation: pulse-once 500ms ease-out;
          opacity: 1 !important;
        }
        
        .tech-focus-chip {
          transition: all 250ms cubic-bezier(0.16, 1, 0.3, 1);
        }
        .tech-focus-chip:hover {
          transform: translateY(-2px);
          border-color: rgba(59, 130, 246, 0.3) !important;
          box-shadow: 0 0 12px rgba(59, 130, 246, 0.15);
          color: #fff !important;
        }
        .tech-focus-chip:hover .tech-chip-icon {
          width: 14px !important;
          margin-right: 6px !important;
          opacity: 1 !important;
        }
        .tech-focus-chip::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 50%;
          height: 100%;
          background: linear-gradient(to right, transparent, rgba(255, 255, 255, 0.03), transparent);
          transform: skewX(-25deg);
        }
        .tech-focus-chip:hover::before {
          animation: shimmer 1.5s infinite;
        }
        
        @keyframes shimmer {
          100% { left: 150%; }
        }
        @keyframes pulse-once {
          0% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.3); opacity: 0.7; }
          100% { transform: scale(1); opacity: 1; }
        }
        @media (max-width: 768px) {
          .identity-grid {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
        }
      `}</style>
    </section>
  );
}
