'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Code2, GitBranch, Star, Clock, Cpu, Flame } from 'lucide-react';

const METRICS = [
  { label: 'LeetCode Solved', value: 175, suffix: '+', icon: Code2, color: '#f59e0b', description: 'Problems solved' },
  { label: 'GitHub Repos', value: 18, suffix: '', icon: GitBranch, color: '#10b981', description: 'Public repositories' },
  { label: 'GitHub Stars', value: 42, suffix: '', icon: Star, color: '#7c3aed', description: 'Total stars earned' },
  { label: 'Technologies', value: 20, suffix: '+', icon: Cpu, color: '#06b6d4', description: 'Tools & languages' },
  { label: 'Coding Hours', value: 1200, suffix: '+', icon: Clock, color: '#ec4899', description: 'Hours logged' },
  { label: 'Day Streak', value: 45, suffix: ' days', icon: Flame, color: '#ef4444', description: 'Current streak' },
];

function AnimatedNumber({ target, suffix }: { target: number; suffix: string }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = target / 40;
    const timer = setInterval(() => {
      start = Math.min(start + step, target);
      setVal(Math.floor(start));
      if (start >= target) clearInterval(timer);
    }, 30);
    return () => clearInterval(timer);
  }, [target]);
  return <>{val.toLocaleString()}{suffix}</>;
}

export function EngineeringMetrics() {
  return (
    <section id="metrics" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: '56px' }}
        >
          <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '12px' }}>By the numbers</div>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800 }}>
            Engineering <span className="text-gradient">Metrics</span>
          </h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '20px' }}>
          {METRICS.map((m, i) => {
            const Icon = m.icon;
            return (
              <motion.div
                key={m.label}
                className="card"
                style={{ padding: '24px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, type: 'spring', stiffness: 200 }}
                whileHover={{ y: -6, boxShadow: `0 20px 40px ${m.color}20` }}
              >
                <div style={{
                  position: 'absolute', inset: 0,
                  background: `radial-gradient(circle at 50% 0%, ${m.color}08 0%, transparent 70%)`,
                  pointerEvents: 'none',
                }} />
                <div style={{
                  width: '48px', height: '48px', borderRadius: '12px',
                  background: `${m.color}18`, display: 'flex', alignItems: 'center',
                  justifyContent: 'center', margin: '0 auto 16px',
                  border: `1px solid ${m.color}30`,
                }}>
                  <Icon size={22} style={{ color: m.color }} />
                </div>
                <div style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', fontWeight: 800, color: m.color, fontFamily: 'var(--font-mono)', lineHeight: 1 }}>
                  <AnimatedNumber target={m.value} suffix={m.suffix} />
                </div>
                <div style={{ fontSize: '13px', fontWeight: 600, marginTop: '8px', color: 'var(--text)' }}>{m.label}</div>
                <div style={{ fontSize: '11px', color: 'var(--text-dim)', marginTop: '4px' }}>{m.description}</div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
