'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Award, Cpu, BarChart2, ShieldCheck, ArrowRight } from 'lucide-react';

const CERTIFICATES = [
  {
    title: 'Human Computer Interaction (In English)',
    issuer: 'NPTEL',
    institution: 'IIIT Delhi & IIT Madras',
    duration: 'Jan–Apr 2026',
    achievement: 'Elite',
    score: '91%',
    certNumber: 'NPTEL26CS70S150502698',
    skills: ['Human Computer Interaction', 'UI/UX Principles', 'Usability', 'User Research', 'Interaction Design'],
    year: '2026',
    badgeColor: '#fbbf24', // Gold for Elite
    accentGlow: 'rgba(251, 191, 36, 0.15)',
    pdfPath: '/certificates/HCI_Certificate.pdf',
    icon: Award
  },
  {
    title: 'Introduction to Industry 4.0 and Industrial Internet of Things',
    issuer: 'NPTEL',
    institution: 'IIT Kharagpur',
    duration: 'Jul–Oct 2025',
    achievement: 'Elite',
    score: '68%',
    certNumber: 'NPTEL25CS146S854300422',
    skills: ['Industry 4.0', 'Industrial IoT', 'Smart Manufacturing', 'Industrial Automation', 'IoT Architecture'],
    year: '2025',
    badgeColor: '#fbbf24', // Gold accent for Elite
    accentGlow: 'rgba(251, 191, 36, 0.12)',
    pdfPath: '/certificates/IoT_Certificate.pdf',
    icon: Cpu
  },
  {
    title: 'Foundations of R Software',
    issuer: 'NPTEL',
    institution: 'IIT Kanpur',
    duration: 'Jul–Oct 2024',
    achievement: 'Certified',
    score: '54%',
    certNumber: 'NPTEL24MA95S1052400750',
    skills: ['R Programming', 'Statistical Computing', 'Data Analysis', 'Data Visualization'],
    year: '2024',
    badgeColor: '#60a5fa', // Blue accent for Certified
    accentGlow: 'rgba(96, 165, 250, 0.12)',
    pdfPath: '/certificates/R_Software_Certificate.pdf',
    icon: BarChart2
  }
];

