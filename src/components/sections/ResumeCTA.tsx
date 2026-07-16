'use client';
import { motion } from 'framer-motion';
import { profile } from '@/data/profile';
import { FileText, Download } from 'lucide-react';

export function ResumeCTA() {
  return (
    <section id="resume-cta" className="section" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)' }}>
      <div className="container">
        <div style={{ maxWidth: '720px' }}>
          <div className="card" style={{ padding: '36px', textAlign: 'center' }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              background: 'var(--accent-glow)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 20px',
            }}>
              <FileText size={22} style={{ color: 'var(--accent)' }} />
            </div>

            <h3 style={{ fontSize: '20px', fontWeight: 800, marginBottom: '10px', color: 'var(--text)' }}>
              Looking for my professional background?
            </h3>
            <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.6, maxWidth: '480px', margin: '0 auto 24px' }}>
              My resume contains detailed information regarding my educational milestones, completed projects, and technical skills.
            </p>

            <button
              disabled
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '12px 24px',
                borderRadius: 'var(--radius)',
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid var(--border)',
                color: 'var(--text-muted)',
                cursor: 'not-allowed',
                fontWeight: 600,
                fontSize: '14px',
              }}
            >
              <Download size={15} /> Resume Coming Soon
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
