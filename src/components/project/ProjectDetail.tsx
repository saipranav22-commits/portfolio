'use client';
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield, GitBranch, Terminal, Cpu, FileText,
  ArrowLeft, Maximize2, ZoomIn, ZoomOut, RotateCcw,
  ChevronDown, ChevronUp, Search, Database, Lock,
  Activity, Layers, AlertTriangle, CheckCircle, Clock,
  Code, Server, Zap, Eye, Key, Network
} from 'lucide-react';
import Link from 'next/link';
import type { Project } from '@/data/projects';

const SECTIONS = [
  { id: 'executive-summary', label: 'Executive Summary' },
  { id: 'business-problem', label: 'Business Problem' },
  { id: 'existing-solutions-fail', label: 'Why Existing Solutions Fail' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'technology-decisions', label: 'Technology Decisions' },
  { id: 'database-design', label: 'Database Design' },
  { id: 'microservices', label: 'Microservices' },
  { id: 'authentication-flow', label: 'Authentication Flow' },
  { id: 'zero-trust-flow', label: 'Zero Trust Flow' },
  { id: 'encryption-flow', label: 'Encryption Flow' },
  { id: 'kafka-event-flow', label: 'Kafka Event Flow' },
  { id: 'ai-pipeline', label: 'AI Pipeline' },
  { id: 'ml-pipeline', label: 'ML Pipeline' },
  { id: 'api-documentation', label: 'API Documentation' },
  { id: 'deployment', label: 'Deployment' },
  { id: 'monitoring', label: 'Monitoring' },
  { id: 'challenges', label: 'Challenges' },
  { id: 'lessons-learned', label: 'Lessons Learned' },
  { id: 'future-scope', label: 'Future Scope' },
];

const TECH_BADGES = [
  'Java', 'Spring Boot', 'PostgreSQL', 'Redis', 'Kafka',
  'React', 'FastAPI', 'Docker', 'Kubernetes', 'LangChain'
];

const DECISIONS = [
  {
    id: 'auth',
    title: 'Authentication Strategy',
    summary: 'Defining token architecture, rotation patterns, and gateway auth filters.',
    problem: 'Stateless services need a secure, scalable token model that supports rotation, revocation, and multi-service propagation without centralized session state.',
    options: ['Session Cookies + Server State', 'JWT (HS256) with static secret', 'JWT (RS256) with asymmetric keys + refresh token rotation', 'OAuth2 opaque tokens with introspection endpoint'],
    decision: 'JWT (RS256) with asymmetric key pair + rotating refresh tokens backed by Redis blacklist.',
    why: 'RS256 allows each microservice to verify tokens using the public key without contacting the Auth Service on every request. Asymmetric keys ensure the private signing key never leaves the Auth Service. Refresh token rotation invalidates any leaked refresh token on first use.',
    tradeoffs: 'Slightly more complex implementation. Redis becomes a dependency for token blacklisting. Clock skew tolerance (30s) must be configured across all services.',
    lessons: 'Distributing token verification via public keys dramatically reduces inter-service coupling. The Auth Service becomes a signing authority, not a verification bottleneck.',
    future: 'Migrate to PASETO tokens for stricter algorithm negotiation. Add device fingerprinting to bind refresh tokens to client context.',
  },
  {
    id: 'database',
    title: 'Database Selection',
    summary: 'Choosing database engine matching structured security configuration and vector stores.',
    problem: 'The platform requires strongly-typed relational data for users, policies, audit logs, and key metadata — alongside high-cardinality access events that need fast analytical queries.',
    options: ['MySQL', 'MongoDB', 'PostgreSQL', 'Cassandra for events + PostgreSQL for config'],
    decision: 'PostgreSQL as the primary relational store. TimescaleDB extension for time-series access events. pgvector extension for ML embedding storage.',
    why: 'PostgreSQL\'s row-level security (RLS) aligns directly with Zero Trust — policies can be enforced at the database layer. pgcrypto for server-side hashing. TimescaleDB partitions audit events by time automatically.',
    tradeoffs: 'Single database engine manages multiple workload types. Requires careful indexing strategy. TimescaleDB adds operational complexity.',
    lessons: 'Choosing an extensible engine over a purpose-built one reduced the number of services to operate. PostgreSQL\'s extension ecosystem is a strong competitive advantage.',
    future: 'Evaluate moving audit event streams to Apache Druid for sub-second OLAP queries at scale.',
  },
  {
    id: 'messaging',
    title: 'Messaging System',
    summary: 'Selecting broker for streaming audit event logs and live alerts.',
    problem: 'Security audit events must be written durably, in order, at high throughput, without blocking the request path. Alert notifications need reliable delivery with dead-letter support.',
    options: ['RabbitMQ', 'Redis Streams', 'Apache Kafka', 'Direct PostgreSQL write'],
    decision: 'Apache Kafka for audit event ingestion. Kafka Connect for sinking events to PostgreSQL. Separate alert topic with consumer group for the Notification Service.',
    why: 'Kafka provides immutable, ordered, replay-capable event logs — a natural fit for security audit trails. Log compaction ensures the latest access state per resource is always available. Consumer groups allow the ML service and audit service to process events independently.',
    tradeoffs: 'Kafka adds significant operational complexity (ZooKeeper/KRaft, partition management). Minimum 3-broker setup for fault tolerance.',
    lessons: 'Separating the write path (Kafka producer in the Gateway) from the read path (consumers in downstream services) eliminated write-time blocking that was causing auth latency spikes.',
    future: 'Evaluate Confluent Schema Registry to enforce Avro schemas on all security event topics.',
  },
  {
    id: 'caching',
    title: 'Caching Strategy',
    summary: 'Caching validation states and security keys.',
    problem: 'Every request to the Security Gateway triggers token validation, policy lookup, and rate limit checks. Hitting PostgreSQL on every check adds 20-40ms of latency per request.',
    options: ['In-memory cache (ConcurrentHashMap)', 'Ehcache (local)', 'Redis (distributed)', 'Caffeine + Redis two-level cache'],
    decision: 'Redis as the primary distributed cache. Caffeine as an in-process L1 cache with 5-second TTL for hot token validation results.',
    why: 'Redis cache stores: public key sets (JWKS), decoded token claims, policy rule snapshots, rate limit counters (sliding window), and token blacklist membership. Caffeine L1 cache reduces Redis round-trips for high-frequency repeated requests.',
    tradeoffs: 'Two-level caching adds cache invalidation complexity. Stale policy rules can persist for up to 5 seconds in the L1 cache.',
    lessons: 'Introducing Caffeine as an L1 cache reduced Redis round-trips by ~65% under load, bringing gateway p99 latency from 45ms to under 12ms.',
    future: 'Implement cache invalidation via Kafka events when policy rules are updated, eliminating the TTL-based stale window.',
  },
  {
    id: 'microservices',
    title: 'Microservices Design',
    summary: 'Dividing gateway layers and ML analysis modules.',
    problem: 'A monolithic security service becomes a single point of failure and a deployment bottleneck — any update to the ML model requires redeploying the entire auth system.',
    options: ['Modular monolith', 'Service-per-domain microservices', 'Sidecar proxy pattern (Envoy)', 'API Gateway + backend microservices'],
    decision: 'Domain-driven microservices: Auth Service, Data Access Gateway, Policy Engine, Audit Service, Notification Service, AI Threat Engine (Python/FastAPI), ML Anomaly Service (Python/FastAPI).',
    why: 'Separating the AI/ML services into Python-based FastAPI microservices allows independent model retraining and deployment. Java Spring Boot services handle transactional, low-latency operations. Each service owns its data store.',
    tradeoffs: 'Distributed tracing, inter-service auth, and network overhead become non-trivial engineering concerns. 7 services to deploy, monitor, and scale independently.',
    lessons: 'Strict bounded contexts made the system easier to reason about during security reviews. Each service\'s threat surface is isolated — a vulnerability in the Notification Service cannot escalate to the Auth Service.',
    future: 'Introduce a service mesh (Istio) for mTLS between services, removing the need to pass JWTs between internal services.',
  },
  {
    id: 'encryption',
    title: 'Encryption Strategy',
    summary: 'Envelope encryption key management policies.',
    problem: 'Sensitive data at rest must be encrypted with per-record keys to limit blast radius if a key is compromised. Key storage and rotation must not require re-encrypting all records.',
    options: ['AES-256-GCM with a single application key', 'Field-level encryption with per-column keys', 'Envelope encryption with a Key Encryption Key (KEK)', 'Hardware Security Module (HSM) backed keys'],
    decision: 'Envelope encryption: each record encrypted with a unique Data Encryption Key (DEK). DEKs are encrypted with a master Key Encryption Key (KEK) stored in a dedicated Key Management Service.',
    why: 'Rotating the KEK only requires re-encrypting the DEKs, not the data. DEK compromise exposes only one record. AES-256-GCM provides authenticated encryption, detecting tampering.',
    tradeoffs: 'Two-layer key unwrapping adds latency to every decryption operation. Key Management Service becomes a critical dependency.',
    lessons: 'Envelope encryption is the industry standard pattern for exactly this reason — the blast radius of key compromise is bounded by design.',
    future: 'Integrate with AWS KMS or HashiCorp Vault to replace the custom Key Management Service with a battle-tested implementation.',
  },
  {
    id: 'zero-trust',
    title: 'Zero Trust Implementation',
    summary: 'Defining attribute-based access limits and dynamic checks.',
    problem: '"Trust but verify" perimeter security fails once an attacker is inside the network. Zero Trust requires every access request to be verified regardless of network location.',
    options: ['RBAC only (role-based)', 'RBAC + ABAC hybrid', 'Policy-as-code with OPA (Open Policy Agent)', 'Full Zero Trust with continuous re-authorization'],
    decision: 'RBAC for coarse-grained role assignment + ABAC for fine-grained contextual evaluation. Policy rules stored in PostgreSQL, cached in Redis, evaluated in the Policy Engine service.',
    why: 'ABAC enables dynamic decisions based on real-time attributes: user location, time of day, device type, data classification level, and anomaly score from the ML service. This eliminates implicit trust based on network location.',
    tradeoffs: 'Policy evaluation adds 3-8ms of latency per request. Policy rule management requires a dedicated admin interface.',
    lessons: 'The hardest part of Zero Trust is not the technical implementation — it\'s defining what constitutes a "legitimate" access pattern for each resource type.',
    future: 'Integrate Open Policy Agent (OPA) as the policy evaluation engine to support declarative, version-controlled Rego policies.',
  },
  {
    id: 'ai-integration',
    title: 'AI Integration',
    summary: 'Connecting LLMs and vector indexing stores.',
    problem: 'Security analysts need to investigate anomalous access patterns quickly. Natural language querying of audit logs and AI-generated incident summaries reduce investigation time.',
    options: ['Custom-trained classification model only', 'LLM with RAG over audit logs', 'Rule-based alert system', 'LangChain agent with tool-calling'],
    decision: 'LangChain-based RAG pipeline: audit events indexed as vector embeddings in pgvector, LLM generates incident summaries and responds to natural language queries from analysts.',
    why: 'RAG grounds the LLM responses in actual audit data, eliminating hallucination risk for security-critical queries. Vector search finds semantically similar past incidents to assist triage.',
    tradeoffs: 'LLM inference adds latency (1-3 seconds per query). Vector index storage grows with audit log volume. LLM API calls introduce external service dependency.',
    lessons: 'Prompt engineering for security context is a specialized skill. Generic prompts produce generic analysis. Security-domain prompts with structured output formats dramatically improve analyst utility.',
    future: 'Fine-tune a dedicated security analysis model on the platform\'s own audit log corpus to reduce external LLM dependency.',
  },
  {
    id: 'deployment',
    title: 'Deployment Strategy',
    summary: 'Orchestrating services in containers.',
    problem: '7 heterogeneous microservices (Java + Python) with different scaling profiles, resource requirements, and deployment frequencies need a unified deployment model.',
    options: ['Manual Docker Compose (development only)', 'Docker Swarm', 'Kubernetes (self-managed)', 'Kubernetes + Helm charts'],
    decision: 'Docker Compose for local development. Kubernetes with Helm charts for staging and production. Each service has its own Helm chart with configurable replica counts and resource limits.',
    why: 'Kubernetes provides horizontal pod autoscaling, rolling deployments, self-healing, and service discovery. Helm charts make environment-specific configuration manageable without code duplication.',
    tradeoffs: 'Kubernetes adds significant operational overhead for a small team. The learning curve is steep — configuration errors can cause outages.',
    lessons: 'Writing Helm charts before the application is deployed forces you to think about configuration management early. Environment parity between local Docker Compose and Kubernetes prevented environment-specific bugs.',
    future: 'Implement GitOps with ArgoCD for declarative, version-controlled deployment management.',
  },
  {
    id: 'monitoring',
    title: 'Monitoring',
    summary: 'Audit log streaming and anomaly detection telemetry.',
    problem: 'Security incidents that are not detected in real time cause significantly greater damage. The platform must expose structured telemetry for both operational and security monitoring.',
    options: ['Application-level logging only', 'ELK Stack (Elasticsearch, Logstash, Kibana)', 'Prometheus + Grafana + Loki', 'Commercial APM (Datadog, NewRelic)'],
    decision: 'Prometheus for metrics collection. Grafana for dashboards. Loki for log aggregation. Spring Boot Actuator exposing `/metrics` endpoints. Custom security metrics: anomaly rate, policy denial rate, token rotation frequency.',
    why: 'Open-source stack avoids vendor lock-in. Prometheus has excellent Spring Boot integration via Micrometer. Security-specific metrics give the ML pipeline feedback on its own effectiveness.',
    tradeoffs: 'Self-hosted Prometheus + Grafana + Loki requires operational maintenance. Cardinality explosion risk with high-label metric series.',
    lessons: 'Treating security metrics as first-class observability data (not just application metrics) created a feedback loop that improved anomaly detection accuracy over time.',
    future: 'Integrate OpenTelemetry as the instrumentation standard across all services for vendor-neutral trace, metric, and log correlation.',
  },
];

/* ─────────────────────────────────────────────────
   REUSABLE COMPONENTS
───────────────────────────────────────────────── */

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span style={{
      fontSize: '10px', fontWeight: 700, color: 'var(--accent)',
      textTransform: 'uppercase', letterSpacing: '0.1em',
      fontFamily: 'var(--font-mono)',
    }}>
      {children}
    </span>
  );
}

