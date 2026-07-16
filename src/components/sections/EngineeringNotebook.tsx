'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, ChevronRight, Calendar } from 'lucide-react';

const ENTRIES = [
  {
    date: '2024-07-01',
    title: 'Why JWT tokens need expiry — and why it\'s not enough',
    tags: ['Security', 'JWT', 'Auth'],
    category: 'Security',
    color: '#7c3aed',
    summary: 'Stateless tokens sound great until you need to revoke one. Today I implemented refresh token rotation with a Redis blacklist. Key insight: short expiry + rotation is better than long-lived tokens.',
    keyLearning: 'Token revocation requires server-side state — there\'s no way around it. The question is what minimal state you need.',
    codeSnippet: `// Redis blacklist check in filter
if (redisBlacklist.contains(jti)) {
  throw new InvalidTokenException();
}`,
  },
  {
    date: '2024-06-15',
    title: 'PostgreSQL EXPLAIN ANALYZE — reading query plans',
    tags: ['Database', 'PostgreSQL', 'Performance'],
    category: 'Database',
    color: '#10b981',
    summary: 'A query that took 2.3 seconds. EXPLAIN ANALYZE showed a sequential scan on 50k rows. Added a composite index on (user_id, created_at). Query time: 12ms. This is why indexes matter.',
    keyLearning: 'Always check what PostgreSQL is actually doing. The query planner is smart but it needs the right indexes to make smart choices.',
    codeSnippet: `-- Before: Seq Scan, cost=0..1800
SELECT * FROM transactions 
WHERE user_id = $1 ORDER BY created_at DESC;

-- After: Index Scan, cost=0..8
CREATE INDEX idx_txn_user_date 
ON transactions(user_id, created_at DESC);`,
  },
  {
    date: '2024-05-28',
    title: 'Spring Security filter chain — what actually runs on every request',
    tags: ['Spring Boot', 'Security', 'Backend'],
    category: 'Backend',
    color: '#06b6d4',
    summary: 'Spent 4 hours debugging why my JWT filter ran twice. Answer: SecurityFilterChain order matters, and addFilterBefore/After determines exactly where your filter sits in the chain of 20+ default filters.',
    keyLearning: 'Spring Security is a chain of filters. Your custom filter is one node in that chain. Know where it sits.',
    codeSnippet: `http.addFilterBefore(
  jwtAuthFilter,
  UsernamePasswordAuthenticationFilter.class
);`,
  },
  {
    date: '2024-05-10',
    title: 'Redis vs PostgreSQL for session storage — the real tradeoff',
    tags: ['Redis', 'Database', 'Architecture'],
    category: 'Architecture',
    color: '#f59e0b',
    summary: 'Redis: O(1) lookup, TTL automatic cleanup, in-memory speed. PostgreSQL: ACID, joins, audit trail, persistence. I chose Redis for session tokens and PostgreSQL for refresh token audit logs.',
    keyLearning: 'Use the right tool for each job. Session lookup needs speed. Audit logs need permanence. They have different requirements.',
    codeSnippet: `// Redis: token blacklist (TTL auto-expires)
redis.setex(jti, 900, "revoked");

// PostgreSQL: audit log (permanent)
insert into refresh_token_log(jti, revoked_at, reason)`,
  },
  {
    date: '2024-04-22',
    title: 'Isolation Forest — how unsupervised anomaly detection works',
    tags: ['Machine Learning', 'Security', 'AI'],
    category: 'AI/ML',
    color: '#8b5cf6',
    summary: 'Built anomaly detection for the Zero Trust platform. Isolation Forest partitions data randomly — anomalies are isolated in fewer splits. No labels needed, which is perfect for security (you don\'t know what the attack looks like beforehand).',
    keyLearning: 'The power of unsupervised learning: you don\'t need labeled attack data. Anomalies self-identify by being statistically different.',
    codeSnippet: `from sklearn.ensemble import IsolationForest

model = IsolationForest(contamination=0.05)
model.fit(access_logs_features)
scores = model.decision_function(new_requests)`,
  },
  {
    date: '2024-04-05',
    title: 'Kafka vs RabbitMQ — when does which make sense?',
    tags: ['Kafka', 'Messaging', 'Architecture'],
    category: 'Architecture',
    color: '#ef4444',
    summary: 'RabbitMQ: push-based, message deleted after ack, best for task queues. Kafka: pull-based, log retention, replay, multiple consumers same data. Zero Trust uses Kafka for audit logs — we need replay and multiple consumers.',
    keyLearning: 'Kafka is a distributed log, not a message queue. The difference matters enormously for use case selection.',
    codeSnippet: `// Kafka: multiple consumer groups, each reads independently
@KafkaListener(topics = "security-events",
  groupId = "audit-logger")
@KafkaListener(topics = "security-events",
  groupId = "threat-detector")`,
  },
];

