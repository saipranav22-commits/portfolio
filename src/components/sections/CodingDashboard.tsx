'use client';
import { motion } from 'framer-motion';
import { Code2, TrendingUp, Award, Flame, CheckCircle, Target } from 'lucide-react';
import { profile } from '@/data/profile';

// Mock data — replace with real LeetCode API response
const MOCK_LC = {
  solved: 175,
  easy: 72,
  medium: 83,
  hard: 20,
  totalEasy: 850,
  totalMedium: 1780,
  totalHard: 760,
  acceptanceRate: 68.4,
  ranking: 185420,
  streak: 14,
  contestRating: 1420,
  topTopics: ['Arrays', 'Dynamic Programming', 'Binary Search', 'Graphs', 'Sliding Window', 'Trees'],
};

export function CodingDashboard() {
  const lc = MOCK_LC;
  const totalSolved = lc.solved;

  return (
    <section id="leetcode" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ marginBottom: '48px' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <div style={{ fontSize: '13px', fontWeight: 600, color: '#f59e0b', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '8px' }}>LeetCode</div>
              <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', fontWeight: 800 }}>
                Coding <span className="text-gradient">practice</span>
              </h2>
            </div>
            <a
              href={profile.socials.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '10px 18px', borderRadius: '10px', fontSize: '14px', fontWeight: 600,
                background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.3)',
                color: '#f59e0b', textDecoration: 'none',
              }}
            >
              <Code2 size={16} /> View Profile
            </a>
          </div>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '24px' }}>
          {/* Summary card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="card"
            style={{ padding: '28px', textAlign: 'center' }}
          >
            {/* Donut chart (CSS only) */}
            <div style={{
              width: '140px', height: '140px', margin: '0 auto 20px',
              borderRadius: '50%', position: 'relative',
              background: `conic-gradient(
                #10b981 0% ${(lc.easy / totalSolved * 100).toFixed(1)}%,
                #f59e0b ${(lc.easy / totalSolved * 100).toFixed(1)}% ${((lc.easy + lc.medium) / totalSolved * 100).toFixed(1)}%,
                #ef4444 ${((lc.easy + lc.medium) / totalSolved * 100).toFixed(1)}% 100%,
                var(--bg-card) 100%
              )`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <div style={{
                width: '90px', height: '90px', borderRadius: '50%',
                background: 'var(--bg-card)',
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              }}>
                <div style={{ fontSize: '1.8rem', fontWeight: 800, fontFamily: 'var(--font-mono)', lineHeight: 1 }}>{lc.solved}</div>
                <div style={{ fontSize: '11px', color: 'var(--text-dim)' }}>solved</div>
              </div>
            </div>

            {/* Difficulty breakdown */}
            {[
              { label: 'Easy', solved: lc.easy, total: lc.totalEasy, color: '#10b981' },
              { label: 'Medium', solved: lc.medium, total: lc.totalMedium, color: '#f59e0b' },
              { label: 'Hard', solved: lc.hard, total: lc.totalHard, color: '#ef4444' },
            ].map((d) => (
              <div key={d.label} style={{ marginBottom: '10px', textAlign: 'left' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', fontSize: '12px' }}>
                  <span style={{ color: d.color, fontWeight: 600 }}>{d.label}</span>
                  <span style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                    {d.solved}/{d.total}
                  </span>
                </div>
                <div className="skill-bar">
                  <motion.div
                    className="skill-bar-fill"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${(d.solved / d.total) * 100}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    style={{ background: d.color }}
                  />
                </div>
              </div>
            ))}
          </motion.div>

          {/* Right column */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
          >
            {/* Stats grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
              {[
                { label: 'Contest Rating', value: lc.contestRating, icon: Award, color: '#f59e0b' },
                { label: 'Global Rank', value: `#${lc.ranking.toLocaleString()}`, icon: TrendingUp, color: '#7c3aed' },
                { label: 'Day Streak', value: `${lc.streak}d`, icon: Flame, color: '#ef4444' },
                { label: 'Acceptance', value: `${lc.acceptanceRate}%`, icon: CheckCircle, color: '#10b981' },
                { label: 'Easy Solved', value: lc.easy, icon: Target, color: '#10b981' },
                { label: 'Medium Solved', value: lc.medium, icon: Target, color: '#f59e0b' },
              ].map((s) => {
                const Icon = s.icon;
                return (
                  <div key={s.label} className="card" style={{ padding: '14px' }}>
                    <Icon size={16} style={{ color: s.color, marginBottom: '6px' }} />
                    <div style={{ fontSize: '1.4rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: s.color }}>{s.value}</div>
                    <div style={{ fontSize: '11px', color: 'var(--text-dim)', marginTop: '2px' }}>{s.label}</div>
                  </div>
                );
              })}
            </div>

            {/* Top topics */}
            <div className="card" style={{ padding: '20px' }}>
              <div style={{ fontWeight: 700, fontSize: '13px', marginBottom: '14px', color: 'var(--text-muted)' }}>Top Problem Topics</div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {lc.topTopics.map((topic) => (
                  <span key={topic} style={{
                    padding: '5px 12px', borderRadius: '8px', fontSize: '12px', fontWeight: 600,
                    background: 'rgba(245,158,11,0.1)', color: '#f59e0b',
                    border: '1px solid rgba(245,158,11,0.2)',
                  }}>{topic}</span>
                ))}
              </div>
            </div>

            {/* Progress note */}
            <div className="card" style={{ padding: '20px', borderColor: 'rgba(124,58,237,0.2)' }}>
              <p style={{ fontSize: '14px', lineHeight: 1.7, color: 'var(--text-muted)' }}>
                Currently working through <strong style={{ color: 'var(--text)' }}>Striver&apos;s A2Z DSA Sheet</strong>.
                Focus on graph algorithms, DP, and segment trees for Q3 2024.
                Targeting <strong style={{ color: 'var(--accent)' }}>300 problems</strong> and a contest rating of{' '}
                <strong style={{ color: 'var(--accent)' }}>1600+</strong>.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #leetcode > div > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
