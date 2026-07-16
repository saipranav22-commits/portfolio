'use client';
import { motion } from 'framer-motion';
import { Box, Cpu, GitBranch, Cloud, Activity, Terminal, Server, Shield } from 'lucide-react';

const DEVOPS_ITEMS = [
  {
    title: 'Docker',
    icon: Box,
    color: '#0ea5e9',
    status: 'Production Use',
    description: 'Multi-stage builds for minimal images. Docker Compose for local dev with full stack (App + PostgreSQL + Redis + Kafka).',
    details: [
      'Multi-stage builds (build → runtime)', 
      'Alpine-based images (~80MB vs 800MB)',
      '.dockerignore optimization',
      'Health checks + restart policies',
      'Named volumes for data persistence',
    ],
  },
  {
    title: 'Docker Compose',
    icon: Server,
    color: '#7c3aed',
    status: 'Daily Driver',
    description: 'Full zero-trust-platform stack in one command: Spring Boot + React + PostgreSQL + Redis + Kafka + Zookeeper + Kibana.',
    details: [
      '8-service compose file',
      'Service health dependencies',
      'Environment variable injection',
      'Network isolation per service group',
      'Volume management for stateful services',
    ],
  },
  {
    title: 'Kubernetes',
    icon: Cpu,
    color: '#3b82f6',
    status: 'Learning',
    description: 'Pods, Deployments, Services, ConfigMaps, Secrets, Ingress. Working through KodeKloud + official docs.',
    details: [
      'Deployments with rolling updates',
      'Services (ClusterIP, NodePort, LoadBalancer)',
      'ConfigMaps + Secrets',
      'Resource limits + requests',
      'Ingress with TLS termination',
    ],
  },
  {
    title: 'GitHub Actions CI/CD',
    icon: GitBranch,
    color: '#10b981',
    status: 'Implemented',
    description: 'Automated pipeline: push → build → test → Docker image → deploy. Zero-click deployments on merge to main.',
    details: [
      'Build on push to main',
      'Unit test gate before deploy',
      'Docker image build + push to registry',
      'Environment secrets management',
      'Deployment status notifications',
    ],
  },
  {
    title: 'Kafka (Event Streaming)',
    icon: Activity,
    color: '#f59e0b',
    status: 'Built',
    description: 'Security event streaming in Zero Trust platform. 5 topics, consumer groups for audit logging and threat detection pipelines.',
    details: [
      '5 Kafka topics (auth, access, threat, audit, alerts)',
      'Consumer groups for independent scaling',
      'At-least-once delivery guarantee',
      'Spring Kafka integration',
      'Dead letter queue for failures',
    ],
  },
  {
    title: 'Elasticsearch + Kibana',
    icon: Terminal,
    color: '#f59e0b',
    status: 'Integrated',
    description: 'Security log aggregation and visualization. Kibana dashboards for threat monitoring, access patterns, anomaly alerts.',
    details: [
      'Security event indexing',
      'Full-text search on audit logs',
      'Kibana visualizations',
      'Aggregation queries for threat patterns',
      'Index lifecycle management',
    ],
  },
  {
    title: 'AWS (Core Services)',
    icon: Cloud,
    color: '#f59e0b',
    status: 'Learning',
    description: 'EC2, S3, RDS, Lambda, IAM, VPC. Working toward AWS Solutions Architect Associate. Deploying projects to EC2.',
    details: [
      'EC2 instance management',
      'S3 for static assets',
      'RDS PostgreSQL managed service',
      'IAM roles and policies',
      'VPC networking basics',
    ],
  },
  {
    title: 'Linux Administration',
    icon: Shield,
    color: '#6b7280',
    status: 'Daily Use',
    description: 'Ubuntu server administration. SSH, systemd services, log management, firewall configuration, process monitoring.',
    details: [
      'systemd service management',
      'UFW firewall configuration',
      'journalctl log analysis',
      'cron job scheduling',
      'Shell scripting for automation',
    ],
  },
];

const STATUS_COLORS: Record<string, string> = {
  'Production Use': '#10b981',
  'Daily Driver': '#10b981',
  Implemented: '#10b981',
  Built: '#7c3aed',
  Integrated: '#7c3aed',
  Learning: '#f59e0b',
  'Daily Use': '#06b6d4',
};

export function DevOpsSection() {
  return (
    <section id="devops" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ marginBottom: '56px' }}
        >
          <div style={{ fontSize: '13px', fontWeight: 600, color: '#3b82f6', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '12px' }}>DevOps & Infrastructure</div>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, marginBottom: '12px' }}>
            Infrastructure &amp; <span className="text-gradient">tooling</span>
          </h2>
          <p style={{ fontSize: '16px', color: 'var(--text-muted)', maxWidth: '600px', lineHeight: 1.6 }}>
            Code that ships. From local Docker Compose to CI/CD pipelines and cloud deployment.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
          {DEVOPS_ITEMS.map((item, i) => {
            const Icon = item.icon;
            const statusColor = STATUS_COLORS[item.status] || '#7b7b94';
            return (
              <motion.div
                key={item.title}
                className="card"
                style={{ padding: '20px' }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                whileHover={{ y: -4 }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '14px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{
                      width: '40px', height: '40px', borderRadius: '10px',
                      background: item.color + '18', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Icon size={20} style={{ color: item.color }} />
                    </div>
                    <span style={{ fontWeight: 700, fontSize: '15px' }}>{item.title}</span>
                  </div>
                  <span style={{
                    fontSize: '10px', fontWeight: 700, padding: '3px 8px', borderRadius: '99px',
                    background: statusColor + '15', color: statusColor,
                    textTransform: 'uppercase', letterSpacing: '0.06em', flexShrink: 0,
                  }}>{item.status}</span>
                </div>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '14px' }}>{item.description}</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                  {item.details.map((d) => (
                    <div key={d} style={{ display: 'flex', alignItems: 'center', gap: '7px', fontSize: '12px', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>
                      <span style={{ color: item.color, fontSize: '10px' }}>▸</span> {d}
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
