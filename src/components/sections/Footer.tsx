'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { profile } from '@/data/profile';
import { Mail, GitBranch, Link2, Code2, Phone } from 'lucide-react';

interface ContactLink {
  icon: React.ComponentType<{ size: number; className?: string; style?: React.CSSProperties }>;
  label: string;
  value: string;
  href: string;
  color: string;
}

const LINKS: ContactLink[] = [
  { icon: Mail, label: 'Email', value: profile.socials.email, href: `mailto:${profile.socials.email}`, color: '#7c3aed' },
  { icon: Phone, label: 'Phone', value: profile.socials.phone, href: `tel:${profile.socials.phone}`, color: '#10b981' },
  { icon: GitBranch, label: 'GitHub', value: 'github.com/saipranav22-commits', href: profile.socials.github, color: '#f3f4f6' },
  { icon: Link2, label: 'LinkedIn', value: 'linkedin.com/in/b-sai-pranav-2458a3339', href: profile.socials.linkedin, color: '#0ea5e9' },
  { icon: Code2, label: 'LeetCode', value: 'leetcode.com/u/saipranav_22', href: profile.socials.leetcode, color: '#f59e0b' },
];

export function Footer() {
  return (
    <footer id="contact" style={{ 
      padding: '80px 0 60px 0', 
      borderTop: '1px solid rgba(255, 255, 255, 0.05)', 
      background: '#09090b',
      position: 'relative'
    }}>
      <div className="container" style={{ maxWidth: '1000px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
          
          {/* Centered visual divider line */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', position: 'relative' }}>
            <div style={{ position: 'absolute', left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.05) 50%, transparent 100%)' }} />
          </div>

          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '20px' }}>
            <div>
              <h3 style={{ fontSize: '24px', fontWeight: 900, marginBottom: '8px', color: 'var(--text)', letterSpacing: '-0.02em' }}>
                Open for Opportunities
              </h3>
              <p style={{ fontSize: '14.5px', color: 'var(--text-muted)', margin: 0 }}>
                I am actively seeking software engineering roles. If you have a role or collaborating project, let&apos;s build together.
              </p>
            </div>
            
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 12px',
              borderRadius: '99px',
              background: 'rgba(16, 185, 129, 0.08)',
              color: '#10b981',
              fontSize: '12px',
              fontWeight: 600,
              border: '1px solid rgba(16, 185, 129, 0.2)',
              fontFamily: 'var(--font-mono)'
            }}>
              <span className="pulse-dot" style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#10b981', boxShadow: '0 0 6px #10b981' }} />
              Available for full-time roles
            </div>
          </div>

          {/* Staggered Clickable Contact Cards Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
            {LINKS.map((link, i) => {
              const Icon = link.icon;
              return (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '16px',
                    borderRadius: '12px',
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                    background: 'rgba(24, 24, 27, 0.45)',
                    textDecoration: 'none',
                    color: 'var(--text-muted)',
                    cursor: 'pointer'
                  }}
                  className="footer-contact-card"
                >
                  <div className="footer-card-icon" style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '8px',
                    background: `${link.color}0a`,
                    border: `1px solid ${link.color}15`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: link.color,
                    flexShrink: 0,
                    transition: 'transform 200ms ease-out'
                  }}>
                    <Icon size={16} />
                  </div>
                  <div>
                    <div style={{ fontSize: '11px', color: 'var(--text-dim)', fontWeight: 700, fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                      {link.label}
                    </div>
                    <div style={{ fontSize: '13px', fontWeight: 550, marginTop: '2px', color: 'var(--text-muted)' }}>
                      {link.value}
                    </div>
                  </div>
                </motion.a>
              );
            })}
          </div>

          {/* Copy Info & Version tag */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '12px',
            color: 'var(--text-dim)',
            paddingTop: '24px',
            borderTop: '1px solid rgba(255, 255, 255, 0.05)',
            flexWrap: 'wrap',
            gap: '16px'
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', textAlign: 'left' }}>
              <span style={{ fontWeight: 700, color: 'var(--text-muted)' }}>&copy; 2026 Sai Pranav</span>
              <span>Designed & Developed by Sai Pranav</span>
            </div>
            
            <div style={{ fontSize: '12px', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }} className="hidden-mobile">
              Built with Next.js • React • TypeScript
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', textAlign: 'right' }} className="version-tag">
              <span style={{ fontWeight: 700, color: 'var(--accent)' }}>Portfolio v2.0</span>
              <span>Updated July 2026</span>
            </div>
          </div>

        </div>
      </div>

      <style>{`
        .footer-contact-card {
          transition: transform 200ms ease-out, border-color 200ms ease-out, box-shadow 200ms ease-out;
        }
        .footer-contact-card:hover {
          transform: translateY(-4px) !important;
          border-color: rgba(59, 130, 246, 0.3) !important;
          box-shadow: 0 8px 24px rgba(59, 130, 246, 0.08) !important;
        }
        .footer-contact-card:hover .footer-card-icon {
          transform: scale(1.08);
        }
        @keyframes pulse-badge-dot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(1.3); }
        }
        .pulse-dot {
          animation: pulse-badge-dot 2.5s infinite ease-in-out;
        }
        @media (max-width: 640px) {
          .version-tag {
            text-align: left !important;
          }
          .hidden-mobile {
            display: none !important;
          }
        }
      `}</style>
    </footer>
  );
}
