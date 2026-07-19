'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Shield, Award, Cpu, BookOpen, Layers } from 'lucide-react';
import Link from 'next/link';

export function Hero() {
  return (
    <section
      id="hero"
      style={{
        minHeight: '90vh',
        display: 'flex',
        alignItems: 'center',
        paddingTop: '96px',
        paddingBottom: '80px', // balanced vertical padding
        position: 'relative',
        overflow: 'hidden',
        // Subtle engineering grid + radial glow
        background: 'radial-gradient(circle at 80% 30%, rgba(37, 99, 235, 0.04) 0%, transparent 60%), linear-gradient(rgba(255, 255, 255, 0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.015) 1px, transparent 1px)',
        backgroundSize: '100% 100%, 28px 28px, 28px 28px',
      }}
    >
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="hero-grid" style={{
          display: 'grid',
          gridTemplateColumns: '1.250fr 0.750fr',
          gap: '48px',
          alignItems: 'center',
        }}>
          {/* Left Side: Professional Introduction */}
          <motion.div
            className="hero-left-column"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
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
              fontSize: '11px',
              fontWeight: 700,
              color: 'var(--accent)',
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              marginBottom: '24px',
              fontFamily: 'var(--font-mono)',
            }}>
              JAVA • SPRING BOOT • BACKEND SYSTEMS • SECURITY
            </div>

            {/* Main Heading */}
            <h1 style={{
              fontSize: 'clamp(2.2rem, 4.5vw, 3.4rem)',
              fontWeight: 800,
              lineHeight: 1.15,
              letterSpacing: '-0.02em',
              color: 'var(--text)',
              marginBottom: '24px',
              maxWidth: '620px',
            }}>
              Building secure, scalable software for modern applications.
            </h1>

            {/* Improved Short Description */}
            <p style={{
              fontSize: '16px',
              color: 'var(--text-muted)',
              lineHeight: 1.75,
              marginBottom: '28px',
              fontWeight: 450,
              maxWidth: '600px'
            }}>
              I build production-oriented software using Java and Spring Boot, with a focus on secure APIs, reliable data systems, and maintainable architecture. I enjoy solving real engineering problems with clean, practical solutions.
            </p>

            {/* Tech Stack Chips */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '36px' }}>
              {['Java 21', 'Spring Boot', 'REST APIs', 'PostgreSQL', 'Spring Security', 'Docker', 'Git'].map((skill) => (
                <motion.span
                  key={skill}
                  whileHover={{ y: -2, borderColor: 'rgba(255, 255, 255, 0.2)', background: 'rgba(255, 255, 255, 0.05)' }}
                  transition={{ duration: 0.2 }}
                  style={{
                    fontSize: '11px',
                    fontWeight: 600,
                    padding: '4px 10px',
                    borderRadius: '6px',
                    background: 'rgba(255, 255, 255, 0.02)',
                    border: '1px solid rgba(255, 255, 255, 0.06)',
                    color: 'var(--text-muted)',
                    cursor: 'default',
                    fontFamily: 'var(--font-mono)'
                  }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>

            {/* Buttons */}
            <div className="hero-buttons" style={{ display: 'flex', gap: '16px', alignItems: 'center', marginBottom: '40px', flexWrap: 'wrap' }}>
              <Link
                href="/projects"
                className="btn btn-primary"
              >
                View Projects →
              </Link>

              <a
                href="/resume/Sai_Pranav_Resume.pdf"
                download="Sai_Pranav_Resume.pdf"
                className="btn btn-outline"
              >
                Download Resume
              </a>
            </div>

            {/* Unique Section: Engineering Philosophy */}
            <div style={{
              paddingTop: '22px',
              borderTop: '1px solid var(--border)',
              maxWidth: '700px', // controlled readable width
            }}>
              <div style={{
                fontSize: '11px',
                fontWeight: 600,
                color: 'var(--text-dim)',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                marginBottom: '11px',
                fontFamily: 'var(--font-mono)',
              }}>
                ENGINEERING PHILOSOPHY
              </div>
              <p style={{
                fontSize: '15px',
                fontStyle: 'italic',
                color: 'var(--text-muted)',
                lineHeight: 1.6,
                fontWeight: 400,
                margin: 0
              }}>
                &ldquo;I believe software should be secure, maintainable, and designed for long-term reliability &mdash; not just quick fixes.&rdquo;
              </p>
            </div>
          </motion.div>

          {/* Right Side: Premium Engineering Status Card */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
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
                  <Terminal size={14} style={{ color: 'var(--text-dim)' }} />
                  <span style={{
                    fontSize: '12px',
                    fontWeight: 700,
                    color: 'var(--text)',
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                    fontFamily: 'var(--font-mono)',
                  }}>
                    Engineering Status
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
                  <motion.span 
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                    style={{
                      width: '6px',
                      height: '6px',
                      borderRadius: '50%',
                      background: 'var(--green)'
                    }} 
                  />
                  Active
                </div>
              </div>

              {/* Status items */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {/* Current Build */}
                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', borderBottom: '1px solid var(--border)', paddingBottom: '12px' }}>
                  <Layers size={16} style={{ color: 'var(--text-dim)', flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <div style={{ fontSize: '10px', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '2px' }}>Current Build</div>
                    <div style={{ fontSize: '13px', color: 'var(--text)', fontWeight: 600 }}>AI-Powered Zero Trust Data Protection Platform</div>
                  </div>
                </div>

                {/* Current Focus */}
                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', borderBottom: '1px solid var(--border)', paddingBottom: '12px' }}>
                  <Cpu size={16} style={{ color: 'var(--text-dim)', flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <div style={{ fontSize: '10px', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '2px' }}>Current Focus</div>
                    <div style={{ fontSize: '13px', color: 'var(--text)', fontWeight: 600 }}>Software Engineering</div>
                  </div>
                </div>

                {/* Learning */}
                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', borderBottom: '1px solid var(--border)', paddingBottom: '12px' }}>
                  <BookOpen size={16} style={{ color: 'var(--text-dim)', flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <div style={{ fontSize: '10px', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '2px' }}>Learning</div>
                    <div style={{ fontSize: '13px', color: 'var(--text)', fontWeight: 600 }}>Docker, AWS Fundamentals</div>
                  </div>
                </div>

                {/* DSA Progress */}
                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', borderBottom: '1px solid var(--border)', paddingBottom: '12px' }}>
                  <Award size={16} style={{ color: 'var(--text-dim)', flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <div style={{ fontSize: '10px', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '2px' }}>Problem Solving</div>
                    <div style={{ fontSize: '13px', color: 'var(--text)', fontWeight: 600 }}>400+ DSA Problems Solved</div>
                  </div>
                </div>

                {/* Availability */}
                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', paddingBottom: '4px' }}>
                  <Shield size={16} style={{ color: 'var(--text-dim)', flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <div style={{ fontSize: '10px', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '2px' }}>Availability</div>
                    <div style={{ fontSize: '13px', color: 'var(--text)', fontWeight: 600 }}>Open to Software Engineering Opportunities</div>
                  </div>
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
