'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Download, ExternalLink, Info, FileText } from 'lucide-react';
import Image from 'next/image';

export function Resume() {
  const [imageLoaded, setImageLoaded] = React.useState(false);

  const highlights = [
    { icon: '📄', text: '1 Page' },
    { icon: '🎯', text: 'ATS Friendly' },
    { icon: '☕', text: 'Java Backend' },
    { icon: '🏗', text: '4 Major Projects' },
    { icon: '🧩', text: '400+ DSA Problems' },
    { icon: '📅', text: 'Updated July 2026' },
    { icon: '💼', text: 'Recruiter Ready' }
  ];

  return (
    <section id="resume" className="section" style={{ 
      background: 'var(--bg-secondary)', 
      borderTop: '1px solid rgba(255, 255, 255, 0.05)', 
      padding: '40px 0' 
    }}>
      <div className="container" style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
        
        {/* Centered Transition Divider with Document Icon */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', margin: '0 auto 36px', position: 'relative' }}>
          <div style={{ position: 'absolute', left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.05) 50%, transparent 100%)' }} />
          <div style={{
            position: 'relative',
            zIndex: 1,
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            background: '#09090b',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--text-dim)'
          }}>
            <FileText size={14} />
          </div>
        </div>

        {/* Section Header (Fade + Blur Removal) */}
        <motion.div
          initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          style={{ marginBottom: '24px' }}
        >
          <div className="badge" style={{ marginBottom: '10px', display: 'inline-flex' }}>Credentials</div>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', fontWeight: 800, marginBottom: '10px', letterSpacing: '-0.03em' }}>
            📄 Professional Resume
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '15px', lineHeight: 1.6, maxWidth: '700px', margin: '0 auto' }}>
            A one-page recruiter-focused resume highlighting backend engineering expertise, production-ready projects, certifications, technical skills, and problem-solving experience.
          </p>
        </motion.div>

        {/* Resume Highlights Grid (Staggered Animation) */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '8px',
            justifyContent: 'center',
            marginBottom: '20px'
          }}
        >
          {highlights.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.04 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 12px',
                borderRadius: '8px',
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                fontSize: '12px',
                fontWeight: 500,
                color: 'var(--text-muted)'
              }}
            >
              <span style={{ fontSize: '14px' }}>{item.icon}</span>
              <span>{item.text}</span>
            </motion.div>
          ))}
        </div>

        {/* Two-Column Metadata Information Panel */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '12px',
            maxWidth: '500px',
            margin: '0 auto 16px',
            padding: '16px',
            borderRadius: '12px',
            background: 'rgba(255, 255, 255, 0.01)',
            border: '1px solid rgba(255, 255, 255, 0.04)',
            textAlign: 'left',
            fontSize: '12px',
            fontFamily: 'var(--font-mono)'
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div>
              <span style={{ color: 'var(--text-dim)', display: 'block', fontSize: '10px', marginBottom: '2px' }}>VERSION</span>
              <span style={{ color: 'var(--text)', fontWeight: 600 }}>v2.0</span>
            </div>
            <div style={{ height: '1px', background: 'rgba(255,255,255,0.03)' }} />
            <div>
              <span style={{ color: 'var(--text-dim)', display: 'block', fontSize: '10px', marginBottom: '2px' }}>UPDATED</span>
              <span style={{ color: 'var(--text)', fontWeight: 600 }}>July 2026</span>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div>
              <span style={{ color: 'var(--text-dim)', display: 'block', fontSize: '10px', marginBottom: '2px' }}>FORMAT</span>
              <span style={{ color: 'var(--text)', fontWeight: 600 }}>PDF (ATS Friendly)</span>
            </div>
            <div style={{ height: '1px', background: 'rgba(255,255,255,0.03)' }} />
            <div>
              <span style={{ color: 'var(--text-dim)', display: 'block', fontSize: '10px', marginBottom: '2px' }}>ROLE</span>
              <span style={{ color: 'var(--text)', fontWeight: 600 }}>Software Engineer</span>
            </div>
          </div>
        </motion.div>

        {/* Premium Document Mockup Preview */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{ margin: '0 auto', maxWidth: '500px' }}
        >
          <a
            href="/resume/Sai_Pranav_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: 'block', textDecoration: 'none' }}
          >
            <div
              style={{
                position: 'relative',
                width: '100%',
                aspectRatio: '1 / 1.414',
                borderRadius: '16px',
                overflow: 'hidden',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                background: '#1c1c1f',
                boxShadow: '0 12px 32px rgba(0, 0, 0, 0.35)',
                cursor: 'zoom-in'
              }}
              className="resume-preview-container"
            >
              {/* Document Image */}
              <Image
                src="/resume/resume-thumbnail.webp"
                alt="Sai Pranav Resume Preview"
                width={500}
                height={707}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block'
                }}
                onLoad={() => setImageLoaded(true)}
                priority
              />

              {/* Faint top paper reflection gradient */}
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.04) 0%, transparent 40%)',
                pointerEvents: 'none',
                zIndex: 2
              }} />

              {/* Loading Skeleton */}
              {!imageLoaded && (
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'rgba(24, 24, 27, 0.95)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexDirection: 'column',
                  gap: '12px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '12px',
                  color: 'var(--text-dim)',
                  border: '1px dashed rgba(255, 255, 255, 0.1)',
                  borderRadius: '16px',
                  zIndex: 3
                }}>
                  <span className="pulse-dot" style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: '#3b82f6',
                    boxShadow: '0 0 8px #3b82f6'
                  }} />
                  <span>Loading Resume...</span>
                </div>
              )}

              {/* Hover Overlay with centered Glass Button */}
              <div 
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'rgba(9, 9, 11, 0.35)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  opacity: 0,
                  transition: 'opacity 250ms ease-out',
                  zIndex: 4
                }} 
                className="resume-preview-overlay"
              >
                <div style={{
                  padding: '10px 20px',
                  borderRadius: '8px',
                  background: 'rgba(255, 255, 255, 0.03)',
                  backdropFilter: 'blur(8px)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  boxShadow: '0 0 15px rgba(59, 130, 246, 0.15)',
                  color: '#fff',
                  fontSize: '12px',
                  fontWeight: 700,
                  fontFamily: 'var(--font-mono)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  transition: 'all 200ms ease'
                }} className="glass-resume-btn">
                  ↗ View Resume
                </div>
              </div>
            </div>
          </a>
        </motion.div>

        {/* Recruiter Note Card */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{
            maxWidth: '500px',
            margin: '20px auto 0',
            padding: '14px 16px',
            borderRadius: '12px',
            background: 'rgba(37, 99, 235, 0.02)',
            border: '1px solid rgba(37, 99, 235, 0.12)',
            textAlign: 'left',
            fontSize: '13px',
            lineHeight: 1.5,
            color: 'var(--text-muted)',
            display: 'flex',
            gap: '12px',
            alignItems: 'flex-start'
          }}
        >
          <Info size={16} style={{ color: '#3b82f6', flexShrink: 0, marginTop: '2px' }} />
          <div>
            <strong style={{ color: 'var(--text)', display: 'block', marginBottom: '3px', fontSize: '11px', fontFamily: 'var(--font-mono)', letterSpacing: '0.04em' }}>RECRUITER NOTE</strong>
            This resume is optimized for Applicant Tracking Systems and highlights my backend engineering skills, production-ready projects, and software development experience.
          </div>
        </motion.div>

        {/* Buttons Group (Matches Hero Style) */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.25 }}
          style={{
            display: 'flex',
            gap: '16px',
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: '24px',
            flexWrap: 'wrap'
          }}
        >
          <a
            href="/resume/Sai_Pranav_Resume.pdf"
            download="Sai_Pranav_Resume.pdf"
            className="btn btn-primary"
            aria-label="Download resume PDF file"
          >
            <Download size={14} /> Download Resume
          </a>
          <a
            href="/resume/Sai_Pranav_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
            aria-label="Open resume in a new tab"
          >
            <ExternalLink size={14} /> Open Resume
          </a>
        </motion.div>

      </div>

      <style>{`
        .resume-preview-container {
          transition: transform 250ms ease-out, border-color 250ms ease-out, box-shadow 250ms ease-out;
        }
        .resume-preview-container:hover {
          transform: translateY(-6px) scale(1.01) !important;
          box-shadow: 0 24px 48px rgba(0, 0, 0, 0.5), 0 0 20px rgba(59, 130, 246, 0.25) !important;
          border-color: rgba(59, 130, 246, 0.45) !important;
        }
        .resume-preview-container:hover .resume-preview-overlay {
          opacity: 1 !important;
        }
        .glass-resume-btn:hover {
          background: rgba(255, 255, 255, 0.08) !important;
          border-color: rgba(59, 130, 246, 0.4) !important;
          box-shadow: 0 0 20px rgba(59, 130, 246, 0.35) !important;
        }
      `}</style>
    </section>
  );
}