function InfoCard({ icon, title, children }: { icon?: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div style={{
      padding: '20px 24px',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius)',
      background: 'var(--bg-secondary)',
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        {icon && <span style={{ color: 'var(--accent)' }}>{icon}</span>}
        <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text)' }}>{title}</span>
      </div>
      <div style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.7 }}>{children}</div>
    </div>
  );
}

function MetricRow({ label, value }: { label: string; value: string }) {
  return (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '10px 0', borderBottom: '1px solid var(--border)',
    }}>
      <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{label}</span>
      <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text)', fontFamily: 'var(--font-mono)' }}>{value}</span>
    </div>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span style={{
      fontSize: '11px', fontWeight: 600, padding: '3px 10px',
      borderRadius: '4px', background: 'var(--bg-card)',
      border: '1px solid var(--border)', color: 'var(--text-muted)',
      fontFamily: 'var(--font-mono)',
    }}>
      {children}
    </span>
  );
}

function CodeBlock({ children }: { children: React.ReactNode }) {
  return (
    <pre style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border-strong)',
      borderRadius: '6px',
      padding: '16px 20px',
      fontSize: '12px',
      color: 'var(--text-muted)',
      fontFamily: 'var(--font-mono)',
      overflowX: 'auto',
      lineHeight: 1.7,
      margin: 0,
    }}>
      <code>{children}</code>
    </pre>
  );
}

function FlowStep({ number, title, description }: { number: string; title: string; description: string }) {
  return (
    <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
      <div style={{
        width: '28px', height: '28px', borderRadius: '50%',
        background: 'var(--accent)', color: '#fff',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '11px', fontWeight: 700, flexShrink: 0,
        fontFamily: 'var(--font-mono)',
      }}>{number}</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', paddingTop: '4px' }}>
        <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text)' }}>{title}</span>
        <span style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.6 }}>{description}</span>
      </div>
    </div>
  );
}

function TableRow({ cells, isHeader }: { cells: string[]; isHeader?: boolean }) {
  return (
    <tr>
      {cells.map((cell, i) => (
        <td key={i} style={{
          padding: '10px 14px',
          borderBottom: '1px solid var(--border)',
          fontSize: isHeader ? '11px' : '12px',
          fontWeight: isHeader ? 700 : 400,
          color: isHeader ? 'var(--text-dim)' : (i === 0 ? 'var(--text)' : 'var(--text-muted)'),
          textTransform: isHeader ? 'uppercase' : 'none',
          letterSpacing: isHeader ? '0.05em' : 'normal',
          fontFamily: i === 0 ? 'var(--font-mono)' : 'inherit',
          background: isHeader ? 'var(--bg-card)' : 'transparent',
        }}>
          {cell}
        </td>
      ))}
    </tr>
  );
}

function DocTable({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <div style={{ overflowX: 'auto', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <TableRow cells={headers} isHeader />
        </thead>
        <tbody>
          {rows.map((row, i) => <TableRow key={i} cells={row} />)}
        </tbody>
      </table>
    </div>
  );
}

/* ─────────────────────────────────────────────────
   SECTION COMPONENTS
───────────────────────────────────────────────── */

/* ── Executive Summary data ─────────────────────── */
const EXEC_SUMMARY = {
  projectName: 'AI-Powered Zero Trust Data Protection Platform',
  description:
    'An enterprise-grade microservices platform that protects sensitive data using Zero Trust principles, AI-powered threat detection, anomaly detection, and intelligent security analysis.',
  businessGoal:
    'Eliminate implicit trust in every data access request by enforcing context-aware authorization, encrypting records with per-record keys, and detecting behavioral anomalies before damage is done.',
  status: 'In Development',
  version: 'v0.1.0-alpha',
  duration: 'May 2024 — Present',
  githubUrl: 'https://github.com/saipranav22-commits',
};

const EXEC_INFO_CARDS = [
  {
    id: 'objective',
    icon: <CheckCircle size={15} />,
    title: 'Project Objective',
    field: 'What this platform sets out to achieve',
    value:
      'Build a production-grade backend security platform that enforces Zero Trust on every data access request, protects data at rest with envelope encryption, detects insider threats using ML, and provides AI-assisted incident investigation — without relying on any commercial security vendor.',
  },
  {
    id: 'problem',
    icon: <AlertTriangle size={15} />,
    title: 'Business Problem',
    field: 'The core engineering problem being solved',
    value:
      'Traditional perimeter-based security grants blanket trust once a user is inside the network. A single credential compromise gives an adversary unrestricted lateral access. There is no per-request authorization, no behavioral baseline, and no intelligent anomaly detection to stop them.',
  },
  {
    id: 'users',
    icon: <Eye size={15} />,
    title: 'Target Users',
    field: 'Who this platform is built for',
    value:
      'Backend engineers building secure data APIs. Security analysts investigating access anomalies. Platform teams enforcing data governance policies. Organizations handling sensitive regulated data who need Zero Trust enforcement without vendor lock-in.',
  },
  {
    id: 'outcomes',
    icon: <Zap size={15} />,
    title: 'Key Outcomes',
    field: 'What success looks like for this platform',
    value:
      'Every data access request evaluated against dynamic ABAC policies. Anomaly scores computed in real time. Behavioral anomalies flagged within seconds. Incident summaries generated by LLM. All access events stored in an immutable, queryable audit trail.',
  },
];

const QUICK_HIGHLIGHTS = [
  'Zero Trust Architecture',
  'RS256 JWT + Refresh Rotation',
  'ABAC + RBAC Policy Engine',
  'AES-256-GCM Envelope Encryption',
  'Isolation Forest Anomaly Detection',
  'LangChain RAG Pipeline',
  'pgvector Semantic Search',
  'Apache Kafka Audit Streaming',
  'TimescaleDB Time-Series Events',
  'Kubernetes + Helm Deployment',
  'Prometheus + Grafana Monitoring',
  '7 Microservices',
  'Java + Python Polyglot',
  'Docker Compose Dev Environment',
  'Row-Level Security (PostgreSQL RLS)',
];

function ExecSubHeading({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      fontSize: '11px', fontWeight: 700, color: 'var(--text-dim)',
      textTransform: 'uppercase', letterSpacing: '0.09em',
      fontFamily: 'var(--font-mono)', marginBottom: '14px',
    }}>
      {children}
    </div>
  );
}

function ExecDivider() {
  return <div style={{ borderTop: '1px solid var(--border)', margin: '0' }} />;
}

function TechBadge({ children, color }: { children: React.ReactNode; color?: string }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center',
      fontSize: '11px', fontWeight: 600,
      color: color ?? 'var(--text-muted)',
      background: color ? `${color}12` : 'var(--bg-card)',
      border: `1px solid ${color ? `${color}30` : 'var(--border)'}`,
      padding: '4px 12px', borderRadius: '4px',
      fontFamily: 'var(--font-mono)', whiteSpace: 'nowrap',
    }}>
      {children}
    </span>
  );
}

function FeatureChip({ children }: { children: React.ReactNode }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center',
      fontSize: '11px', fontWeight: 600,
      color: 'var(--text-muted)', background: 'var(--bg-card)',
      border: '1px solid var(--border)', padding: '5px 12px',
      borderRadius: '20px', fontFamily: 'var(--font-mono)',
      letterSpacing: '0.01em', whiteSpace: 'nowrap',
    }}>
      {children}
    </span>
  );
}

