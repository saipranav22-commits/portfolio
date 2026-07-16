'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  Code2, Layers, Award, GitBranch, Shield, Cpu, Terminal, Activity,
  Star, Quote, Heart, BookOpen
} from 'lucide-react';

export function EngineeringDashboard() {
  const stats = [
    {
      title: 'LeetCode',
      value: '400+',
      label: 'Problems Solved',
      icon: <Code2 size={16} className="text-orange-400" />
    },
    {
      title: 'Projects',
      value: '4',
      label: 'Production-Level Projects',
      icon: <Layers size={16} className="text-blue-400" />
    },
    {
      title: 'Certifications',
      value: '3',
      label: 'NPTEL Certifications',
      icon: <Award size={16} className="text-emerald-400" />
    },
    {
      title: 'GitHub',
      value: 'Portfolio',
      label: 'Growing Open Source Portfolio',
      icon: <GitBranch size={16} className="text-purple-400" />
    }
  ];

  const skillLevels = [
    { name: 'Java', level: 'Expert', color: '#8b5cf6' },
    { name: 'Spring Boot', level: 'Advanced', color: '#3b82f6' },
    { name: 'Spring Security', level: 'Advanced', color: '#3b82f6' },
    { name: 'REST APIs', level: 'Advanced', color: '#3b82f6' },
    { name: 'PostgreSQL', level: 'Advanced', color: '#3b82f6' },
    { name: 'React', level: 'Intermediate', color: '#10b981' },
    { name: 'Docker', level: 'Intermediate', color: '#10b981' },
    { name: 'System Design', level: 'Learning', color: '#71717a' },
    { name: 'Kubernetes', level: 'Learning', color: '#71717a' },
    { name: 'AWS', level: 'Learning', color: '#71717a' }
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
      background: 'linear-gradient(180deg, #09090b 0%, rgba(9,9,11,0.96) 100%)',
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
            color: '#3b82f6',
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
          <h2 style={{ fontSize: '28px', fontWeight: 800, color: '#f4f4f5', marginBottom: '8px' }}>
            Engineering Dashboard
          </h2>
          <p style={{ fontSize: '14px', color: '#71717a', margin: 0, maxWidth: '640px', lineHeight: 1.5 }}>
            A real-time snapshot of my software engineering journey, technical expertise, and continuous learning.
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
          <div style={{
            background: 'rgba(24, 24, 27, 0.4)',
            border: '1px solid rgba(255, 255, 255, 0.05)',
            borderRadius: '16px',
            padding: '28px',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                <Shield size={14} className="text-blue-400" />
                <span style={{ fontSize: '11px', fontWeight: 700, color: '#71717a', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>
                  Engineering Profile
                </span>
              </div>
              <p style={{ fontSize: '13.5px', color: '#e4e4e7', fontWeight: 500, lineHeight: 1.7, margin: 0 }}>
                Backend-focused Software Engineer passionate about building secure, scalable and production-ready applications.
              </p>
              <p style={{ fontSize: '13px', color: '#94a3b8', lineHeight: 1.7, marginTop: '16px', margin: '16px 0 0 0' }}>
                Currently focused on enterprise backend development using Java, Spring Boot, PostgreSQL and AI-powered systems while continuously strengthening Data Structures & Algorithms and System Design.
              </p>
            </div>
          </div>

          {/* Right Panel: Stats Grid & Focus */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Stats Sub-Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '16px'
            }}>
              {stats.map((stat, i) => (
                <div
                  key={i}
                  style={{
                    background: 'rgba(24, 24, 27, 0.4)',
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                    borderRadius: '12px',
                    padding: '20px',
                    backdropFilter: 'blur(8px)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    minHeight: '100px'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '10px', fontWeight: 700, color: '#71717a', fontFamily: 'var(--font-mono)' }}>
                      {stat.title}
                    </span>
                    {stat.icon}
                  </div>
                  <div style={{ marginTop: '10px' }}>
                    <div style={{ fontSize: '20px', fontWeight: 950, color: '#fff', fontFamily: 'var(--font-mono)' }}>
                      {stat.value}
                    </div>
                    <div style={{ fontSize: '11px', color: '#a1a1aa', marginTop: '1px' }}>
                      {stat.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Current Focus Panel */}
            <div style={{
              background: 'rgba(24, 24, 27, 0.4)',
              border: '1px solid rgba(255, 255, 255, 0.05)',
              borderRadius: '12px',
              padding: '16px 20px',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px'
            }} className="focus-panel">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Cpu size={13} className="text-zinc-500" />
                <span style={{ fontSize: '11px', fontWeight: 700, color: '#71717a', fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>
                  Current Focus:
                </span>
              </div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {focusAreas.map((focus) => (
                  <span key={focus} style={{
                    fontSize: '11px',
                    fontWeight: 600,
                    color: '#e4e4e7',
                    background: 'rgba(255, 255, 255, 0.02)',
                    border: '1px solid rgba(255, 255, 255, 0.04)',
                    padding: '4px 10px',
                    borderRadius: '4px',
                    fontFamily: 'var(--font-mono)'
                  }}>
                    {focus}
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Middle Segment: Skills + Mission */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 380px',
          gap: '24px',
          marginBottom: '24px'
        }} className="middle-layout-grid">
          
          {/* Left Panel: Skills Levels */}
          <div style={{
            background: 'rgba(24, 24, 27, 0.4)',
            border: '1px solid rgba(255, 255, 255, 0.05)',
            borderRadius: '16px',
            padding: '24px',
            backdropFilter: 'blur(8px)'
          }}>
            <h3 style={{
              fontSize: '11px',
              fontWeight: 700,
              color: '#71717a',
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
                    background: 'rgba(255, 255, 255, 0.02)',
                    border: '1px solid rgba(255, 255, 255, 0.04)',
                    padding: '10px 16px',
                    borderRadius: '8px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <span style={{ fontSize: '12px', fontWeight: 600, color: '#e4e4e7' }}>{skill.name}</span>
                  <span style={{
                    fontSize: '10.5px',
                    fontWeight: 700,
                    color: skill.color,
                    background: `${skill.color}10`,
                    border: `1px solid ${skill.color}30`,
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

          {/* Right Panel: Current Mission */}
          <div style={{
            background: 'rgba(24, 24, 27, 0.4)',
            border: '1px solid rgba(255, 255, 255, 0.05)',
            borderRadius: '16px',
            padding: '24px',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                <Terminal size={14} className="text-zinc-500" />
                <span style={{ fontSize: '11px', fontWeight: 700, color: '#71717a', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>
                  Current Mission
                </span>
              </div>
              <p style={{ fontSize: '13px', color: '#f4f4f5', fontWeight: 500, lineHeight: 1.6, margin: 0 }}>
                My goal is to become a backend software engineer capable of designing scalable, secure, and AI-powered enterprise applications.
              </p>
              <p style={{ fontSize: '13px', color: '#94a3b8', lineHeight: 1.6, marginTop: '16px', margin: '16px 0 0 0' }}>
                Every project I build focuses on production-ready architecture, clean code, security best practices, and real-world problem solving.
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Segment: Currently Learning pills */}
        <div style={{
          background: 'rgba(24, 24, 27, 0.4)',
          border: '1px solid rgba(255, 255, 255, 0.05)',
          borderRadius: '16px',
          padding: '20px 24px',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          flexWrap: 'wrap',
          marginBottom: '24px'
        }} className="learning-panel">
          <span style={{
            fontSize: '11px',
            fontWeight: 700,
            color: '#71717a',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            fontFamily: 'var(--font-mono)',
            whiteSpace: 'nowrap'
          }}>
            Currently Learning:
          </span>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {learningPills.map((item, idx) => (
              <motion.span
                key={idx}
                animate={{
                  boxShadow: ['0 0 0 rgba(139, 92, 246, 0)', '0 0 10px rgba(139, 92, 246, 0.15)', '0 0 0 rgba(139, 92, 246, 0)']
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
                  background: 'rgba(139, 92, 246, 0.06)',
                  border: '1px solid rgba(139, 92, 246, 0.2)',
                  padding: '4px 12px',
                  borderRadius: '99px',
                  fontFamily: 'var(--font-mono)'
                }}
              >
                {item}
              </motion.span>
            ))}
          </div>
        </div>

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
            color: '#a1a1aa',
            lineHeight: 1.5,
            margin: 0,
            textAlign: 'center'
          }}>
            &ldquo;Great software isn&apos;t built by writing more code. It&apos;s built by making the right engineering decisions.&rdquo;
          </p>
        </div>

      </div>

      <style>{`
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
