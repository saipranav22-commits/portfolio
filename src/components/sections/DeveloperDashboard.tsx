'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Wifi, Target, BookOpen } from 'lucide-react';
import { profile } from '@/data/profile';

function LiveClock() {
  const [time, setTime] = React.useState(new Date());
  React.useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return <span>{time.toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour12: true })}</span>;
}

export function DeveloperDashboard() {
  const stats = [
    { label: 'Status', value: 'Open to Opportunities', icon: Wifi, color: '#10b981' },
    { label: 'Location', value: profile.location, icon: MapPin, color: '#7c3aed' },
    { label: 'Local Time', value: <LiveClock />, icon: Clock, color: '#06b6d4' },
    { label: 'Focus', value: profile.focusAreas[0], icon: Target, color: '#f59e0b' },
  ];

  return (
    <section style={{ padding: '2rem 0', background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border)' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                className="card"
                style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '12px' }}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
              >
                <div style={{
                  width: '36px', height: '36px', borderRadius: '8px', display: 'flex',
                  alignItems: 'center', justifyContent: 'center',
                  background: `${stat.color}18`,
                }}>
                  <Icon size={16} style={{ color: stat.color }} />
                </div>
                <div>
                  <div style={{ fontSize: '11px', color: 'var(--text-dim)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{stat.label}</div>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text)', marginTop: '2px' }}>{stat.value}</div>
                </div>
              </motion.div>
            );
          })}

          {/* Mission card */}
          <motion.div
            className="card"
            style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '12px', gridColumn: 'span 1' }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <div style={{
              width: '36px', height: '36px', borderRadius: '8px', display: 'flex',
              alignItems: 'center', justifyContent: 'center',
              background: 'rgba(124,58,237,0.12)',
            }}>
              <BookOpen size={16} style={{ color: 'var(--accent)' }} />
            </div>
            <div>
              <div style={{ fontSize: '11px', color: 'var(--text-dim)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Current Mission</div>
              <div style={{ fontSize: '12px', fontWeight: 500, color: 'var(--text)', marginTop: '2px', lineHeight: 1.4 }}>{profile.currentMission}</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
