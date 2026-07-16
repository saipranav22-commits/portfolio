'use client';
import { motion } from 'framer-motion';
import { Box, Layout, Cloud, Zap, Activity, Cpu, Server, Target } from 'lucide-react';
import { roadmapItems } from '@/data/roadmap';

const ICONS: Record<string, React.ElementType> = { Box, Layout, Cloud, Zap, Activity, Cpu, Server, Target };

const STATUS_STYLE: Record<string, { color: string; label: string }> = {
  completed: { color: '#10b981', label: 'Done' },
  'in-progress': { color: '#7c3aed', label: 'Learning' },
  planned: { color: '#7b7b94', label: 'Planned' },
};

export function LearningRoadmap() {
  return (
    <section id="roadmap" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: '56px' }}
        >
          <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '12px' }}>Learning Roadmap</div>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800 }}>
            What I&apos;m <span className="text-gradient">building towards</span>
          </h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
          {roadmapItems.map((item, i) => {
            const Icon = ICONS[item.icon] || Target;
            const status = STATUS_STYLE[item.status];
            return (
              <motion.div
                key={item.title}
                className="card"
                style={{ padding: '20px' }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                whileHover={{ y: -3 }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '14px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{
                      width: '36px', height: '36px', borderRadius: '8px',
                      background: `${status.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Icon size={18} style={{ color: status.color }} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '14px' }}>{item.title}</div>
                      <div style={{ fontSize: '12px', color: 'var(--text-dim)', marginTop: '2px' }}>{item.description}</div>
                    </div>
                  </div>
                  <span style={{
                    fontSize: '10px', fontWeight: 700, padding: '3px 8px', borderRadius: '99px',
                    background: `${status.color}18`, color: status.color,
                    textTransform: 'uppercase', letterSpacing: '0.06em', flexShrink: 0,
                  }}>{status.label}</span>
                </div>

                <div style={{ marginBottom: '8px', display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--text-muted)' }}>
                  <span>Progress</span>
                  <span style={{ fontFamily: 'var(--font-mono)' }}>{item.progress}%</span>
                </div>
                <div className="skill-bar">
                  <motion.div
                    className="skill-bar-fill"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.progress}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: i * 0.07 + 0.2, ease: 'easeOut' }}
                    style={{ background: `linear-gradient(90deg, ${status.color}, var(--accent-2))` }}
                  />
                </div>

                <div style={{ marginTop: '12px', display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {item.resources.map((r) => (
                    <span key={r} style={{
                      fontSize: '11px', padding: '2px 8px', borderRadius: '99px',
                      background: 'var(--border)', color: 'var(--text-muted)', border: '1px solid var(--border-strong)',
                    }}>{r}</span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