function ExecutiveSummarySection() {
  const visionCard = {
    title: "Zero Trust Architecture",
    description: "Implicit trust is eliminated. Every request must be dynamically authenticated, authorized within context, and continuously validated against anomalous behavioral models."
  };

  const capabilities = [
    { title: "Continuous Authentication", desc: "Access tokens validated on every request with refresh token rotation." },
    { title: "Context-Aware ABAC", desc: "Access decisions evaluated against user location, IP, time of day, and resource sensitivity." },
    { title: "Immutable Audit Trails", desc: "Non-blocking event logging streamed via Apache Kafka to guarantee delivery and order." },
    { title: "Real-time Anomaly Detection", desc: "Unsupervised machine learning models identifying irregular data access velocities and volumes." },
    { title: "AI-Assisted Investigation", desc: "Natural language query interface and LLM summarization of security alert details." },
    { title: "Cryptographic Data Protection", desc: "Envelope encryption wrapping records with unique keys to minimize exposure risk." }
  ];

  const milestones = [
    { phase: "Phase 1: Foundation", date: "May 2024", task: "Defined security architecture and implemented Spring Security filter chain with JWT authentication." },
    { phase: "Phase 2: Decoupled Streams", date: "June 2024", task: "Integrated Apache Kafka to ingest access events asynchronously, preventing write-path blocking." },
    { phase: "Phase 3: Anomaly detection", date: "July 2024", task: "Developed Isolation Forest ML pipeline to compute live request anomaly scores." },
    { phase: "Phase 4: AI & RAG", date: "August 2024 (Planned)", task: "Configure pgvector indexing and LangChain RAG pipeline for security analyst log search." }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '36px' }}>

      {/* Subsection 1: Executive Summary (Summary Panel) */}
      <div>
        <ExecSubHeading>1. Executive Summary</ExecSubHeading>
        <div style={{
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius)',
          background: 'var(--bg-secondary)',
          overflow: 'hidden',
        }}>
          {/* Panel Header */}
          <div style={{ padding: '28px 32px', borderBottom: '1px solid var(--border)' }}>
            <div style={{ marginBottom: '16px' }}>
              <span style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '11px',
                fontWeight: 700,
                color: '#f59e0b',
                background: 'rgba(245,158,11,0.08)',
                border: '1px solid rgba(245,158,11,0.25)',
                padding: '4px 10px',
                borderRadius: '20px',
                fontFamily: 'var(--font-mono)',
                letterSpacing: '0.05em',
              }}>
                <span style={{
                  width: '6px', height: '6px', borderRadius: '50%',
                  background: '#f59e0b',
                  display: 'inline-block',
                  animation: 'pulse 2s ease-in-out infinite',
                }} />
                {EXEC_SUMMARY.status}
              </span>
            </div>
            <h3 style={{
              fontSize: '22px',
              fontWeight: 800,
              color: 'var(--text)',
              letterSpacing: '-0.02em',
              lineHeight: 1.25,
              marginBottom: '12px',
            }}>
              {EXEC_SUMMARY.projectName}
            </h3>
            <p style={{
              fontSize: '14px',
              color: 'var(--text-muted)',
              lineHeight: 1.75,
              maxWidth: '640px',
              marginBottom: '0',
            }}>
              {EXEC_SUMMARY.description}
            </p>
          </div>

          {/* Business Goal row */}
          <div style={{
            padding: '20px 32px',
            borderBottom: '1px solid var(--border)',
            display: 'flex',
            flexDirection: 'column',
            gap: '6px',
          }}>
            <span style={{
              fontSize: '10px', fontWeight: 700,
              color: 'var(--text-dim)', textTransform: 'uppercase',
              letterSpacing: '0.09em', fontFamily: 'var(--font-mono)',
            }}>
              Business Goal
            </span>
            <p style={{
              fontSize: '13px',
              color: 'var(--text-muted)',
              lineHeight: 1.7,
              margin: 0,
            }}>
              {EXEC_SUMMARY.businessGoal}
            </p>
          </div>

          {/* Meta fields row */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            borderBottom: '1px solid var(--border)',
          }}>
            {[
              { label: 'Version', value: EXEC_SUMMARY.version, icon: <Code size={13} /> },
              { label: 'Duration', value: EXEC_SUMMARY.duration, icon: <Clock size={13} /> },
              { label: 'Architecture', value: '7 Microservices', icon: <Server size={13} /> },
            ].map((meta, i) => (
              <div
                key={meta.label}
                style={{
                  padding: '16px 24px',
                  borderRight: i < 2 ? '1px solid var(--border)' : 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px',
                }}
              >
                <span style={{
                  fontSize: '10px', fontWeight: 700, color: 'var(--text-dim)',
                  textTransform: 'uppercase', letterSpacing: '0.08em',
                  fontFamily: 'var(--font-mono)',
                  display: 'flex', alignItems: 'center', gap: '5px',
                }}>
                  <span style={{ color: 'var(--accent)' }}>{meta.icon}</span>
                  {meta.label}
                </span>
                <span style={{
                  fontSize: '13px', fontWeight: 600, color: 'var(--text)',
                  fontFamily: 'var(--font-mono)',
                }}>
                  {meta.value}
                </span>
              </div>
            ))}
          </div>

          {/* Action buttons row */}
          <div style={{ padding: '18px 28px', display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
            <a
              href={EXEC_SUMMARY.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="exec-github-btn"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '7px',
                padding: '8px 18px', borderRadius: '6px',
                background: 'var(--text)', color: 'var(--bg)',
                fontWeight: 700, fontSize: '13px', textDecoration: 'none',
                letterSpacing: '-0.01em',
              }}
            >
              <GitBranch size={14} />
              GitHub Repository
            </a>
            <button
              id="exec-docs-btn"
              onClick={() => {
                const el = document.getElementById('architecture');
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '7px',
                padding: '8px 18px', borderRadius: '6px',
                border: '1px solid var(--border-strong)',
                background: 'transparent', color: 'var(--text)',
                fontWeight: 600, fontSize: '13px', cursor: 'pointer',
                fontFamily: 'inherit',
              }}
            >
              <FileText size={14} />
              Architecture
            </button>
            <button
              id="exec-demo-btn"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '7px',
                padding: '8px 18px', borderRadius: '6px',
                border: '1px solid var(--border)',
                background: 'transparent', color: 'var(--text-dim)',
                fontWeight: 600, fontSize: '13px', cursor: 'not-allowed',
                fontFamily: 'inherit',
              }}
              disabled
              title="Demo not yet available"
            >
              <Cpu size={14} />
              Live Demo
              <span style={{
                fontSize: '9px', fontWeight: 700,
                color: 'var(--text-dim)',
                border: '1px solid var(--border)',
                borderRadius: '4px',
                padding: '1px 5px',
                fontFamily: 'var(--font-mono)',
                marginLeft: '2px',
              }}>
                SOON
              </span>
            </button>
          </div>
        </div>
      </div>

      <ExecDivider />

      {/* Subsection 2: Project Vision */}
      <div>
        <ExecSubHeading>2. Project Vision</ExecSubHeading>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
          <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.8, margin: 0 }}>
            To engineer a state-of-the-art backend framework where data security is built into the request path rather than relying on host boundaries. The vision is to ensure that data is self-protecting. No matter where a request originates, it must pass contextual authentication checks and behavioral profiling models before access is granted.
          </p>
          <InfoCard icon={<Shield size={14} />} title={visionCard.title}>
            {visionCard.description}
          </InfoCard>
        </div>
      </div>

      <ExecDivider />

      {/* Subsection 3: Business Problem */}
      <div>
        <ExecSubHeading>3. Business Problem</ExecSubHeading>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
          <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.8, margin: 0 }}>
            Traditional security relies on perimeter firewalls. Once inside, credentials grant implicit lateral access. If a user account is compromised, the system has no built-in mechanism to recognize anomalies in data request size, time, or location, exposing sensitive resources to silent extraction.
          </p>
          <InfoCard icon={<AlertTriangle size={14} />} title="Perimeter Failure Vector">
            Perimeter defenses fail when user keys, API credentials, or internal servers are hijacked. Static authentication models do not recheck access criteria within a session.
          </InfoCard>
        </div>
      </div>

      <ExecDivider />

      {/* Subsection 4: Solution Overview */}
      <div>
        <ExecSubHeading>4. Solution Overview</ExecSubHeading>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
          <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.8, margin: 0 }}>
            The platform secures data access through a polyglot microservice framework. Incoming queries must pass through a Spring Boot Security Gateway enforcing context-aware attributes (ABAC). Access events stream asynchronously through Apache Kafka to preserve low gateway latency, while downstream ML threat detectors compute anomaly indexes.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {[
              "Decoupled security logging via Kafka topic partitions.",
              "Continuous context validation evaluating geographical and time vectors.",
              "Asymmetrical cryptographically signed JWT keys with automated rotation."
            ].map((text, idx) => (
              <div key={idx} style={{ display: 'flex', gap: '8px', fontSize: '13px', color: 'var(--text-muted)' }}>
                <span style={{ color: 'var(--accent)', fontWeight: 'bold' }}>•</span>
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ExecDivider />

      {/* Subsection 5: Target Users */}
      <div>
        <ExecSubHeading>5. Target Users</ExecSubHeading>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px' }}>
          {[
            { title: "Security & Incident Response", desc: "Analysts requiring natural language query interfaces to search structured logs and generate prompt incident summaries." },
            { title: "Application Developers", desc: "Engineers needing a unified security framework to enforce permissions on data endpoints without custom code." },
            { title: "Data Compliance Auditors", desc: "Compliance teams demanding immutable, chronologically ordered access trails to satisfy regulatory requirements." }
          ].map((user, idx) => (
            <div key={idx} style={{ padding: '16px 20px', border: '1px solid var(--border)', borderRadius: 'var(--radius)', background: 'var(--bg-secondary)' }}>
              <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text)', marginBottom: '6px' }}>{user.title}</div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.6 }}>{user.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <ExecDivider />

      {/* Subsection 6: Key Capabilities */}
      <div>
        <ExecSubHeading>6. Key Capabilities</ExecSubHeading>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
          {capabilities.map((cap, idx) => (
            <div key={idx} style={{
              padding: '16px 20px', border: '1px solid var(--border)', borderRadius: 'var(--radius)',
              background: 'var(--bg-card)', display: 'flex', gap: '12px'
            }}>
              <div style={{ color: 'var(--accent)', fontSize: '14px', fontWeight: 'bold' }}>✓</div>
              <div>
                <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text)', marginBottom: '4px' }}>{cap.title}</div>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.6 }}>{cap.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ExecDivider />

      {/* Subsection 7: Technology Stack Overview */}
      <div>
        <ExecSubHeading>7. Technology Stack Overview</ExecSubHeading>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {[
            { label: "Backend Core", items: ["Java", "Spring Boot", "Spring Security"] },
            { label: "Data & Vectors", items: ["PostgreSQL (with RLS)", "pgvector", "Redis"] },
            { label: "Event Ingestion", items: ["Apache Kafka", "Kafka Connect"] },
            { label: "Machine Learning & AI", items: ["Python", "FastAPI", "LangChain", "Isolation Forest"] },
            { label: "Infrastructure", items: ["Docker", "Kubernetes", "Helm"] }
          ].map((stack, idx) => (
            <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <div style={{ width: '150px', fontSize: '12px', fontWeight: 700, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>{stack.label}</div>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {stack.items.map(tech => (
                  <TechBadge key={tech}>{tech}</TechBadge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <ExecDivider />

      {/* Subsection 8: Business Impact */}
      <div>
        <ExecSubHeading>8. Business Impact</ExecSubHeading>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
          {[
            { title: "Risk Mitigation", desc: "Envelope encryption isolates database compromise. A single compromised encryption key exposes only one record instead of the entire table." },
            { title: "Shorter Threat Response Window", desc: "Asynchronous ML scoring flags anomalous behavioral deviations, alerting operations before critical data exfiltration occurs." },
            { title: "Vendor Independence", desc: "The platform uses open-source components and standard protocols (OAuth2, OIDC) to avoid proprietary vendor licensing costs." }
          ].map((impact, idx) => (
            <div key={idx} style={{ padding: '16px 20px', border: '1px solid var(--border)', borderRadius: 'var(--radius)', background: 'var(--bg-secondary)' }}>
              <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text)', marginBottom: '6px' }}>{impact.title}</div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.65 }}>{impact.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <ExecDivider />

      {/* Subsection 9: Engineering Highlights (Timeline Card) */}
      <div>
        <ExecSubHeading>9. Engineering Highlights</ExecSubHeading>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.8, margin: 0 }}>
            Building the platform required decoupling latency-critical steps from heavy security logging and ML computations. Local development is simplified via Docker Compose setups mapping inter-service networks.
          </p>
          
          {/* Timeline Card */}
          <div style={{
            border: '1px solid var(--border)', borderRadius: 'var(--radius)',
            background: 'var(--bg-secondary)', padding: '24px',
            display: 'flex', flexDirection: 'column', gap: '16px'
          }}>
            <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text)', borderBottom: '1px solid var(--border)', paddingBottom: '10px' }}>
              Project Milestone Timeline
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {milestones.map((mil, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                  <span style={{ fontSize: '11px', fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--accent)', width: '90px', flexShrink: 0, marginTop: '2px' }}>
                    {mil.date}
                  </span>
                  <div>
                    <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text)' }}>{mil.phase}</div>
                    <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px', lineHeight: 1.5 }}>{mil.task}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <ExecDivider />

      {/* Subsection 10: Project Status */}
      <div>
        <ExecSubHeading>10. Project Status</ExecSubHeading>
        <div style={{
          border: '1px solid var(--border)', borderRadius: 'var(--radius)',
          background: 'var(--bg-secondary)', padding: '20px 24px',
          display: 'flex', flexDirection: 'column', gap: '10px'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text)' }}>Current Milestone: Phase 3 (Anomaly Pipeline Validation)</span>
            <span style={{ fontSize: '12px', fontWeight: 600, color: '#f59e0b', fontFamily: 'var(--font-mono)' }}>Active</span>
          </div>
          <p style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.6, margin: 0 }}>
            The primary security filter chains, database envelope keys, and Kafka ingestion producers are operational. The current sprint focuses on verifying downstream ML pipeline anomalies in local integration tests.
          </p>
        </div>
      </div>

    </div>
  );
}

function Kw({ children }: { children: React.ReactNode }) {
  return (
    <span style={{ color: 'var(--text)', fontWeight: 700 }}>{children}</span>
  );
}

function BizCallout({ icon, color, title, children }: { icon: React.ReactNode; color: string; title: string; children: React.ReactNode }) {
  return (
    <div style={{
      padding: '20px 24px',
      border: `1px solid ${color}30`,
      borderLeft: `4px solid ${color}`,
      borderRadius: 'var(--radius)',
      background: `${color}08`,
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span style={{ color }}>{icon}</span>
        <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text)' }}>{title}</span>
      </div>
      <div style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.75 }}>{children}</div>
    </div>
  );
}

function BusinessProblemSection() {
  const challenges = [
    {
      num: '01',
      title: 'No Per-Request Authorization',
      severity: 'Critical',
      severityColor: '#ef4444',
      desc: 'Traditional systems authenticate once at login. Access decisions for individual data resources rely on static role assignments, not dynamic context evaluation.',
    },
    {
      num: '02',
      title: 'Unmonitored Data Access',
      severity: 'High',
      severityColor: '#f59e0b',
      desc: 'Access events are either not logged, or logged to append-only files that no one analyzes in real time. Anomalies go undetected for hours or days.',
    },
    {
      num: '03',
      title: 'Weak Encryption at Rest',
      severity: 'Critical',
      severityColor: '#ef4444',
      desc: 'Databases encrypted with a single application key mean a key compromise exposes every record. Key rotation requires rewriting the entire database.',
    },
    {
      num: '04',
      title: 'No Behavioral Baseline',
      severity: 'High',
      severityColor: '#f59e0b',
      desc: 'Static access policies cannot distinguish an employee accessing 100 records at 9am (normal) from the same employee accessing 100,000 records at midnight (suspicious).',
    },
    {
      num: '05',
      title: 'Manual Incident Investigation',
      severity: 'Medium',
      severityColor: '#3b82f6',
      desc: 'Security analysts must manually correlate logs across multiple systems. Mean Time To Investigate (MTTI) is measured in hours, not minutes.',
    },
  ];

  const successCriteria = [
    'Every data access request evaluated against dynamic ABAC policies — no static role-only decisions.',
    'Anomaly scores computed in real time using unsupervised ML on live access event streams.',
    'Behavioral anomalies flagged within seconds of detection — not discovered in post-mortem audits.',
    'Incident summaries generated by LLM for analyst-ready investigation starting points.',
    'All access events stored in an immutable, cryptographically ordered, queryable audit trail.',
    'Data encrypted with per-record unique keys — key compromise limited to a single record.',
    'Zero vendor lock-in — platform operates on open-source components and standard protocols.',
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '36px' }}>

      {/* ── 1. Business Context ───────────────────────────── */}
      <div>
        <ExecSubHeading>1. Business Context</ExecSubHeading>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.85, margin: 0 }}>
            Modern enterprise data environments operate under a fundamentally broken security assumption:
            <Kw> trust everything inside the network perimeter</Kw>. Once an adversary bypasses the firewall —
            through phishing, credential theft, or supply chain compromise — they gain unrestricted lateral
            movement across internal systems.
          </p>
          <BizCallout icon={<AlertTriangle size={14} />} color="#ef4444" title="The Core Problem">
            Traditional <Kw>perimeter-based security models</Kw> cannot distinguish between a legitimate employee
            accessing data normally and the same employee&apos;s account being used by an adversary at 3am from
            an unrecognized device. Both requests look <Kw>identical to a firewall</Kw>.
          </BizCallout>
        </div>
      </div>

      <ExecDivider />

      {/* ── 2. Existing Challenges ────────────────────────── */}
      <div>
        <ExecSubHeading>2. Existing Challenges</ExecSubHeading>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {challenges.map((c) => (
            <div key={c.num} style={{
              display: 'flex', gap: '16px', alignItems: 'flex-start',
              padding: '16px 20px',
              border: '1px solid var(--border)',
              borderLeft: `3px solid ${c.severityColor}`,
              borderRadius: '0 var(--radius) var(--radius) 0',
              background: 'var(--bg-secondary)',
            }}>
              <span style={{
                fontSize: '11px', fontWeight: 700, fontFamily: 'var(--font-mono)',
                color: c.severityColor, width: '26px', flexShrink: 0, marginTop: '2px',
              }}>
                {c.num}
              </span>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text)' }}>{c.title}</span>
                  <span style={{
                    fontSize: '10px', fontWeight: 700, padding: '2px 7px',
                    borderRadius: '4px', fontFamily: 'var(--font-mono)',
                    color: c.severityColor,
                    background: `${c.severityColor}12`,
                    border: `1px solid ${c.severityColor}30`,
                    letterSpacing: '0.05em',
                  }}>
                    {c.severity}
                  </span>
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.65 }}>{c.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ExecDivider />

      {/* ── 3. Why Current Solutions Fall Short ──────────── */}
      <div>
        <ExecSubHeading>3. Why Current Solutions Fall Short</ExecSubHeading>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.75, margin: 0 }}>
            Existing security frameworks address <Kw>parts</Kw> of the problem but fail to provide a unified,
            developer-controlled solution that combines <Kw>Zero Trust enforcement</Kw>, encryption, and AI-powered
            analysis in a single coherent platform.
          </p>
          <DocTable
            headers={['Solution', 'What It Addresses', 'Critical Gap']}
            rows={[
              ['VPN / Firewall', 'Network perimeter protection', 'Grants blanket trust once inside — no per-request authorization'],
              ['RBAC-only Systems', 'Coarse-grained role assignment', 'Cannot evaluate dynamic context (time, location, anomaly score)'],
              ['SIEM Platforms', 'Log aggregation and alerting', 'Reactive, not preventive. High false positive rate. Requires expert tuning.'],
              ['Cloud IAM (AWS/GCP)', 'Resource-level permissions', 'Vendor lock-in. No behavioral ML layer. No application-level Zero Trust.'],
              ['Commercial DLP Tools', 'Data loss prevention policies', 'Expensive. Black-box rule engines. No developer control over policy logic.'],
              ['Tutorial Auth Systems', 'Basic JWT authentication', 'No token rotation, no anomaly detection, no encryption, no audit trail.'],
            ]}
          />
          <BizCallout icon={<Zap size={14} />} color="#7c3aed" title="What This Platform Does Differently">
            This platform is <Kw>designed and controlled by the engineer building it</Kw> — every layer from
            token rotation policy to ML model training is transparent, explainable, and extensible.
            It combines <Kw>Zero Trust enforcement</Kw> + <Kw>envelope encryption</Kw> + <Kw>behavioral ML</Kw> + <Kw>LLM incident
            analysis</Kw> in a single cohesive architecture, without vendor dependency.
          </BizCallout>
        </div>
      </div>

      <ExecDivider />

      {/* ── 4. Project Objective ──────────────────────────── */}
      <div>
        <ExecSubHeading>4. Project Objective</ExecSubHeading>
        <InfoCard icon={<CheckCircle size={14} />} title="What This Platform Sets Out to Achieve">
          Build a <Kw>production-grade backend security platform</Kw> that enforces Zero Trust on every data access
          request, protects data at rest with <Kw>envelope encryption</Kw>, detects insider threats using <Kw>ML</Kw>,
          and provides AI-assisted incident investigation — without relying on any commercial security vendor.
        </InfoCard>
      </div>

      <ExecDivider />

      {/* ── 5. Expected Outcomes ─────────────────────────── */}
      <div>
        <ExecSubHeading>5. Expected Outcomes</ExecSubHeading>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '12px' }}>
          {[
            { icon: <Shield size={13} />, label: 'Every data access request evaluated against dynamic ABAC policies.' },
            { icon: <Activity size={13} />, label: 'Anomaly scores computed in real time on live event streams.' },
            { icon: <Zap size={13} />, label: 'Behavioral anomalies flagged within seconds, not post-mortem audits.' },
            { icon: <Eye size={13} />, label: 'Incident summaries generated by LLM for analyst investigation.' },
            { icon: <Database size={13} />, label: 'All access events in an immutable, queryable audit trail.' },
            { icon: <Key size={13} />, label: 'Per-record encryption keys — single key compromise affects one record.' },
          ].map((item, idx) => (
            <div key={idx} style={{
              display: 'flex', gap: '10px', alignItems: 'flex-start',
              padding: '14px 16px',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius)',
              background: 'var(--bg-secondary)',
            }}>
              <span style={{ color: 'var(--accent)', marginTop: '1px', flexShrink: 0 }}>{item.icon}</span>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.6 }}>{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      <ExecDivider />

      {/* ── 6. Key Engineering Challenges ────────────────── */}
      <div>
        <ExecSubHeading>6. Key Engineering Challenges</ExecSubHeading>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {DECISIONS.map((d) => (
            <div key={d.id} style={{
              padding: '16px 20px',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius)',
              background: 'var(--bg-secondary)',
            }}>
              <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--accent)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '6px' }}>
                {d.title}
              </div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.65 }}>{d.problem}</div>
            </div>
          ))}
        </div>
      </div>

      <ExecDivider />

      {/* ── 7. Success Criteria ───────────────────────────── */}
      <div>
        <ExecSubHeading>7. Success Criteria</ExecSubHeading>
        <div style={{
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius)',
          background: 'var(--bg-secondary)',
          overflow: 'hidden',
        }}>
          <div style={{
            padding: '12px 20px',
            borderBottom: '1px solid var(--border)',
            fontSize: '11px', fontWeight: 700,
            color: 'var(--text-dim)', textTransform: 'uppercase',
            letterSpacing: '0.08em', fontFamily: 'var(--font-mono)',
          }}>
            Platform Success Criteria
          </div>
          {successCriteria.map((criterion, idx) => (
            <div key={idx} style={{
              display: 'flex', gap: '12px', alignItems: 'flex-start',
              padding: '12px 20px',
              borderBottom: idx < successCriteria.length - 1 ? '1px solid var(--border)' : 'none',
            }}>
              <span style={{ color: '#22c55e', fontSize: '13px', flexShrink: 0, marginTop: '1px' }}>✓</span>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.65 }}>{criterion}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

function ExistingSolutionsSection() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <p style={{ fontSize: '15px', color: 'var(--text-muted)', lineHeight: 1.8 }}>
        Existing security frameworks address parts of the problem but fail to provide a unified, 
        developer-controlled solution that combines Zero Trust enforcement, encryption, and AI-powered 
        analysis in a single coherent platform.
      </p>

      <DocTable
        headers={['Solution', 'What It Addresses', 'Critical Gap']}
        rows={[
          ['VPN / Firewall', 'Network perimeter protection', 'Grants blanket trust once inside — no per-request authorization'],
          ['RBAC-only Systems', 'Coarse-grained role assignment', 'Cannot evaluate dynamic context (time, location, anomaly score)'],
          ['SIEM Platforms', 'Log aggregation and alerting', 'Reactive, not preventive. High false positive rate. Requires expert tuning.'],
          ['Cloud IAM (AWS/GCP)', 'Resource-level permissions', 'Vendor lock-in. No behavioral ML layer. No application-level Zero Trust.'],
          ['Commercial DLP Tools', 'Data loss prevention policies', 'Expensive. Black-box rule engines. No developer control over policy logic.'],
          ['Tutorial Auth Systems', 'Basic JWT authentication', 'No token rotation, no anomaly detection, no encryption, no audit trail.'],
        ]}
      />

      <InfoCard icon={<Zap size={14} />} title="What This Platform Does Differently">
        This platform is designed and controlled by the engineer building it — every layer from 
        token rotation policy to ML model training is transparent, explainable, and extensible. 
        It combines Zero Trust enforcement + envelope encryption + behavioral ML + LLM incident 
        analysis in a single cohesive architecture, without vendor dependency.
      </InfoCard>
    </div>
  );
}

function ArchitectureSection() {
  const [activeTab, setActiveTab] = useState('Overview');
  const [zoom, setZoom] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  const TABS = ['Overview', 'Microservices', 'Request Flow', 'Database', 'Kafka', 'Deployment'];

  const TAB_CONTENT: Record<string, { title: string; lines: string[] }> = {
    'Overview': {
      title: 'High-Level Platform Architecture',
      lines: [
        '┌─────────────────────────────────────────────────────────────┐',
        '│                    CLIENT LAYER                             │',
        '│  React Frontend / REST Client / Mobile App                 │',
        '└──────────────────────┬──────────────────────────────────────┘',
        '                       │ HTTPS',
        '┌──────────────────────▼──────────────────────────────────────┐',
        '│              API GATEWAY (Spring Cloud)                      │',
        '│  Rate Limiting · JWT Validation · Route Dispatch            │',
        '└──────┬────────────┬────────────┬─────────────┬─────────────┘',
        '       │            │            │             │',
        '  Auth Svc    Policy Engine  Data Gateway   AI Threat Engine',
        ' (Spring)     (Spring)       (Spring)       (FastAPI)',
        '       │            │            │             │',
        '  PostgreSQL    Redis Cache   Kafka Bus    ML Anomaly Svc',
        '   (Users)     (Policies)    (Events)      (FastAPI)',
        '                                │',
        '                          Audit Service',
        '                          (Spring + Loki)',
      ],
    },
    'Microservices': {
      title: 'Microservices Architecture',
      lines: [
        'SERVICE            LANGUAGE    PORT    RESPONSIBILITY',
        '─────────────────────────────────────────────────────────',
        'API Gateway        Java        8080    Auth filter, routing',
        'Auth Service       Java        8081    JWT issuance, refresh',
        'Policy Engine      Java        8082    ABAC/RBAC evaluation',
        'Data Gateway       Java        8083    Encrypted data access',
        'Audit Service      Java        8084    Event log storage',
        'AI Threat Engine   Python      8085    LLM incident analysis',
        'ML Anomaly Svc     Python      8086    Isolation Forest model',
        '',
        'INFRASTRUCTURE     TYPE        PORT    PURPOSE',
        '─────────────────────────────────────────────────────────',
        'PostgreSQL         DB          5432    Primary relational store',
        'Redis              Cache       6379    Token blacklist, policies',
        'Apache Kafka       Broker      9092    Audit event streaming',
        'Prometheus         Metrics     9090    Service telemetry',
        'Grafana            Dashboard   3000    Observability UI',
      ],
    },
    'Request Flow': {
      title: 'Data Access Request Flow',
      lines: [
        'CLIENT',
        '  │  POST /api/data/read { resourceId, context }',
        '  ▼',
        'API GATEWAY',
        '  │  1. Extract Bearer token from Authorization header',
        '  │  2. Validate JWT signature (RS256 public key from cache)',
        '  │  3. Check token blacklist (Redis O(1) lookup)',
        '  │  4. Apply rate limiting (sliding window counter)',
        '  ▼',
        'POLICY ENGINE',
        '  │  5. Load user roles and resource policy (Redis → PostgreSQL)',
        '  │  6. Evaluate ABAC attributes: time, location, anomaly score',
        '  │  7. Return allow/deny decision with audit context',
        '  ▼',
        'DATA GATEWAY',
        '  │  8. Retrieve encrypted record from PostgreSQL',
        '  │  9. Unwrap DEK using KEK from Key Management Service',
        '  │  10. Decrypt record with AES-256-GCM',
        '  │  11. Return plaintext to authorized caller',
        '  ▼',
        'KAFKA (async)',
        '  │  12. Publish AccessEvent to audit.events topic',
        '  │  13. ML Service consumes event for anomaly scoring',
        '  │  14. Audit Service persists to TimescaleDB',
      ],
    },
    'Database': {
      title: 'Database Architecture',
      lines: [
        'POSTGRESQL SCHEMA OVERVIEW',
        '─────────────────────────────────────────────',
        'users              (id, email, password_hash, created_at)',
        'roles              (id, name, description)',
        'user_roles         (user_id → roles, assigned_at)',
        'access_policies    (resource_id, policy_json, version)',
        'encrypted_records  (id, ciphertext, dek_encrypted, iv)',
        'encryption_keys    (id, kek_version, wrapped_dek, ttl)',
        'refresh_tokens     (id, user_id, token_hash, expires_at)',
        '',
        'TIMESCALEDB (time-series extension)',
        '─────────────────────────────────────────────',
        'access_events      (time, user_id, resource_id, decision,',
        '                    anomaly_score, context_json)',
        '-- Partitioned by time automatically',
        '-- Continuous aggregates for hourly/daily rollups',
        '',
        'PGVECTOR (vector extension)',
        '─────────────────────────────────────────────',
        'incident_embeddings (id, event_id, embedding VECTOR(1536),',
        '                     summary, created_at)',
        '-- Used by AI Threat Engine for similarity search',
      ],
    },
    'Kafka': {
      title: 'Kafka Event Topology',
      lines: [
        'TOPICS',
        '─────────────────────────────────────────────',
        'security.access.events   (partitions: 6, replication: 3)',
        '  → Key: userId  (guarantees per-user ordering)',
        '  → Producers: API Gateway, Data Gateway',
        '  → Consumers: Audit Service, ML Anomaly Service',
        '',
        'security.alerts          (partitions: 3, replication: 3)',
        '  → Producers: ML Anomaly Service',
        '  → Consumers: Notification Service, AI Threat Engine',
        '',
        'security.policy.updates  (partitions: 1, replication: 3)',
        '  → Producers: Policy Admin Service',
        '  → Consumers: Policy Engine (cache invalidation)',
        '',
        'CONSUMER GROUPS',
        '─────────────────────────────────────────────',
        'audit-consumer-group     → Audit Service instances',
        'ml-consumer-group        → ML Anomaly Service instances',
        'alert-consumer-group     → Notification Service instances',
      ],
    },
    'Deployment': {
      title: 'Kubernetes Deployment Topology',
      lines: [
        'NAMESPACE: zero-trust-platform',
        '─────────────────────────────────────────────',
        'api-gateway         Deployment  replicas: 2  cpu: 500m  mem: 512Mi',
        'auth-service        Deployment  replicas: 2  cpu: 300m  mem: 256Mi',
        'policy-engine       Deployment  replicas: 2  cpu: 300m  mem: 256Mi',
        'data-gateway        Deployment  replicas: 2  cpu: 500m  mem: 512Mi',
        'audit-service       Deployment  replicas: 1  cpu: 200m  mem: 256Mi',
        'ai-threat-engine    Deployment  replicas: 1  cpu: 1000m mem: 1Gi',
        'ml-anomaly-service  Deployment  replicas: 1  cpu: 500m  mem: 512Mi',
        '',
        'STATEFUL SETS',
        '─────────────────────────────────────────────',
        'postgresql          StatefulSet replicas: 1  PVC: 20Gi',
        'redis               StatefulSet replicas: 1  PVC: 5Gi',
        'kafka               StatefulSet replicas: 3  PVC: 10Gi each',
        '',
        'INGRESS',
        '─────────────────────────────────────────────',
        'nginx-ingress → api-gateway:8080 (TLS termination)',
      ],
    },
  };

  const content = TAB_CONTENT[activeTab];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
        Interactive visualization of the platform architecture. Select a view from the toolbar.
      </p>

      {/* Tab Toolbar */}
      <div style={{
        position: 'sticky', top: '64px', background: 'var(--bg)', zIndex: 50,
        padding: '8px 0', borderBottom: '1px solid var(--border)',
        display: 'flex', gap: '4px', overflowX: 'auto', whiteSpace: 'nowrap',
      }}>
        {TABS.map((tab) => (
          <button key={tab} onClick={() => setActiveTab(tab)} style={{
            padding: '6px 14px', borderRadius: '6px', fontSize: '12px', fontWeight: 600,
            background: activeTab === tab ? 'var(--bg-card)' : 'transparent',
            color: activeTab === tab ? 'var(--accent)' : 'var(--text-muted)',
            border: activeTab === tab ? '1px solid var(--border-strong)' : '1px solid transparent',
            cursor: 'pointer', fontFamily: 'inherit',
          }}>
            {tab}
          </button>
        ))}
      </div>

      {/* Canvas */}
      <div style={{
        position: 'relative',
        height: isFullscreen ? 'calc(100vh - 48px)' : '380px',
        background: 'var(--bg-secondary)', border: '1px solid var(--border-strong)',
        borderRadius: 'var(--radius)', overflow: 'auto',
        transition: 'height 0.25s',
        ...(isFullscreen ? { position: 'fixed', inset: '24px', zIndex: 999, background: 'var(--bg)' } : {}),
      }}>
        {/* Controls */}
        <div style={{
          position: 'absolute', top: '12px', right: '12px',
          display: 'flex', gap: '6px', background: 'var(--bg-card)',
          border: '1px solid var(--border-strong)', padding: '4px', borderRadius: '6px', zIndex: 10,
        }}>
          <button onClick={() => setZoom(z => Math.min(z + 0.2, 2))} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '4px', display: 'flex' }} title="Zoom In"><ZoomIn size={14} /></button>
          <button onClick={() => setZoom(z => Math.max(z - 0.2, 0.5))} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '4px', display: 'flex' }} title="Zoom Out"><ZoomOut size={14} /></button>
          <button onClick={() => setZoom(1)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '4px', display: 'flex' }} title="Reset"><RotateCcw size={14} /></button>
          <button onClick={() => setIsFullscreen(!isFullscreen)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '4px', display: 'flex' }} title="Toggle Fullscreen"><Maximize2 size={14} /></button>
        </div>

        <div style={{ transform: `scale(${zoom})`, transformOrigin: 'top left', padding: '40px 24px 24px 24px', transition: 'transform 0.15s' }}>
          <div style={{ fontSize: '11px', color: 'var(--accent)', fontWeight: 700, marginBottom: '12px', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            {content.title}
          </div>
          <pre style={{
            fontSize: '12px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)',
            lineHeight: 1.6, margin: 0, whiteSpace: 'pre',
          }}>
            {content.lines.join('\n')}
          </pre>
        </div>
      </div>

      {isFullscreen && (
        <button onClick={() => setIsFullscreen(false)} style={{
          position: 'fixed', bottom: '36px', right: '36px', zIndex: 1000,
          background: 'var(--accent)', color: '#fff', border: 'none',
          borderRadius: '6px', padding: '8px 16px', cursor: 'pointer', fontWeight: 600, fontSize: '13px',
        }}>
          Exit Fullscreen
        </button>
      )}
    </div>
  );
}

