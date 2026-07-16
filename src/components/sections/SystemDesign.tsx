'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link2, MessageSquare, Bell, Shield } from 'lucide-react';

const SYSTEMS = [
  {
    title: 'URL Shortener',
    icon: Link2,
    color: '#f59e0b',
    scale: '10k+ req/sec',
    diagram: `Client → Load Balancer
       ↓
  API Service (Spring Boot)
       ↓           ↓
  Redis Cache ← PostgreSQL
  (hot URLs)   (all URLs)
       ↓
  Async Analytics Writer`,
    keyDecisions: [
      'Base62 encoding of auto-increment ID for guaranteed uniqueness',
      'Redis cache for hot URLs — 95%+ cache hit rate',
      'Async analytics writes to avoid adding latency to redirect path',
      'Write-through cache: DB write first, then cache update',
    ],
    tradeoffs: 'Consistency over availability — redirect must be accurate. Cache-aside would risk stale data.',
  },
  {
    title: 'Real-Time Chat',
    icon: MessageSquare,
    color: '#7c3aed',
    scale: '100k concurrent',
    diagram: `Client A → WebSocket → STOMP Broker
                              ↓
                    Redis Pub/Sub ← Room State
                              ↓
                    STOMP Broker → Client B
                              ↓
                    Kafka → PostgreSQL (persistence)`,
    keyDecisions: [
      'WebSocket + STOMP for bidirectional real-time messaging',
      'Redis pub/sub for message fanout across server instances',
      'Kafka for durable message persistence — no message loss',
      'Optimistic locking prevents concurrent edit conflicts',
    ],
    tradeoffs: 'At-least-once delivery via Kafka — idempotency keys handle duplicates on client.',
  },
  {
    title: 'Rate Limiter',
    icon: Shield,
    color: '#ef4444',
    scale: 'Distributed',
    diagram: `Request → API Gateway
       ↓
  Rate Limiter Middleware
       ↓
  Redis (Lua script — atomic)
  ┌─ Token bucket per IP/user
  ├─ Sliding window counter
  └─ Fixed window (blunt, fast)
       ↓ (allowed)
  Downstream Service`,
    keyDecisions: [
      'Token bucket: smooth traffic shaping, allows bursts',
      'Redis Lua scripts for atomic check-and-decrement — no race conditions',
      'Sliding window for accuracy vs fixed window for performance',
      'Per-endpoint configs: auth stricter than read endpoints',
    ],
    tradeoffs: 'Lua script adds ~2ms latency. Acceptable given security benefit. Can cache limit state locally to reduce Redis calls.',
  },
  {
    title: 'Notification Service',
    icon: Bell,
    color: '#06b6d4',
    scale: 'Multi-channel',
    diagram: `Event Producer → Kafka Topic: notifications
                              ↓
                    Consumer Group
                    ┌──────┴───────┐
                  Email        Push/SMS
                 Worker        Worker
                    ↓              ↓
               SendGrid       Firebase
                    ↓
              PostgreSQL (delivery log)`,
    keyDecisions: [
      'Kafka decouples producers from consumers — no blocking',
      'Consumer groups allow independent scaling of email vs push',
      'Delivery receipts tracked in PostgreSQL for retry logic',
      'Dead letter queue for failed notifications — no silent failures',
    ],
    tradeoffs: 'Eventual delivery guarantee. User may receive notification 1-2 seconds after event — acceptable for most use cases.',
  },
];

export function SystemDesign() {
  const [active, setActive] = useState(0);
  const system = SYSTEMS[active];
  const Icon = system.icon;

  return (
    <section id="system-design" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ marginBottom: '48px' }}
        >
          <div style={{ fontSize: '13px', fontWeight: 600, color: '#06b6d4', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '12px' }}>System Design</div>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800 }}>
            How I design <span className="text-gradient">real systems</span>
          </h2>
        </motion.div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '32px', flexWrap: 'wrap' }}>
          {SYSTEMS.map((s, i) => {
            const SI = s.icon;
            return (
              <button
                key={s.title}
                onClick={() => setActive(i)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '8px',
                  padding: '10px 16px', borderRadius: '10px', cursor: 'pointer',
                  background: active === i ? s.color + '18' : 'var(--border)',
                  border: `1px solid ${active === i ? s.color + '40' : 'var(--border-strong)'}`,
                  color: active === i ? s.color : 'var(--text-muted)',
                  fontWeight: 600, fontSize: '13px', fontFamily: 'inherit', transition: 'all 0.2s',
                }}
              >
                <SI size={15} /> {s.title}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}
          >
            {/* Architecture diagram */}
            <div className="card" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                <div style={{
                  width: '36px', height: '36px', borderRadius: '8px',
                  background: system.color + '18', display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Icon size={18} style={{ color: system.color }} />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '16px' }}>{system.title}</div>
                  <div style={{ fontSize: '11px', color: system.color, fontWeight: 600 }}>Scale: {system.scale}</div>
                </div>
              </div>
              <pre style={{
                fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: 1.8,
                color: '#00ff41', background: '#000', padding: '16px', borderRadius: '8px',
                overflow: 'auto', whiteSpace: 'pre-wrap', border: '1px solid rgba(0,255,65,0.15)',
              }}>{system.diagram}</pre>
            </div>

            {/* Key decisions + tradeoffs */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="card" style={{ padding: '20px' }}>
                <div style={{ fontWeight: 700, fontSize: '14px', marginBottom: '14px', color: system.color }}>⚙️ Key Design Decisions</div>
                {system.keyDecisions.map((d, di) => (
                  <div key={di} style={{ display: 'flex', gap: '10px', marginBottom: '10px', fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                    <span style={{ color: system.color, flexShrink: 0, fontWeight: 700 }}>{di + 1}.</span>
                    {d}
                  </div>
                ))}
              </div>
              <div className="card" style={{ padding: '20px', borderColor: system.color + '30' }}>
                <div style={{ fontWeight: 700, fontSize: '14px', marginBottom: '10px', color: '#f59e0b' }}>⚖️ Tradeoffs Accepted</div>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.6 }}>{system.tradeoffs}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #system-design > div > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
