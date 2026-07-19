'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

export function CurrentMission() {
  const currentMonthYear = 'July 2026';

  const statusItems = [
    { label: 'Core Focus', value: 'Building secure, normalized relational backend systems' },
    { label: 'Learning', value: 'Docker containerization & AWS Cloud Fundamentals' },
    { label: 'Current Build', value: 'AI-Powered Zero Trust Platform' },
    { label: 'Career Goal', value: 'Preparing for Software Engineering and Backend Engineering roles' },
    { label: 'System Design', value: 'Exploring distributed systems & asynchronous message queues' },
  ];

  return (
    <section id="current-mission" className="section" style={{ 
      background: 'linear-gradient(180deg, rgba(9, 9, 11, 0.98) 0%, #09090b 100%)', 
      borderTop: '1px solid rgba(255, 255, 255, 0.05)',
      padding: '80px 0'
    }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          style={{ marginBottom: '36px' }}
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
            Current Status
          </div>
          <h2 style={{ fontSize: '28px', fontWeight: 900, color: 'var(--text)', margin: 0 }}>
            Engineering Status
          </h2>
        </motion.div>

        {/* Terminal Container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{
            background: 'rgba(24, 24, 27, 0.45)',
            border: '1px solid rgba(255, 255, 255, 0.05)',
            borderRadius: '16px',
            padding: '28px',
            boxShadow: '0 12px 36px rgba(0, 0, 0, 0.3)',
            backdropFilter: 'blur(12px)'
          }}
        >
          {/* Terminal Window Header */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '24px',
            borderBottom: '1px solid rgba(255, 255, 255, 0.04)',
            paddingBottom: '14px'
          }}>
            {/* Window control buttons */}
            <div style={{ display: 'flex', gap: '6px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'rgba(255, 255, 255, 0.15)' }} />
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'rgba(255, 255, 255, 0.15)' }} />
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'rgba(255, 255, 255, 0.15)' }} />
            </div>

            {/* LIVE Status & Timestamp */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                fontSize: '9px',
                fontWeight: 700,
                color: '#10b981',
                background: 'rgba(16, 185, 129, 0.08)',
                border: '1px solid rgba(16, 185, 129, 0.2)',
                padding: '2px 8px',
                borderRadius: '4px',
                fontFamily: 'var(--font-mono)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}>
                <span className="pulse-dot" style={{
                  display: 'inline-block',
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  marginRight: '6px',
                  background: '#10b981',
                  boxShadow: '0 0 6px #10b981'
                }} />
                LIVE
              </div>
              <span style={{ fontSize: '10.5px', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>
                Last Updated • {currentMonthYear}
              </span>
            </div>
          </div>

          {/* Key-Value Status Grid */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {statusItems.map((item, idx) => (
              <div 
                key={item.label} 
                style={{ 
                  display: 'flex', 
                  gap: '24px', 
                  alignItems: 'flex-start',
                  borderBottom: idx < statusItems.length - 1 ? '1px solid rgba(255, 255, 255, 0.03)' : 'none',
                  paddingBottom: idx < statusItems.length - 1 ? '14px' : '0'
                }} 
                className="status-row"
              >
                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11.5px',
                  fontWeight: 700,
                  color: 'var(--text-dim)',
                  minWidth: '120px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  paddingTop: '2px'
                }}>
                  {item.label}
                </div>
                <div style={{ fontSize: '13.5px', color: 'var(--text-muted)', lineHeight: 1.55 }}>
                  {item.value}
                </div>
              </div>
            ))}
          </div>

          {/* Optional Terminal build-status Output */}
          <div style={{
            marginTop: '28px',
            paddingTop: '20px',
            borderTop: '1px solid rgba(255, 255, 255, 0.04)',
            fontFamily: 'var(--font-mono)',
            fontSize: '12px',
            color: 'var(--text-dim)'
          }}>
            <div style={{ color: 'var(--text-muted)', marginBottom: '8px' }}>
              &gt; build-status
            </div>
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Check size={11} style={{ color: '#10b981' }} />
                <span>Backend</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Check size={11} style={{ color: '#10b981' }} />
                <span>Security</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Check size={11} style={{ color: '#10b981' }} />
                <span>AI</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Check size={11} style={{ color: '#10b981' }} />
                <span>Architecture</span>
              </div>
            </div>
          </div>

        </motion.div>
      </div>

      <style>{`
        @keyframes pulse-badge-dot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(1.3); }
        }
        .pulse-dot {
          animation: pulse-badge-dot 2.5s infinite ease-in-out;
        }
        @media (max-width: 640px) {
          .status-row {
            flex-direction: column !important;
            gap: 6px !important;
          }
        }
      `}</style>
    </section>
  );
}