function TechnologyDecisionsSection() {
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = DECISIONS.filter(d =>
    d.title.toLowerCase().includes(search.toLowerCase()) ||
    d.summary.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
        Important technical decisions made while designing the platform. Each decision documents
        the problem, options evaluated, final choice, and accepted tradeoffs.
      </p>

      <div style={{
        display: 'flex', alignItems: 'center', gap: '8px',
        padding: '10px 14px', borderRadius: 'var(--radius)',
        border: '1px solid var(--border-strong)', background: 'var(--bg-secondary)',
      }}>
        <Search size={16} style={{ color: 'var(--text-dim)' }} />
        <input type="text" placeholder="Search decisions..."
          value={search} onChange={(e) => setSearch(e.target.value)}
          style={{ background: 'none', border: 'none', outline: 'none', color: 'var(--text)', fontSize: '13px', width: '100%', fontFamily: 'inherit' }}
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {filtered.map((d) => {
          const isExpanded = expandedId === d.id;
          return (
            <div key={d.id} className="card" style={{ border: `1px solid ${isExpanded ? 'var(--accent)' : 'var(--border)'}`, transition: 'border-color 0.2s' }}>
              <div onClick={() => setExpandedId(isExpanded ? null : d.id)} style={{ padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', cursor: 'pointer', gap: '12px' }}>
                <div>
                  <h4 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text)', marginBottom: '4px' }}>{d.title}</h4>
                  <p style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.5 }}>{d.summary}</p>
                </div>
                <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', paddingTop: '2px' }}>
                  {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
              </div>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} style={{ overflow: 'hidden', borderTop: '1px solid var(--border)' }}>
                    <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px', background: 'var(--bg-secondary)' }}>
                      {[
                        { label: 'Problem', val: d.problem },
                        { label: 'Options Considered', val: d.options.join(' · ') },
                        { label: 'Final Decision', val: d.decision },
                        { label: 'Why This Choice', val: d.why },
                        { label: 'Tradeoffs', val: d.tradeoffs },
                        { label: 'Lessons Learned', val: d.lessons },
                        { label: 'Future Improvements', val: d.future },
                      ].map((item) => (
                        <div key={item.label} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                          <span style={{ fontSize: '10px', color: 'var(--accent)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', fontFamily: 'var(--font-mono)' }}>{item.label}</span>
                          <span style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.6 }}>{item.val}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div style={{ padding: '24px', textAlign: 'center', color: 'var(--text-dim)', fontSize: '13px' }}>No decisions match your search.</div>
        )}
      </div>
    </div>
  );
}

function DatabaseDesignSection() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
        PostgreSQL serves as the primary store with TimescaleDB for time-series audit events and 
        pgvector for ML embedding storage. Row-Level Security (RLS) enforces Zero Trust at the database layer.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <SectionLabel>Core Schema</SectionLabel>
        <CodeBlock>{`-- Users and identity
CREATE TABLE users (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email       TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,          -- BCrypt, cost factor 12
  is_active   BOOLEAN DEFAULT true,
  created_at  TIMESTAMPTZ DEFAULT now()
);

-- Role-based access
CREATE TABLE roles (id SERIAL PRIMARY KEY, name TEXT UNIQUE NOT NULL);
CREATE TABLE user_roles (user_id UUID REFERENCES users, role_id INT REFERENCES roles, PRIMARY KEY(user_id, role_id));

-- Refresh tokens (JWT rotation)
CREATE TABLE refresh_tokens (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID REFERENCES users ON DELETE CASCADE,
  token_hash  TEXT NOT NULL,           -- SHA-256 hash, never store raw
  expires_at  TIMESTAMPTZ NOT NULL,
  revoked     BOOLEAN DEFAULT false,
  created_at  TIMESTAMPTZ DEFAULT now()
);

-- Access policies (ABAC rules stored as JSONB)
CREATE TABLE access_policies (
  resource_id TEXT NOT NULL,
  policy      JSONB NOT NULL,          -- {conditions: [...], actions: [...]}
  version     INT DEFAULT 1,
  updated_at  TIMESTAMPTZ DEFAULT now(),
  PRIMARY KEY (resource_id)
);`}</CodeBlock>

        <SectionLabel>Encrypted Records Schema</SectionLabel>
        <CodeBlock>{`-- Envelope encryption: per-record DEK
CREATE TABLE encrypted_records (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  resource_type   TEXT NOT NULL,
  ciphertext      BYTEA NOT NULL,       -- AES-256-GCM encrypted payload
  iv              BYTEA NOT NULL,       -- 12-byte GCM initialization vector
  auth_tag        BYTEA NOT NULL,       -- 16-byte GCM authentication tag
  dek_id          UUID REFERENCES encryption_keys,
  created_by      UUID REFERENCES users,
  created_at      TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE encryption_keys (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  kek_version     INT NOT NULL,         -- Which KEK wrapped this DEK
  wrapped_dek     BYTEA NOT NULL,       -- DEK encrypted with KEK (AES-256)
  algorithm       TEXT DEFAULT 'AES-256-GCM',
  expires_at      TIMESTAMPTZ NOT NULL, -- DEK rotation schedule
  created_at      TIMESTAMPTZ DEFAULT now()
);`}</CodeBlock>

        <SectionLabel>TimescaleDB — Audit Events (Time-Series)</SectionLabel>
        <CodeBlock>{`-- TimescaleDB hypertable for high-volume access events
CREATE TABLE access_events (
  time          TIMESTAMPTZ NOT NULL,
  user_id       UUID NOT NULL,
  resource_id   TEXT NOT NULL,
  action        TEXT NOT NULL,          -- READ | WRITE | DELETE
  decision      TEXT NOT NULL,          -- ALLOW | DENY
  anomaly_score FLOAT,                  -- From ML service (0.0 - 1.0)
  ip_address    INET,
  user_agent    TEXT,
  context       JSONB                   -- Dynamic attributes for ABAC audit
);

SELECT create_hypertable('access_events', 'time');
-- Automatically partitions by month. Compression after 7 days.
-- Continuous aggregates for hourly summaries.`}</CodeBlock>

        <SectionLabel>Row-Level Security (Zero Trust at DB Layer)</SectionLabel>
        <CodeBlock>{`-- Enforce Zero Trust even at the database layer
ALTER TABLE encrypted_records ENABLE ROW LEVEL SECURITY;

CREATE POLICY record_owner_read ON encrypted_records
  FOR SELECT
  USING (created_by = current_setting('app.current_user_id')::UUID);

-- Service accounts bypass RLS with explicit BYPASSRLS role
-- Regular application users never have direct table access`}</CodeBlock>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
          <InfoCard icon={<Database size={14} />} title="Extensions Used">
            pgcrypto · TimescaleDB · pgvector · pg_stat_statements
          </InfoCard>
          <InfoCard icon={<Key size={14} />} title="Indexing Strategy">
            B-tree on user_id, resource_id. GIN index on policy JSONB. BRIN index on time-series events.
          </InfoCard>
        </div>
      </div>
    </div>
  );
}

