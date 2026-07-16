'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Laptop, Film, Cpu, Lock, ShieldAlert, ShieldCheck, PieChart,
  Sparkles, Star, Milestone, GitCommit, GraduationCap,
  Activity, ArrowRight, Quote
} from 'lucide-react';

interface TimelineStage {
  stage: string;
  title: string;
  company?: string;
  desc: string;
  learnings?: string[];
  isFeatured?: boolean;
  icon: React.ReactNode;
  color: string;
}

export function EngineeringTimeline() {
  const stages: TimelineStage[] = [
    {
      stage: 'Stage 1',
      title: 'Web Development Internship',
      company: 'Mist Software Solutions',
      desc: 'My professional journey began with frontend development, where I learned how modern web applications are structured, collaborated on real-world tasks, and gained experience working in a professional development environment.',
      icon: <Laptop size={18} />,
      color: '#3b82f6'
    },
    {
      stage: 'Stage 2',
      title: 'Smart Expense Tracker',
      desc: 'Designed and developed a scalable full-stack financial management platform implementing secure authentication, expense tracking, budgeting, recurring transactions, analytics dashboards and exportable financial reports.',
      learnings: [
        'Spring Boot Backend',
        'React & TypeScript',
        'PostgreSQL DB Design',
        'Secure JWT Auth',
        'Docker Containerization'
      ],
      icon: <PieChart size={18} />,
      color: '#06b6d4'
    },
    {
      stage: 'Stage 3',
      title: 'RFID Returnable Packaging Monitoring System',
      desc: 'Developed an IoT-enabled monitoring system capable of tracking reusable packaging using RFID technology, NodeMCU, and a React-based dashboard.',
      learnings: [
        'IoT Integration',
        'Hardware–Software Communication',
        'REST APIs',
        'MongoDB',
        'Real-Time Monitoring'
      ],
      icon: <Cpu size={18} />,
      color: '#f59e0b'
    },
    {
      stage: 'Stage 4',
      title: 'User Authentication System',
      desc: 'Focused on backend engineering by implementing secure authentication using Spring Security, JWT, BCrypt password hashing, and role-based authorization.',
      learnings: [
        'Spring Security',
        'JWT',
        'REST APIs',
        'Authentication',
        'Authorization'
      ],
      icon: <Lock size={18} />,
      color: '#10b981'
    },
    {
      stage: 'Stage 5 ⭐',
      title: 'AI-Powered Zero Trust Security Platform',
      desc: 'Applied enterprise software engineering principles to build a production-inspired security platform implementing Zero Trust Architecture, AI-assisted threat analysis, immutable audit logging, secure REST APIs, and modern backend design.',
      learnings: [
        'Enterprise Backend Development',
        'Zero Trust Security',
        'AI Integration',
        'System Design',
        'Docker',
        'PostgreSQL',
        'Spring Boot',
        'Security Engineering'
      ],
      isFeatured: true,
      icon: <ShieldCheck size={20} />,
      color: '#8b5cf6'
    }
  ];

  return (
    <section id="engineering-journey" className="section" style={{
      borderTop: '1px solid rgba(255, 255, 255, 0.05)',
      background: 'linear-gradient(180deg, #09090b 0%, rgba(9, 9, 11, 0.98) 100%)',
      position: 'relative',
      padding: '100px 0'
    }}>
      <div className="container" style={{ maxWidth: '1000px' }}>
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ textAlign: 'center', marginBottom: '80px' }}
        >
          <div style={{
            fontSize: '11px',
            fontWeight: 700,
            color: '#8b5cf6',
            textTransform: 'uppercase',
            letterSpacing: '0.15em',
            marginBottom: '12px',
            fontFamily: 'var(--font-mono)',
          }}>
            Engineering Journey
          </div>
          <h2 style={{ fontSize: '32px', fontWeight: 900, color: '#f4f4f5', marginBottom: '16px' }}>
            Engineering Journey
          </h2>
          <p style={{ fontSize: '15px', color: '#71717a', maxWidth: '640px', margin: '0 auto', lineHeight: 1.6 }}>
            Every project represents a new engineering challenge, stronger architectural decisions, and deeper technical understanding.
          </p>
        </motion.div>

        {/* Timeline Path & Cards Container */}
        <div style={{ position: 'relative', margin: '0 auto', padding: '20px 0' }}>
          
          {/* Central Glowing Connector Line */}
          <div style={{
            position: 'absolute',
            left: '50%',
            top: 0,
            bottom: 0,
            width: '2px',
            background: 'linear-gradient(to bottom, transparent, rgba(139, 92, 246, 0.4) 15%, rgba(59, 130, 246, 0.4) 50%, rgba(139, 92, 246, 0.4) 85%, transparent)',
            transform: 'translateX(-50%)',
            boxShadow: '0 0 10px rgba(139, 92, 246, 0.15)'
          }} className="timeline-line" />

          {stages.map((stage, i) => {
            const isLeft = i % 2 === 0;
            return (
              <div 
                key={i} 
                style={{
                  display: 'flex',
                  justifyContent: isLeft ? 'flex-start' : 'flex-end',
                  width: '100%',
                  marginBottom: '64px',
                  paddingLeft: isLeft ? '0' : '50%',
                  paddingRight: isLeft ? '50%' : '0',
                  position: 'relative'
                }}
                className="timeline-row"
              >
                {/* Central Point / Connector Node */}
                <div style={{
                  position: 'absolute',
                  left: '50%',
                  top: '28px',
                  transform: 'translate(-50%, -50%)',
                  width: stage.isFeatured ? '24px' : '16px',
                  height: stage.isFeatured ? '24px' : '16px',
                  borderRadius: '50%',
                  background: '#09090b',
                  border: `3px solid ${stage.color}`,
                  boxShadow: `0 0 15px ${stage.color}`,
                  zIndex: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer'
                }}>
                  {stage.isFeatured && <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#fff' }} />}
                </div>

                {/* Alternating Card Component */}
                <motion.div
                  initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  style={{
                    width: '100%',
                    maxWidth: '430px',
                    margin: isLeft ? '0 32px 0 0' : '0 0 0 32px',
                    zIndex: 1
                  }}
                  className="timeline-card-wrapper"
                >
                  <div style={{
                    background: stage.isFeatured ? 'rgba(139, 92, 246, 0.04)' : 'rgba(24, 24, 27, 0.4)',
                    border: stage.isFeatured ? '1px solid rgba(139, 92, 246, 0.3)' : '1px solid rgba(255, 255, 255, 0.05)',
                    borderRadius: '16px',
                    padding: '28px',
                    backdropFilter: 'blur(12px)',
                    boxShadow: stage.isFeatured 
                      ? '0 10px 30px rgba(139, 92, 246, 0.1), inset 0 1px 0 rgba(255,255,255,0.05)'
                      : '0 10px 30px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.02)',
                    position: 'relative'
                  }}>
                    {/* Header */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                      <div style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '8px',
                        background: `${stage.color}15`,
                        border: `1px solid ${stage.color}30`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: stage.color
                      }}>
                        {stage.icon}
                      </div>
                      <div>
                        <div style={{
                          fontSize: '10.5px',
                          fontWeight: 700,
                          color: stage.color,
                          fontFamily: 'var(--font-mono)',
                          textTransform: 'uppercase',
                          letterSpacing: '0.05em'
                        }}>
                          {stage.stage}
                        </div>
                        <h3 style={{ fontSize: '16px', fontWeight: 800, color: '#f4f4f5', marginTop: '2px' }}>
                          {stage.title}
                        </h3>
                        {stage.company && (
                          <div style={{ fontSize: '12px', color: '#a1a1aa', fontWeight: 500, marginTop: '1px' }}>
                            {stage.company}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Description */}
                    <p style={{ fontSize: '13px', color: '#94a3b8', lineHeight: 1.6, margin: 0 }}>
                      {stage.desc}
                    </p>

                    {/* Learnings list (if present) */}
                    {stage.learnings && (
                      <div style={{ marginTop: '20px', paddingTop: '16px', borderTop: '1px solid rgba(255, 255, 255, 0.04)' }}>
                        <span style={{
                          fontSize: '10px',
                          fontWeight: 700,
                          color: '#71717a',
                          fontFamily: 'var(--font-mono)',
                          textTransform: 'uppercase',
                          letterSpacing: '0.05em',
                          display: 'block',
                          marginBottom: '10px'
                        }}>
                          Key Learnings
                        </span>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                          {stage.learnings.map((learning) => (
                            <span 
                              key={learning} 
                              style={{
                                fontSize: '11px',
                                color: '#e4e4e7',
                                background: 'rgba(255, 255, 255, 0.02)',
                                border: '1px solid rgba(255, 255, 255, 0.05)',
                                padding: '4px 10px',
                                borderRadius: '6px',
                                fontWeight: 500
                              }}
                            >
                              • {learning}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>

        {/* Current Focus Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{
            background: 'rgba(24, 24, 27, 0.4)',
            border: '1px solid rgba(255, 255, 255, 0.05)',
            borderRadius: '16px',
            padding: '32px',
            marginTop: '40px',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Activity size={14} className="text-zinc-500" />
            <span style={{ fontSize: '11px', fontWeight: 700, color: '#71717a', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>
              Current Focus
            </span>
          </div>
          <p style={{ fontSize: '14px', color: '#94a3b8', lineHeight: 1.6, margin: 0 }}>
            I am currently expanding my expertise in Microservices, Apache Kafka, Redis, Kubernetes, Cloud Fundamentals, Advanced System Design, and AI-powered enterprise applications to prepare for large-scale backend engineering roles.
          </p>
        </motion.div>

        {/* Footer Quote Banner */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{
            marginTop: '32px',
            padding: '24px',
            background: 'rgba(255, 255, 255, 0.01)',
            border: '1px solid rgba(255, 255, 255, 0.03)',
            borderRadius: '12px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '4px',
            textAlign: 'center'
          }}
        >
          <p style={{ fontSize: '13px', fontStyle: 'italic', color: '#a1a1aa', margin: 0, lineHeight: 1.6 }}>
            &ldquo;Every project taught me something new. Every challenge made me a better engineer. The journey is still just beginning.&rdquo;
          </p>
        </motion.div>

      </div>

      <style>{`
        @media (max-width: 768px) {
          .timeline-line {
            left: 20px !important;
            transform: none !important;
          }
          .timeline-row {
            padding-left: 44px !important;
            padding-right: 0 !important;
            justify-content: flex-start !important;
          }
          .timeline-row > div:first-child {
            left: 20px !important;
            transform: translate(-50%, -50%) !important;
          }
          .timeline-card-wrapper {
            margin-left: 0 !important;
            max-width: 100% !important;
          }
        }
      `}</style>
    </section>
  );
}
