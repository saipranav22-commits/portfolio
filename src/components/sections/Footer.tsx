'use client';
import { profile } from '@/data/profile';
import { Mail, GitBranch, Link2, Code2, Phone } from 'lucide-react';

const LINKS = [
  { icon: Mail, label: 'Email', value: profile.socials.email, href: `mailto:${profile.socials.email}` },
  { icon: Phone, label: 'Phone', value: profile.socials.phone, href: `tel:${profile.socials.phone}` },
  { icon: GitBranch, label: 'GitHub', value: 'GitHub Profile', href: profile.socials.github },
  { icon: Link2, label: 'LinkedIn', value: 'LinkedIn Profile', href: profile.socials.linkedin },
  { icon: Code2, label: 'LeetCode', value: 'LeetCode Profile', href: profile.socials.leetcode },
];

export function Footer() {
  return (
    <footer id="contact" style={{ padding: '60px 0 40px 0', borderTop: '1px solid var(--border)', background: 'var(--bg)' }}>
      <div className="container">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '20px' }}>
            <div>
              <h3 style={{ fontSize: '18px', fontWeight: 800, marginBottom: '6px', color: 'var(--text)' }}>
                Let&apos;s Connect
              </h3>
              <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
                I am currently open to opportunities.
              </p>
            </div>
            
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 12px',
              borderRadius: '99px',
              background: 'rgba(16, 185, 129, 0.08)',
              color: 'var(--green)',
              fontSize: '12px',
              fontWeight: 600,
              border: '1px solid rgba(16, 185, 129, 0.2)',
            }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--green)' }} />
              Available for full-time roles
            </div>
          </div>

          {/* Links list */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
            {LINKS.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '12px',
                    borderRadius: 'var(--radius)',
                    border: '1px solid var(--border)',
                    textDecoration: 'none',
                    color: 'var(--text-muted)',
                    transition: 'all 0.15s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border-strong)';
                    e.currentTarget.style.color = 'var(--text)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border)';
                    e.currentTarget.style.color = 'var(--text-muted)';
                  }}
                >
                  <Icon size={16} />
                  <div>
                    <div style={{ fontSize: '11px', color: 'var(--text-dim)', fontWeight: 600 }}>{link.label}</div>
                    <div style={{ fontSize: '13px', fontWeight: 500, marginTop: '1px' }}>{link.value}</div>
                  </div>
                </a>
              );
            })}
          </div>

          {/* Copy info */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '12px',
            color: 'var(--text-dim)',
            paddingTop: '20px',
            borderTop: '1px solid var(--border)',
            flexWrap: 'wrap',
            gap: '10px',
          }}>
            <span>&copy; {new Date().getFullYear()} {profile.fullName}</span>
            <span>Refactored and optimized for clarity &amp; performance</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
