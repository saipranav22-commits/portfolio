'use client';
import { motion } from 'framer-motion';
import { profile } from '@/data/profile';
import { Terminal, Shield, Award, Cpu, BookOpen, Layers } from 'lucide-react';
import Link from 'next/link';

export function Hero() {
  return (
    <section
      id="hero"
      style={{
        minHeight: '88vh',
        display: 'flex',
        alignItems: 'center',
        background: 'var(--bg)',
        paddingTop: '80px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Subtle background radial gradient for depth */}
      <div style={{
        position: 'absolute',
        top: '20%',
        right: '10%',
        width: '500px',
        height: '500px',
        background: 'radial-gradient(circle, rgba(37, 99, 235, 0.04) 0%, transparent 70%)',
        pointerEvents: 'none',
        zIndex: 0,
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="hero-grid" style={{
          display: 'grid',
          gridTemplateColumns: '1.2fr 0.8fr',
          gap: '64px',
          alignItems: 'center',
        }}>
          {/* Left Side: Professional Introduction */}
          <motion.div
            className="hero-left-column"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{ display: 'flex', flexDirection: 'column' }}
          >
            {/* Developer Name */}
            <h2 className="hero-developer-name" style={{
              fontSize: 'clamp(2.5rem, 6vw, 4.2rem)',
              fontWeight: 900,
              color: 'var(--text)',
              marginBottom: '16px',
              letterSpacing: '-0.03em',
              lineHeight: 1.05,
              whiteSpace: 'nowrap',
              display: 'block',
              textAlign: 'left'
            }}>
              Sai Pranav
            </h2>

            {/* Top Label */}
            <div style={{
              fontSize: '12px',
              fontWeight: 700,
              color: 'var(--accent)',
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              marginBottom: '24px',
              fontFamily: 'var(--font-mono)',
            }}>
              JAVA • SPRING BOOT • SECURITY
            </div>

            {/* Main Heading */}
            <h1 style={{
              fontSize: 'clamp(2.2rem, 4.5vw, 3.4rem)',
              fontWeight: 800,
              lineHeight: 1.15,
              letterSpacing: '-0.02em',
              color: 'var(--text)',
              marginBottom: '24px',
            }}>
              Building secure, scalable backend systems with Java and Spring Boot.
            </h1>

            {/* Short Introduction */}
            <p style={{
              fontSize: '16px',
              color: 'var(--text-muted)',
              lineHeight: 1.65,
              marginBottom: '40px',
              fontWeight: 450,
            }}>
              I enjoy solving real engineering problems by designing secure backend systems, scalable APIs, and production-ready applications while continuously improving my understanding of software architecture.
            </p>

            {/* Buttons */}
            <div className="hero-buttons" style={{ display: 'flex', gap: '16px', alignItems: 'center', marginBottom: '40px', flexWrap: 'wrap' }}>
              <Link
                href="/#featured-project"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  padding: '12px 24px',
                  borderRadius: 'var(--radius)',
                  background: 'var(--text)',
                  color: 'var(--bg)',
                  textDecoration: 'none',
                  fontWeight: 600,
                  fontSize: '13px',
                  transition: 'opacity 0.2s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.9')}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
              >
                View Featured Project
              </Link>

              <button
                disabled
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  padding: '12px 24px',
                  borderRadius: 'var(--radius)',
                  border: '1px solid var(--border)',
                  color: 'var(--text-muted)',
                  background: 'transparent',
                  cursor: 'not-allowed',
                  fontWeight: 600,
                  fontSize: '13px',
                }}
              >
                Resume Coming Soon
              </button>
            </div>

            {/* Unique Section: Engineering Philosophy */}
            <div style={{
              paddingTop: '24px',
              borderTop: '1px solid var(--border)',
            }}>
              <div style={{
                fontSize: '11px',
                fontWeight: 600,
                color: 'var(--text-dim)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: '8px',
                fontFamily: 'var(--font-mono)',
              }}>
                Engineering Philosophy
              </div>
              <p style={{
                fontSize: '14px',
                fontStyle: 'italic',
                color: 'var(--text-muted)',
                lineHeight: 1.5,
                fontWeight: 400,
              }}>
                &ldquo;I believe software should be secure, maintainable, and designed for long-term scalability rather than quick fixes.&rdquo;
              </p>
            </div>
          </motion.div>

          {/* Right Side: Premium Developer Status Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <div className="card" style={{
              padding: '24px',
              border: '1px solid var(--border-strong)',
              background: 'linear-gradient(180deg, var(--bg-card) 0%, rgba(24, 24, 27, 0.5) 100%)',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.24)',
            }}>
              {/* Header */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderBottom: '1px solid var(--border)',
                paddingBottom: '16px',
                marginBottom: '20px',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Terminal size={14} style={{ color: 'var(--accent)' }} />
                  <span style={{
                    fontSize: '12px',
                    fontWeight: 700,
                    color: 'var(--text)',
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                    fontFamily: 'var(--font-mono)',
                  }}>
                    Developer Status
                  </span>
                </div>
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '11px',
                  color: 'var(--green)',
                  fontWeight: 600,
                }}>
                  <span style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    background: 'var(--green)',
                  }} />
                  Active
                </div>
              </div>

              {/* Status items */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {/* Current Build */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <span style={{ fontSize: '11px', color: 'var(--text-dim)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Current Build
                  </span>
                  <span style={{ fontSize: '13px', color: 'var(--text)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Layers size={13} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                    AI-Powered Zero Trust Data Protection Platform
                  </span>
                </div>

                {/* Current Focus */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <span style={{ fontSize: '11px', color: 'var(--text-dim)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Current Focus
                  </span>
                  <span style={{ fontSize: '13px', color: 'var(--text)', fontWeight: 550, display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Cpu size={13} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                    Backend Engineering
                  </span>
                </div>

                {/* Learning */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <span style={{ fontSize: '11px', color: 'var(--text-dim)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Learning
                  </span>
                  <span style={{ fontSize: '13px', color: 'var(--text)', fontWeight: 550, display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <BookOpen size={13} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                    Docker, AWS Fundamentals, Redis, Kafka
                  </span>
                </div>

                {/* DSA metrics */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <span style={{ fontSize: '11px', color: 'var(--text-dim)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    DSA Progress
                  </span>
                  <span style={{ fontSize: '13px', color: 'var(--text)', fontWeight: 550, display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Award size={13} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                    400+ Problems Solved
                  </span>
                </div>

                {/* Availability */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <span style={{ fontSize: '11px', color: 'var(--text-dim)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Availability
                  </span>
                  <span style={{ fontSize: '13px', color: 'var(--text)', fontWeight: 550, display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Shield size={13} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                    Open to Software Engineering Opportunities
                  </span>
                </div>

                {/* Latest updates */}
                <div style={{
                  marginTop: '4px',
                  paddingTop: '12px',
                  borderTop: '1px solid var(--border)',
                  fontSize: '11px',
                  color: 'var(--text-dim)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontFamily: 'var(--font-mono)',
                }}>
                  <span>SYS.VER: v2.0.0</span>
                  <span>STATUS: ONLINE</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
          .hero-left-column {
            text-align: center !important;
            align-items: center !important;
          }
          .hero-developer-name {
            text-align: center !important;
          }
          .hero-buttons {
            justify-content: center !important;
          }
        }
      `}</style>
    </section>
  );
}
