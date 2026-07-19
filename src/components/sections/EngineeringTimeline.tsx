'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Laptop, Cpu, Lock, ShieldCheck, PieChart, Activity
} from 'lucide-react';

interface TimelineStage {
  milestone: string; // Timeline node label
  year: string;
  stageTitle: string; // Meaningful engineering milestone
  projectTitle: string; // Project/Company name
  desc: string;
  tech: string[];
  concepts: string[];
  outcome: string;
  isFeatured?: boolean;
  isCurrent?: boolean;
  icon: React.ReactNode;
  color: string;
}

export function EngineeringTimeline() {
  const stages: TimelineStage[] = [
    {
      milestone: 'Internship',
      year: '2023',
      stageTitle: 'Web Development Internship',
      projectTitle: 'Mist Software Solutions',
      desc: 'My professional journey began with frontend development, where I learned how modern web applications are structured, collaborated on real-world tasks, and gained experience working in a professional development environment.',
      tech: ['React', 'HTML5', 'CSS3', 'JavaScript'],
      concepts: ['UI Components', 'Responsive Layouts', 'Agile Development'],
      outcome: 'Strengthened collaborative development practices and frontend integration.',
      icon: <Laptop size={18} />,
      color: '#3b82f6'
    },
    {
      milestone: 'Full Stack',
      year: '2024',
      stageTitle: 'Full-Stack Engineering',
      projectTitle: 'Smart Expense Tracker',
      desc: 'Designed and developed a scalable full-stack financial management platform implementing secure authentication, expense tracking, budgeting, recurring transactions, analytics dashboards and exportable financial reports.',
      tech: ['Spring Boot', 'React', 'PostgreSQL', 'JWT', 'Docker'],
      concepts: ['Authentication', 'Authorization', 'Database Design'],
      outcome: 'Mastered database normalization and full-stack session management.',
      icon: <PieChart size={18} />,
      color: '#06b6d4'
    },
    {
      milestone: 'IoT',
      year: '2024',
      stageTitle: 'IoT & Embedded Systems',
      projectTitle: 'RFID Returnable Packaging Monitoring System',
      desc: 'Developed an IoT-enabled monitoring system capable of tracking reusable packaging using RFID technology, NodeMCU, and a React-based dashboard.',
      tech: ['React', 'NodeMCU', 'Node.js', 'REST APIs', 'MongoDB'],
      concepts: ['IoT Integration', 'Real-Time Systems', 'Hardware-Software Comm.'],
      outcome: 'Strengthened hardware–software integration skills.',
      icon: <Cpu size={18} />,
      color: '#f59e0b'
    },
    {
      milestone: 'Backend',
      year: '2025',
      stageTitle: 'Backend Security',
      projectTitle: 'User Authentication System',
      desc: 'Focused on backend engineering by implementing secure authentication using Spring Security, JWT, BCrypt password hashing, and role-based authorization.',
      tech: ['Spring Security', 'JWT', 'BCrypt', 'PostgreSQL', 'Java'],
      concepts: ['Authentication', 'Authorization', 'Secure Design'],
      outcome: 'Built production-ready authentication architecture.',
      icon: <Lock size={18} />,
      color: '#10b981'
    },
    {
      milestone: 'Security',
      year: '2026 – Present',
      stageTitle: 'Enterprise Security Platform',
      projectTitle: 'AI-Powered Zero Trust Security Platform',
      desc: 'Applied enterprise software engineering principles to build a production-inspired security platform implementing Zero Trust Architecture, AI-assisted threat analysis, immutable audit logging, secure REST APIs, and modern backend design.',
      tech: ['Spring Boot', 'Spring Security', 'Java 21', 'Docker', 'PostgreSQL', 'REST APIs'],
      concepts: ['Zero Trust', 'RBAC', 'Threat Detection', 'Immutable Audit Logs', 'AI Integration'],
      outcome: 'Designed an enterprise-inspired secure backend architecture implementing Zero Trust principles, secure REST APIs, AI-assisted security analysis, and production-ready engineering practices.',
      isFeatured: true,
      isCurrent: true,
      icon: <ShieldCheck size={20} />,
      color: '#8b5cf6'
    }
  ];

  return (
    <section id="engineering-journey" className="section" style={{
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
          style={{ textAlign: 'center', marginBottom: '60px' }}
        >
          <div style={{
            fontSize: '11px',
            fontWeight: 700,
            color: 'var(--accent)',
            textTransform: 'uppercase',
            letterSpacing: '0.15em',
            marginBottom: '12px',
            fontFamily: 'var(--font-mono)',
          }}>
            Engineering Journey
          </div>
          <h2 style={{ fontSize: '32px', fontWeight: 900, color: 'var(--text)', marginBottom: '16px' }}>
            Engineering Journey
          </h2>
          <p style={{ fontSize: '15px', color: 'var(--text-muted)', maxWidth: '680px', margin: '0 auto', lineHeight: 1.6 }}>
            Every project represents a step toward becoming a software engineer capable of building secure, scalable, and production-ready backend systems.
          </p>
        </motion.div>

        {/* Timeline Path & Cards Container */}
        <div style={{ position: 'relative', margin: '0 auto', padding: '20px 0' }}>
          
          {/* Central Progressive Connector Line */}
          <motion.div 
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            style={{
              position: 'absolute',
              left: '50%',
              top: 0,
              bottom: 0,
              width: '2px',
              background: 'linear-gradient(to bottom, rgba(139, 92, 246, 0.4) 0%, rgba(59, 130, 246, 0.4) 50%, rgba(139, 92, 246, 0.4) 100%)',
              transform: 'translateX(-50%)',
              boxShadow: '0 0 10px rgba(139, 92, 246, 0.15)',
              originY: 0
            }} 
            className="timeline-line" 
          />

          {stages.map((stage, i) => {
            const isLeft = i % 2 === 0;
            const techLabel = stage.isFeatured ? 'Tech Stack' : 'Technologies';
            const conceptsLabel = stage.isFeatured ? 'Engineering Concepts' : 'Concepts';

            return (
              <div 
                key={i} 
                style={{
                  display: 'flex',
                  justifyContent: isLeft ? 'flex-end' : 'flex-start',
                  width: '50%',
                  marginLeft: isLeft ? '0' : '50%',
                  paddingRight: isLeft ? '28px' : '0',
                  paddingLeft: isLeft ? '0' : '28px',
                  marginBottom: '56px',
                  position: 'relative',
                  boxSizing: 'border-box'
                }}
                className="timeline-row"
              >
                {/* Milestone label beside the timeline (opposite to card on desktop) */}
                <div style={{
                  position: 'absolute',
                  left: isLeft ? 'calc(100% + 24px)' : 'auto',
                  right: isLeft ? 'auto' : 'calc(100% + 24px)',
                  top: '28px',
                  transform: 'translateY(-50%)',
                  fontSize: '10px',
                  fontWeight: 700,
                  color: 'var(--text-dim)',
                  fontFamily: 'var(--font-mono)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  padding: '3px 8px',
                  borderRadius: '4px',
                  whiteSpace: 'nowrap',
                  zIndex: 3
                }} className="hidden-mobile">
                  {stage.milestone}
                </div>

                {/* Central Point / Connector Node */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ 
                    opacity: 1, 
                    scale: 1,
                    // If it is the current flagship project, pulse once when entering viewport
                    boxShadow: stage.isCurrent ? [
                      `0 0 0px rgba(139, 92, 246, 0)`,
                      `0 0 20px rgba(139, 92, 246, 0.8)`,
                      `0 0 8px rgba(139, 92, 246, 0.4)`
                    ] : undefined
                  }}
                  viewport={{ once: true }}
                  transition={stage.isCurrent ? {
                    boxShadow: { duration: 1.5, ease: 'easeOut' },
                    opacity: { duration: 0.4, delay: i * 0.1 },
                    scale: { duration: 0.4, delay: i * 0.1 }
                  } : {
                    duration: 0.4,
                    delay: i * 0.1
                  }}
                  style={stage.isCurrent ? {
                    position: 'absolute',
                    left: isLeft ? 'auto' : '0',
                    right: isLeft ? '0' : 'auto',
                    top: '28px',
                    transform: 'translate(50%, -50%)',
                    width: '22px',
                    height: '22px',
                    borderRadius: '50%',
                    background: '#09090b',
                    border: `3px solid ${stage.color}`,
                    zIndex: 4,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'default'
                  } : {
                    position: 'absolute',
                    left: isLeft ? 'auto' : '0',
                    right: isLeft ? '0' : 'auto',
                    top: '28px',
                    transform: 'translate(50%, -50%)',
                    width: '14px',
                    height: '14px',
                    borderRadius: '50%',
                    background: stage.color,
                    border: `3px solid #09090b`,
                    boxShadow: `0 0 10px ${stage.color}`,
                    zIndex: 4,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'default'
                  }}
                  className="timeline-node"
                />

                {/* Alternating Card Component */}
                <motion.div
                  initial={stage.isFeatured ? { opacity: 0, y: 40 } : { opacity: 0, x: isLeft ? -40 : 40 }}
                  whileInView={stage.isFeatured ? {
                    opacity: 1,
                    y: 0,
                    boxShadow: '0 12px 32px rgba(139, 92, 246, 0.08), inset 0 1px 0 rgba(255,255,255,0.05)',
                    borderColor: 'rgba(139, 92, 246, 0.25)'
                  } : { opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: stage.isFeatured ? 0.6 : 0.5, delay: i * 0.08, ease: 'easeOut' }}
                  style={{
                    width: '100%',
                    maxWidth: '480px',
                    zIndex: 1
                  }}
                  className="timeline-card-wrapper"
                >
                  <div style={{
                    background: stage.isFeatured ? 'rgba(139, 92, 246, 0.015)' : 'rgba(24, 24, 27, 0.45)',
                    // Zero Trust Card emphasizes top border with subtle glow and minimal rest borders
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                    borderTop: stage.isFeatured ? `2px solid rgba(139, 92, 246, 0.55)` : '1px solid rgba(255, 255, 255, 0.05)',
                    borderRadius: '16px',
                    padding: '24px',
                    backdropFilter: 'blur(12px)',
                    boxShadow: stage.isFeatured 
                      ? '0 10px 24px rgba(139, 92, 246, 0.06)'
                      : '0 10px 30px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.02)',
                    position: 'relative'
                  }}>
                    {/* Header */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                      {/* Premium Icon Badge */}
                      <div 
                        className="timeline-icon-badge"
                        style={{
                          width: '38px',
                          height: '38px',
                          borderRadius: '8px',
                          background: `${stage.color}0a`,
                          border: `1px solid ${stage.color}25`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: stage.color,
                          transition: 'transform 0.25s, box-shadow 0.25s'
                        }}
                      >
                        {stage.icon}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>
                            {stage.year}
                          </span>
                          
                          {/* Subtle Premium badge top-right */}
                          {stage.isFeatured && (
                            <span style={{
                              fontSize: '8px',
                              fontWeight: 700,
                              color: '#8b5cf6',
                              background: 'rgba(139, 92, 246, 0.08)',
                              border: '1px solid rgba(139, 92, 246, 0.2)',
                              padding: '3px 8px',
                              borderRadius: '4px',
                              fontFamily: 'var(--font-mono)',
                              textTransform: 'uppercase',
                              letterSpacing: '0.05em'
                            }}>
                              FLAGSHIP PROJECT
                            </span>
                          )}
                        </div>
                        <h3 style={{ fontSize: '15px', fontWeight: 800, color: 'var(--text)', marginTop: '2px', lineHeight: 1.3 }}>
                          {stage.stageTitle}
                        </h3>
                        <div style={{ fontSize: '11.5px', color: 'var(--text-dim)', fontWeight: 500, marginTop: '1px' }}>
                          {stage.projectTitle}
                        </div>
                      </div>
                    </div>

                    {/* Description */}
                    <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.6, margin: 0 }}>
                      {stage.desc}
                    </p>

                    {/* Footer Split Into Technologies and Concepts */}
                    <div style={{ marginTop: '16px', paddingTop: '12px', borderTop: '1px solid rgba(255, 255, 255, 0.04)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {/* Technologies block */}
                      <div>
                        <span style={{ fontSize: '9px', fontWeight: 700, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '4px' }}>
                          {techLabel}
                        </span>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                          {stage.tech.map((t) => (
                            <span 
                              key={t} 
                              style={{
                                fontSize: '10px',
                                color: 'var(--text-muted)',
                                background: 'rgba(255, 255, 255, 0.02)',
                                border: '1px solid rgba(255, 255, 255, 0.05)',
                                padding: '2px 6px',
                                borderRadius: '4px',
                                fontFamily: 'var(--font-mono)'
                              }}
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Concepts block */}
                      <div>
                        <span style={{ fontSize: '9px', fontWeight: 700, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '4px' }}>
                          {conceptsLabel}
                        </span>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                          {stage.concepts.map((c) => (
                            <span 
                              key={c} 
                              style={{
                                fontSize: '10px',
                                color: 'var(--text)',
                                background: 'rgba(255, 255, 255, 0.03)',
                                border: '1px solid rgba(255, 255, 255, 0.08)',
                                padding: '2px 8px',
                                borderRadius: '4px',
                                fontWeight: 550
                              }}
                            >
                              {c}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Outcome section at the bottom */}
                    <div style={{
                      marginTop: '14px',
                      paddingTop: '10px',
                      borderTop: '1px solid rgba(255, 255, 255, 0.04)',
                      fontSize: '11.5px',
                      color: 'var(--text-dim)',
                      lineHeight: 1.5
                    }}>
                      {stage.isFeatured ? (
                        <div>
                          <strong style={{ color: 'var(--text)', display: 'block', fontSize: '9px', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px' }}>
                            Engineering Outcome
                          </strong>
                          <span style={{ color: 'var(--text-muted)' }}>{stage.outcome}</span>
                        </div>
                      ) : (
                        <span style={{ fontStyle: 'italic' }}>Outcome: {stage.outcome}</span>
                      )}
                    </div>

                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>

        {/* Terminate with Outlined Node */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', marginTop: '24px', position: 'relative' }}>
          {/* Outlined Node */}
          <div 
            style={{
              width: '18px',
              height: '18px',
              borderRadius: '50%',
              background: 'transparent',
              border: '2px dashed var(--text-dim)',
              zIndex: 2,
              marginBottom: '16px'
            }} 
            className="timeline-future-node"
          />
          
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{
              background: 'transparent',
              border: '1px dashed rgba(255, 255, 255, 0.15)',
              borderRadius: '12px',
              padding: '18px 24px',
              maxWidth: '380px',
              textAlign: 'center',
              zIndex: 1
            }}
          >
            <div style={{ fontSize: '10px', fontWeight: 700, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px' }}>
              Future Goal
            </div>
            <h4 style={{ fontSize: '15px', fontWeight: 800, color: 'var(--text)', margin: '0 0 6px 0' }}>
              Software Engineer
            </h4>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', flexWrap: 'wrap' }}>
              {['Cloud Native Systems', 'Distributed Architecture'].map((goal) => (
                <span 
                  key={goal} 
                  style={{ 
                    fontSize: '10px', 
                    color: 'var(--text-muted)', 
                    background: 'rgba(255,255,255,0.01)', 
                    border: '1px solid rgba(255,255,255,0.04)', 
                    padding: '2px 6px', 
                    borderRadius: '4px', 
                    fontFamily: 'var(--font-mono)' 
                  }}
                >
                  {goal}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Current Focus Panel (Structured) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{
            background: 'rgba(24, 24, 27, 0.45)',
            border: '1px solid rgba(255, 255, 255, 0.05)',
            borderRadius: '16px',
            padding: '24px 32px',
            marginTop: '50px',
            backdropFilter: 'blur(8px)',
            textAlign: 'left'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <Activity size={14} style={{ color: 'var(--text-dim)' }} />
            <span style={{ fontSize: '10px', fontWeight: 700, color: 'var(--text-dim)', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', letterSpacing: '0.05em' }}>
              Current Focus & Future Goal
            </span>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }} className="focus-grid">
            <div>
              <div style={{ fontSize: '10px', fontWeight: 700, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>
                Active Learning
              </div>
              <ul style={{ margin: 0, paddingLeft: '16px', fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.7, display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <li>Microservices</li>
                <li>Apache Kafka</li>
                <li>Redis</li>
                <li>Kubernetes</li>
                <li>AWS Fundamentals</li>
                <li>Advanced System Design</li>
              </ul>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div style={{ fontSize: '10px', fontWeight: 700, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>
                Engineering Goal
              </div>
              <p style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text)', lineHeight: 1.5, margin: 0 }}>
                Building scalable distributed backend systems for enterprise software.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Footer Quote Banner (Engineering Mindset) */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{
            marginTop: '32px',
            padding: '28px 40px',
            background: 'rgba(255, 255, 255, 0.01)',
            border: '1px solid rgba(255, 255, 255, 0.03)',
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
            Engineering Mindset
          </div>
          <p style={{ fontSize: '13.5px', fontStyle: 'italic', color: 'var(--text-muted)', margin: 0, lineHeight: 1.6, maxWidth: '600px' }}>
            &ldquo;Every project taught me something new. Every challenge made me a better engineer. The journey is still just beginning.&rdquo;
          </p>
        </motion.div>

      </div>

      <style>{`
        .timeline-card-wrapper:hover .timeline-icon-badge {
          transform: scale(1.05);
          box-shadow: 0 0 8px rgba(255, 255, 255, 0.08);
          border-color: rgba(255, 255, 255, 0.15) !important;
        }
        @media (max-width: 768px) {
          .timeline-line {
            left: 20px !important;
            transform: none !important;
          }
          .timeline-row {
            width: 100% !important;
            margin-left: 0 !important;
            padding-left: 44px !important;
            padding-right: 0 !important;
            justify-content: flex-start !important;
          }
          .timeline-row > .timeline-node {
            left: 20px !important;
            right: auto !important;
            transform: translate(-50%, -50%) !important;
          }
          .timeline-card-wrapper {
            margin-left: 0 !important;
            max-width: 100% !important;
          }
          .timeline-future-node {
            align-self: flex-start !important;
            margin-left: 11px !important;
          }
          .focus-grid {
            grid-template-columns: 1fr !important;
            gap: 20px !important;
          }
        }
      `}</style>
    </section>
  );
}
