'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Layers, Zap, BookOpen, CheckCircle2, Quote, Activity } from 'lucide-react';

export function EngineeringPhilosophy() {
  const cards = [
    {
      title: 'Security by Design',
      desc: 'Security is built-in from day one. I implement robust authentication, granular authorization, input validation, and secure access controls at every layer.',
      icon: <Shield size={18} />,
      keywords: ['JWT', 'RBAC', 'Validation']
    },
    {
      title: 'Clean Architecture',
      desc: 'Maintainable systems rely on clean separation of concerns, modular design patterns, reusable components, and code that is highly readable and extensible.',
      icon: <Layers size={18} />,
      keywords: ['SOLID', 'Modular', 'Reusable']
    },
    {
      title: 'Performance Matters',
      desc: 'Beyond functional code, I optimize query performance, design efficient algorithms, and structure APIs to scale under high-traffic workloads.',
      icon: <Zap size={18} />,
      keywords: ['Caching', 'Optimization', 'Scalability']
    },
    {
      title: 'Continuous Learning',
      desc: 'I actively expand my knowledge daily in system design, distributed systems, cloud architecture, and algorithmic problem-solving.',
      icon: <BookOpen size={18} />,
      keywords: ['Adaptability', 'Growth', 'Curiosity']
    },
    {
      title: 'Building Real Solutions',
      desc: 'I focus on building practical, production-ready software that solves real user needs, prioritizing tangible utility over tech-stack complexity.',
      icon: <CheckCircle2 size={18} />,
      keywords: ['Problem Solving', 'Production Ready', 'User Impact']
    },
    {
      title: 'Observability & Reliability',
      desc: 'Reliable software is built with structured logging, monitoring, meaningful error handling, and maintainability from day one.',
      icon: <Activity size={18} />,
      keywords: ['Logging', 'Monitoring', 'Reliability']
    }
  ];

  return (
    <section id="engineering-philosophy" className="section" style={{
      borderTop: '1px solid rgba(255, 255, 255, 0.05)',
      background: 'linear-gradient(180deg, rgba(9,9,11,0.96) 0%, #09090b 100%)',
      position: 'relative',
      padding: '60px 0'
    }}>
      <div className="container" style={{ maxWidth: '1200px' }}>
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: '32px' }}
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
            Engineering Philosophy
          </div>
          <h2 style={{ fontSize: '28px', fontWeight: 800, color: 'var(--text)', marginBottom: '12px' }}>
            Core Architectural Values
          </h2>
          <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: 0, maxWidth: '640px', lineHeight: 1.55 }}>
            The engineering principles that shape how I design scalable systems, build secure APIs, and solve real-world software problems.
          </p>
        </motion.div>

        {/* Centered Engineering Principle Quote Card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          whileHover={{ scale: 1.005 }}
          style={{
            background: 'rgba(255, 255, 255, 0.01)',
            border: '1px solid rgba(255, 255, 255, 0.05)',
            borderLeft: '4px solid var(--accent)',
            borderRadius: '12px',
            padding: '24px 40px',
            backdropFilter: 'blur(8px)',
            maxWidth: '800px',
            margin: '0 auto 36px',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Quote size={16} style={{ color: 'var(--accent)' }} />
            <span style={{ fontSize: '10px', fontWeight: 700, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Engineering Principle
            </span>
          </div>
          <p style={{ fontSize: '14.5px', color: 'var(--text)', lineHeight: 1.55, margin: 0, fontWeight: 550, maxWidth: '640px' }}>
            &ldquo;Good engineers write code. Great engineers design systems that continue to work long after they are deployed.&rdquo;
          </p>
        </motion.div>

        {/* 6-Card Responsive Equal Height Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px',
          alignItems: 'stretch'
        }}>
          {cards.map((card, i) => (
            <motion.div
              key={i}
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
                padding: '28px',
                backdropFilter: 'blur(8px)',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
                height: '100%'
              }}
              className="philosophy-card"
            >
              {/* Premium Rounded Badge Icon */}
              <div 
                className="icon-badge"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid rgba(255, 255, 255, 0.06)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--text-muted)',
                  transition: 'transform 250ms ease, border-color 250ms, box-shadow 250ms'
                }}
              >
                {card.icon}
              </div>
              
              <h3 
                className="card-title"
                style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-muted)', margin: 0, transition: 'color 250ms' }}
              >
                {card.title}
              </h3>
              
              <p style={{ fontSize: '13px', color: 'var(--text-dim)', lineHeight: 1.6, margin: 0 }}>
                {card.desc}
              </p>

              {/* Muted Keyword Chips aligned perfectly at bottom */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: 'auto', paddingTop: '16px' }}>
                {card.keywords.map((kw) => (
                  <span 
                    key={kw} 
                    style={{
                      fontSize: '10px',
                      fontWeight: 550,
                      color: 'var(--text-dim)',
                      background: 'rgba(255, 255, 255, 0.01)',
                      border: '1px solid rgba(255, 255, 255, 0.04)',
                      padding: '2px 8px',
                      borderRadius: '4px',
                      fontFamily: 'var(--font-mono)'
                    }}
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      <style>{`
        .philosophy-card {
          transition: border-color 250ms, box-shadow 250ms, transform 250ms;
        }
        .philosophy-card:hover .icon-badge {
          transform: scale(1.05);
          box-shadow: 0 0 10px rgba(255, 255, 255, 0.06);
          border-color: rgba(255, 255, 255, 0.12) !important;
          color: var(--text) !important;
        }
        .philosophy-card:hover .card-title {
          color: var(--text) !important;
        }
      `}</style>
    </section>
  );
}