export default function CertificationsPage() {
  return (
    <section className="section" style={{ paddingTop: '120px', paddingBottom: '80px', minHeight: '100vh', background: 'var(--bg)' }}>
      <div className="container" style={{ maxWidth: '1100px', margin: '0 auto' }}>
        
        {/* Back Link */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link 
            href="/" 
            style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '8px', 
              color: 'var(--text-dim)', 
              textDecoration: 'none', 
              fontSize: '13px', 
              fontFamily: 'var(--font-mono)',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              marginBottom: '32px', 
              transition: 'color 0.25s' 
            }}
            className="hover-white"
          >
            ← Back to Portfolio
          </Link>
        </motion.div>

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: '48px', maxWidth: '720px' }}
        >
          <div className="badge" style={{ marginBottom: '16px' }}>Credentials</div>
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 2.8rem)', fontWeight: 900, marginBottom: '16px', letterSpacing: '-0.04em', color: 'var(--text)' }}>
            Professional Certifications
          </h1>
          <p style={{ fontSize: '16px', color: 'var(--text-muted)', lineHeight: 1.6 }}>
            Industry-recognized certifications demonstrating continuous learning in backend engineering, software development, data analysis, IoT, and user-centered design.
          </p>
        </motion.div>

        {/* Timeline Stepper (Horizontal on Desktop, Hidden on Mobile/Tablet) */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            maxWidth: '720px', 
            margin: '0 auto 48px', 
            position: 'relative',
            padding: '0 24px'
          }}
          className="hidden-mobile"
        >
          {/* Horizontal Connector Line */}
          <div style={{ 
            position: 'absolute', 
            top: '20px', 
            left: '48px', 
            right: '48px', 
            height: '1px', 
            background: 'var(--border)', 
            zIndex: 1 
          }} />

          {[
            { year: '2024', label: 'Foundations of R' },
            { year: '2025', label: 'Industry 4.0 & IoT' },
            { year: '2026', label: 'HCI Design Principles' }
          ].map((step, idx) => (
            <div key={idx} style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
                fontSize: '13px',
                color: 'var(--text-muted)',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
                transition: 'all 0.3s ease'
              }}>
                {step.year}
              </div>
              <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{step.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Certificates Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '24px',
          alignItems: 'stretch'
        }}>
          {CERTIFICATES.map((cert, i) => {
            const IconComponent = cert.icon;
            return (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{
                  y: -4,
                  boxShadow: `0 20px 40px rgba(0, 0, 0, 0.45), 0 0 16px ${cert.accentGlow}`,
                  borderColor: cert.badgeColor + '33'
                }}
                className="card"
                style={{
                  padding: '28px',
                  display: 'flex',
                  flexDirection: 'column',
                  background: 'rgba(24, 24, 27, 0.45)',
                  backdropFilter: 'blur(8px)',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  borderRadius: '16px',
                  position: 'relative',
                  transition: 'border-color 0.25s, box-shadow 0.25s, transform 0.25s'
                }}
              >
                {/* Upper row: Icon & Year badge */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                  <div style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '12px',
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: cert.badgeColor
                  }}>
                    <IconComponent size={20} />
                  </div>
                  <span style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    color: 'var(--text-dim)',
                    fontFamily: 'var(--font-mono)',
                    background: 'rgba(255, 255, 255, 0.03)',
                    padding: '4px 10px',
                    borderRadius: '20px',
                    border: '1px solid var(--border)'
                  }}>
                    {cert.year}
                  </span>
                </div>

                {/* Course Title & Organization */}
                <div style={{ marginBottom: '16px' }}>
                  <h3 style={{ fontSize: '17px', fontWeight: 800, color: 'var(--text)', lineHeight: 1.4, margin: '0 0 6px 0', minHeight: '48px' }}>
                    {cert.title}
                  </h3>
                  <div style={{ fontSize: '13px', color: 'var(--text-muted)', fontWeight: 500 }}>
                    {cert.issuer} • <span style={{ color: 'var(--text-dim)' }}>{cert.institution}</span>
                  </div>
                </div>

                {/* Score & Achievement Badges */}
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '18px', flexWrap: 'wrap' }}>
                  <span style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    padding: '4px 10px',
                    borderRadius: '6px',
                    background: cert.achievement === 'Elite' ? 'rgba(251, 191, 36, 0.08)' : 'rgba(96, 165, 250, 0.08)',
                    color: cert.badgeColor,
                    border: `1px solid ${cert.badgeColor}25`,
                    fontFamily: 'var(--font-mono)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em'
                  }}>
                    🏆 {cert.achievement}
                  </span>
                  <span style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    padding: '4px 10px',
                    borderRadius: '6px',
                    background: 'rgba(255, 255, 255, 0.03)',
                    color: 'var(--text)',
                    border: '1px solid var(--border)',
                    fontFamily: 'var(--font-mono)'
                  }}>
                    Score: {cert.score}
                  </span>
                </div>

                {/* Duration */}
                <div style={{ fontSize: '12px', color: 'var(--text-dim)', marginBottom: '16px', fontFamily: 'var(--font-mono)' }}>
                  TERM: {cert.duration}
                </div>

                {/* Skills covered */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '20px' }}>
                  {cert.skills.map(skill => (
                    <span
                      key={skill}
                      style={{
                        fontSize: '11px',
                        padding: '3px 8px',
                        borderRadius: '4px',
                        background: 'rgba(255, 255, 255, 0.02)',
                        border: '1px solid rgba(255, 255, 255, 0.04)',
                        color: 'var(--text-muted)'
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Verification Code Box */}
                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '10px',
                  color: 'var(--text-dim)',
                  background: 'rgba(0, 0, 0, 0.15)',
                  padding: '8px 12px',
                  borderRadius: '8px',
                  border: '1px solid rgba(255, 255, 255, 0.04)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '20px'
                }}>
                  <span>CERT ID</span>
                  <span style={{ color: 'var(--text)', fontWeight: 600 }}>{cert.certNumber}</span>
                </div>

                {/* Action Buttons */}
                <div style={{ marginTop: 'auto', display: 'flex', gap: '10px' }}>
                  <a
                    href={cert.pdfPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                    style={{ flex: 1.2, fontSize: '12px', padding: '0 10px', height: '38px' }}
                  >
                    View Cert
                  </a>
                  <a
                    href="https://archive.nptel.ac.in/noc/Ecertificate/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline"
                    style={{ flex: 1, fontSize: '12px', padding: '0 10px', height: '38px' }}
                  >
                    Verify ↗
                  </a>
                </div>

              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
