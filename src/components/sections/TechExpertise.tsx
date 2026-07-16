'use client';
import { motion } from 'framer-motion';
import { Server, Database, Monitor, Cloud, Brain } from 'lucide-react';
import { skillCategories } from '@/data/skills';

const ICONS: Record<string, React.ElementType> = { Server, Database, Monitor, Cloud, Brain };
const COLORS: Record<string, string> = {
  violet: '#7c3aed', emerald: '#10b981', blue: '#3b82f6', orange: '#f59e0b', pink: '#ec4899',
};

export function TechExpertise() {
  return (
    <section id="skills" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: '56px' }}
        >
          <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '12px' }}>Technical Expertise</div>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800 }}>
            Skills by <span className="text-gradient">domain</span>
          </h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          {skillCategories.map((cat, ci) => {
            const Icon = ICONS[cat.icon];
            const color = COLORS[cat.color];
            return (
              <motion.div
                key={cat.category}
                className="card"
                style={{ padding: '24px' }}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: ci * 0.08 }}
                whileHover={{ y: -4 }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                  <div style={{
                    width: '40px', height: '40px', borderRadius: '10px',
                    background: `${color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Icon size={20} style={{ color }} />
                  </div>
                  <span style={{ fontWeight: 700, fontSize: '16px' }}>{cat.category}</span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {cat.skills.map((skill, si) => (
                    <div key={skill.name}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '13px' }}>
                        <span style={{ fontWeight: 500 }}>{skill.name}</span>
                        <span style={{ color: 'var(--text-dim)' }}>{skill.level}%</span>
                      </div>
                      <div className="skill-bar">
                        <motion.div
                          className="skill-bar-fill"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: si * 0.05, ease: 'easeOut' }}
                          style={{ background: `linear-gradient(90deg, ${color}, var(--accent-2))` }}
                        />
                      </div>
                    </div>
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
