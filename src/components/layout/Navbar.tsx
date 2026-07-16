'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '@/lib/theme';
import { profile } from '@/data/profile';
import Link from 'next/link';

const themes = ['dark', 'light'] as const;
const themeLabels: Record<string, string> = { dark: '🌙', light: '☀️' };

const navLinks = [
  { label: 'Home', href: '/#hero' },
  { label: 'About', href: '/about' },
  { label: 'Featured Project', href: '/#featured-project' },
  { label: 'Projects', href: '/projects' },
  { label: 'Knowledge Hub', href: '/knowledge' },
  { label: 'Engineering Notebook', href: '/notebook' },
  { label: 'Certifications', href: '/certifications' },
  { label: 'Resume', href: profile.resumeUrl, external: true },
  { label: 'Contact', href: '/#contact' },
];

export function Navbar() {
  const { theme, setTheme, recruiterMode, setRecruiterMode, interviewMode, setInterviewMode } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
  };

  return (
    <header
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 800,
        transition: 'all 0.2s ease',
        background: scrolled ? 'var(--bg)' : 'transparent',
        borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
      }}
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', height: '64px', justifyContent: 'space-between' }}>
        {/* Logo */}
        <Link href="/" style={{
          fontWeight: 700, fontSize: '16px',
          color: 'var(--text)', textDecoration: 'none', letterSpacing: '-0.3px',
        }}>
          {profile.fullName}
        </Link>

        {/* Nav links - desktop */}
        <nav style={{ display: 'flex', gap: '8px' }} className="hidden-mobile">
          {navLinks.map((link) => {
            if (link.label === 'Resume') {
              return (
                <span
                  key={link.label}
                  style={{
                    padding: '6px 12px', borderRadius: '6px', fontSize: '13px', fontWeight: 500,
                    color: 'var(--text-dim)', cursor: 'not-allowed', transition: 'all 0.15s',
                    opacity: 0.5
                  }}
                  title="Resume Coming Soon"
                >
                  Resume
                </span>
              );
            }
            return link.external ? (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  padding: '6px 12px', borderRadius: '6px', fontSize: '13px', fontWeight: 500,
                  color: 'var(--text-muted)', textDecoration: 'none', transition: 'all 0.15s',
                }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.color = 'var(--text)';
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.color = 'var(--text-muted)';
                }}
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                style={{
                  padding: '6px 12px', borderRadius: '6px', fontSize: '13px', fontWeight: 500,
                  color: 'var(--text-muted)', textDecoration: 'none', transition: 'all 0.15s',
                }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.color = 'var(--text)';
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.color = 'var(--text-muted)';
                }}
              >
                {link.label}
              </Link>
            );
          })}

          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              marginLeft: '8px', fontSize: '14px', display: 'flex', alignItems: 'center',
            }}
            title={`Toggle Theme`}
          >
            {themeLabels[theme === 'light' ? 'dark' : 'light']}
          </button>

          {/* Recruiter Mode Toggle */}
          <button
            onClick={() => setRecruiterMode(!recruiterMode)}
            style={{
              background: recruiterMode ? 'rgba(139, 92, 246, 0.15)' : 'rgba(255, 255, 255, 0.03)',
              border: recruiterMode ? '1px solid rgba(139, 92, 246, 0.3)' : '1px solid rgba(255, 255, 255, 0.08)',
              color: recruiterMode ? '#c084fc' : 'var(--text-muted)',
              padding: '6px 14px',
              borderRadius: '20px',
              fontSize: '11.5px',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              marginLeft: '12px',
              transition: 'all 0.2s',
              fontFamily: 'var(--font-mono)'
            }}
            className="hover-glow"
          >
            <span style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: recruiterMode ? '#10b981' : '#71717a',
              boxShadow: recruiterMode ? '0 0 6px #10b981' : 'none'
            }} />
            RECRUITER
          </button>

          {/* Interview Mode Toggle */}
          <button
            onClick={() => setInterviewMode(!interviewMode)}
            style={{
              background: interviewMode ? 'rgba(59, 130, 246, 0.15)' : 'rgba(255, 255, 255, 0.03)',
              border: interviewMode ? '1px solid rgba(59, 130, 246, 0.3)' : '1px solid rgba(255, 255, 255, 0.08)',
              color: interviewMode ? '#60a5fa' : 'var(--text-muted)',
              padding: '6px 14px',
              borderRadius: '20px',
              fontSize: '11.5px',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              marginLeft: '8px',
              transition: 'all 0.2s',
              fontFamily: 'var(--font-mono)'
            }}
            className="hover-glow"
          >
            <span style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: interviewMode ? '#10b981' : '#71717a',
              boxShadow: interviewMode ? '0 0 6px #10b981' : 'none'
            }} />
            INTERVIEW
          </button>
        </nav>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{
            display: 'none', background: 'none', border: 'none',
            color: 'var(--text)', cursor: 'pointer', fontSize: '20px',
          }}
          className="show-mobile"
        >
          {mobileOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Recruiter sticky sub-bar */}
      {recruiterMode && (
        <div style={{
          background: 'rgba(24, 24, 27, 0.8)',
          borderTop: '1px solid rgba(139, 92, 246, 0.15)',
          borderBottom: '1px solid rgba(139, 92, 246, 0.25)',
          padding: '8px 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          backdropFilter: 'blur(12px)',
          width: '100%'
        }} className="recruiter-bar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: '#10b981',
              boxShadow: '0 0 8px #10b981'
            }} />
            <span style={{ fontSize: '11px', fontWeight: 700, color: '#c084fc', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>
              Recruiter View Enabled
            </span>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              disabled
              style={{
                fontSize: '11px',
                fontWeight: 700,
                color: 'var(--text-dim)',
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                padding: '4px 12px',
                borderRadius: '4px',
                cursor: 'not-allowed',
                display: 'inline-flex',
                alignItems: 'center'
              }}
            >
              Resume Coming Soon
            </button>
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontSize: '11px',
                fontWeight: 700,
                color: '#fff',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                padding: '4px 12px',
                borderRadius: '4px',
                textDecoration: 'none',
                transition: 'all 0.2s',
                display: 'inline-flex',
                alignItems: 'center'
              }}
              className="hover-glow"
            >
              View GitHub
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontSize: '11px',
                fontWeight: 700,
                color: '#fff',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                padding: '4px 12px',
                borderRadius: '4px',
                textDecoration: 'none',
                transition: 'all 0.2s',
                display: 'inline-flex',
                alignItems: 'center'
              }}
              className="hover-glow"
            >
              LinkedIn
            </a>
          </div>
        </div>
      )}

      {/* Mobile nav */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            background: 'var(--bg)', borderBottom: '1px solid var(--border)',
            padding: '12px 24px', display: 'flex', flexDirection: 'column', gap: '8px',
          }}
        >
          {navLinks.map((link) => {
            if (link.label === 'Resume') {
              return (
                <span
                  key={link.label}
                  style={{
                    padding: '8px 0', fontSize: '14px', fontWeight: 500,
                    color: 'var(--text-dim)', cursor: 'not-allowed',
                    opacity: 0.5
                  }}
                  title="Resume Coming Soon"
                >
                  Resume (Coming Soon)
                </span>
              );
            }
            return link.external ? (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                style={{
                  padding: '8px 0', fontSize: '14px', fontWeight: 500,
                  color: 'var(--text-muted)', textDecoration: 'none',
                }}
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                style={{
                  padding: '8px 0', fontSize: '14px', fontWeight: 500,
                  color: 'var(--text-muted)', textDecoration: 'none',
                }}
              >
                {link.label}
              </Link>
            );
          })}
          <button
            onClick={() => { toggleTheme(); setMobileOpen(false); }}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              padding: '8px 0', fontSize: '14px', textAlign: 'left', color: 'var(--text-muted)',
            }}
          >
            Theme: {themeLabels[theme]}
          </button>
          <button
            onClick={() => { setRecruiterMode(!recruiterMode); setMobileOpen(false); }}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              padding: '8px 0', fontSize: '14px', textAlign: 'left', color: recruiterMode ? '#c084fc' : 'var(--text-muted)',
              fontWeight: 700,
              fontFamily: 'var(--font-mono)'
            }}
          >
            RECRUITER MODE: {recruiterMode ? 'ENABLED' : 'DISABLED'}
          </button>
          <button
            onClick={() => { setInterviewMode(!interviewMode); setMobileOpen(false); }}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              padding: '8px 0', fontSize: '14px', textAlign: 'left', color: interviewMode ? '#60a5fa' : 'var(--text-muted)',
              fontWeight: 700,
              fontFamily: 'var(--font-mono)'
            }}
          >
            INTERVIEW MODE: {interviewMode ? 'ENABLED' : 'DISABLED'}
          </button>
        </motion.div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: block !important; }
        }
      `}</style>
    </header>
  );
}
