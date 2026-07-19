'use client';
import { motion } from 'framer-motion';
import { Mail, GitBranch, Link2, Code2, FileText, ArrowRight, MapPin, Clock } from 'lucide-react';
import { profile } from '@/data/profile';

const LINKS = [
  { icon: Mail, label: 'Email', value: profile.socials.email, href: `mailto:${profile.socials.email}`, color: '#7c3aed' },
  { icon: GitBranch, label: 'GitHub', value: `@${profile.socials.githubUsername}`, href: profile.socials.github, color: '#e2e8f0' },
  { icon: Link2, label: 'LinkedIn', value: `in/${profile.socials.githubUsername}`, href: profile.socials.linkedin, color: '#0ea5e9' },
  { icon: Code2, label: 'LeetCode', value: `@${profile.socials.leetcodeUsername}`, href: profile.socials.leetcode, color: '#f59e0b' },
];

export function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: '64px' }}
        >
          <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '12px' }}>Get in touch</div>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, marginBottom: '16px' }}>
            Let&apos;s build something <span className="text-gradient">great together</span>
          </h2>
          <p style={{ fontSize: '16px', color: 'var(--text-muted)', maxWidth: '500px', margin: '0 auto', lineHeight: 1.7 }}>
            I&apos;m currently open to software engineering roles. If you have an interesting problem to solve, let&apos;s talk.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', maxWidth: '900px', margin: '0 auto' }}>
          {/* Contact links */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
          >
            {LINKS.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: 'none' }}
                >
                  <motion.div
                    className="card"
                    style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '14px' }}
                    whileHover={{ x: 4 }}
                  >
                    <div style={{
                      width: '40px', height: '40px', borderRadius: '10px',
                      background: `${link.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center',
                      flexShrink: 0,
                    }}>
                      <Icon size={18} style={{ color: link.color }} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '12px', color: 'var(--text-dim)', fontWeight: 500 }}>{link.label}</div>
                      <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text)', marginTop: '2px' }}>{link.value}</div>
                    </div>
                    <ArrowRight size={16} style={{ color: 'var(--text-dim)' }} />
                  </motion.div>
                </a>
              );
            })}
          </motion.div>

          {/* Info card */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
          >
            <div className="card" style={{ padding: '24px', background: 'var(--accent-glow)', borderColor: 'rgba(124,58,237,0.3)' }}>
              <h3 style={{ fontWeight: 700, fontSize: '18px', marginBottom: '12px' }}>Ready to hire?</h3>
              <p style={{ fontSize: '14px', lineHeight: 1.7, color: 'var(--text-muted)', marginBottom: '20px' }}>
                My resume covers my full skill set, project history, and education. Download it for a structured overview.
              </p>
              <button
                disabled
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                  padding: '12px 20px', borderRadius: '10px',
                  background: 'rgba(255, 255, 255, 0.02)', color: 'var(--text-muted)',
                  border: '1px solid var(--border)',
                  cursor: 'not-allowed',
                  fontWeight: 600, fontSize: '14px',
                }}
              >
                <FileText size={16} /> Resume Coming Soon
              </button>
            </div>

            <div className="card" style={{ padding: '20px' }}>
              <div style={{ display: 'flex', gap: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-muted)' }}>
                  <MapPin size={14} style={{ color: 'var(--accent)' }} />
                  {profile.location}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-muted)' }}>
                  <Clock size={14} style={{ color: 'var(--accent)' }} />
                  IST (UTC+5:30)
                </div>
              </div>
              <div style={{ marginTop: '12px', fontSize: '13px', color: 'var(--text-muted)' }}>
                Typically responds within <strong style={{ color: 'var(--text)' }}>24 hours</strong>. Available for calls Mon–Fri.
              </div>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginTop: '64px', paddingTop: '32px', borderTop: '1px solid var(--border)' }}
        >
          <p style={{ fontSize: '13px', color: 'var(--text-dim)' }}>
            Built with Next.js, TypeScript & Framer Motion · Deployed on Vercel
          </p>
          <p style={{ fontSize: '12px', color: 'var(--text-dim)', marginTop: '6px' }}>
            Press <kbd style={{ fontFamily: 'var(--font-mono)', background: 'var(--border)', padding: '1px 5px', borderRadius: '4px', fontSize: '11px' }}>G</kbd> for GitHub ·{' '}
            <kbd style={{ fontFamily: 'var(--font-mono)', background: 'var(--border)', padding: '1px 5px', borderRadius: '4px', fontSize: '11px' }}>L</kbd> for LeetCode ·{' '}
            <kbd style={{ fontFamily: 'var(--font-mono)', background: 'var(--border)', padding: '1px 5px', borderRadius: '4px', fontSize: '11px' }}>`</kbd> for Terminal
          </p>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #contact > div > div:nth-child(2) { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
