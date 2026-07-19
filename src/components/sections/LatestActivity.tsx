'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { GitBranch, Terminal, Shield, Award } from 'lucide-react';
import Link from 'next/link';

interface ActivityItem {
  date: string;
  icon: React.ComponentType<{ size: number; style?: React.CSSProperties }>;
  color: string;
  category: 'Portfolio' | 'Security' | 'Internship' | 'LeetCode';
  text: string;
  project: string;
  destination: string;
}

const ACTIVITIES: ActivityItem[] = [
  {
    date: 'July 2, 2026',
    icon: GitBranch,
    color: '#2563eb',
    category: 'Portfolio',
    text: 'Refactored platform layout to present verified academic credentials and flagship project.',
    project: 'portfolio-v2',
    destination: '/'
  },
  {
    date: 'June 25, 2026',
    icon: Shield,
    color: '#10b981',
    category: 'Security',
    text: 'Commenced design of dynamic attribute-based filters in Spring Security for flagship Zero Trust data gate.',
    project: 'zero-trust-platform',
    destination: '/projects/zero-trust-platform'
  },
  {
    date: 'May 15, 2026',
    icon: Terminal,
    color: '#f59e0b',
    category: 'Internship',
    text: 'Completed web development internship, assisting in API routing development and relational DB mapping.',
    project: 'web-internship',
    destination: '/certifications'
  },
  {
    date: 'May 1, 2026',
    icon: Award,
    color: '#7c3aed',
    category: 'LeetCode',
    text: 'Reached milestone of 400+ algorithmic challenges solved on LeetCode using Java.',
    project: 'leetcode',
    destination: 'https://leetcode.com/'
  }
];

export function LatestActivity() {
  return (
    <section id="activity" className="section" style={{
      borderTop: '1px solid rgba(255, 255, 255, 0.05)',
      background: 'linear-gradient(180deg, #09090b 0%, rgba(9, 9, 11, 0.98) 100%)',
      padding: '80px 0'
    }}>
      <div className="container" style={{ maxWidth: '720px' }}>
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          style={{ marginBottom: '32px' }}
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
            Development Log
          </div>
          <h2 style={{ fontSize: '28px', fontWeight: 900, color: 'var(--text)', margin: 0 }}>
            Engineering Activity
          </h2>
        </motion.div>

        {/* Timeline Container */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', position: 'relative' }}>
          {/* Vertical axis line */}
          <div style={{
            position: 'absolute',
            left: '17px',
            top: '12px',
            bottom: '12px',
            width: '1px',
            background: 'rgba(255, 255, 255, 0.08)'
          }} />

          {ACTIVITIES.map((act, i) => {
            const Icon = act.icon;
            
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <Link href={act.destination} style={{ textDecoration: 'none', display: 'block' }}>
                  <div 
                    className="activity-item-wrapper"
                    style={{
                      display: 'flex',
                      gap: '16px',
                      position: 'relative',
                      zIndex: 1,
                      padding: '12px 16px',
                      borderRadius: '12px',
                      border: '1px solid transparent',
                      marginLeft: '-16px',
                      marginRight: '-16px',
                      cursor: 'pointer',
                      transition: 'background 250ms, border-color 250ms'
                    }}
                    // Set custom property for CSS hover glow color
                    {...{ 'data-glow-color': act.color }}
                  >
                    {/* Circle Node Icon */}
                    <div 
                      className="activity-icon-container"
                      style={{
                        width: '34px',
                        height: '34px',
                        borderRadius: '50%',
                        background: '#09090b',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        transition: 'border-color 250ms, box-shadow 250ms',
                        boxShadow: `0 0 8px ${act.color}0a`
                      }}
                    >
                      <Icon size={15} style={{ color: act.color }} />
                    </div>

                    {/* Metadata Content */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', paddingTop: '4px' }}>
                      <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                        <span style={{ fontSize: '11.5px', fontWeight: 700, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>
                          {act.date}
                        </span>
                        
                        <span style={{
                          fontSize: '10px',
                          fontWeight: 700,
                          padding: '1px 8px',
                          borderRadius: '4px',
                          background: 'rgba(255, 255, 255, 0.01)',
                          border: '1px solid rgba(255, 255, 255, 0.05)',
                          color: act.color,
                          fontFamily: 'var(--font-mono)',
                          textTransform: 'uppercase',
                          letterSpacing: '0.04em'
                        }}>
                          {act.category}
                        </span>
                      </div>
                      <p style={{ fontSize: '13.5px', lineHeight: 1.6, color: 'var(--text-muted)', margin: 0 }}>
                        {act.text}
                      </p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

      </div>

      <style>{`
        .activity-item-wrapper:hover {
          background: rgba(255, 255, 255, 0.015) !important;
          border-color: rgba(255, 255, 255, 0.04) !important;
        }
        .activity-item-wrapper:hover .activity-icon-container {
          border-color: rgba(255, 255, 255, 0.15) !important;
          box-shadow: 0 0 12px rgba(255, 255, 255, 0.08) !important;
        }
      `}</style>
    </section>
  );
}
