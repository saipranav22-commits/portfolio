'use client';
import { GitBranch, Terminal, Shield, Award } from 'lucide-react';

const ACTIVITIES = [
  {
    date: 'July 2, 2026',
    icon: GitBranch,
    color: '#2563eb',
    text: 'Refactored platform layout to present verified academic credentials and flagship project.',
    project: 'portfolio-v2',
  },
  {
    date: 'June 25, 2026',
    icon: Shield,
    color: '#10b981',
    text: 'Commenced design of dynamic attribute-based filters in Spring Security for flagship Zero Trust data gate.',
    project: 'zero-trust-platform',
  },
  {
    date: 'May 15, 2026',
    icon: Terminal,
    color: '#f59e0b',
    text: 'Completed web development internship, assisting in API routing development and relational DB mapping.',
    project: 'web-internship',
  },
  {
    date: 'May 1, 2026',
    icon: Award,
    color: '#7c3aed',
    text: 'Reached milestone of 400+ algorithmic challenges solved on LeetCode using Java.',
    project: 'leetcode',
  },
];

export function LatestActivity() {
  return (
    <section id="activity" className="section">
      <div className="container">
        <div style={{ maxWidth: '720px' }}>
          <h2 style={{
            fontSize: '13px',
            fontWeight: 600,
            color: 'var(--accent)',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            marginBottom: '24px',
          }}>
            Latest Activity
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', position: 'relative' }}>
            <div style={{
              position: 'absolute',
              left: '17px',
              top: '8px',
              bottom: '8px',
              width: '1px',
              background: 'var(--border)',
            }} />

            {ACTIVITIES.map((act, i) => {
              const Icon = act.icon;
              return (
                <div key={i} style={{ display: 'flex', gap: '16px', position: 'relative', zIndex: 1 }}>
                  <div style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '50%',
                    background: 'var(--bg)',
                    border: '1px solid var(--border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}>
                    <Icon size={14} style={{ color: act.color }} />
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', paddingTop: '4px' }}>
                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                      <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>
                        {act.date}
                      </span>
                      <span style={{
                        fontSize: '11px',
                        padding: '1px 6px',
                        borderRadius: '4px',
                        background: 'var(--bg-secondary)',
                        border: '1px solid var(--border)',
                        color: 'var(--text-muted)',
                        fontFamily: 'var(--font-mono)',
                      }}>
                        {act.project}
                      </span>
                    </div>
                    <p style={{ fontSize: '14px', lineHeight: 1.6, color: 'var(--text-muted)' }}>
                      {act.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