function MicroservicesSection() {
  const services = [
    {
      name: 'API Gateway',
      lang: 'Java / Spring Cloud Gateway',
      port: '8080',
      icon: <Network size={14} />,
      responsibilities: [
        'JWT signature validation (RS256 public key)',
        'Token blacklist check via Redis',
        'Rate limiting (sliding window, Bucket4j)',
        'Route dispatch to downstream services',
        'Access event publishing to Kafka',
      ],
      deps: ['Redis (blacklist, JWKS cache)', 'Kafka (event producer)', 'Auth Service (JWKS endpoint)'],
    },
    {
      name: 'Auth Service',
      lang: 'Java / Spring Boot + Spring Security',
      port: '8081',
      icon: <Lock size={14} />,
      responsibilities: [
        'User registration with BCrypt (cost 12)',
        'JWT issuance (RS256, 15-min access tokens)',
        'Refresh token issuance and rotation',
        'Token revocation (blacklist update in Redis)',
        'JWKS endpoint for public key distribution',
      ],
      deps: ['PostgreSQL (users, refresh_tokens)', 'Redis (token blacklist)'],
    },
    {
      name: 'Policy Engine',
      lang: 'Java / Spring Boot',
      port: '8082',
      icon: <Shield size={14} />,
      responsibilities: [
        'RBAC role evaluation from PostgreSQL',
        'ABAC attribute-based policy evaluation',
        'Dynamic context evaluation (time, location, device)',
        'Anomaly score integration from ML Service',
        'Policy cache management in Redis',
      ],
      deps: ['PostgreSQL (access_policies, user_roles)', 'Redis (policy cache)', 'ML Anomaly Service'],
    },
    {
      name: 'Data Gateway',
      lang: 'Java / Spring Boot',
      port: '8083',
      icon: <Database size={14} />,
      responsibilities: [
        'Receives authorized data access requests',
        'Retrieves encrypted records from PostgreSQL',
        'Unwraps DEK using Key Management Service',
        'Decrypts with AES-256-GCM',
        'Returns plaintext to authorized caller',
      ],
      deps: ['PostgreSQL (encrypted_records, encryption_keys)', 'Key Management Service'],
    },
    {
      name: 'Audit Service',
      lang: 'Java / Spring Boot',
      port: '8084',
      icon: <Activity size={14} />,
      responsibilities: [
        'Consumes access events from Kafka',
        'Persists events to TimescaleDB hypertable',
        'Generates hourly access summaries',
        'Provides query API for incident investigation',
      ],
      deps: ['Kafka (access.events consumer)', 'PostgreSQL/TimescaleDB (access_events)'],
    },
    {
      name: 'AI Threat Engine',
      lang: 'Python / FastAPI + LangChain',
      port: '8085',
      icon: <Cpu size={14} />,
      responsibilities: [
        'Generates natural language incident summaries via LLM',
        'Vector similarity search for past incidents (pgvector)',
        'Responds to analyst natural language queries',
        'Indexes new security events as vector embeddings',
      ],
      deps: ['PostgreSQL/pgvector (incident_embeddings)', 'OpenAI API / Local LLM', 'LangChain'],
    },
    {
      name: 'ML Anomaly Service',
      lang: 'Python / FastAPI + scikit-learn',
      port: '8086',
      icon: <Eye size={14} />,
      responsibilities: [
        'Consumes access events from Kafka',
        'Computes anomaly scores (Isolation Forest model)',
        'Publishes high-score alerts to security.alerts topic',
        'Exposes model inference endpoint for Policy Engine',
      ],
      deps: ['Kafka (access.events consumer, alerts producer)', 'scikit-learn (Isolation Forest)'],
    },
  ];

  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
        Seven domain-driven microservices with strict bounded contexts. Java Spring Boot handles transactional,
        low-latency operations. Python FastAPI hosts the ML and AI services for independent model deployment.
      </p>

      {services.map((svc) => {
        const isExp = expandedId === svc.name;
        return (
          <div key={svc.name} className="card" style={{ border: `1px solid ${isExp ? 'var(--accent)' : 'var(--border)'}`, transition: 'border-color 0.2s' }}>
            <div onClick={() => setExpandedId(isExp ? null : svc.name)} style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{ color: 'var(--accent)' }}>{svc.icon}</span>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text)' }}>{svc.name}</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>{svc.lang} · :{svc.port}</div>
                </div>
              </div>
              <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                {isExp ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
            </div>
            <AnimatePresence>
              {isExp && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} style={{ overflow: 'hidden', borderTop: '1px solid var(--border)' }}>
                  <div style={{ padding: '20px', background: 'var(--bg-secondary)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div>
                      <SectionLabel>Responsibilities</SectionLabel>
                      <ul style={{ marginTop: '8px', paddingLeft: '0', listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        {svc.responsibilities.map(r => (
                          <li key={r} style={{ fontSize: '13px', color: 'var(--text-muted)', display: 'flex', gap: '8px' }}>
                            <span style={{ color: 'var(--accent)', marginTop: '1px' }}>→</span> {r}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <SectionLabel>Dependencies</SectionLabel>
                      <div style={{ marginTop: '8px', display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                        {svc.deps.map(d => <Tag key={d}>{d}</Tag>)}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

function AuthenticationFlowSection() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
        RS256 asymmetric JWT authentication with rotating refresh tokens. The private signing key
        never leaves the Auth Service. All downstream services verify tokens using the distributed public key.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <SectionLabel>Login Flow</SectionLabel>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {[
            ['01', 'Client Sends Credentials', 'POST /auth/login with email + password over HTTPS'],
            ['02', 'Password Verification', 'Auth Service loads user from PostgreSQL. BCrypt.verify() compares submitted password to stored hash (cost factor 12, ~200ms intentional delay).'],
            ['03', 'Access Token Issuance', 'Auth Service generates JWT signed with RSA private key (RS256). Payload: userId, roles, iat, exp (15 minutes). Token is never stored.'],
            ['04', 'Refresh Token Issuance', 'Secure random UUID generated. SHA-256 hash stored in refresh_tokens table. Raw token returned to client. 7-day expiry.'],
            ['05', 'Client Stores Tokens', 'Access token in memory (React state). Refresh token in HttpOnly Secure cookie. Never localStorage.'],
          ].map(([num, title, desc]) => <FlowStep key={num} number={num} title={title} description={desc} />)}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <SectionLabel>Token Refresh Flow (Rotation)</SectionLabel>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {[
            ['01', 'Client Sends Refresh Token', 'POST /auth/refresh with HttpOnly cookie. No Authorization header required.'],
            ['02', 'Hash and Lookup', 'Auth Service SHA-256 hashes the submitted token. Queries refresh_tokens WHERE token_hash = ? AND revoked = false AND expires_at > now().'],
            ['03', 'Rotation', 'Old refresh token immediately marked revoked = true. New refresh token generated and stored. New access token issued.'],
            ['04', 'Reuse Detection', 'If a revoked refresh token is submitted, ALL tokens for that user are immediately revoked — indicating token theft. User is forced to re-login.'],
          ].map(([num, title, desc]) => <FlowStep key={num} number={num} title={title} description={desc} />)}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <SectionLabel>Request Authorization (Gateway)</SectionLabel>
        <CodeBlock>{`// API Gateway JWT validation filter
public Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain) {
  String token = extractBearerToken(exchange.getRequest());
  
  // 1. Verify RS256 signature with cached public key
  Claims claims = Jwts.parserBuilder()
    .setSigningKey(getPublicKey())          // from Redis JWKS cache
    .setAllowedClockSkewSeconds(30)         // clock skew tolerance
    .build()
    .parseClaimsJws(token)
    .getBody();
  
  // 2. Check blacklist (O(1) Redis SISMEMBER)
  if (redisBlacklist.isMember(token)) {
    return unauthorized(exchange);
  }
  
  // 3. Propagate claims as headers to downstream services
  exchange.getRequest().mutate()
    .header("X-User-Id", claims.getSubject())
    .header("X-User-Roles", claims.get("roles").toString());
  
  return chain.filter(exchange);
}`}</CodeBlock>
      </div>
    </div>
  );
}

function ZeroTrustFlowSection() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
        Every data access request is evaluated against dynamic ABAC policies that combine role assignments,
        real-time context attributes, and behavioral anomaly scores. No request is trusted based on 
        network location alone.
      </p>

      <InfoCard icon={<Shield size={14} />} title="Zero Trust Principles Applied">
        Verify explicitly · Use least privilege access · Assume breach at every layer.
        Even internal service-to-service calls carry identity claims and are validated by the Policy Engine.
      </InfoCard>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <SectionLabel>ABAC Policy Evaluation Flow</SectionLabel>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {[
            ['01', 'Request Arrives at Policy Engine', 'Receives: userId, resourceId, action, requestContext (IP, device fingerprint, time, location)'],
            ['02', 'Role Load (RBAC Layer)', 'Loads user roles from Redis cache (fallback to PostgreSQL). Performs coarse-grained role check: does the user\'s role permit this action type at all?'],
            ['03', 'Policy Rule Evaluation (ABAC Layer)', 'Loads resource-specific access_policy from Redis. Evaluates each policy condition against the live request context.'],
            ['04', 'Anomaly Score Integration', 'Calls ML Anomaly Service endpoint: GET /score?userId={id}. Retrieves latest behavioral anomaly score (0.0–1.0). Score > 0.8 triggers step-up authentication requirement.'],
            ['05', 'Allow / Deny Decision', 'ALLOW if: role matches + all ABAC conditions pass + anomaly score < threshold. DENY if: any condition fails. Decision logged to Kafka.'],
          ].map(([num, title, desc]) => <FlowStep key={num} number={num} title={title} description={desc} />)}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <SectionLabel>Example ABAC Policy (JSONB)</SectionLabel>
        <CodeBlock>{`{
  "resource_id": "sensitive_financial_records",
  "conditions": [
    {
      "type": "role",
      "operator": "in",
      "value": ["ANALYST", "FINANCE_ADMIN"]
    },
    {
      "type": "time",
      "operator": "between",
      "value": ["08:00", "18:00"],
      "timezone": "UTC"
    },
    {
      "type": "anomaly_score",
      "operator": "lt",
      "value": 0.7
    },
    {
      "type": "location",
      "operator": "in",
      "value": ["IN", "SG"]           // ISO country codes
    }
  ],
  "actions": ["READ"],
  "effect": "ALLOW"
}`}</CodeBlock>
      </div>
    </div>
  );
}

function EncryptionFlowSection() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
        Envelope encryption with per-record Data Encryption Keys (DEKs) limits the blast radius of any 
        key compromise to a single record. AES-256-GCM provides authenticated encryption — detecting 
        any tampering with ciphertext before decryption.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <SectionLabel>Encryption Flow (Write Path)</SectionLabel>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {[
            ['01', 'Generate DEK', 'Data Gateway generates a cryptographically random 256-bit Data Encryption Key (DEK) using SecureRandom.'],
            ['02', 'Encrypt Data', 'Plaintext record encrypted with the DEK using AES-256-GCM. Generates a 12-byte random IV and a 16-byte authentication tag.'],
            ['03', 'Wrap DEK', 'DEK is encrypted with the current master Key Encryption Key (KEK) using AES-256 key wrapping (RFC 3394). Wrapped DEK stored in encryption_keys table.'],
            ['04', 'Store Ciphertext', 'ciphertext + IV + auth_tag + dek_id stored in encrypted_records. DEK is discarded from memory. Never stored in plaintext.'],
          ].map(([num, title, desc]) => <FlowStep key={num} number={num} title={title} description={desc} />)}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <SectionLabel>Decryption Flow (Read Path)</SectionLabel>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {[
            ['01', 'Retrieve Encrypted Record', 'Data Gateway fetches ciphertext, IV, auth_tag, and dek_id from PostgreSQL after policy evaluation approves the request.'],
            ['02', 'Unwrap DEK', 'Fetches wrapped_dek for the dek_id from encryption_keys. Contacts Key Management Service to unwrap using current KEK. Plaintext DEK returned in memory only.'],
            ['03', 'Decrypt and Verify', 'AES-256-GCM decryption with IV. GCM authentication tag verification confirms ciphertext has not been tampered with. Decryption fails if tag is invalid.'],
            ['04', 'Return Plaintext', 'Plaintext returned to caller over TLS. DEK zeroed from memory (Arrays.fill with 0s). Never written to disk or logged.'],
          ].map(([num, title, desc]) => <FlowStep key={num} number={num} title={title} description={desc} />)}
        </div>
      </div>

      <CodeBlock>{`// Envelope encryption implementation (Data Gateway)
public byte[] encryptRecord(byte[] plaintext) {
  // 1. Generate unique DEK
  byte[] dek = new byte[32];
  new SecureRandom().nextBytes(dek);
  
  // 2. AES-256-GCM encryption
  Cipher cipher = Cipher.getInstance("AES/GCM/NoPadding");
  byte[] iv = new byte[12];
  new SecureRandom().nextBytes(iv);
  cipher.init(Cipher.ENCRYPT_MODE, new SecretKeySpec(dek, "AES"),
              new GCMParameterSpec(128, iv));
  byte[] ciphertext = cipher.doFinal(plaintext);
  
  // 3. Wrap DEK with KEK (AES Key Wrap, RFC 3394)
  byte[] wrappedDek = keyManagementService.wrapKey(dek);
  
  // 4. Store and discard DEK
  saveEncryptedRecord(ciphertext, iv, wrappedDek);
  Arrays.fill(dek, (byte) 0);  // Zero DEK from memory
  
  return ciphertext;
}`}</CodeBlock>
    </div>
  );
}

function KafkaEventFlowSection() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
        Apache Kafka decouples the request execution path from audit logging, anomaly detection, and alerting.
        Security events are written durably in order, and multiple consumer groups process them independently.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <SectionLabel>Event Schema — AccessEvent</SectionLabel>
        <CodeBlock>{`// AccessEvent published to security.access.events
{
  "eventId":      "uuid-v4",
  "timestamp":    "2024-11-15T03:42:17.000Z",
  "userId":       "user-uuid",
  "resourceId":   "sensitive_financial_records",
  "action":       "READ",               // READ | WRITE | DELETE
  "decision":     "ALLOW",             // ALLOW | DENY
  "ipAddress":    "203.0.113.42",
  "userAgent":    "Mozilla/5.0...",
  "location":     "IN",
  "anomalyScore": 0.23,                 // At publish time (may be updated)
  "policyVersion": 7,                   // Which policy version evaluated
  "latencyMs":    8                     // Total policy evaluation latency
}`}</CodeBlock>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <SectionLabel>Topic Configuration</SectionLabel>
        <DocTable
          headers={['Topic', 'Partitions', 'Replication', 'Retention', 'Purpose']}
          rows={[
            ['security.access.events', '6', '3', '30 days', 'All access events, keyed by userId'],
            ['security.alerts', '3', '3', '90 days', 'High-anomaly alert notifications'],
            ['security.policy.updates', '1', '3', 'Compact', 'Policy change events for cache invalidation'],
          ]}
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <SectionLabel>Consumer Group Architecture</SectionLabel>
        {[
          {
            group: 'audit-consumer-group',
            consumer: 'Audit Service',
            lag: 'Acceptable: minutes',
            action: 'Persists events to TimescaleDB. Generates hourly rollup aggregates.',
          },
          {
            group: 'ml-consumer-group',
            consumer: 'ML Anomaly Service',
            lag: 'Target: < 5 seconds',
            action: 'Computes Isolation Forest anomaly score. Publishes alerts if score > 0.8.',
          },
          {
            group: 'alert-consumer-group',
            consumer: 'Notification Service',
            lag: 'Target: < 2 seconds',
            action: 'Sends real-time alerts to security analysts via webhook / email.',
          },
        ].map(cg => (
          <div key={cg.group} style={{ padding: '16px 20px', border: '1px solid var(--border)', borderRadius: 'var(--radius)', background: 'var(--bg-secondary)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text)', fontFamily: 'var(--font-mono)' }}>{cg.group}</span>
              <Tag>{cg.consumer}</Tag>
            </div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.6 }}>
              <strong>Target Lag:</strong> {cg.lag}<br />
              <strong>Action:</strong> {cg.action}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AIPipelineSection() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
        The AI Threat Engine uses Retrieval-Augmented Generation (RAG) to provide security analysts 
        with natural language access to audit logs, AI-generated incident summaries, and similarity 
        search over historical security events.
      </p>

      <InfoCard icon={<Cpu size={14} />} title="Why RAG over Fine-Tuning?">
        RAG grounds every LLM response in actual audit data from the platform's own database.
        This eliminates hallucination risk for security-critical queries. New audit events are immediately
        available for querying without retraining the model.
      </InfoCard>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <SectionLabel>RAG Pipeline Architecture</SectionLabel>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {[
            ['01', 'Event Ingestion', 'New access events from Kafka → AI Threat Engine (FastAPI). Structured event data converted to natural language description.'],
            ['02', 'Embedding Generation', 'LangChain calls OpenAI text-embedding-3-small (or local alternative). Each event summary converted to 1536-dimensional vector embedding.'],
            ['03', 'Vector Storage', 'Embeddings stored in PostgreSQL pgvector table (incident_embeddings). Enables cosine similarity search across all historical events.'],
            ['04', 'Analyst Query', 'Security analyst asks: "Show me all unusual READ events for financial records in the last 24 hours." Query converted to embedding.'],
            ['05', 'Similarity Search', 'pgvector retrieves top-K most similar past incidents. Retrieved context injected into LLM prompt as structured evidence.'],
            ['06', 'LLM Response Generation', 'LLM generates: natural language incident summary, risk assessment, recommended actions, similar past incidents. Streamed back to analyst.'],
          ].map(([num, title, desc]) => <FlowStep key={num} number={num} title={title} description={desc} />)}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <SectionLabel>LangChain Integration (Python)</SectionLabel>
        <CodeBlock>{`from langchain.chains import RetrievalQA
from langchain.vectorstores.pgvector import PGVector
from langchain.embeddings import OpenAIEmbeddings
from langchain.chat_models import ChatOpenAI

# Vector store backed by PostgreSQL pgvector
vectorstore = PGVector(
    connection_string=DATABASE_URL,
    embedding_function=OpenAIEmbeddings(),
    collection_name="incident_embeddings"
)

# RAG chain: retrieves relevant incidents, generates analysis
qa_chain = RetrievalQA.from_chain_type(
    llm=ChatOpenAI(model="gpt-4o-mini", temperature=0),
    retriever=vectorstore.as_retriever(
        search_type="similarity",
        search_kwargs={"k": 10}
    ),
    chain_type="stuff",
    return_source_documents=True
)

# Security-domain system prompt
SYSTEM_PROMPT = """You are a security analyst assistant with access to
audit logs from a Zero Trust data protection platform. 
Analyze the provided evidence and respond with:
1. Incident Summary
2. Risk Level (LOW/MEDIUM/HIGH/CRITICAL)
3. Recommended Actions
Only reference facts present in the provided context."""`}</CodeBlock>
      </div>
    </div>
  );
}

function MLPipelineSection() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
        The ML Anomaly Service uses an Isolation Forest model to detect statistically unusual 
        access patterns without requiring labeled training data. It learns what "normal" looks 
        like for each user and flags significant deviations in real time.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <SectionLabel>Why Isolation Forest?</SectionLabel>
        <InfoCard icon={<Eye size={14} />} title="Unsupervised Anomaly Detection">
          Isolation Forest requires no labeled "attack" examples — it identifies anomalies by 
          finding data points that are easy to isolate from the majority. This is ideal for 
          security: we cannot label attacks we haven't seen yet. The model trains on normal 
          access behavior and flags statistical outliers.
        </InfoCard>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <SectionLabel>Feature Engineering</SectionLabel>
        <DocTable
          headers={['Feature', 'Type', 'Description']}
          rows={[
            ['hour_of_day', 'Numeric (0-23)', 'Hour of the access request in UTC'],
            ['day_of_week', 'Numeric (0-6)', 'Day of week (0=Monday)'],
            ['records_accessed', 'Numeric', 'Count of records in a single session'],
            ['session_duration_sec', 'Numeric', 'Total session duration in seconds'],
            ['ip_country_encoded', 'Categorical (encoded)', 'ISO country code of IP address'],
            ['device_type_encoded', 'Categorical (encoded)', 'Desktop / Mobile / API Client'],
            ['unique_resources', 'Numeric', 'Number of distinct resources accessed'],
            ['failed_attempts_1h', 'Numeric', 'Failed access attempts in prior 1 hour'],
          ]}
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <SectionLabel>Training and Inference Pipeline</SectionLabel>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {[
            ['01', 'Data Collection', 'Consumes access_events from Kafka. Aggregates per-user session statistics. Initial training requires minimum 100 events per user for baseline.'],
            ['02', 'Feature Extraction', 'Python pipeline extracts 8 features per session. StandardScaler normalization applied. Per-user models trained to capture individual behavioral baselines.'],
            ['03', 'Model Training', 'IsolationForest(n_estimators=200, contamination=0.05). Trained offline on historical access events. Retrained weekly as access patterns evolve.'],
            ['04', 'Real-Time Scoring', 'New event arrives via Kafka → features extracted → model.predict() → anomaly_score (0.0–1.0). Score 0.8+ triggers alert.'],
            ['05', 'Score Distribution', 'Anomaly score published back to Kafka (security.access.events, same key). Policy Engine reads score on subsequent requests. AI Threat Engine uses score for RAG prioritization.'],
          ].map(([num, title, desc]) => <FlowStep key={num} number={num} title={title} description={desc} />)}
        </div>
      </div>

      <CodeBlock>{`from sklearn.ensemble import IsolationForest
from sklearn.preprocessing import StandardScaler
import numpy as np

class AnomalyDetector:
    def __init__(self):
        self.model = IsolationForest(
            n_estimators=200,
            contamination=0.05,    # Expect ~5% anomalous events
            random_state=42
        )
        self.scaler = StandardScaler()
    
    def train(self, access_events: list[dict]) -> None:
        features = self._extract_features(access_events)
        X = self.scaler.fit_transform(features)
        self.model.fit(X)
    
    def score(self, event: dict) -> float:
        features = self._extract_features([event])
        X = self.scaler.transform(features)
        # IsolationForest returns -1 (anomaly) or 1 (normal)
        # Convert to 0.0–1.0 score using decision_function
        raw_score = self.model.decision_function(X)[0]
        return float(np.clip(1 - (raw_score + 0.5), 0, 1))
    
    def _extract_features(self, events: list[dict]) -> np.ndarray:
        return np.array([[
            e['hour_of_day'], e['day_of_week'],
            e['records_accessed'], e['session_duration_sec'],
            e['ip_country_encoded'], e['device_type_encoded'],
            e['unique_resources'], e['failed_attempts_1h']
        ] for e in events])`}</CodeBlock>
    </div>
  );
}

function APIDocumentationSection() {
  const endpoints = [
    { method: 'POST', path: '/auth/register', auth: 'None', desc: 'Register a new user account' },
    { method: 'POST', path: '/auth/login', auth: 'None', desc: 'Authenticate and receive access + refresh tokens' },
    { method: 'POST', path: '/auth/refresh', auth: 'Refresh Cookie', desc: 'Rotate refresh token and issue new access token' },
    { method: 'POST', path: '/auth/logout', auth: 'Bearer JWT', desc: 'Revoke current tokens and blacklist access token' },
    { method: 'GET', path: '/auth/me', auth: 'Bearer JWT', desc: 'Return authenticated user profile and roles' },
    { method: 'GET', path: '/data/read/{resourceId}', auth: 'Bearer JWT', desc: 'Read and decrypt a protected resource (policy evaluated)' },
    { method: 'POST', path: '/data/write', auth: 'Bearer JWT', desc: 'Encrypt and store a new protected record' },
    { method: 'GET', path: '/policy/{resourceId}', auth: 'Bearer JWT + ADMIN', desc: 'Retrieve the ABAC policy for a resource' },
    { method: 'PUT', path: '/policy/{resourceId}', auth: 'Bearer JWT + ADMIN', desc: 'Update the ABAC policy for a resource' },
    { method: 'GET', path: '/audit/events', auth: 'Bearer JWT + ANALYST', desc: 'Query access events with filter parameters' },
    { method: 'GET', path: '/audit/events/user/{userId}', auth: 'Bearer JWT + ANALYST', desc: 'Get all access events for a specific user' },
    { method: 'POST', path: '/ai/query', auth: 'Bearer JWT + ANALYST', desc: 'Natural language security query via RAG pipeline' },
    { method: 'GET', path: '/ml/score/{userId}', auth: 'Internal only', desc: 'Get latest behavioral anomaly score for a user' },
    { method: 'GET', path: '/actuator/health', auth: 'None', desc: 'Service health check (Kubernetes liveness probe)' },
    { method: 'GET', path: '/actuator/metrics', auth: 'Prometheus scrape', desc: 'Prometheus metrics endpoint' },
  ];

  const methodColor: Record<string, string> = {
    GET: '#22c55e',
    POST: '#3b82f6',
    PUT: '#f59e0b',
    DELETE: '#ef4444',
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
        All endpoints follow RESTful conventions. Authentication uses Bearer JWT tokens in the
        Authorization header. Rate limiting is applied at the API Gateway (10 req/min per IP for auth,
        100 req/min per user for data endpoints).
      </p>

      <div style={{ overflowX: 'auto', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              {['Method', 'Endpoint', 'Auth', 'Description'].map(h => (
                <td key={h} style={{ padding: '10px 14px', background: 'var(--bg-card)', fontSize: '10px', fontWeight: 700, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: '1px solid var(--border)' }}>{h}</td>
              ))}
            </tr>
          </thead>
          <tbody>
            {endpoints.map((ep, i) => (
              <tr key={i}>
                <td style={{ padding: '10px 14px', borderBottom: '1px solid var(--border)' }}>
                  <span style={{ fontSize: '11px', fontWeight: 700, color: methodColor[ep.method] || 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{ep.method}</span>
                </td>
                <td style={{ padding: '10px 14px', borderBottom: '1px solid var(--border)', fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text)' }}>{ep.path}</td>
                <td style={{ padding: '10px 14px', borderBottom: '1px solid var(--border)', fontSize: '11px', color: 'var(--text-dim)' }}>{ep.auth}</td>
                <td style={{ padding: '10px 14px', borderBottom: '1px solid var(--border)', fontSize: '12px', color: 'var(--text-muted)' }}>{ep.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <SectionLabel>Example — POST /auth/login</SectionLabel>
        <CodeBlock>{`// Request
POST /auth/login
Content-Type: application/json

{
  "email": "analyst@company.com",
  "password": "secure_password"
}

// Response 200 OK
{
  "accessToken": "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...",
  "tokenType": "Bearer",
  "expiresIn": 900,           // 15 minutes in seconds
  "userId": "uuid-v4"
}
// Refresh token set as HttpOnly Secure cookie: refresh_token=...`}</CodeBlock>
      </div>
    </div>
  );
}

function DeploymentSection() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
        Docker Compose for local development. Kubernetes with Helm charts for production. 
        Each service is independently deployable with rolling updates and zero-downtime deployments.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
        <InfoCard icon={<Server size={14} />} title="Local Development">
          Docker Compose orchestrates all 7 services + PostgreSQL + Redis + Kafka.
          Single command: <code style={{ fontFamily: 'var(--font-mono)', fontSize: '11px' }}>docker-compose up</code>
        </InfoCard>
        <InfoCard icon={<Layers size={14} />} title="Production">
          Kubernetes with Helm charts. HPA (Horizontal Pod Autoscaler) on all stateless services.
          Readiness and liveness probes via Spring Actuator.
        </InfoCard>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <SectionLabel>Docker Compose (Development)</SectionLabel>
        <CodeBlock>{`version: "3.9"
services:
  api-gateway:
    build: ./api-gateway
    ports: ["8080:8080"]
    environment:
      - JWT_PUBLIC_KEY_PATH=/keys/public.pem
      - REDIS_URL=redis://redis:6379
      - KAFKA_BOOTSTRAP=kafka:9092
    depends_on: [redis, kafka, auth-service]

  auth-service:
    build: ./auth-service
    ports: ["8081:8081"]
    environment:
      - DB_URL=jdbc:postgresql://postgres:5432/zerotrustdb
      - JWT_PRIVATE_KEY_PATH=/keys/private.pem
    depends_on: [postgres, redis]

  ml-anomaly-service:
    build: ./ml-service
    ports: ["8086:8086"]
    environment:
      - KAFKA_BOOTSTRAP=kafka:9092
      - MODEL_PATH=/models/isolation_forest.pkl

  postgres:
    image: timescale/timescaledb:latest-pg15
    volumes: ["pgdata:/var/lib/postgresql/data"]
    environment:
      POSTGRES_DB: zerotrustdb

  redis:
    image: redis:7-alpine
    command: redis-server --save 60 1 --loglevel warning

  kafka:
    image: bitnami/kafka:latest
    environment:
      - KAFKA_CFG_PROCESS_ROLES=broker,controller
      - KAFKA_CFG_NODE_ID=1`}</CodeBlock>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <SectionLabel>Kubernetes Deployment (Helm)</SectionLabel>
        <CodeBlock>{`# values.yaml (per-service configuration)
apiGateway:
  replicas: 2
  image: registry/api-gateway:latest
  resources:
    requests: { cpu: "250m", memory: "256Mi" }
    limits:   { cpu: "500m", memory: "512Mi" }
  autoscaling:
    enabled: true
    minReplicas: 2
    maxReplicas: 10
    targetCPUUtilizationPercentage: 70

# Rolling update strategy
strategy:
  type: RollingUpdate
  rollingUpdate:
    maxSurge: 1
    maxUnavailable: 0       # Zero downtime deployments`}</CodeBlock>
      </div>
    </div>
  );
}

function MonitoringSection() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
        Full observability stack: Prometheus for metrics, Grafana for dashboards, Loki for log aggregation.
        Security-specific metrics provide operational visibility into Zero Trust enforcement effectiveness.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <SectionLabel>Security Metrics (Custom Prometheus)</SectionLabel>
        <DocTable
          headers={['Metric Name', 'Type', 'Description']}
          rows={[
            ['security_access_total', 'Counter', 'Total access requests by decision (allow/deny)'],
            ['security_anomaly_score_histogram', 'Histogram', 'Distribution of ML anomaly scores'],
            ['security_token_rotation_total', 'Counter', 'Total refresh token rotations per hour'],
            ['security_policy_eval_duration_ms', 'Histogram', 'ABAC policy evaluation latency distribution'],
            ['security_blacklist_hits_total', 'Counter', 'Count of blacklisted token usage attempts'],
            ['security_active_sessions_gauge', 'Gauge', 'Current count of active authenticated sessions'],
            ['kafka_consumer_lag_events', 'Gauge', 'Kafka consumer group lag on audit.events topic'],
          ]}
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <SectionLabel>Grafana Dashboard Panels</SectionLabel>
        {[
          { title: 'Security Operations Overview', panels: ['Access allow/deny rate (last 24h)', 'Active sessions gauge', 'Top 10 users by access count', 'Policy evaluation p99 latency'] },
          { title: 'Anomaly Detection', panels: ['Anomaly score distribution histogram', 'High-score alert rate', 'Users with anomaly score > 0.7', 'ML model inference latency'] },
          { title: 'Infrastructure Health', panels: ['Kafka consumer lag per group', 'Redis hit/miss ratio', 'PostgreSQL query latency', 'Service error rates (5xx)'] },
        ].map(dashboard => (
          <div key={dashboard.title} style={{ padding: '16px 20px', border: '1px solid var(--border)', borderRadius: 'var(--radius)', background: 'var(--bg-secondary)' }}>
            <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text)', marginBottom: '10px' }}>{dashboard.title}</div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {dashboard.panels.map(p => (
                <li key={p} style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'flex', gap: '8px' }}>
                  <span style={{ color: 'var(--accent)' }}>▸</span> {p}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function ChallengesSection() {
  const challenges = [
    {
      title: 'ABAC Policy Evaluation Latency',
      severity: 'HIGH',
      problem: 'Initial ABAC policy evaluation added 40-80ms to every request by querying PostgreSQL for policy rules and user attributes on each call.',
      resolution: 'Implemented two-level caching: Redis for policy rule snapshots (60s TTL) + Caffeine in-process cache for decoded token claims (5s TTL). Reduced policy evaluation from 40ms to under 4ms at p99.',
      learned: 'Security controls that are too slow get disabled. Performance is a security feature — a policy engine that adds 80ms per request will be bypassed by engineering teams under latency pressure.',
    },
    {
      title: 'Refresh Token Reuse Attack Detection',
      severity: 'CRITICAL',
      problem: 'Rotation-based refresh tokens work on first-use, but detecting legitimate concurrent refresh calls vs. reuse attacks required careful state management.',
      resolution: 'Implemented database-level advisory locks on refresh token rotation. Added a "used_at" timestamp — if a token is submitted again after being used, ALL tokens for that user are immediately revoked. User receives a security alert.',
      learned: 'Concurrency in auth systems is a security problem, not just a correctness problem. A race condition that allows double-rotation leaks a valid refresh token.',
    },
    {
      title: 'Kafka Consumer Ordering Guarantee',
      severity: 'MEDIUM',
      problem: 'Access events must be processed in per-user order for accurate anomaly scoring — if events arrive out of order, the ML model sees inconsistent state.',
      resolution: 'Partitioned security.access.events topic by userId as the Kafka message key. Guarantees all events for a given user land in the same partition, processed in order by each consumer.',
      learned: 'Kafka guarantees ordering within a partition, not across partitions. Choosing the right partition key is a data modeling decision with significant correctness implications.',
    },
    {
      title: 'Vector Embedding Cold Start',
      severity: 'MEDIUM',
      problem: 'The RAG pipeline requires at least a few hundred indexed embeddings before similarity search returns useful results. New deployments start with an empty vector store.',
      resolution: 'Implemented a batch indexing job that processes the last 30 days of audit events from TimescaleDB on startup. Ensures the vector store has meaningful context before serving analyst queries.',
      learned: 'RAG systems have a "minimum data density" requirement before they provide value. Bootstrap strategies are essential for production deployments.',
    },
    {
      title: 'AES-GCM IV Uniqueness Enforcement',
      severity: 'CRITICAL',
      problem: 'AES-256-GCM security breaks catastrophically if the same IV is ever reused with the same key. With per-record DEKs, this is less likely — but still requires guarantees.',
      resolution: 'Each DEK is single-use: generated, used once for one record, then the wrapped version is stored. IV is generated from SecureRandom for each encryption operation. DEKs are never reused across records.',
      learned: 'AES-GCM nonce reuse is a catastrophic failure mode — it allows an attacker to recover the plaintext and the authentication key. The protocol must make reuse architecturally impossible, not just unlikely.',
    },
  ];

  const severityColor: Record<string, string> = {
    CRITICAL: '#ef4444',
    HIGH: '#f59e0b',
    MEDIUM: '#3b82f6',
    LOW: '#22c55e',
  };

  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
        Real engineering challenges encountered during design and development.
        Each challenge documented with the problem, resolution, and what was learned.
      </p>

      {challenges.map((c) => {
        const isExp = expandedId === c.title;
        return (
          <div key={c.title} className="card" style={{ border: `1px solid ${isExp ? severityColor[c.severity] : 'var(--border)'}`, transition: 'border-color 0.2s' }}>
            <div onClick={() => setExpandedId(isExp ? null : c.title)} style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{ fontSize: '10px', fontWeight: 700, color: severityColor[c.severity], fontFamily: 'var(--font-mono)', border: `1px solid ${severityColor[c.severity]}`, padding: '2px 6px', borderRadius: '4px' }}>{c.severity}</span>
                <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text)' }}>{c.title}</span>
              </div>
              <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                {isExp ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
            </div>
            <AnimatePresence>
              {isExp && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} style={{ overflow: 'hidden', borderTop: '1px solid var(--border)' }}>
                  <div style={{ padding: '20px', background: 'var(--bg-secondary)', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    {[
                      { label: 'Problem', val: c.problem },
                      { label: 'Resolution', val: c.resolution },
                      { label: 'Lesson Learned', val: c.learned },
                    ].map(item => (
                      <div key={item.label} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        <span style={{ fontSize: '10px', color: 'var(--accent)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', fontFamily: 'var(--font-mono)' }}>{item.label}</span>
                        <span style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.65 }}>{item.val}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

function LessonsLearnedSection() {
  const lessons = [
    {
      number: '01',
      title: 'Performance is a Security Property',
      body: 'Security controls that are too slow get disabled or bypassed under latency pressure. Every security mechanism must be fast enough that engineering teams are willing to keep it enabled in production. A 4ms policy evaluation stays; an 80ms one gets removed.',
    },
    {
      number: '02',
      title: 'Design Boundaries Before Writing Code',
      body: 'Defining bounded contexts (Auth / Policy / Data / Audit) before writing a single line of code prevented architectural coupling that would have made the system impossible to reason about during security reviews. Domain-driven design is a security practice.',
    },
    {
      number: '03',
      title: 'Zero Trust Requires Cultural Change, Not Just Code',
      body: 'The hardest part of implementing Zero Trust is not the technical implementation — it\'s defining what constitutes "legitimate" access for each resource. Access patterns are business logic, and that knowledge lives with domain experts, not engineers.',
    },
    {
      number: '04',
      title: 'Audit Logs Are Your Forensics Foundation',
      body: 'Structured audit logs with rich context (userId, resourceId, decision, anomaly score, policy version, latency) are the foundation of every security investigation. An audit log missing the "why" of a decision is nearly useless for forensics.',
    },
    {
      number: '05',
      title: 'Encryption Key Management Is the Hardest Part',
      body: 'Implementing AES-256-GCM correctly is straightforward. Managing the key lifecycle — generation, distribution, rotation, revocation, backup — is what breaks enterprise encryption systems. Envelope encryption bounds the blast radius of key compromise by design.',
    },
    {
      number: '06',
      title: 'ML Models Need Operational Discipline',
      body: 'A machine learning model in production is a software service: it needs monitoring, retraining pipelines, version control, rollback capability, and accuracy metrics. Deploying a model without these is not an ML problem — it\'s an engineering problem.',
    },
    {
      number: '07',
      title: 'Kafka Partition Design Is a Data Modeling Decision',
      body: 'Partitioning strategy determines ordering guarantees, consumer parallelism, and throughput ceiling simultaneously. Choosing userId as the partition key for access events was a deliberate data modeling decision with security correctness implications.',
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
        Engineering insights from designing and building the platform. These lessons reflect 
        real trade-off decisions and hard-won understanding from implementation.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {lessons.map((lesson) => (
          <div key={lesson.number} style={{
            display: 'flex', gap: '20px', padding: '20px',
            border: '1px solid var(--border)', borderRadius: 'var(--radius)',
            background: 'var(--bg-secondary)',
          }}>
            <div style={{
              fontSize: '20px', fontWeight: 800, color: 'var(--accent)',
              fontFamily: 'var(--font-mono)', lineHeight: 1, flexShrink: 0, paddingTop: '2px',
            }}>
              {lesson.number}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text)' }}>{lesson.title}</div>
              <div style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.7 }}>{lesson.body}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FutureScopeSection() {
  const roadmap = [
    {
      phase: 'Phase 2',
      timeline: 'Q3 2024',
      status: 'planned',
      items: [
        { title: 'Open Policy Agent (OPA) Integration', desc: 'Replace custom ABAC engine with Rego-based declarative policies. Version-controlled policy as code.' },
        { title: 'mTLS Service Mesh (Istio)', desc: 'Mutual TLS between all internal services. Eliminate JWT propagation between internal service calls.' },
        { title: 'Hardware Security Module (HSM) for KEK', desc: 'Replace software-based KEK storage with AWS KMS or HashiCorp Vault for FIPS 140-2 compliance.' },
      ],
    },
    {
      phase: 'Phase 3',
      timeline: 'Q4 2024',
      status: 'future',
      items: [
        { title: 'Fine-Tuned Security LLM', desc: 'Fine-tune an open-source LLM on the platform\'s own audit log corpus. Reduce external LLM API dependency.' },
        { title: 'Threat Intelligence Integration', desc: 'Ingest threat intelligence feeds (MITRE ATT&CK, Shodan) for real-time IP reputation scoring in ABAC evaluation.' },
        { title: 'Apache Druid for OLAP', desc: 'Evaluate moving audit event analytics to Apache Druid for sub-second aggregation queries at billion-event scale.' },
      ],
    },
    {
      phase: 'Phase 4',
      timeline: '2025',
      status: 'research',
      items: [
        { title: 'PASETO Token Standard', desc: 'Migrate from JWT to PASETO (Platform-Agnostic Security Tokens) for stricter algorithm negotiation and simpler security properties.' },
        { title: 'Homomorphic Encryption Research', desc: 'Research applicability of homomorphic encryption to allow computation on encrypted data without decryption at the gateway layer.' },
        { title: 'GitOps with ArgoCD', desc: 'Full GitOps deployment pipeline — all configuration changes tracked as pull requests, automatically deployed by ArgoCD.' },
      ],
    },
  ];

  const statusColor: Record<string, string> = {
    planned: '#22c55e',
    future: '#3b82f6',
    research: '#a855f7',
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
        The platform roadmap extends Zero Trust security, AI capability, and production hardening
        across three future phases. Each phase builds on validated foundations from the previous phase.
      </p>

      {roadmap.map((phase) => (
        <div key={phase.phase} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '14px', fontWeight: 800, color: 'var(--text)', fontFamily: 'var(--font-mono)' }}>{phase.phase}</span>
            <span style={{ fontSize: '11px', color: 'var(--text-dim)' }}>{phase.timeline}</span>
            <span style={{ fontSize: '10px', fontWeight: 700, color: statusColor[phase.status], border: `1px solid ${statusColor[phase.status]}`, padding: '2px 7px', borderRadius: '4px', fontFamily: 'var(--font-mono)' }}>
              {phase.status.toUpperCase()}
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', paddingLeft: '16px', borderLeft: `2px solid var(--border)` }}>
            {phase.items.map((item) => (
              <div key={item.title} style={{ padding: '14px 18px', border: '1px solid var(--border)', borderRadius: 'var(--radius)', background: 'var(--bg-secondary)' }}>
                <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text)', marginBottom: '4px' }}>{item.title}</div>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.6 }}>{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────────
   SECTION RENDERER
───────────────────────────────────────────────── */

function renderSection(id: string) {
  switch (id) {
    case 'executive-summary': return <ExecutiveSummarySection />;
    case 'business-problem': return <BusinessProblemSection />;
    case 'existing-solutions-fail': return <ExistingSolutionsSection />;
    case 'architecture': return <ArchitectureSection />;
    case 'technology-decisions': return <TechnologyDecisionsSection />;
    case 'database-design': return <DatabaseDesignSection />;
    case 'microservices': return <MicroservicesSection />;
    case 'authentication-flow': return <AuthenticationFlowSection />;
    case 'zero-trust-flow': return <ZeroTrustFlowSection />;
    case 'encryption-flow': return <EncryptionFlowSection />;
    case 'kafka-event-flow': return <KafkaEventFlowSection />;
    case 'ai-pipeline': return <AIPipelineSection />;
    case 'ml-pipeline': return <MLPipelineSection />;
    case 'api-documentation': return <APIDocumentationSection />;
    case 'deployment': return <DeploymentSection />;
    case 'monitoring': return <MonitoringSection />;
    case 'challenges': return <ChallengesSection />;
    case 'lessons-learned': return <LessonsLearnedSection />;
    case 'future-scope': return <FutureScopeSection />;
    default: return (
      <div style={{ padding: '24px', border: '1px dashed var(--border-strong)', borderRadius: 'var(--radius)', background: 'var(--bg-secondary)', color: 'var(--text-dim)', fontSize: '13px', fontFamily: 'var(--font-mono)', textAlign: 'center' }}>
        // [ {id} ] Content Pending
      </div>
    );
  }
}

/* ─────────────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────────────── */

export function ProjectDetail({ project }: { project: Project }) {
  const [activeSection, setActiveSection] = useState('executive-summary');
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    observerRef.current = new IntersectionObserver(handleIntersection, {
      rootMargin: '-20% 0px -60% 0px',
    });

    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observerRef.current?.observe(el);
    });

    return () => observerRef.current?.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', paddingTop: '64px' }}>
      <div className="container" style={{ maxWidth: '1200px', display: 'flex', gap: '32px' }}>

        {/* Sticky Sidebar */}
        <aside style={{
          width: '230px', position: 'sticky', top: '96px',
          height: 'calc(100vh - 120px)', overflowY: 'auto',
          paddingRight: '12px', borderRight: '1px solid var(--border)', flexShrink: 0,
        }} className="hidden-mobile">
          <Link href="/projects" style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            fontSize: '13px', fontWeight: 600, color: 'var(--text-dim)',
            textDecoration: 'none', marginBottom: '28px',
          }}>
            <ArrowLeft size={14} /> Back to Projects
          </Link>

          <div style={{
            fontSize: '10px', fontWeight: 700, color: 'var(--text-dim)',
            textTransform: 'uppercase', letterSpacing: '0.09em',
            marginBottom: '14px', fontFamily: 'var(--font-mono)',
          }}>
            Documentation
          </div>

          <nav style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            {SECTIONS.map((s) => (
              <button key={s.id} onClick={() => scrollTo(s.id)} style={{
                textAlign: 'left', border: 'none', cursor: 'pointer',
                padding: '7px 12px', borderRadius: '6px', fontSize: '12.5px',
                fontWeight: activeSection === s.id ? 700 : 500,
                color: activeSection === s.id ? 'var(--text)' : 'var(--text-muted)',
                background: activeSection === s.id ? 'var(--bg-secondary)' : 'transparent',
                borderLeft: activeSection === s.id ? '2px solid var(--accent)' : '2px solid transparent',
                transition: 'all 0.15s', fontFamily: 'inherit',
              }}>
                {s.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Documentation Content */}
        <main style={{ flex: 1, paddingBottom: '120px', maxWidth: '780px', minWidth: 0 }}>

          {/* Hero Header */}
          <div style={{ padding: '32px 0 48px 0', borderBottom: '1px solid var(--border)', marginBottom: '48px' }}>
            <h1 style={{ fontSize: 'clamp(1.6rem, 4vw, 2.6rem)', fontWeight: 800, color: 'var(--text)', marginBottom: '16px', letterSpacing: '-0.02em', lineHeight: 1.2 }}>
              {project.title}
            </h1>
            <p style={{ fontSize: '15px', color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '24px' }}>
              Enterprise-grade security platform for protecting sensitive data through Zero Trust authorization,
              encryption, AI-powered threat detection, anomaly detection, and intelligent security analysis.
            </p>

            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '28px' }}>
              {TECH_BADGES.map((b) => (
                <span key={b} style={{
                  fontSize: '11px', fontWeight: 600, color: 'var(--text-muted)',
                  background: 'var(--bg-secondary)', border: '1px solid var(--border)',
                  padding: '4px 10px', borderRadius: '4px', fontFamily: 'var(--font-mono)',
                }}>
                  {b}
                </span>
              ))}
            </div>

            <div className="project-actions" style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" style={{
                display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '9px 18px',
                borderRadius: 'var(--radius)', background: 'var(--accent)', color: '#fff',
                textDecoration: 'none', fontWeight: 600, fontSize: '13px',
              }}>
                <GitBranch size={14} /> GitHub Repository
              </a>
              <button onClick={() => scrollTo('architecture')} style={{
                display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '9px 18px',
                borderRadius: 'var(--radius)', border: '1px solid var(--border-strong)',
                color: 'var(--text)', background: 'transparent', fontWeight: 600, fontSize: '13px', cursor: 'pointer',
              }}>
                <Terminal size={14} /> Architecture
              </button>
              <button onClick={() => scrollTo('api-documentation')} style={{
                display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '9px 18px',
                borderRadius: 'var(--radius)', border: '1px solid var(--border-strong)',
                color: 'var(--text)', background: 'transparent', fontWeight: 600, fontSize: '13px', cursor: 'pointer',
              }}>
                <FileText size={14} /> API Docs
              </button>
            </div>
          </div>

          {/* Sections */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '60px' }}>
            {SECTIONS.map((sec) => (
              <section key={sec.id} id={sec.id} style={{ scrollMarginTop: '100px' }}>
                <h2 style={{
                  fontSize: '18px', fontWeight: 750, color: 'var(--text)',
                  marginBottom: '20px', paddingBottom: '10px',
                  borderBottom: '1px solid var(--border)',
                }}>
                  {sec.label}
                </h2>
                {renderSection(sec.id)}
              </section>
            ))}
          </div>
        </main>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .hidden-mobile { display: none !important; }
        }
      `}</style>
    </div>
  );
}
