'use client';
import { motion } from 'framer-motion';
import { Activity, Star, GitFork, GitCommit, Code2, TrendingUp } from 'lucide-react';
import { profile } from '@/data/profile';

// Mock data — in production this fetches from /api/github
const MOCK_GITHUB = {
  stars: 42,
  repos: 18,
  followers: 35,
  following: 28,
  commits: 847,
  streak: 23,
  topLanguages: [
    { name: 'Java', percent: 62, color: '#b07219' },
    { name: 'TypeScript', percent: 18, color: '#3178c6' },
    { name: 'Python', percent: 10, color: '#3572A5' },
    { name: 'SQL', percent: 7, color: '#e34c26' },
    { name: 'Shell', percent: 3, color: '#89e051' },
  ],
  recentRepos: [
    { name: 'auth-system', description: 'Production-grade JWT auth with Spring Boot', stars: 18, forks: 6, lang: 'Java' },
    { name: 'url-shortener', description: 'High-performance URL shortener with Redis cache', stars: 12, forks: 4, lang: 'Java' },
    { name: 'expense-tracker', description: 'Full-stack expense manager with analytics', stars: 8, forks: 3, lang: 'Java' },
    { name: 'task-api', description: 'Real-time task API with WebSocket collaboration', stars: 4, forks: 1, lang: 'Java' },
  ],
};

export function GitHubDashboard() {
  const gh = MOCK_GITHUB;

  return (
    <section id="github" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ marginBottom: '48px' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '8px' }}>GitHub Activity</div>
              <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', fontWeight: 800 }}>
                Open source <span className="text-gradient">contributions</span>
              </h2>
            </div>
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '10px 18px', borderRadius: '10px', fontSize: '14px', fontWeight: 600,
                background: 'var(--border)', border: '1px solid var(--border-strong)',
                color: 'var(--text)', textDecoration: 'none',
              }}
            >
              <Activity size={16} /> View Profile
            </a>
          </div>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
          >
            {/* Stat cards */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              {[
                { label: 'Total Stars', value: gh.stars, icon: Star, color: '#f59e0b' },
                { label: 'Repositories', value: gh.repos, icon: GitFork, color: '#10b981' },
                { label: 'Total Commits', value: gh.commits, icon: GitCommit, color: '#7c3aed' },
                { label: 'Day Streak', value: gh.streak, icon: TrendingUp, color: '#06b6d4' },
              ].map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="card" style={{ padding: '16px' }}>
                    <Icon size={20} style={{ color: stat.color, marginBottom: '8px' }} />
                    <div style={{ fontSize: '1.8rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: stat.color }}>{stat.value}</div>
                    <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>{stat.label}</div>
                  </div>
                );
              })}
            </div>

            {/* Languages */}
            <div className="card" style={{ padding: '20px' }}>
              <div style={{ fontSize: '13px', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Code2 size={14} style={{ color: 'var(--accent)' }} />
                Top Languages
              </div>
              {/* Language bar */}
              <div style={{ display: 'flex', height: '8px', borderRadius: '99px', overflow: 'hidden', marginBottom: '16px' }}>
                {gh.topLanguages.map((l) => (
                  <div key={l.name} style={{ width: `${l.percent}%`, background: l.color }} />
                ))}
              </div>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                {gh.topLanguages.map((l) => (
                  <div key={l.name} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: 'var(--text-muted)' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: l.color }} />
                    {l.name} <span style={{ color: 'var(--text-dim)' }}>{l.percent}%</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Repos */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
          >
            <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '4px' }}>Pinned Repositories</div>
            {gh.recentRepos.map((repo, i) => (
              <motion.a
                key={repo.name}
                href={`${profile.socials.github}/${repo.name}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: 'none' }}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                whileHover={{ x: 4 }}
              >
                <div className="card" style={{ padding: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '6px' }}>
                    <span style={{ fontWeight: 700, fontSize: '14px', fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}>
                      {repo.name}
                    </span>
                    <div style={{ display: 'flex', gap: '12px', fontSize: '12px', color: 'var(--text-dim)' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Star size={11} /> {repo.stars}
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <GitFork size={11} /> {repo.forks}
                      </span>
                    </div>
                  </div>
                  <p style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.5, marginBottom: '8px' }}>{repo.description}</p>
                  <span style={{
                    fontSize: '11px', padding: '2px 8px', borderRadius: '4px',
                    background: 'rgba(176,114,25,0.15)', color: '#b07219',
                    border: '1px solid rgba(176,114,25,0.2)',
                  }}>{repo.lang}</span>
                </div>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #github > div > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
