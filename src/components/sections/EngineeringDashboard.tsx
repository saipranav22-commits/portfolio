'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  Code2, Layers, Award, GitBranch, Shield, Cpu, Terminal, Activity, Quote
} from 'lucide-react';

export function EngineeringDashboard() {
  const stats = [
    {
      title: 'LEETCODE',
      value: '400+',
      label: 'Problems Solved',
      icon: <Code2 size={16} style={{ color: 'var(--text-muted)' }} className="icon-wrapper" />
    },
    {
      title: 'PROJECTS',
      value: '4',
      label: 'Production-Ready Projects',
      icon: <Layers size={16} style={{ color: 'var(--text-muted)' }} className="icon-wrapper" />
    },
    {
      title: 'CERTIFICATIONS',
      value: '3',
      label: 'NPTEL Certifications',
      icon: <Award size={16} style={{ color: 'var(--text-muted)' }} className="icon-wrapper" />
    },
    {
      title: 'GITHUB',
      value: 'Open Source',
      label: 'Zero Trust Security Platform',
      subLabel: 'Growing engineering portfolio',
      icon: <GitBranch size={16} style={{ color: 'var(--text-muted)' }} className="icon-wrapper" />
    }
  ];

  const skillLevels = [
    { name: 'Java', level: 'Proficient', color: '#a78bfa' }, // Lavender/Muted Violet
    { name: 'Spring Boot', level: 'Advanced', color: '#60a5fa' }, // Muted Blue
    { name: 'Spring Security', level: 'Advanced', color: '#60a5fa' },
    { name: 'REST APIs', level: 'Advanced', color: '#60a5fa' },
    { name: 'PostgreSQL', level: 'Advanced', color: '#60a5fa' },
    { name: 'React', level: 'Intermediate', color: '#34d399' }, // Muted Green
    { name: 'Docker', level: 'Intermediate', color: '#34d399' },
    { name: 'System Design', level: 'Learning', color: '#a1a1aa' }, // Muted Grey
    { name: 'Kubernetes', level: 'Learning', color: '#a1a1aa' },
    { name: 'AWS', level: 'Learning', color: '#a1a1aa' }
  ];

  const focusAreas = [
    'Backend Engineering', 'System Design', 'AI Applications', 'Cloud Fundamentals'
  ];

  const learningPills = [
    'Microservices', 'Apache Kafka', 'Redis', 'Kubernetes', 'AWS',
    'Advanced Spring Security', 'System Design', 'RAG Systems', 'LLM Applications'
  ];

  return (
    <section id="engineering-dashboard" className="section" style={{
      borderTop: '1px solid rgba(255, 255, 255, 0.05)',
      // Subtle engineering grid blueprint texture
      background: 'radial-gradient(circle at 20% 35%, rgba(37, 99, 235, 0.03) 0%, transparent 60%), linear-gradient(rgba(255, 255, 255, 0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.015) 1px, transparent 1px)',
      backgroundSize: '100% 100%, 28px 28px, 28px 28px',
      position: 'relative'
    }}>
      <div className="container" style={{ maxWidth: '1200px' }}>
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: '40px' }}
        >
          <div style={{
            fontSize: '11px',
            fontWeight: 700,
            color: 'var(--accent)',
            textTransform: 'uppercase',
            letterSpacing: '0.15em',
            marginBottom: '8px',
            fontFamily: 'var(--font-mono)',
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}>
            <Activity size={12} className="animate-pulse" /> Telemetry & Skills Matrix
          </div>
          <h2 style={{ fontSize: '28px', fontWeight: 800, color: 'var(--text)', marginBottom: '8px' }}>
            Engineering Dashboard
          </h2>
          <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: 0, maxWidth: '640px', lineHeight: 1.5 }}>
            A real-time snapshot of my technical growth, projects, and engineering journey.
          </p>
        </motion.div>

        {/* Top Segment: Profile + Stats Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '20px',
          marginBottom: '24px'
        }} className="top-layout-grid">
          
          {/* Left Panel: Profile */}
          <motion.div
            whileHover={{
              y: -3,
              borderColor: 'rgba(255, 255, 255, 0.12)',
              boxShadow: '0 12px 28px rgba(0, 0, 0, 0.45)'
            }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="dashboard-card"
            style={{
              background: 'rgba(24, 24, 27, 0.45)',
              border: '1px solid rgba(255, 255, 255, 0.05)',
              borderRadius: '16px',
              padding: '24px',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              height: '100%'
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                <Shield size={14} className="icon-wrapper" style={{ color: 'var(--text-dim)' }} />
                <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-dim)', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', letterSpacing: '0.05em' }}>
                  Engineering Profile
                </span>
              </div>
              <p style={{ fontSize: '13.5px', color: 'var(--text)', fontWeight: 550, lineHeight: 1.6, margin: 0 }}>
                Backend-focused Software Engineer passionate about building secure, scalable and production-ready applications.
              </p>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.6, marginTop: '12px', margin: '12px 0 0 0' }}>
                Currently focused on enterprise backend development using Java, Spring Boot, PostgreSQL and AI-powered systems while continuously strengthening Data Structures & Algorithms.
              </p>
            </div>

            {/* Compact Core Stack Subsection */}
            <div style={{ marginTop: '18px', paddingTop: '16px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ fontSize: '10px', fontWeight: 700, color: 'var(--text-dim)', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', marginBottom: '8px', letterSpacing: '0.05em' }}>
                Core Stack
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {['Java 21', 'Spring Boot', 'Spring Security', 'REST APIs', 'PostgreSQL', 'Docker', 'Git'].map((stackItem) => (
                  <span key={stackItem} style={{
                    fontSize: '10px',
                    fontWeight: 600,
                    color: 'var(--text-muted)',
                    background: 'rgba(255, 255, 255, 0.02)',
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                    padding: '2px 8px',
                    borderRadius: '4px',
                    fontFamily: 'var(--font-mono)'
                  }}>
                    {stackItem}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Panel: Stats Grid & Focus */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Stats Sub-Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '16px',
              height: '100%'
            }}>
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  whileHover={{
                    y: -3,
                    borderColor: 'rgba(255, 255, 255, 0.12)',
                    boxShadow: '0 12px 24px rgba(0, 0, 0, 0.45)'
                  }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  className="dashboard-card"
                  style={{
                    background: 'rgba(24, 24, 27, 0.45)',
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                    borderRadius: '12px',
                    padding: '18px',
                    backdropFilter: 'blur(8px)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    minHeight: '108px'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '10px', fontWeight: 700, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', letterSpacing: '0.05em' }}>
                      {stat.title}
                    </span>
                    {stat.icon}
                  </div>
                  <div style={{ marginTop: '8px' }}>
                    <div style={{ fontSize: '18px', fontWeight: 950, color: 'var(--text)', fontFamily: 'var(--font-mono)' }}>
                      {stat.value}
                    </div>
                    <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px', fontWeight: 550 }}>
                      {stat.label}
                    </div>
                    {stat.subLabel && (
                      <div style={{ fontSize: '9px', color: 'var(--text-dim)', marginTop: '4px', fontFamily: 'var(--font-mono)' }}>
                        {stat.subLabel}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Current Focus Panel */}
            <motion.div
              whileHover={{
                y: -3,
                borderColor: 'rgba(255, 255, 255, 0.12)',
                boxShadow: '0 12px 24px rgba(0, 0, 0, 0.45)'
              }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="dashboard-card focus-panel"
              style={{
                background: 'rgba(24, 24, 27, 0.45)',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                borderRadius: '12px',
                padding: '14px 20px',
                backdropFilter: 'blur(8px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '16px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Cpu size={13} className="icon-wrapper" style={{ color: 'var(--text-dim)' }} />
                <span style={{ fontSize: '10px', fontWeight: 700, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Current Focus:
                </span>
              </div>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {focusAreas.map((focus) => (
                  <span key={focus} style={{
                    fontSize: '10px',
                    fontWeight: 600,
                    color: 'var(--text)',
                    background: 'rgba(255, 255, 255, 0.02)',
                    border: '1px solid rgba(255, 255, 255, 0.04)',
                    padding: '3px 8px',
                    borderRadius: '4px',
                    fontFamily: 'var(--font-mono)'
                  }}>
                    {focus}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

        </div>

        {/* Middle Segment: Skills + Mission */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 380px',
          gap: '20px',
          marginBottom: '24px'
        }} className="middle-layout-grid">
          
          {/* Left Panel: Skills Levels */}
          <motion.div
            whileHover={{
              y: -3,
              borderColor: 'rgba(255, 255, 255, 0.12)',
              boxShadow: '0 12px 28px rgba(0, 0, 0, 0.45)'
            }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="dashboard-card"
            style={{
              background: 'rgba(24, 24, 27, 0.45)',
              border: '1px solid rgba(255, 255, 255, 0.05)',
              borderRadius: '16px',
              padding: '24px',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
          >
            <div>
              <h3 style={{
                fontSize: '11px',
                fontWeight: 700,
                color: 'var(--text-dim)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: '16px',
                fontFamily: 'var(--font-mono)'
              }}>
                Engineering Skills
              </h3>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: '10px'
              }}>
                {skillLevels.map((skill) => (
                  <div
                    key={skill.name}
                    style={{
                      background: 'rgba(255, 255, 255, 0.01)',
                      border: '1px solid rgba(255, 255, 255, 0.04)',
                      padding: '8px 14px',
                      borderRadius: '8px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}
                  >
                    <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)' }}>{skill.name}</span>
                    <span style={{
                      fontSize: '10px',
                      fontWeight: 700,
                      color: skill.color,
                      background: `${skill.color}08`,
                      border: `1px solid ${skill.color}25`,
                      padding: '3px 8px',
                      borderRadius: '4px',
                      fontFamily: 'var(--font-mono)',
                      letterSpacing: '0.03em'
                    }}>
                      {skill.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Panel: Current Mission */}
          <motion.div
            whileHover={{
              y: -3,
              borderColor: 'rgba(255, 255, 255, 0.12)',
              boxShadow: '0 12px 28px rgba(0, 0, 0, 0.45)'
            }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="dashboard-card"
            style={{
              background: 'rgba(24, 24, 27, 0.45)',
              border: '1px solid rgba(255, 255, 255, 0.05)',
              borderRadius: '16px',
              padding: '24px',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              height: '100%'
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                <Terminal size={14} className="icon-wrapper" style={{ color: 'var(--text-dim)' }} />
                <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-dim)', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', letterSpacing: '0.05em' }}>
                  Current Mission
                </span>
              </div>
              <p style={{ fontSize: '13px', color: 'var(--text)', fontWeight: 550, lineHeight: 1.6, margin: 0 }}>
                My goal is to become a software engineer specializing in building scalable, secure, cloud-ready applications and distributed systems.
              </p>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.6, marginTop: '12px', margin: '12px 0 0 0' }}>
                Every project I build focuses on production-ready architecture, clean code, security best practices, and real-world problem solving.
              </p>
            </div>
          </motion.div>

        </div>

        {/* Bottom Segment: Currently Learning pills */}
        <motion.div
          whileHover={{
            y: -3,
            borderColor: 'rgba(255, 255, 255, 0.12)',
            boxShadow: '0 12px 28px rgba(0, 0, 0, 0.45)'
          }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="dashboard-card learning-panel"
          style={{
            background: 'rgba(24, 24, 27, 0.45)',
            border: '1px solid rgba(255, 255, 255, 0.05)',
            borderRadius: '16px',
            padding: '20px 24px',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            flexWrap: 'wrap',
            marginBottom: '24px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <motion.span
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                background: 'var(--accent)',
                display: 'inline-block',
                flexShrink: 0
              }}
            />
            <span style={{
              fontSize: '11px',
              fontWeight: 700,
              color: 'var(--text-dim)',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              fontFamily: 'var(--font-mono)',
              whiteSpace: 'nowrap'
            }}>
              Currently Learning:
            </span>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {learningPills.map((item, idx) => (
              <motion.span
                key={idx}
                animate={{
                  boxShadow: ['0 0 0 rgba(167, 139, 250, 0)', '0 0 10px rgba(167, 139, 250, 0.15)', '0 0 0 rgba(167, 139, 250, 0)']
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  delay: idx * 0.4
                }}
                style={{
                  fontSize: '11px',
                  fontWeight: 600,
                  color: '#c084fc',
                  background: 'rgba(167, 139, 250, 0.05)',
                  border: '1px solid rgba(167, 139, 250, 0.18)',
                  padding: '4px 12px',
                  borderRadius: '99px',
                  fontFamily: 'var(--font-mono)'
                }}
              >
                {item}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Footer Segment: Quote Banner */}
        <div style={{
          background: 'rgba(24, 24, 27, 0.2)',
          border: '1px solid rgba(255, 255, 255, 0.03)',
          borderRadius: '12px',
          padding: '16px 24px',
          backdropFilter: 'blur(4px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '12px'
        }}>
          <Quote size={14} className="text-zinc-500 flex-shrink-0" />
          <p style={{
            fontSize: '13px',
            fontStyle: 'italic',
            color: 'var(--text-dim)',
            lineHeight: 1.5,
            margin: 0,
            textAlign: 'center'
          }}>
            &ldquo;Great software isn&apos;t built by writing more code. It&apos;s built by making the right engineering decisions.&rdquo;
          </p>
        </div>

      </div>

      <style>{`
        .dashboard-card {
          transition: border-color 0.25s, box-shadow 0.25s, transform 0.25s;
        }
        .icon-wrapper {
          transition: transform 0.25s ease;
        }
        .dashboard-card:hover .icon-wrapper {
          transform: rotate(8deg) scale(1.05);
        }
        @media (max-width: 900px) {
          .top-layout-grid { grid-template-columns: 1fr !important; }
          .middle-layout-grid { grid-template-columns: 1fr !important; }
          .learning-panel { flex-direction: column; align-items: flex-start !important; }
          .focus-panel { flex-direction: column; align-items: flex-start !important; }
        }
      `}</style>

    </section>
  );
}