const CATEGORIES = ['All', 'Security', 'Database', 'Backend', 'Architecture', 'AI/ML'];

export function EngineeringNotebook() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [expanded, setExpanded] = useState<number | null>(null);

  const filtered = activeCategory === 'All' ? ENTRIES : ENTRIES.filter(e => e.category === activeCategory);

  return (
    <section id="notebook" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ marginBottom: '48px' }}
        >
          <div style={{ fontSize: '13px', fontWeight: 600, color: '#f59e0b', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '12px' }}>Engineering Journal</div>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, marginBottom: '12px' }}>
            Engineering <span className="text-gradient">Notebook</span>
          </h2>
          <p style={{ fontSize: '16px', color: 'var(--text-muted)', maxWidth: '600px', lineHeight: 1.6 }}>
            Not a blog. A learning journal — raw technical insights from debugging, building, and understanding why things work.
          </p>
        </motion.div>

        {/* Category filter */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '32px' }}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                padding: '6px 14px', borderRadius: '8px', cursor: 'pointer',
                background: activeCategory === cat ? 'var(--accent)' : 'var(--border)',
                border: `1px solid ${activeCategory === cat ? 'var(--accent)' : 'var(--border-strong)'}`,
                color: activeCategory === cat ? '#fff' : 'var(--text-muted)',
                fontWeight: 600, fontSize: '12px', fontFamily: 'inherit', transition: 'all 0.15s',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {filtered.map((entry, i) => (
            <motion.div
              key={entry.title}
              className="card"
              style={{ overflow: 'hidden' }}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              {/* Header */}
              <button
                onClick={() => setExpanded(expanded === i ? null : i)}
                style={{
                  width: '100%', padding: '20px', display: 'flex', alignItems: 'center', gap: '16px',
                  background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left',
                }}
              >
                <div style={{
                  width: '40px', height: '40px', borderRadius: '10px', flexShrink: 0,
                  background: entry.color + '18', display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <BookOpen size={18} style={{ color: entry.color }} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: '15px', color: 'var(--text)', marginBottom: '4px' }}>{entry.title}</div>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '12px', color: 'var(--text-dim)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Calendar size={11} /> {entry.date}
                    </span>
                    {entry.tags.map(tag => (
                      <span key={tag} style={{
                        fontSize: '11px', padding: '2px 7px', borderRadius: '4px',
                        background: entry.color + '18', color: entry.color,
                        fontWeight: 600,
                      }}>{tag}</span>
                    ))}
                  </div>
                </div>
                <motion.div animate={{ rotate: expanded === i ? 90 : 0 }} transition={{ duration: 0.2 }}>
                  <ChevronRight size={18} style={{ color: 'var(--text-dim)', flexShrink: 0 }} />
                </motion.div>
              </button>

              {/* Expanded content */}
              <AnimatePresence>
                {expanded === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    style={{ overflow: 'hidden' }}
                  >
                    <div style={{ padding: '0 20px 20px 20px', borderTop: '1px solid var(--border)' }}>
                      <p style={{ fontSize: '14px', lineHeight: 1.7, color: 'var(--text-muted)', margin: '16px 0 12px' }}>{entry.summary}</p>
                      
                      <div style={{ padding: '12px', borderRadius: '8px', background: 'rgba(124,58,237,0.08)', border: '1px solid rgba(124,58,237,0.15)', marginBottom: '12px' }}>
                        <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--accent)', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>💡 Key Learning</div>
                        <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.6 }}>{entry.keyLearning}</p>
                      </div>

                      <pre style={{
                        fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: 1.7,
                        color: '#00ff41', background: '#000', padding: '14px', borderRadius: '8px',
                        overflow: 'auto', whiteSpace: 'pre-wrap',
                        border: '1px solid rgba(0,255,65,0.1)',
                      }}>{entry.codeSnippet}</pre>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
