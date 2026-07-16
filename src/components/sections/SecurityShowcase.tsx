'use client';
import { motion } from 'framer-motion';
import { Shield, Lock, Key, AlertTriangle, Eye, RefreshCw, Server, Database, Cpu } from 'lucide-react';

const SECURITY_CARDS = [
  {
    title: 'JWT + Refresh Tokens',
    icon: Key,
    color: '#7c3aed',
    level: 'Implemented',
    description: 'Access tokens (15min) + refresh tokens (7 days) with rotation. Redis-backed blacklist for instant revocation.',
    details: ['RS256 signing', 'Clock skew tolerance', 'Token family tracking', 'Secure HttpOnly cookies'],
  },
  {
    title: 'Zero Trust Architecture',
    icon: Shield,
    color: '#06b6d4',
    level: 'Flagship',
    description: 'Never trust, always verify. Every request authenticated, authorized, and logged regardless of network origin.',
    details: ['Per-request auth', 'RBAC + ABAC', 'Principle of least privilege', 'Audit logging'],
  },
  {
    title: 'BCrypt + Argon2',
    icon: Lock,
    color: '#10b981',
    level: 'Implemented',
    description: 'Adaptive hashing with configurable cost factor. BCrypt for general use, Argon2 for high-security contexts.',
    details: ['Cost factor 12', 'Salt auto-generation', 'Timing-safe comparison', 'Hash upgrade path'],
  },
  {
    title: 'AES-256 + RSA Encryption',
    icon: Cpu,
    color: '#f59e0b',
    level: 'Implemented',
    description: 'Hybrid encryption: RSA for key exchange, AES-256-GCM for bulk data encryption at rest and in transit.',
    details: ['GCM mode (authenticated)', 'Key rotation policy', 'IV randomization', 'Envelope encryption'],
  },
  {
    title: 'Rate Limiting',
    icon: AlertTriangle,
    color: '#ef4444',
    level: 'Implemented',
    description: 'Token bucket algorithm via Bucket4j. Per-IP and per-user rate limits with sliding window counters.',
    details: ['10 req/min auth endpoints', 'Sliding window', 'Redis-backed counters', '429 + Retry-After header'],
  },
  {
    title: 'RBAC + ABAC',
    icon: Eye,
    color: '#8b5cf6',
    level: 'Implemented',
    description: 'Role-Based + Attribute-Based Access Control. Coarse-grained roles with fine-grained attribute policies.',
    details: ['Admin / User / Viewer roles', 'Resource ownership checks', 'Spring Security integration', 'Method-level security'],
  },
  {
    title: 'CSRF + CORS Protection',
    icon: Shield, // Replacing Globe with Shield to avoid missing icon issues
    color: '#06b6d4',
    level: 'Implemented',
    description: 'Double-submit cookie pattern for CSRF. Strict CORS origin allowlist with preflight caching.',
    details: ['SameSite=Strict cookies', 'Origin validation', 'Preflight 600s cache', 'Credentials: include'],
  },
  {
    title: 'Secure Headers',
    icon: Server,
    color: '#10b981',
    level: 'Implemented',
    description: 'CSP, HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy. Defense-in-depth at the HTTP layer.',
    details: ['HSTS max-age=31536000', "CSP: default-src 'self'", 'X-Frame-Options: DENY', 'Referrer-Policy: no-referrer'],
  },
  {
    title: 'Input Validation',
    icon: RefreshCw,
    color: '#f59e0b',
    level: 'Implemented',
    description: 'Bean Validation + custom validators. Sanitization layer before persistence. SQL injection prevention via parameterized queries.',
    details: ['@Valid annotations', 'Custom constraint validators', 'Hibernate Validator', 'JPA parameterized queries'],
  },
  {
    title: 'MFA (TOTP)',
    icon: Database,
    color: '#ec4899',
    level: 'In Progress',
    description: 'Time-based One-Time Passwords via Google Authenticator. TOTP secret stored encrypted, 30-second windows with 1-step tolerance.',
    details: ['RFC 6238 compliant', 'QR code enrollment', 'Backup codes', 'Rate-limited verification'],
  },
];

const LEVEL_STYLE: Record<string, { bg: string; color: string }> = {
  Flagship: { bg: 'rgba(124,58,237,0.15)', color: '#7c3aed' },
  Implemented: { bg: 'rgba(16,185,129,0.12)', color: '#10b981' },
  'In Progress': { bg: 'rgba(245,158,11,0.12)', color: '#f59e0b' },
};

export function SecurityShowcase() {
  return (
    <section id="security" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ marginBottom: '56px' }}
        >
          <div style={{ fontSize: '13px', fontWeight: 600, color: '#10b981', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '12px' }}>Security Engineering</div>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, marginBottom: '12px' }}>
            Security <span className="text-gradient">features implemented</span>
          </h2>
          <p style={{ fontSize: '16px', color: 'var(--text-muted)', maxWidth: '600px', lineHeight: 1.6 }}>
            Not security by checkbox — security by design. Every feature below is production-implemented, documented, and tested.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
          {SECURITY_CARDS.map((card, i) => {
            const Icon = card.icon;
            const lvl = LEVEL_STYLE[card.level];
            return (
              <motion.div
                key={card.title}
                className="card"
                style={{ padding: '20px', cursor: 'default' }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -4, borderColor: card.color + '40' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '14px' }}>
                  <div style={{
                    width: '40px', height: '40px', borderRadius: '10px',
                    background: card.color + '18', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Icon size={20} style={{ color: card.color }} />
                  </div>
                  <span style={{
                    fontSize: '10px', fontWeight: 700, padding: '3px 8px', borderRadius: '99px',
                    background: lvl.bg, color: lvl.color, textTransform: 'uppercase', letterSpacing: '0.06em',
                  }}>{card.level}</span>
                </div>
                <h3 style={{ fontWeight: 700, fontSize: '15px', marginBottom: '8px' }}>{card.title}</h3>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '14px' }}>{card.description}</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                  {card.details.map((d) => (
                    <div key={d} style={{ display: 'flex', alignItems: 'center', gap: '7px', fontSize: '12px', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>
                      <span style={{ color: card.color, fontSize: '10px' }}>▸</span> {d}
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
