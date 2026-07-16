'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Layers, Zap, BookOpen, CheckCircle2, Quote } from 'lucide-react';

export function EngineeringPhilosophy() {
  const cards = [
    {
      title: 'Security by Design',
      desc: 'Security should never be an afterthought. Every application I build starts with secure authentication, authorization, input validation, and proper access control before adding new features.',
      icon: <Shield size={20} className="text-blue-400" />
    },
    {
      title: 'Clean Architecture',
      desc: 'I believe maintainable software comes from modular design, separation of concerns, reusable components, and code that is easy to understand and extend.',
      icon: <Layers size={20} className="text-indigo-400" />
    },
    {
      title: 'Performance Matters',
      desc: 'Writing working software is only the beginning. I focus on efficient algorithms, optimized database interactions, scalable APIs, and responsive user experiences.',
      icon: <Zap size={20} className="text-amber-400" />
    },
    {
      title: 'Continuous Learning',
      desc: 'Technology evolves constantly. I dedicate time every day to improving my problem-solving skills, backend engineering expertise, system design knowledge, and understanding of modern software architecture.',
      icon: <BookOpen size={20} className="text-purple-400" />
    },
    {
      title: 'Building Real Solutions',
      desc: 'I enjoy solving practical problems by creating software that is secure, scalable, and useful rather than building projects that exist only to demonstrate technology.',
      icon: <CheckCircle2 size={20} className="text-emerald-400" />
    }
  ];

  return (
    <section id="engineering-philosophy" className="section" style={{
      borderTop: '1px solid rgba(255, 255, 255, 0.05)',
      background: 'linear-gradient(180deg, rgba(9,9,11,0.96) 0%, #09090b 100%)',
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
            color: '#8b5cf6',
            textTransform: 'uppercase',
            letterSpacing: '0.15em',
            marginBottom: '8px',
            fontFamily: 'var(--font-mono)',
          }}>
            Engineering Philosophy
          </div>
          <h2 style={{ fontSize: '28px', fontWeight: 800, color: '#f4f4f5', marginBottom: '8px' }}>
            Core Architectural Values
          </h2>
          <p style={{ fontSize: '14px', color: '#71717a', margin: 0, maxWidth: '600px', lineHeight: 1.5 }}>
            The principles that guide every system I design, every API I build, and every problem I solve.
          </p>
        </motion.div>

        {/* 5-Card Responsive Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '20px',
          marginBottom: '24px'
        }}>
          {cards.map((card, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -4 }}
              style={{
                background: 'rgba(24, 24, 27, 0.4)',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                borderRadius: '16px',
                padding: '28px',
                backdropFilter: 'blur(8px)',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                minHeight: '200px'
              }}
            >
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '8px',
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid rgba(255, 255, 255, 0.04)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {card.icon}
              </div>
              <h3 style={{ fontSize: '15px', fontWeight: 700, color: '#f4f4f5', margin: 0 }}>
                {card.title}
              </h3>
              <p style={{ fontSize: '13px', color: '#94a3b8', lineHeight: 1.6, margin: 0 }}>
                {card.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom Full-Width Highlighted Quote Card */}
        <motion.div
          whileHover={{ scale: 1.01 }}
          style={{
            background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.08) 0%, rgba(37, 99, 235, 0.08) 100%)',
            border: '1px solid rgba(139, 92, 246, 0.15)',
            borderRadius: '16px',
            padding: '32px',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '18px',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {/* Background visual accents */}
          <div style={{
            position: 'absolute',
            top: '-50%',
            right: '-10%',
            width: '240px',
            height: '240px',
            background: 'radial-gradient(circle, rgba(139, 92, 246, 0.1) 0%, transparent 70%)',
            pointerEvents: 'none'
          }} />

          <Quote size={24} className="text-purple-400 flex-shrink-0" />
          <p style={{
            fontSize: '15px',
            fontWeight: 500,
            fontStyle: 'italic',
            color: '#e4e4e7',
            lineHeight: 1.6,
            margin: 0,
            maxWidth: '680px',
            textAlign: 'center'
          }}>
            &ldquo;Good engineers write code. Great engineers design systems that continue to work long after they are deployed.&rdquo;
          </p>
        </motion.div>

      </div>
    </section>
  );
}
