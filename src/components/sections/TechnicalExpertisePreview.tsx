'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Database, Cloud, Activity } from 'lucide-react';

interface Skill {
  name: string;
  icon: string;
}

interface SkillCategory {
  title: string;
  badge: 'Primary Stack' | 'Working Knowledge' | 'Currently Exploring';
  badgeColor: string;
  skills: Skill[];
  projects: string[];
  categoryIcon: React.ReactNode;
}

export function TechnicalExpertisePreview() {
  const coreCategories: SkillCategory[] = [
    {
      title: 'Frameworks & Security',
      badge: 'Primary Stack',
      badgeColor: '#10b981',
      skills: [
        { name: 'Java', icon: '☕' },
        { name: 'Spring Boot', icon: '🍃' },
        { name: 'Spring Security', icon: '🔐' },
        { name: 'REST APIs', icon: '🌐' }
      ],
      projects: ['Authentication System', 'Zero Trust Platform', 'Expense Tracker'],
      categoryIcon: <Shield size={18} />
    },
    {
      title: 'Persistence & Data Design',
      badge: 'Primary Stack',
      badgeColor: '#10b981',
      skills: [
        { name: 'PostgreSQL', icon: '🐘' },
        { name: 'JPA / Hibernate', icon: '🏗️' },
        { name: 'Database Design', icon: '🗄️' }
      ],
      projects: ['Zero Trust Platform', 'Expense Tracker', 'Authentication System'],
      categoryIcon: <Database size={18} />
    }
  ];

  const expandingCategories: SkillCategory[] = [
    {
      title: 'Infrastructure & Cloud',
      badge: 'Currently Exploring',
      badgeColor: '#8b5cf6',
      skills: [
        { name: 'Docker', icon: '🐳' },
        { name: 'AWS', icon: '☁' },
        { name: 'Kubernetes', icon: '☸' }
      ],
      projects: ['Zero Trust Platform', 'Expense Tracker'],
      categoryIcon: <Cloud size={18} />
    },
    {
      title: 'Streaming & Caching',
      badge: 'Working Knowledge',
      badgeColor: '#06b6d4',
      skills: [
        { name: 'Kafka', icon: '⚡' },
        { name: 'Redis', icon: '📦' },
        { name: 'System Design', icon: '🏗️' }
      ],
      projects: ['Zero Trust Platform', 'RFID Monitoring System'],
      categoryIcon: <Activity size={18} />
    }
  ];

  const renderCard = (category: SkillCategory, i: number) => {
    return (
      <motion.div
        key={category.title}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.5, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
        style={{
          background: 'rgba(24, 24, 27, 0.45)',
          border: '1px solid rgba(255, 255, 255, 0.05)',
          borderRadius: '16px',
          padding: '28px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'relative',
          height: '100%',
          cursor: 'default'
        }}
        className="expertise-card"
      >
        <div>
          {/* Header Row (Icon + Badge) */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <div 
              className="category-icon-wrapper"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '8px',
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid rgba(255, 255, 255, 0.06)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: category.badgeColor,
                transition: 'transform 250ms'
              }}
            >
              {category.categoryIcon}
            </div>
            
            {/* Outlined Badge */}
            <span style={{
              fontSize: '9px',
              fontWeight: 700,
              color: category.badgeColor,
              border: `1px solid ${category.badgeColor}30`,
              background: `${category.badgeColor}0d`,
              padding: '3px 10px',
              borderRadius: '99px',
              fontFamily: 'var(--font-mono)',
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}>
              {category.badge}
            </span>
          </div>

          {/* Title */}
          <h4 style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text)', marginBottom: '16px' }}>
            {category.title}
          </h4>

          {/* Tech Chips */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '24px' }}>
            {category.skills.map((skill) => (
              <span
                key={skill.name}
                className="tech-badge-chip"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '5px 12px',
                  borderRadius: '6px',
                  background: 'rgba(255, 255, 255, 0.01)',
                  border: '1px solid rgba(255, 255, 255, 0.04)',
                  color: 'var(--text-muted)',
                  fontSize: '12.5px',
                  fontWeight: 550,
                  transition: 'all 250ms ease'
                }}
              >
                <span>{skill.icon}</span>
                <span>{skill.name}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Used In Section */}
        <div style={{
          paddingTop: '16px',
          borderTop: '1px solid rgba(255, 255, 255, 0.04)'
        }}>
          <span style={{
            fontSize: '9px',
            fontWeight: 700,
            color: 'var(--text-dim)',
            fontFamily: 'var(--font-mono)',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            display: 'block',
            marginBottom: '4px'
          }}>
            Used In
          </span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 12px' }}>
            {category.projects.map((p) => (
              <span key={p} style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                • {p}
              </span>
            ))}
          </div>
        </div>

      </motion.div>
    );
  };

  return (
    <section id="skills" className="section" style={{ 
      background: 'linear-gradient(180deg, rgba(9, 9, 11, 0.98) 0%, #09090b 100%)', 
      borderTop: '1px solid rgba(255, 255, 255, 0.05)',
      padding: '80px 0'
    }}>
      <div className="container" style={{ maxWidth: '1100px' }}>
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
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
            Skills Matrix
          </div>
          <h2 style={{ fontSize: '32px', fontWeight: 900, color: 'var(--text)', marginBottom: '12px', letterSpacing: '-0.02em' }}>
            Technical Expertise
          </h2>
          <p style={{ fontSize: '15px', color: 'var(--text-muted)', maxWidth: '600px', margin: 0, lineHeight: 1.55 }}>
            The technologies I use to design secure, scalable, production-ready backend systems.
          </p>
        </motion.div>

        {/* Section Subdivided Grid */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '36px', marginBottom: '40px' }}>
          
          {/* Core Backend Expertise */}
          <div>
            <h3 style={{ fontSize: '11px', fontWeight: 800, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '16px' }}>
              Core Backend Expertise
            </h3>
            <div className="expertise-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
              {coreCategories.map((cat, i) => renderCard(cat, i))}
            </div>
          </div>

          {/* Expanding Expertise */}
          <div>
            <h3 style={{ fontSize: '11px', fontWeight: 800, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '16px' }}>
              Expanding Expertise
            </h3>
            <div className="expertise-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
              {expandingCategories.map((cat, i) => renderCard(cat, i + 2))}
            </div>
          </div>

        </div>

        {/* Summary Footer */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.3 }}
          style={{
            textAlign: 'center',
            paddingTop: '24px',
            borderTop: '1px solid rgba(255, 255, 255, 0.04)'
          }}
        >
          <p style={{
            fontSize: '13px',
            color: 'var(--text-dim)',
            margin: 0,
            lineHeight: 1.6,
            maxWidth: '680px',
            marginLeft: 'auto',
            marginRight: 'auto',
            fontFamily: 'var(--font-mono)'
          }}>
            Focused on building secure Java backend systems while continuously expanding expertise in distributed systems, cloud infrastructure, and enterprise architecture.
          </p>
        </motion.div>

      </div>

      <style>{`
        .expertise-card {
          transition: border-color 250ms, box-shadow 250ms, transform 250ms;
        }
        .expertise-card:hover {
          transform: translateY(-4px) !important;
          border-color: rgba(59, 130, 246, 0.3) !important;
          box-shadow: 0 0 16px rgba(59, 130, 246, 0.15) !important;
        }
        .expertise-card:hover .category-icon-wrapper {
          transform: scale(1.08);
        }
        .tech-badge-chip {
          transition: all 250ms ease;
        }
        .expertise-card:hover .tech-badge-chip {
          border-color: rgba(255, 255, 255, 0.12) !important;
          color: #ffffff !important;
          background: rgba(255, 255, 255, 0.03) !important;
        }
        @media (max-width: 768px) {
          .expertise-grid {
            grid-template-columns: 1fr !important;
            gap: 20px !important;
          }
        }
      `}</style>
    </section>
  );
}
