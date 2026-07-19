'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { profile } from '@/data/profile';
import { Award, Code2, Layers, BookOpen, MapPin, User, Quote, Shield } from 'lucide-react';

export default function AboutPage() {
  return (
    <section className="section" style={{ 
      paddingTop: '120px', 
      paddingBottom: '80px',
      minHeight: '100vh',
      background: 'linear-gradient(180deg, #09090b 0%, rgba(9, 9, 11, 0.98) 100%)'
    }}>
      <div className="container" style={{ maxWidth: '1000px' }}>
        
        {/* Page Title */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          style={{ marginBottom: '40px' }}
        >
          <div style={{
            fontSize: '11px',
            fontWeight: 700,
            color: 'var(--accent)',
            textTransform: 'uppercase',
            letterSpacing: '0.15em',
            marginBottom: '8px',
            fontFamily: 'var(--font-mono)'
          }}>
            Identity Matrix
          </div>
          <h1 style={{ fontSize: '36px', fontWeight: 900, color: 'var(--text)', margin: 0, letterSpacing: '-0.03em' }}>
            About Me
          </h1>
        </motion.div>

        {/* Two Column Grid */}
        <div className="about-grid" style={{
          display: 'grid',
          gridTemplateColumns: '320px 1fr',
          gap: '40px',
          alignItems: 'start'
        }}>
          
          {/* Left Column: Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}
          >
            <div className="card" style={{
              padding: '28px',
              background: 'rgba(24, 24, 27, 0.45)',
              border: '1px solid rgba(255, 255, 255, 0.05)',
              borderRadius: '16px',
              textAlign: 'center',
              boxShadow: '0 12px 36px rgba(0, 0, 0, 0.25)'
            }}>
              {/* Graphic Icon representing Profile */}
              <div style={{
                width: '72px',
                height: '72px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.15) 0%, rgba(139, 92, 246, 0.15) 100%)',
                border: '1px solid rgba(37, 99, 235, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 16px',
                color: 'var(--accent)',
                boxShadow: '0 0 16px rgba(37, 99, 235, 0.1)'
              }}>
                <User size={32} />
              </div>

              {/* Identity details */}
              <h2 style={{ fontSize: '22px', fontWeight: 900, color: 'var(--text)', marginBottom: '4px' }}>
                Sai Pranav
              </h2>
              <div style={{ 
                fontSize: '12px', 
                fontWeight: 700, 
                color: 'var(--text-dim)', 
                fontFamily: 'var(--font-mono)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                marginBottom: '16px'
              }}>
                Software Engineer
              </div>

              {/* Tag badges */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', justifyContent: 'center', marginBottom: '24px' }}>
                {['Java', 'Spring Boot', 'Security'].map(tag => (
                  <span key={tag} style={{
                    fontSize: '10px',
                    fontWeight: 700,
                    padding: '3px 8px',
                    borderRadius: '4px',
                    background: 'rgba(255, 255, 255, 0.02)',
                    border: '1px solid rgba(255, 255, 255, 0.06)',
                    color: 'var(--text-muted)',
                    fontFamily: 'var(--font-mono)'
                  }}>
                    {tag}
                  </span>
                ))}
              </div>

              {/* Stats Block */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', textAlign: 'left' }}>
                <div style={{
                  padding: '12px',
                  borderRadius: '8px',
                  background: 'rgba(255,255,255,0.01)',
                  border: '1px solid rgba(255,255,255,0.03)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px'
                }}>
                  <Code2 size={16} style={{ color: '#f59e0b' }} />
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: 800, color: 'var(--text)' }}>400+</div>
                    <div style={{ fontSize: '10.5px', color: 'var(--text-dim)' }}>Problems Solved</div>
                  </div>
                </div>

                <div style={{
                  padding: '12px',
                  borderRadius: '8px',
                  background: 'rgba(255,255,255,0.01)',
                  border: '1px solid rgba(255,255,255,0.03)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px'
                }}>
                  <Layers size={16} style={{ color: '#3b82f6' }} />
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: 800, color: 'var(--text)' }}>4</div>
                    <div style={{ fontSize: '10.5px', color: 'var(--text-dim)' }}>Projects</div>
                  </div>
                </div>

                <div style={{
                  padding: '12px',
                  borderRadius: '8px',
                  background: 'rgba(255,255,255,0.01)',
                  border: '1px solid rgba(255,255,255,0.03)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px'
                }}>
                  <Award size={16} style={{ color: '#10b981' }} />
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: 800, color: 'var(--text)' }}>3</div>
                    <div style={{ fontSize: '10.5px', color: 'var(--text-dim)' }}>NPTEL Certifications</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Location tag */}
            <div className="card" style={{
              padding: '16px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              fontSize: '12.5px',
              color: 'var(--text-dim)',
              fontFamily: 'var(--font-mono)'
            }}>
              <MapPin size={14} style={{ color: 'var(--accent)' }} />
              <span>{profile.location}</span>
            </div>
          </motion.div>

          {/* Right Column: Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}
          >
            {/* About */}
            <div className="card" style={{ padding: '28px' }}>
              <h2 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text)', marginBottom: '14px', borderBottom: '1px solid rgba(255,255,255,0.04)', paddingBottom: '8px' }}>
                About
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '14.5px', lineHeight: 1.7, color: 'var(--text-muted)' }}>
                <p>
                  I am a Software Engineer passionate about designing scalable backend systems and production-ready applications. Currently, I am an Information Technology student at <strong>Dr. N.G.P Institute of Technology</strong>, Coimbatore, graduating in 2027, where I have built a solid foundation in secure backend engineering, data modeling, and robust API development.
                </p>
                <p>
                  My developer mindset centers around problem-solving. I leverage structural algorithm design and rigorous testing to build applications that operate predictably under load.
                </p>
              </div>
            </div>

            {/* Engineering Philosophy */}
            <div className="card" style={{ padding: '28px' }}>
              <h2 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text)', marginBottom: '14px', borderBottom: '1px solid rgba(255,255,255,0.04)', paddingBottom: '8px' }}>
                Engineering Philosophy
              </h2>
              <p style={{ fontSize: '14.5px', lineHeight: 1.7, color: 'var(--text-muted)', margin: 0 }}>
                I believe software engineering is about trade-off management. Correctness, security, and maintanability come first. Writing complex code is easy, but keeping systems simple and predictable requires careful design, comprehensive test suites, and strict protocol enforcement.
              </p>
            </div>

            {/* Current Focus & Career Goal Grid */}
            <div className="about-details-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              {/* Current Focus */}
              <div className="card" style={{ padding: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                  <Shield size={16} style={{ color: 'var(--accent)' }} />
                  <h3 style={{ fontSize: '14.5px', fontWeight: 800, color: 'var(--text)', margin: 0 }}>
                    Current Focus
                  </h3>
                </div>
                <p style={{ fontSize: '13.5px', lineHeight: 1.6, color: 'var(--text-muted)', margin: 0 }}>
                  Building an AI-Powered Zero Trust data security gate, mastering Docker containerization, and learning cloud deployment fundamentals.
                </p>
              </div>

              {/* Career Goal */}
              <div className="card" style={{ padding: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                  <BookOpen size={16} style={{ color: '#10b981' }} />
                  <h3 style={{ fontSize: '14.5px', fontWeight: 800, color: 'var(--text)', margin: 0 }}>
                    Career Goal
                  </h3>
                </div>
                <p style={{ fontSize: '13.5px', lineHeight: 1.6, color: 'var(--text-muted)', margin: 0 }}>
                  To join a high-performing backend or platform engineering team where I can solve real architectural bottlenecks and secure enterprise data pipelines.
                </p>
              </div>
            </div>

            {/* Outside Coding */}
            <div className="card" style={{ padding: '28px' }}>
              <h2 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text)', marginBottom: '14px', borderBottom: '1px solid rgba(255,255,255,0.04)', paddingBottom: '8px' }}>
                Outside Coding
              </h2>
              <p style={{ fontSize: '14.5px', lineHeight: 1.7, color: 'var(--text-muted)', margin: 0 }}>
                Beyond software systems, I am a <strong>National Level Volleyball Player (Grade 8)</strong>. Competetive sports have deeply shaped my discipline, resilience, and appreciation for structural teamwork under high pressure.
              </p>
            </div>

            {/* Quote Block */}
            <div style={{
              position: 'relative',
              padding: '24px 32px',
              background: 'rgba(255, 255, 255, 0.01)',
              borderLeft: '3px solid var(--accent)',
              borderRadius: '0 12px 12px 0',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px'
            }}>
              <Quote size={24} style={{ color: 'var(--accent)', opacity: 0.3, position: 'absolute', top: '12px', left: '12px' }} />
              <p style={{
                fontSize: '15px',
                fontStyle: 'italic',
                lineHeight: 1.6,
                color: 'var(--text)',
                margin: 0,
                position: 'relative',
                zIndex: 1,
                paddingLeft: '12px'
              }}>
                &ldquo;I believe software should be secure, maintainable, and designed for long-term scalability rather than quick fixes.&rdquo;
              </p>
              <span style={{
                fontSize: '11px',
                fontFamily: 'var(--font-mono)',
                color: 'var(--text-dim)',
                alignSelf: 'flex-end',
                marginTop: '4px'
              }}>
                — Sai Pranav, Software Engineer
              </span>
            </div>

          </motion.div>
        </div>

      </div>

      <style>{`
        @media (max-width: 880px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
          .about-details-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
