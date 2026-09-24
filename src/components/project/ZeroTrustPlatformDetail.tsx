'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield, Lock, Key, AlertTriangle, FileText, Terminal, Activity,
  Database, Layers, Cpu, GitBranch, ArrowLeft, ExternalLink,
  CheckCircle2, Zap, BookOpen, Sparkles, Server, Eye, RefreshCw,
  LayoutDashboard, Play, Search, Info, ChevronRight, MessageSquare,
  Network, Star, Maximize2, X
} from 'lucide-react';
import Link from 'next/link';
import type { Project } from '@/data/projects';

export function ZeroTrustPlatformDetail({ project }: { project: Project }) {
  const [activeScreenshot, setActiveScreenshot] = useState<{ title: string; image: string; tag: string; explanation?: string } | string | null>(null);
  const [activeModal, setActiveModal] = useState<number | null>(null);
  const [activeApiGroup, setActiveApiGroup] = useState<string>('Authentication');
  const [expandedEndpoint, setExpandedEndpoint] = useState<string | null>(null);

  const overviewConcepts = [
    {
      title: 'JWT Authentication',
      desc: 'Stateless user authentication using signed RS256 JSON Web Tokens with robust lifecycle management.',
      icon: <Key size={20} className="text-blue-400" />
    },
    {
      title: 'Role-Based Access Control',
      desc: 'Granular database and endpoint protection using strict role hierarchies (User, Analyst, Admin).',
      icon: <Shield size={20} className="text-indigo-400" />
    },
    {
      title: 'Threat Detection',
      desc: 'Real-time rule-based inspection engine intercepting XSS payloads, SQL injections, and auth abuse.',
      icon: <AlertTriangle size={20} className="text-red-400" />
    },
    {
      title: 'Immutable Audit Logging',
      desc: 'Chained transaction logging mapping access events to a tamper-evident audit ledger using SHA-256 hashing.',
      icon: <Database size={20} className="text-emerald-400" />
    },
    {
      title: 'AI Security Assistant',
      desc: 'Contextual RAG pipeline backed by Gemini to explain anomalies and suggest mitigation actions to analysts.',
      icon: <Sparkles size={20} className="text-purple-400" />
    },
    {
      title: 'Docker Deployment',
      desc: 'Orchestrated multi-container local stack utilizing Docker Compose for microservices, Redis, Kafka, and PostgreSQL.',
      icon: <Layers size={20} className="text-cyan-400" />
    },
    {
      title: 'Swagger OpenAPI Documentation',
      desc: 'Fully documented REST endpoints exposing interactive request/response models for rapid API integration.',
      icon: <FileText size={20} className="text-orange-400" />
    }
  ];

  const techStack = [
    {
      category: 'Backend',
      icon: <Server size={18} className="text-blue-400" />,
      techs: ['Java 21', 'Spring Boot 3.3', 'Spring Security', 'JJWT (JWT)', 'Spring Data JPA', 'Hibernate']
    },
    {
      category: 'Frontend',
      icon: <LayoutDashboard size={18} className="text-indigo-400" />,
      techs: ['React 19', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Lucide React']
    },
    {
      category: 'Database & Caching',
      icon: <Database size={18} className="text-emerald-400" />,
      techs: ['PostgreSQL', 'Flyway Migrations', 'Redis Blacklist', 'Connection Pooling']
    },
    {
      category: 'DevOps & Pipeline',
      icon: <Layers size={18} className="text-cyan-400" />,
      techs: ['Docker', 'Docker Compose', 'GitHub Actions', 'Nginx Gateway', 'Apache Kafka']
    },
    {
      category: 'AI & Intelligence',
      icon: <Sparkles size={18} className="text-purple-400" />,
      techs: ['Gemini Pro API', 'Vector Embeddings', 'RAG Engine', 'JSON REST APIs']
    }
  ];

  const screenshots = [
    { id: 'login', title: 'Secure Login Portal', type: 'Auth Gateway', color: 'from-blue-600 to-indigo-900' },
    { id: 'dashboard', title: 'Security Control Center', type: 'Live Monitoring', color: 'from-emerald-600 to-teal-900' },
    { id: 'analytics', title: 'Threat Intelligence Matrix', type: 'ML Insights', color: 'from-violet-600 to-purple-900' },
    { id: 'audit', title: 'Immutable Audit Ledger', type: 'SHA-256 Ledger', color: 'from-red-600 to-rose-900' },
    { id: 'ai', title: 'GenAI Incident Explainer', type: 'Copilot Chat', color: 'from-amber-600 to-orange-900' }
  ];

  const challenges = [
    {
      num: '01',
      title: 'Secure Authentication',
      challenge: 'JWT authentication lacks token revocation out of the box, meaning compromised tokens remain valid until expiration.',
      solution: 'Implemented Refresh Token Rotation (RTR). Every refresh call invalidates the old token. Active tokens can be revoked instantly using a high-performance Redis blacklist cache.'
    },
    {
      num: '02',
      title: 'Threat Detection',
      challenge: 'Processing network traffic payloads synchronously slows down response times, leading to security overhead latencies.',
      solution: 'Developed an asynchronous, lightweight regex-based threat engine filtering payloads for SQL injections and XSS in parallel with request dispatch.'
    },
    {
      num: '03',
      title: 'Audit Integrity',
      challenge: 'Traditional database audit tables can be manipulated if the server environment is compromised.',
      solution: 'Chained access events cryptographically. Each audit record contains a SHA-256 hash of its contents combined with the hash of the preceding record, creating a tamper-evident chain.'
    },
    {
      num: '04',
      title: 'AI Integration',
      challenge: 'Raw security log streams are noisy and hard for security analysts to quickly interpret during critical incidents.',
      solution: 'Built a RAG pipeline utilizing the Gemini API to analyze log anomalies, inject contextual platform policies, and generate readable security threat summaries.'
    }
  ];

  const keyFeatures = [
    { title: 'JWT Authentication', desc: 'Secure RS256 public/private key authorization.' },
    { title: 'Role-Based Access (RBAC)', desc: 'Strict path and method level authorization filters.' },
    { title: 'Threat Detection Engine', desc: 'Real-time sanitization and input validation.' },
    { title: 'Immutable Audit Logs', desc: 'Cryptographically linked sequential log chains.' },
    { title: 'Security Dashboard', desc: 'Interactive visual analytics for immediate diagnostics.' },
    { title: 'Swagger OpenAPI Docs', desc: 'Live sandbox testing for every secure endpoint.' },
    { title: 'Docker Containers', desc: 'Orchestrated microservices for clean local run.' },
    { title: 'Gemini AI Assistant', desc: 'RAG-powered conversational incident investigator.' },
    { title: 'Refresh Token Rotation', desc: 'Instant reuse protection and token blacklist.' },
    { title: 'Dynamic Risk Scoring', desc: 'Calculates request scores based on user context.' }
  ];

  const highlights = [
    'Java 21', 'Spring Boot 3.3', 'Spring Security', 'Zero Trust Architecture',
    'REST APIs', 'JWT', 'Docker', 'Flyway', 'PostgreSQL', 'AI Integration',
    'System Design', 'Backend Engineering'
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div style={{ background: '#09090b', color: '#f4f4f5', minHeight: '100vh', fontFamily: 'Inter, sans-serif' }}>
      
      {/* SECTION 1: Hero */}
      <section style={{
        position: 'relative',
        padding: '120px 0 100px 0',
        overflow: 'hidden',
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)'
      }}>
        {/* Ambient background glow */}
        <div style={{
          position: 'absolute',
          top: '-10%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '80%',
          height: '400px',
          background: 'radial-gradient(ellipse at center, rgba(37, 99, 235, 0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: 0
        }} />

        <div className="container" style={{ maxWidth: '1200px', position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '48px', alignItems: 'center' }} className="hero-grid">
            
            {/* Left Column: Title and CTA */}
            <div>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 14px',
                borderRadius: '99px',
                background: 'rgba(37, 99, 235, 0.1)',
                border: '1px solid rgba(37, 99, 235, 0.2)',
                marginBottom: '24px'
              }}>
                <Shield size={14} className="text-blue-500 animate-pulse" />
                <span style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#60a5fa' }}>
                  Enterprise Cybersecurity Showroom
                </span>
              </div>

              <h1 style={{
                fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                fontWeight: 900,
                lineHeight: 1.1,
                letterSpacing: '-0.03em',
                marginBottom: '24px',
                background: 'linear-gradient(to right, #ffffff, #94a3b8)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
                AI-Powered Zero Trust <br />
                <span style={{ background: 'linear-gradient(to right, #3b82f6, #8b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                  Security Platform
                </span>
              </h1>

              <p style={{
                fontSize: '17px',
                color: '#94a3b8',
                lineHeight: 1.6,
                marginBottom: '36px',
                maxWidth: '620px'
              }}>
                A production-inspired security platform implementing Zero Trust Architecture with JWT Authentication, RBAC, AI-powered threat analysis, immutable audit logging and secure backend engineering practices.
              </p>

              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '14px 28px',
                  borderRadius: '8px',
                  background: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
                  color: '#fff',
                  fontWeight: 600,
                  fontSize: '14px',
                  textDecoration: 'none',
                  boxShadow: '0 4px 20px rgba(37, 99, 235, 0.25)',
                  transition: 'all 0.2s'
                }} className="btn-primary">
                  <GitBranch size={16} /> View GitHub
                </a>

                <button onClick={() => scrollToSection('architecture')} style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '14px 28px',
                  borderRadius: '8px',
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  color: '#f4f4f5',
                  fontWeight: 600,
                  fontSize: '14px',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }} className="btn-secondary">
                  <Layers size={16} /> View Architecture
                </button>

                <Link href="/" style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '14px 28px',
                  borderRadius: '8px',
                  background: 'transparent',
                  color: '#94a3b8',
                  fontWeight: 500,
                  fontSize: '14px',
                  textDecoration: 'none',
                  transition: 'all 0.2s'
                }}>
                  <ArrowLeft size={16} /> Back to Portfolio
                </Link>
              </div>
            </div>

            {/* Right Column: Floating Project Info Card */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                style={{
                  background: 'rgba(24, 24, 27, 0.65)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '16px',
                  padding: '28px',
                  backdropFilter: 'blur(12px)',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                  <span style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: '#71717a', fontFamily: 'var(--font-mono)' }}>
                    Specs Snapshot
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981', boxShadow: '0 0 8px #10b981' }} />
                    <span style={{ fontSize: '11px', fontWeight: 600, color: '#10b981' }}>Live Demo Info</span>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {[
                    { label: 'Status', value: 'Production Ready', color: '#10b981', isBadge: true },
                    { label: 'Version', value: 'v1.0.0', color: '#3b82f6', isBadge: true },
                    { label: 'Architecture', value: 'Zero Trust' },
                    { label: 'Backend', value: 'Spring Boot' },
                    { label: 'Frontend', value: 'React' },
                    { label: 'Database', value: 'PostgreSQL' },
                    { label: 'AI', value: 'Gemini + RAG' },
                    { label: 'Security', value: 'JWT + RBAC' }
                  ].map((spec, i) => (
                    <div key={i} style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      paddingBottom: i < 7 ? '12px' : '0',
                      borderBottom: i < 7 ? '1px solid rgba(255,255,255,0.04)' : 'none'
                    }}>
                      <span style={{ fontSize: '13px', color: '#71717a' }}>{spec.label}</span>
                      {spec.isBadge ? (
                        <span style={{
                          fontSize: '11px',
                          fontWeight: 700,
                          padding: '3px 8px',
                          borderRadius: '4px',
                          background: `${spec.color}15`,
                          border: `1px solid ${spec.color}30`,
                          color: spec.color,
                          fontFamily: 'var(--font-mono)'
                        }}>
                          {spec.value}
                        </span>
                      ) : (
                        <span style={{ fontSize: '13px', fontWeight: 600, color: '#e4e4e7' }}>{spec.value}</span>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 2: Project Overview */}
      <section style={{ padding: '96px 0', borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}>
        <div className="container" style={{ maxWidth: '1200px' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: '13px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.15em', color: '#3b82f6', marginBottom: '12px' }}>
              Functional Scope
            </h2>
            <h3 style={{ fontSize: '32px', fontWeight: 800, color: '#f4f4f5' }}>
              Designed For High-Performance Security Operations
            </h3>
            <p style={{ fontSize: '15px', color: '#71717a', maxWidth: '600px', margin: '12px auto 0 auto', lineHeight: 1.6 }}>
              The platform demonstrates core enterprise backend architecture concepts through fully functional security boundaries.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            {overviewConcepts.map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -6 }}
                style={{
                  background: '#18181b',
                  border: '1px solid rgba(255, 255, 255, 0.06)',
                  borderRadius: '12px',
                  padding: '24px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '14px',
                  transition: 'border-color 0.2s'
                }}
                className="hover-glow"
              >
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '8px',
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {item.icon}
                </div>
                <h4 style={{ fontSize: '15px', fontWeight: 700, color: '#f4f4f5' }}>{item.title}</h4>
                <p style={{ fontSize: '13px', color: '#94a3b8', lineHeight: 1.6, margin: 0 }}>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: Technology Stack */}
      <section style={{ padding: '96px 0', background: 'rgba(9, 9, 11, 0.5)', borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}>
        <div className="container" style={{ maxWidth: '1200px' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: '13px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.15em', color: '#8b5cf6', marginBottom: '12px' }}>
              The Engine
            </h2>
            <h3 style={{ fontSize: '32px', fontWeight: 800, color: '#f4f4f5' }}>
              Full Technical Stack Breakdown
            </h3>
            <p style={{ fontSize: '15px', color: '#71717a', maxWidth: '600px', margin: '12px auto 0 auto', lineHeight: 1.6 }}>
              Built using modern programming standards, robust runtime engines, and optimized databases.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px' }}>
            {techStack.map((stack, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.02 }}
                style={{
                  background: '#18181b',
                  border: '1px solid rgba(255, 255, 255, 0.06)',
                  borderRadius: '12px',
                  padding: '24px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  {stack.icon}
                  <span style={{ fontSize: '14px', fontWeight: 700, color: '#f4f4f5' }}>{stack.category}</span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {stack.techs.map((tech, tIdx) => (
                    <div key={tIdx} style={{
                      fontSize: '12px',
                      color: '#94a3b8',
                      background: 'rgba(255, 255, 255, 0.02)',
                      border: '1px solid rgba(255, 255, 255, 0.04)',
                      padding: '8px 12px',
                      borderRadius: '6px',
                      fontFamily: 'var(--font-mono)'
                    }}>
                      {tech}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: Architecture */}
      <section id="architecture" style={{ padding: '96px 0', borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}>
        <div className="container" style={{ maxWidth: '1200px' }}>
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <h2 style={{ fontSize: '13px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.15em', color: '#10b981', marginBottom: '12px' }}>
              System Blueprint
            </h2>
            <h3 style={{ fontSize: '32px', fontWeight: 800, color: '#f4f4f5', marginBottom: '8px' }}>
              Architecture Explorer
            </h3>
            <p style={{ fontSize: '15px', color: '#71717a', maxWidth: '580px', margin: '0 auto', lineHeight: 1.5 }}>
              Interactive architecture blueprints mapping request lifecycle boundaries, security filters, and data pipeline flows. Click any card to explore deep design specifications.
            </p>
          </div>

          {/* Explorer Cards Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '24px'
          }}>
            {[
              {
                title: 'High-Level Architecture',
                tag: 'System',
                desc: 'The layered Zero Trust gateway mapping client request channels down to transactional databases.',
                explanation: 'A decoupled gateway structure routing requests through Nginx ingress gateways and Spring Security filter chains before dispatching tasks to isolated business microservices.',
                techs: ['Spring Security', 'Nginx Ingress', 'Docker Compose', 'Redis Blacklist'],
                decisions: [
                  'Stateless gateway architecture to allow seamless horizontal scaling.',
                  'Redis cache to bound JWT blacklist checks to <1ms latency.'
                ],
                improvements: [
                  'Transitioning to mTLS service-mesh via Istio for inter-service security encryption.'
                ],
                diagram: `[Client Application]
       │ (REST / WebSockets)
       ▼
[Nginx Reverse Proxy] (SSL/TLS Termination)
       │
       ▼
[Spring Security Gateway] (JWT Validation & Redis Blacklist Check)
       │
       ├───► [Auth Service] (RS256 Key Issuer)
       ├───► [Data Protection Service] (Envelope Encryption)
       └───► [Threat Detection Pipeline] (Regex Payload Inspector)
       │
       ▼
[PostgreSQL Database] (Tamper-Evident Chained Audit Logs)`
              },
              {
                title: 'Authentication Flow',
                tag: 'Security',
                desc: 'User identity assertion handshake establishing credential validation and tokens.',
                explanation: 'Credentials validation initiates the token handshake. The Auth service verifies bcrypt passwords and returns cryptographic RS256 token pairs.',
                techs: ['Spring Security', 'BCrypt Encoder', 'PostgreSQL Audit', 'OAuth2 Filters'],
                decisions: [
                  'Asymmetric RS256 signing ensures verification keys can be distributed safely.',
                  'Strong BCrypt round strength (12) bounds password cracking vectors.'
                ],
                improvements: [
                  'Integrating FIDO2 WebAuthn support to enable biometric passwordless credential checks.'
                ],
                diagram: `Client                   Gateway                   Auth Service             PostgreSQL
  │                         │                           │                       │
  │─── POST /login ────────►│─── Forward Credentials ──►│                       │
  │    (Username/Password)  │                           │─── Hash Verification ─►│
  │                         │                           │◄── Record Found ──────│
  │                         │                           │                       │
  │                         │◄── Return Token Pair ─────│                       │
  │                         │    (Access + Refresh)     │                       │
  │◄── Return JWTs ─────────│                           │                       │`
              },
              {
                title: 'JWT Authentication Flow',
                tag: 'Tokens',
                desc: 'RS256 key signature verification and stateless token parsing processes.',
                explanation: 'The request contains a Bearer token. Downstream microservices parse the JWT asynchronously using a shared public key, verifying signatures without hitting network bottlenecks.',
                techs: ['JJWT Core', 'RSA Public Keys', 'Spring Authentication Context'],
                decisions: [
                  'Stateless verification via public keys avoids centralized database lookup bottlenecks.',
                  'Token lifespan constrained strictly to 15 minutes to reduce compromise exposure window.'
                ],
                improvements: [
                  'Evaluating PASETO (Platform-Agnostic Security Tokens) to enforce safer default cryptographic algorithms.'
                ],
                diagram: `Inbound Request
       │ (Authorization: Bearer <JWT>)
       ▼
[Spring Security Gateway]
       │
       ├──► Parse JWT Header & Claims
       ├──► Retrieve RS256 Public Key (Verification Authority)
       ├──► Verify Cryptographic Signature
       │
       ├──► [Expired?] ──► Reject (401 Unauthorized)
       ├──► [Blacklisted?] ──► Redis Blacklist Check ──► Revoked
       │
       ▼ (Valid)
[Populate SecurityContextHolder] ──► Route Downstream`
              },
              {
                title: 'Zero Trust Authorization Flow',
                tag: 'Authorization',
                desc: 'Dynamic attribute-based access control (ABAC) evaluating risk vectors per request.',
                explanation: 'Access decisions are evaluated contextually. Permissions are granted by assessing active user attributes, time zones, anomalous activity risk scores, and client IP regions.',
                techs: ['Custom ABAC Engine', 'Spring Security AOP', 'Dynamic Filter Chains'],
                decisions: [
                  'ABAC over pure RBAC to enable fine-grained access limits based on dynamic attributes.',
                  'Fail-closed default architecture: any parsing exception instantly drops access.'
                ],
                improvements: [
                  'Standardizing policy modeling using Open Policy Agent (OPA) with declarative Rego queries.'
                ],
                diagram: `[User Access Request]
       │
       ▼
[Extract Request Context]
       ├──► User Attributes (Roles, Department)
       ├──► Environmental Context (Time of Day, IP Location)
       └──► Anomaly Telemetry (ML Risk Score)
       │
       ▼
[ABAC Decision Matrix] ◄─── Loads active policy schemas
       │
       ├─► [Risk Score > Threshold?] ──► Trigger Step-Up Auth / Deny
       ├─► [Out of hours?] ──► Restrict write access
       │
       ▼ (Pass)
[Dispatch Event to Kafka Log] ──► Execute DB Data Transaction`
              },
              {
                title: 'Threat Detection Pipeline',
                tag: 'Analysis',
                desc: 'Real-time asynchronous payload checking identifying XSS and SQL injection traces.',
                explanation: 'Payload scanner filters inputs asynchronously. Inbound JSON elements are scanned against regex signatures representing SQL injections or XSS scripts.',
                techs: ['Regex Matching Engine', 'Async Event Loop', 'Kafka Broker'],
                decisions: [
                  'Asynchronous validation ensures auditing and security telemetry does not impact API delivery.',
                  'Heuristic match weights to dynamic risk score adjustments instead of static IP blocking.'
                ],
                improvements: [
                  'Deploying Web Application Firewall rules targeting OWASP Top 10 vulnerabilities directly at Nginx.'
                ],
                diagram: `[Payload Ingress]
       │
       ▼
[API Gateway Controller]
       ├──► Dispatch response to Client (Normal flow)
       │
       ▼ (Asynchronous Mirror Fork)
[Kafka threat-telemetry Topic]
       │
       ▼
[Threat Evaluation Workers]
       ├──► Decode Input Payloads (Base64 / URL Decode)
       ├──► Regular Expression Evaluation (SQLi / XSS patterns)
       │
       ▼ (Match Detected)
[Risk Score Escalator] ──► Blacklist Token in Redis ──► Disptach Alert Notification`
              },
              {
                title: 'Database ER Diagram',
                tag: 'Data',
                desc: 'Transactional entities mapping secure users, refresh rotation tables, and chained audit logs.',
                explanation: 'Schema architecture maps critical user boundaries, refresh token rotation lists, and cryptographically linked transactional audit event ledgers.',
                techs: ['PostgreSQL', 'Flyway Migrations', 'JPA Relationships'],
                decisions: [
                  'Normalizing credential tables to limit the blast radius of database scanning.',
                  'Immutable transaction records: audit ledger permits only inserts, block updates.'
                ],
                improvements: [
                  'Integrating row-level security (RLS) policies enforced natively at the PostgreSQL level.'
                ],
                diagram: `  [users] 
     │ (1)
     ├───► [roles] (N:M)
     │
     ├───► [refresh_tokens] (1:M)
     │       └───► Token String, Rotated Hash, Expiry Date
     │
     └───► [audit_logs] (1:M) (Immutable cryptographic chain)
             ├───► ID (UUID)
             ├───► Action, Resource, Actor, Timestamp
             ├───► Previous Record SHA-256 Hash
             └───► Current Record SHA-256 Hash`
              },
              {
                title: 'Docker Deployment',
                tag: 'DevOps',
                desc: 'Multi-service local orchestration utilizing docker-compose configurations.',
                explanation: 'The entire stack is containerized, mapping isolated services (Auth, Data, ML models) with internal networks, environment files, and health checks.',
                techs: ['Docker Engine', 'Docker Compose V2', 'Bridge Networking'],
                decisions: [
                  'Configuring custom Bridge networks ensures backend services remain inaccessible to external clients.',
                  'Explicit container startup health-check dependencies prevent race conditions during startup.'
                ],
                improvements: [
                  'Drafting Helm charts to run services inside scalable Kubernetes clusters.'
                ],
                diagram: `[Host Port 80/443]
       │
       ▼
[nginx-gateway-container] (Nginx Reverse Proxy Ingress Network)
       │
       ├───► [auth-service-container] (Port 8081 - internal network bridge)
       ├───► [data-service-container] (Port 8082 - internal network bridge)
       └───► [ai-model-container] (Port 5000 - internal network bridge)
       │
       ▼ (Data/Cache Isolation Bridge)
[postgres-db-container] (Port 5432) | [redis-cache-container] (Port 6379)`
              },
              {
                title: 'AI Security Pipeline',
                tag: 'AI/ML',
                desc: 'Retrieval-augmented generation (RAG) generating readable incident explanations.',
                explanation: 'When anomaly logs trigger alerts, context data is retrieved and fed into a Gemini prompt structure to generate human-readable diagnostics and suggests action tasks.',
                techs: ['Gemini Pro API', 'Vector Store Embeddings', 'RAG Context Builder'],
                decisions: [
                  'System context restriction within prompts ensures AI responses strictly match system logs.',
                  'RAG pipeline caches policy references locally to optimize processing costs.'
                ],
                improvements: [
                  'Fine-tuning localized open-source model instances (e.g. Llama-3-8B-Instruct) on security log corpora.'
                ],
                diagram: `[Security Anomaly Alert]
       │
       ▼
[RAG Engine Context Collector]
       ├──► Query PostgreSQL (Transaction Logs)
       ├──► Retrieve Dynamic System Access Policies
       └──► Extract Host System Hardware Telemetry
       │
       ▼
[Prompt Orchestrator] ──► Inject Context Data ──► Call Gemini API
       │
       ▼
[GenAI Explainer Engine]
       ├──► Output detailed markdown alert descriptions
       └──► Provide targeted remediation checklists`
              }
            ].map((card, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -5 }}
                onClick={() => setActiveModal(idx)}
                style={{
                  background: 'rgba(24, 24, 27, 0.4)',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  borderRadius: '16px',
                  padding: '24px',
                  cursor: 'pointer',
                  backdropFilter: 'blur(8px)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  minHeight: '200px'
                }}
                className="hover-glow"
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <span style={{ fontSize: '10px', color: '#10b981', fontWeight: 700, fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>
                      {card.tag}
                    </span>
                    <ChevronRight size={14} className="text-zinc-600" />
                  </div>
                  <h4 style={{ fontSize: '15px', fontWeight: 800, color: '#fff', marginBottom: '8px' }}>
                    {card.title}
                  </h4>
                  <p style={{ fontSize: '12.5px', color: '#94a3b8', lineHeight: 1.5, margin: 0 }}>
                    {card.desc}
                  </p>
                </div>
                <div style={{ marginTop: '20px', fontSize: '11px', color: '#10b981', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                  Explore Blueprint Specs <ChevronRight size={10} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Fullscreen Specification Modal */}
        <AnimatePresence>
          {activeModal !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModal(null)}
              style={{
                position: 'fixed',
                inset: 0,
                background: 'rgba(9, 9, 11, 0.85)',
                backdropFilter: 'blur(10px)',
                zIndex: 9999,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '24px'
              }}
            >
              {[
                {
                  title: 'High-Level Architecture',
                  tag: 'System',
                  desc: 'The layered Zero Trust gateway mapping client request channels down to transactional databases.',
                  explanation: 'A decoupled gateway structure routing requests through Nginx gateways and Spring Security filter chains before dispatching tasks to isolated business microservices.',
                  techs: ['Spring Security', 'Nginx Ingress', 'Docker Compose', 'Redis Blacklist'],
                  decisions: [
                    'Stateless gateway architecture to allow seamless horizontal scaling.',
                    'Redis cache to bound JWT blacklist checks to <1ms latency.'
                  ],
                  improvements: [
                    'Transitioning to mTLS service-mesh via Istio for inter-service security encryption.'
                  ],
                  diagram: `[Client Application]
       │ (REST / WebSockets)
       ▼
[Nginx Reverse Proxy] (SSL/TLS Termination)
       │
       ▼
[Spring Security Gateway] (JWT Validation & Redis Blacklist Check)
       │
       ├───► [Auth Service] (RS256 Key Issuer)
       ├───► [Data Protection Service] (Envelope Encryption)
       └───► [Threat Detection Pipeline] (Regex Payload Inspector)
       │
       ▼
[PostgreSQL Database] (Tamper-Evident Chained Audit Logs)`
                },
                {
                  title: 'Authentication Flow',
                  tag: 'Security',
                  desc: 'User identity assertion handshake establishing credential validation and tokens.',
                  explanation: 'Credentials validation initiates the token handshake. The Auth service verifies bcrypt passwords and returns cryptographic RS256 token pairs.',
                  techs: ['Spring Security', 'BCrypt Encoder', 'PostgreSQL Audit', 'OAuth2 Filters'],
                  decisions: [
                    'Asymmetric RS256 signing ensures verification keys can be distributed safely.',
                    'Strong BCrypt round strength (12) bounds password cracking vectors.'
                  ],
                  improvements: [
                    'Integrating FIDO2 WebAuthn support to enable biometric passwordless credential checks.'
                  ],
                  diagram: `Client                   Gateway                   Auth Service             PostgreSQL
  │                         │                           │                       │
  │─── POST /login ────────►│─── Forward Credentials ──►│                       │
  │    (Username/Password)  │                           │─── Hash Verification ─►│
  │                         │                           │◄── Record Found ──────│
  │                         │                           │                       │
  │                         │◄── Return Token Pair ─────│                       │
  │                         │    (Access + Refresh)     │                       │
  │◄── Return JWTs ─────────│                           │                       │`
                },
                {
                  title: 'JWT Authentication Flow',
                  tag: 'Tokens',
                  desc: 'RS256 key signature verification and stateless token parsing processes.',
                  explanation: 'The request contains a Bearer token. Downstream microservices parse the JWT asynchronously using a shared public key, verifying signatures without hitting network bottlenecks.',
                  techs: ['JJWT Core', 'RSA Public Keys', 'Spring Authentication Context'],
                  decisions: [
                    'Stateless verification via public keys avoids centralized database lookup bottlenecks.',
                    'Token lifespan constrained strictly to 15 minutes to reduce compromise exposure window.'
                  ],
                  improvements: [
                    'Evaluating PASETO (Platform-Agnostic Security Tokens) to enforce safer default cryptographic algorithms.'
                  ],
                  diagram: `Inbound Request
       │ (Authorization: Bearer <JWT>)
       ▼
[Spring Security Gateway]
       │
       ├──► Parse JWT Header & Claims
       ├──► Retrieve RS256 Public Key (Verification Authority)
       ├──► Verify Cryptographic Signature
       │
       ├──► [Expired?] ──► Reject (401 Unauthorized)
       ├──► [Blacklisted?] ──► Redis Blacklist Check ──► Revoked
       │
       ▼ (Valid)
[Populate SecurityContextHolder] ──► Route Downstream`
                },
                {
                  title: 'Zero Trust Authorization Flow',
                  tag: 'Authorization',
                  desc: 'Dynamic attribute-based access control (ABAC) evaluating risk vectors per request.',
                  explanation: 'Access decisions are evaluated contextually. Permissions are granted by assessing active user attributes, time zones, anomalous activity risk scores, and client IP regions.',
                  techs: ['Custom ABAC Engine', 'Spring Security AOP', 'Dynamic Filter Chains'],
                  decisions: [
                    'ABAC over pure RBAC to enable fine-grained access limits based on dynamic attributes.',
                    'Fail-closed default architecture: any parsing exception instantly drops access.'
                  ],
                  improvements: [
                    'Standardizing policy modeling using Open Policy Agent (OPA) with declarative Rego queries.'
                  ],
                  diagram: `[User Access Request]
       │
       ▼
[Extract Request Context]
       ├──► User Attributes (Roles, Department)
       ├──► Environmental Context (Time of Day, IP Location)
       └──► Anomaly Telemetry (ML Risk Score)
       │
       ▼
[ABAC Decision Matrix] ◄─── Loads active policy schemas
       │
       ├─► [Risk Score > Threshold?] ──► Trigger Step-Up Auth / Deny
       ├─► [Out of hours?] ──► Restrict write access
       │
       ▼ (Pass)
[Dispatch Event to Kafka Log] ──► Execute DB Data Transaction`
                },
                {
                  title: 'Threat Detection Pipeline',
                  tag: 'Analysis',
                  desc: 'Real-time asynchronous payload checking identifying XSS and SQL injection traces.',
                  explanation: 'Payload scanner filters inputs asynchronously. Inbound JSON elements are scanned against regex signatures representing SQL injections or XSS scripts.',
                  techs: ['Regex Matching Engine', 'Async Event Loop', 'Kafka Broker'],
                  decisions: [
                    'Asynchronous validation ensures auditing and security telemetry does not impact API delivery.',
                    'Heuristic match weights to dynamic risk score adjustments instead of static IP blocking.'
                  ],
                  improvements: [
                    'Deploying Web Application Firewall rules targeting OWASP Top 10 vulnerabilities directly at Nginx.'
                  ],
                  diagram: `[Payload Ingress]
       │
       ▼
[API Gateway Controller]
       ├──► Dispatch response to Client (Normal flow)
       │
       ▼ (Asynchronous Mirror Fork)
[Kafka threat-telemetry Topic]
       │
       ▼
[Threat Evaluation Workers]
       ├──► Decode Input Payloads (Base64 / URL Decode)
       ├──► Regular Expression Evaluation (SQLi / XSS patterns)
       │
       ▼ (Match Detected)
[Risk Score Escalator] ──► Blacklist Token in Redis ──► Disptach Alert Notification`
                },
                {
                  title: 'Database ER Diagram',
                  tag: 'Data',
                  desc: 'Transactional entities mapping secure users, refresh rotation tables, and chained audit logs.',
                  explanation: 'Schema architecture maps critical user boundaries, refresh token rotation lists, and cryptographically linked transactional audit event ledgers.',
                  techs: ['PostgreSQL', 'Flyway Migrations', 'JPA Relationships'],
                  decisions: [
                    'Normalizing credential tables to limit the blast radius of database scanning.',
                    'Immutable transaction records: audit ledger permits only inserts, block updates.'
                  ],
                  improvements: [
                    'Integrating row-level security (RLS) policies enforced natively at the PostgreSQL level.'
                  ],
                  diagram: `  [users] 
     │ (1)
     ├───► [roles] (N:M)
     │
     ├───► [refresh_tokens] (1:M)
     │       └───► Token String, Rotated Hash, Expiry Date
     │
     └───► [audit_logs] (1:M) (Immutable cryptographic chain)
             ├───► ID (UUID)
             ├───► Action, Resource, Actor, Timestamp
             ├───► Previous Record SHA-256 Hash
             └───► Current Record SHA-256 Hash`
                },
                {
                  title: 'Docker Deployment',
                  tag: 'DevOps',
                  desc: 'Multi-service local orchestration utilizing docker-compose configurations.',
                  explanation: 'The entire stack is containerized, mapping isolated services (Auth, Data, ML models) with internal networks, environment files, and health checks.',
                  techs: ['Docker Engine', 'Docker Compose V2', 'Bridge Networking'],
                  decisions: [
                    'Configuring custom Bridge networks ensures backend services remain inaccessible to external clients.',
                    'Explicit container startup health-check dependencies prevent race conditions during startup.'
                  ],
                  improvements: [
                    'Drafting Helm charts to run services inside scalable Kubernetes clusters.'
                  ],
                  diagram: `[Host Port 80/443]
       │
       ▼
[nginx-gateway-container] (Nginx Reverse Proxy Ingress Network)
       │
       ├───► [auth-service-container] (Port 8081 - internal network bridge)
       ├───► [data-service-container] (Port 8082 - internal network bridge)
       └───► [ai-model-container] (Port 5000 - internal network bridge)
       │
       ▼ (Data/Cache Isolation Bridge)
[postgres-db-container] (Port 5432) | [redis-cache-container] (Port 6379)`
                },
                {
                  title: 'AI Security Pipeline',
                  tag: 'AI/ML',
                  desc: 'Retrieval-augmented generation (RAG) generating readable incident explanations.',
                  explanation: 'When anomaly logs trigger alerts, context data is retrieved and fed into a Gemini prompt structure to generate human-readable diagnostics and suggests action tasks.',
                  techs: ['Gemini Pro API', 'Vector Store Embeddings', 'RAG Context Builder'],
                  decisions: [
                    'System context restriction within prompts ensures AI responses strictly match system logs.',
                    'RAG pipeline caches policy references locally to optimize processing costs.'
                  ],
                  improvements: [
                    'Fine-tuning localized open-source model instances (e.g. Llama-3-8B-Instruct) on security log corpora.'
                  ],
                  diagram: `[Security Anomaly Alert]
       │
       ▼
[RAG Engine Context Collector]
       ├──► Query PostgreSQL (Transaction Logs)
       ├──► Retrieve Dynamic System Access Policies
       └──► Extract Host System Hardware Telemetry
       │
       ▼
[Prompt Orchestrator] ──► Inject Context Data ──► Call Gemini API
       │
       ▼
[GenAI Explainer Engine]
       ├──► Output detailed markdown alert descriptions
       └──► Provide targeted remediation checklists`
                }
              ].filter((_, idx) => idx === activeModal).map((modal) => (
                <motion.div
                  key={modal.title}
                  initial={{ scale: 0.95, y: 15 }}
                  animate={{ scale: 1, y: 0 }}
                  exit={{ scale: 0.95, y: 15 }}
                  onClick={(e) => e.stopPropagation()}
                  style={{
                    width: '100%',
                    maxWidth: '1000px',
                    maxHeight: '90vh',
                    overflowY: 'auto',
                    background: '#18181b',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    borderRadius: '20px',
                    padding: '32px',
                    boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '24px'
                  }}
                  className="modal-container"
                >
                  {/* Modal Header */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <span style={{ fontSize: '11px', color: '#10b981', fontWeight: 700, fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>
                        {modal.tag} / Specifications
                      </span>
                      <h3 style={{ fontSize: '22px', fontWeight: 900, color: '#fff', marginTop: '4px' }}>
                        {modal.title}
                      </h3>
                    </div>
                    <button
                      onClick={() => setActiveModal(null)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#71717a',
                        cursor: 'pointer',
                        fontSize: '12px',
                        fontFamily: 'var(--font-mono)'
                      }}
                    >
                      [ CLOSE ]
                    </button>
                  </div>

                  {/* Modal Body Grid Split */}
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1.2fr 1fr',
                    gap: '32px'
                  }} className="case-study-grid">
                    
                    {/* Left Panel: Diagram Frame */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      <span style={{ fontSize: '11px', fontWeight: 700, color: '#71717a', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>
                        Architecture Diagram / Flow Sequence
                      </span>
                      <pre style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '11.5px',
                        lineHeight: 1.7,
                        color: '#10b981',
                        background: '#09090b',
                        padding: '24px',
                        borderRadius: '12px',
                        border: '1px solid rgba(16, 185, 129, 0.15)',
                        overflowX: 'auto',
                        whiteSpace: 'pre',
                        margin: 0
                      }}>
                        {modal.diagram}
                      </pre>
                    </div>

                    {/* Right Panel: Text specifications */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                      <div>
                        <span style={{ fontSize: '11px', fontWeight: 700, color: '#71717a', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', display: 'block', marginBottom: '6px' }}>
                          Engineering Explanation
                        </span>
                        <p style={{ fontSize: '13.5px', color: '#94a3b8', lineHeight: 1.6, margin: 0 }}>
                          {modal.explanation}
                        </p>
                      </div>

                      <div>
                        <span style={{ fontSize: '11px', fontWeight: 700, color: '#71717a', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', display: 'block', marginBottom: '8px' }}>
                          Technology Stack
                        </span>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                          {modal.techs.map((tech) => (
                            <span key={tech} style={{
                              fontSize: '11px',
                              fontWeight: 600,
                              color: '#fff',
                              background: 'rgba(255, 255, 255, 0.03)',
                              border: '1px solid rgba(255, 255, 255, 0.08)',
                              padding: '4px 10px',
                              borderRadius: '6px',
                              fontFamily: 'var(--font-mono)'
                            }}>
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <span style={{ fontSize: '11px', fontWeight: 700, color: '#71717a', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', display: 'block', marginBottom: '8px' }}>
                          Key Design Decisions
                        </span>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '6px', padding: 0, margin: 0, listStyle: 'none' }}>
                          {modal.decisions.map((dec, dIdx) => (
                            <li key={dIdx} style={{ fontSize: '13px', color: '#94a3b8', display: 'flex', gap: '6px', alignItems: 'flex-start' }}>
                              <span style={{ color: '#10b981' }}>▸</span> {dec}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <span style={{ fontSize: '11px', fontWeight: 700, color: '#71717a', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', display: 'block', marginBottom: '8px' }}>
                          Future Improvements
                        </span>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '6px', padding: 0, margin: 0, listStyle: 'none' }}>
                          {modal.improvements.map((imp, iIdx) => (
                            <li key={iIdx} style={{ fontSize: '13px', color: '#94a3b8', display: 'flex', gap: '6px', alignItems: 'flex-start' }}>
                              <span style={{ color: '#3b82f6' }}>▸</span> {imp}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* SECTION 4B: GitHub Intelligence */}
      <section id="github-intelligence" style={{ padding: '96px 0', borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}>
        <div className="container" style={{ maxWidth: '1200px' }}>
          
          {/* Section Header */}
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <h2 style={{ fontSize: '13px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.15em', color: '#8b5cf6', marginBottom: '12px' }}>
              Development Telemetry
            </h2>
            <h3 style={{ fontSize: '32px', fontWeight: 800, color: '#f4f4f5', marginBottom: '8px' }}>
              GitHub Intelligence
            </h3>
            <p style={{ fontSize: '15px', color: '#71717a', maxWidth: '580px', margin: '0 auto', lineHeight: 1.5 }}>
              A real-time Git analytics dashboard tracking source integrity, repository metadata, and developer profile metrics.
            </p>
          </div>

          {/* Three-Panel Dashboard Top Row */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.2fr 1fr',
            gap: '24px',
            marginBottom: '40px'
          }} className="github-grid">
            
            {/* Left Panel: GitHub Profile */}
            <div style={{
              background: 'rgba(24, 24, 27, 0.4)',
              border: '1px solid rgba(255, 255, 255, 0.05)',
              borderRadius: '16px',
              padding: '28px',
              backdropFilter: 'blur(12px)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              minHeight: '380px'
            }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                  <div style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    background: 'rgba(139, 92, 246, 0.1)',
                    border: '1px solid rgba(139, 92, 246, 0.25)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#8b5cf6',
                    fontSize: '18px',
                    fontWeight: 700
                  }}>
                    BP
                  </div>
                  <div>
                    <h4 style={{ fontSize: '16px', fontWeight: 800, color: '#fff', margin: 0 }}>
                      Sai Pranav
                    </h4>

                    <span style={{ fontSize: '11px', color: '#a1a1aa', fontFamily: 'var(--font-mono)' }}>
                      Software Engineer
                    </span>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '20px' }}>
                  <div>
                    <span style={{ fontSize: '10px', color: '#71717a', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', display: 'block', marginBottom: '4px' }}>
                      Primary Languages
                    </span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                      {['Java', 'TypeScript', 'JavaScript', 'SQL'].map((lang) => (
                        <span key={lang} style={{ fontSize: '10.5px', color: '#e4e4e7', background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.05)', padding: '2px 8px', borderRadius: '4px', fontFamily: 'var(--font-mono)' }}>
                          {lang}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span style={{ fontSize: '10px', color: '#71717a', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', display: 'block', marginBottom: '4px' }}>
                      Current Focus
                    </span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                      {['Spring Boot', 'System Design', 'AI Applications', 'Backend Engineering'].map((focus) => (
                        <span key={focus} style={{ fontSize: '10.5px', color: '#a1a1aa', background: 'rgba(139, 92, 246, 0.04)', border: '1px solid rgba(139, 92, 246, 0.15)', padding: '2px 8px', borderRadius: '4px' }}>
                          {focus}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <a href="https://github.com/saipranav22-commits" target="_blank" rel="noopener noreferrer" style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                padding: '12px',
                borderRadius: '8px',
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                color: '#fff',
                fontWeight: 600,
                fontSize: '13px',
                textDecoration: 'none',
                textAlign: 'center',
                transition: 'all 0.2s'
              }} className="hover-glow">
                <GitBranch size={14} /> View GitHub Profile
              </a>
            </div>

            {/* Center Panel: Featured Repository */}
            <div style={{
              background: 'rgba(139, 92, 246, 0.02)',
              border: '1px solid rgba(139, 92, 246, 0.2)',
              borderRadius: '16px',
              padding: '28px',
              backdropFilter: 'blur(12px)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              minHeight: '380px'
            }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                  <span style={{
                    fontSize: '9.5px',
                    fontWeight: 700,
                    color: '#8b5cf6',
                    background: 'rgba(139, 92, 246, 0.08)',
                    border: '1px solid rgba(139, 92, 246, 0.2)',
                    padding: '3px 8px',
                    borderRadius: '4px',
                    fontFamily: 'var(--font-mono)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                  }}>
                    Featured Repository
                  </span>
                  <div style={{ display: 'flex', gap: '12px', fontSize: '11px', color: '#71717a', fontFamily: 'var(--font-mono)' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Star size={11} className="text-yellow-500" /> 16</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><GitBranch size={11} className="text-purple-400" /> 8</span>
                  </div>
                </div>

                <h4 style={{ fontSize: '18px', fontWeight: 900, color: '#fff', marginBottom: '8px' }}>
                  AI-Powered Zero Trust Security Platform
                </h4>
                <p style={{ fontSize: '12.5px', color: '#94a3b8', lineHeight: 1.5, marginBottom: '24px' }}>
                  A production-inspired security platform implementing Zero Trust Architecture with JWT Authentication, RBAC, AI-powered threat analysis, and immutable audit logging.
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '20px' }}>
                  <div style={{ background: 'rgba(255, 255, 255, 0.01)', border: '1px solid rgba(255, 255, 255, 0.03)', padding: '10px', borderRadius: '8px' }}>
                    <span style={{ fontSize: '9px', color: '#71717a', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', display: 'block' }}>
                      Latest Release
                    </span>
                    <span style={{ fontSize: '13px', fontWeight: 700, color: '#e4e4e7', fontFamily: 'var(--font-mono)' }}>
                      v1.0.0
                    </span>
                  </div>
                  <div style={{ background: 'rgba(255, 255, 255, 0.01)', border: '1px solid rgba(255, 255, 255, 0.03)', padding: '10px', borderRadius: '8px' }}>
                    <span style={{ fontSize: '9px', color: '#71717a', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', display: 'block' }}>
                      Project Status
                    </span>
                    <span style={{ fontSize: '12px', fontWeight: 700, color: '#10b981' }}>
                      Production Ready
                    </span>
                  </div>
                  <div style={{ background: 'rgba(255, 255, 255, 0.01)', border: '1px solid rgba(255, 255, 255, 0.03)', padding: '10px', borderRadius: '8px' }}>
                    <span style={{ fontSize: '9px', color: '#71717a', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', display: 'block' }}>
                      Primary Language
                    </span>
                    <span style={{ fontSize: '13px', fontWeight: 700, color: '#f59e0b', fontFamily: 'var(--font-mono)' }}>
                      Java
                    </span>
                  </div>
                  <div style={{ background: 'rgba(255, 255, 255, 0.01)', border: '1px solid rgba(255, 255, 255, 0.03)', padding: '10px', borderRadius: '8px' }}>
                    <span style={{ fontSize: '9px', color: '#71717a', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', display: 'block' }}>
                      License Type
                    </span>
                    <span style={{ fontSize: '13px', fontWeight: 700, color: '#3b82f6', fontFamily: 'var(--font-mono)' }}>
                      MIT
                    </span>
                  </div>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                <a href="https://github.com/saipranav22-commits/zero-trust-platform" target="_blank" rel="noopener noreferrer" style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '4px',
                  padding: '10px',
                  borderRadius: '6px',
                  background: 'rgba(139, 92, 246, 0.1)',
                  border: '1px solid rgba(139, 92, 246, 0.25)',
                  color: '#c084fc',
                  fontWeight: 600,
                  fontSize: '11px',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                  letterSpacing: '0.03em'
                }}>
                  Repository
                </a>
                <a href="https://github.com/saipranav22-commits/zero-trust-platform#readme" target="_blank" rel="noopener noreferrer" style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '4px',
                  padding: '10px',
                  borderRadius: '6px',
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  color: '#e4e4e7',
                  fontWeight: 600,
                  fontSize: '11px',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                  letterSpacing: '0.03em'
                }}>
                  Documentation
                </a>
              </div>
            </div>

            {/* Right Panel: Current Engineering Focus */}
            <div style={{
              background: 'rgba(24, 24, 27, 0.4)',
              border: '1px solid rgba(255, 255, 255, 0.05)',
              borderRadius: '16px',
              padding: '28px',
              backdropFilter: 'blur(12px)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              minHeight: '380px'
            }}>
              <div>
                <span style={{ fontSize: '10px', color: '#71717a', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', display: 'block', marginBottom: '8px' }}>
                  Architecture Focus
                </span>
                <h4 style={{ fontSize: '16px', fontWeight: 800, color: '#fff', marginBottom: '12px' }}>
                  Current Engineering Focus
                </h4>
                <p style={{ fontSize: '12.5px', color: '#94a3b8', lineHeight: 1.5, marginBottom: '16px' }}>
                  Building scalable backend systems using:
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {[
                    'Spring Boot',
                    'PostgreSQL',
                    'Docker',
                    'JWT Authentication',
                    'Spring Security',
                    'AI Integration',
                    'Zero Trust',
                    'System Design'
                  ].map((tech) => (
                    <div key={tech} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12.5px', color: '#e4e4e7' }}>
                      <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#8b5cf6' }} />
                      {tech}
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ fontSize: '11px', color: '#71717a', fontFamily: 'var(--font-mono)', display: 'flex', justifyContent: 'space-between', borderTop: '1px solid rgba(255, 255, 255, 0.04)', paddingTop: '16px' }}>
                <span>Build Stability: Passing</span>
                <span>Coverage: 88%</span>
              </div>
            </div>

          </div>

          {/* Bottom Grid: Repository Cards */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '24px'
          }}>
            {[
              {
                title: 'Zero Trust Platform',
                desc: 'Enterprise Backend core infrastructure mapping request gates to ledger chains.',
                tags: ['Java', 'Spring Boot', 'React', 'PostgreSQL', 'Docker'],
                status: 'Production Ready',
                github: 'https://github.com/saipranav22-commits/zero-trust-platform',
                caseStudy: '/projects/zero-trust-platform'
              },
              {
                title: 'Smart Expense Tracker',
                desc: 'Full-stack financial management platform with intelligent budgeting.',
                tags: ['Spring Boot', 'React', 'PostgreSQL'],
                status: 'Under Development',
                github: 'https://github.com/saipranav22-commits',
                caseStudy: ''
              },
              {
                title: 'User Authentication System',
                desc: 'Secure identity credentials gateway with robust token validation.',
                tags: ['JWT', 'RBAC', 'Spring Security'],
                status: 'Production Ready',
                github: 'https://github.com/saipranav22-commits',
                caseStudy: ''
              },
              {
                title: 'RFID Monitoring System',
                desc: 'IoT-enabled package tracking and monitoring system.',
                tags: ['IoT', 'MongoDB', 'NodeMCU', 'React'],
                github: 'https://github.com/saipranav22-commits',
                caseStudy: ''
              }
            ].map((repo, rIdx) => (
              <motion.div
                key={rIdx}
                whileHover={{ y: -5 }}
                style={{
                  background: 'rgba(24, 24, 27, 0.3)',
                  border: '1px solid rgba(255, 255, 255, 0.04)',
                  borderRadius: '12px',
                  padding: '24px',
                  backdropFilter: 'blur(8px)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  minHeight: '230px'
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                    <h5 style={{ fontSize: '14.5px', fontWeight: 800, color: '#fff', margin: 0 }}>
                      {repo.title}
                    </h5>
                    {repo.status && (
                      <span style={{ fontSize: '9px', fontWeight: 700, color: '#10b981', background: 'rgba(16, 185, 129, 0.1)', padding: '2px 6px', borderRadius: '4px' }}>
                        {repo.status}
                      </span>
                    )}
                  </div>
                  <p style={{ fontSize: '12px', color: '#94a3b8', lineHeight: 1.5, margin: '0 0 16px 0' }}>
                    {repo.desc}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginBottom: '20px' }}>
                    {repo.tags.map((tag) => (
                      <span key={tag} style={{ fontSize: '10px', color: '#a1a1aa', background: 'rgba(255, 255, 255, 0.02)', padding: '2px 6px', borderRadius: '4px', fontFamily: 'var(--font-mono)' }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '8px', borderTop: '1px solid rgba(255, 255, 255, 0.03)', paddingTop: '14px' }}>
                  <a href={repo.github} target="_blank" rel="noopener noreferrer" style={{
                    flex: 1,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '4px',
                    padding: '8px',
                    borderRadius: '6px',
                    background: 'rgba(255, 255, 255, 0.02)',
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                    color: '#e4e4e7',
                    fontWeight: 600,
                    fontSize: '11px',
                    textDecoration: 'none',
                    textAlign: 'center'
                  }} className="hover-glow">
                    GitHub Code
                  </a>
                  {repo.caseStudy ? (
                    <Link href={repo.caseStudy} style={{
                      flex: 1,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '4px',
                      padding: '8px',
                      borderRadius: '6px',
                      background: 'rgba(139, 92, 246, 0.1)',
                      border: '1px solid rgba(139, 92, 246, 0.25)',
                      color: '#c084fc',
                      fontWeight: 600,
                      fontSize: '11px',
                      textDecoration: 'none',
                      textAlign: 'center'
                    }} className="hover-glow">
                      Case Study
                    </Link>
                  ) : (
                    <button disabled style={{
                      flex: 1,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '4px',
                      padding: '8px',
                      borderRadius: '6px',
                      background: 'rgba(255, 255, 255, 0.01)',
                      border: '1px solid rgba(255, 255, 255, 0.03)',
                      color: '#52525b',
                      fontWeight: 600,
                      fontSize: '11px',
                      cursor: 'not-allowed'
                    }}>
                      Case Study
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 4C: Engineering Impact */}
      <section id="engineering-impact" style={{ padding: '96px 0', borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}>
        <div className="container" style={{ maxWidth: '1200px' }}>
          
          {/* Section Header */}
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <h2 style={{ fontSize: '13px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.15em', color: '#10b981', marginBottom: '12px' }}>
              Outcome Metrics
            </h2>
            <h3 style={{ fontSize: '32px', fontWeight: 800, color: '#f4f4f5', marginBottom: '8px' }}>
              Engineering Impact
            </h3>
            <p style={{ fontSize: '15px', color: '#71717a', maxWidth: '580px', margin: '0 auto', lineHeight: 1.5 }}>
              The measurable outcomes and engineering principles demonstrated through my projects.
            </p>
          </div>

          {/* Cards Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '24px',
            marginBottom: '48px'
          }}>
            {[
              {
                title: 'Enterprise Backend Development',
                desc: 'Built production-inspired backend systems using Java, Spring Boot, Spring Security and PostgreSQL while following clean architecture principles.',
                icon: <Server size={18} />,
                color: '#3b82f6'
              },
              {
                title: 'Security Engineering',
                desc: 'Designed secure authentication systems using JWT, RBAC, BCrypt hashing, refresh tokens and Zero Trust access control concepts.',
                icon: <Lock size={18} />,
                color: '#ef4444'
              },
              {
                title: 'System Design',
                desc: 'Designed modular architectures with clear separation of concerns, reusable services, scalable REST APIs and maintainable backend components.',
                icon: <Layers size={18} />,
                color: '#06b6d4'
              },
              {
                title: 'Artificial Intelligence',
                desc: 'Integrated Large Language Models to provide natural language explanations for security incidents and improve analyst productivity.',
                icon: <Sparkles size={18} />,
                color: '#8b5cf6'
              },
              {
                title: 'Problem Solving',
                desc: 'Solved 400+ LeetCode problems while continuously improving algorithmic thinking and coding interview readiness.',
                icon: <Terminal size={18} />,
                color: '#f59e0b'
              },
              {
                title: 'Continuous Learning',
                desc: 'Continuously expanding knowledge in Microservices, Apache Kafka, Redis, Kubernetes, AWS and distributed system design.',
                icon: <BookOpen size={18} />,
                color: '#10b981'
              }
            ].map((card, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -4 }}
                style={{
                  background: 'rgba(24, 24, 27, 0.4)',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  borderRadius: '16px',
                  padding: '28px',
                  backdropFilter: 'blur(8px)',
                  display: 'flex',
                  gap: '24px',
                  alignItems: 'start'
                }}
              >
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '8px',
                  background: `${card.color}15`,
                  border: `1px solid ${card.color}25`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: card.color,
                  flexShrink: 0
                }}>
                  {card.icon}
                </div>
                <div>
                  <h4 style={{ fontSize: '15.5px', fontWeight: 800, color: '#fff', marginBottom: '8px', lineHeight: 1.4 }}>
                    {card.title}
                  </h4>
                  <p style={{ fontSize: '13px', color: '#94a3b8', lineHeight: 1.6, margin: 0 }}>
                    {card.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom Banner: Current Mission */}
          <motion.div
            style={{
              background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(37, 99, 235, 0.1) 100%)',
              border: '1px solid rgba(139, 92, 246, 0.25)',
              borderRadius: '20px',
              padding: '36px 40px',
              position: 'relative',
              overflow: 'hidden',
              backdropFilter: 'blur(12px)',
              boxShadow: '0 20px 40px rgba(139, 92, 246, 0.05)'
            }}
          >
            {/* Subtle floating particle background effect */}
            <div style={{
              position: 'absolute',
              inset: 0,
              opacity: 0.15,
              background: 'radial-gradient(circle at 20% 30%, #8b5cf6 0%, transparent 40%), radial-gradient(circle at 80% 70%, #2563eb 0%, transparent 40%)',
              pointerEvents: 'none'
            }} />

            <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'center', textAlign: 'center' }}>
              <span style={{ fontSize: '10px', color: '#8b5cf6', fontWeight: 700, fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.15em' }}>
                Current Mission
              </span>
              <p style={{
                fontSize: '16px',
                fontWeight: 600,
                color: '#fff',
                lineHeight: 1.6,
                margin: 0,
                maxWidth: '720px'

              }}>
                To become a software engineer capable of building secure, scalable and AI-powered enterprise software that solves real-world problems.
              </p>
            </div>
          </motion.div>

        </div>
      </section>

      {/* SECTION 4D: Backend API Explorer */}
      <section id="api-explorer" style={{ padding: '96px 0', borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}>
        <div className="container" style={{ maxWidth: '1200px' }}>
          
          {/* Section Header */}
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <h2 style={{ fontSize: '13px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.15em', color: '#3b82f6', marginBottom: '12px' }}>
              Interface Specs
            </h2>
            <h3 style={{ fontSize: '32px', fontWeight: 800, color: '#f4f4f5', marginBottom: '8px' }}>
              Backend API Explorer
            </h3>
            <p style={{ fontSize: '15px', color: '#71717a', maxWidth: '580px', margin: '0 auto', lineHeight: 1.5 }}>
              A Swagger-Postman hybrid documentation console detailing Zero Trust microservice ingress interfaces.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '280px 1fr',
            gap: '32px',
            alignItems: 'start'
          }} className="api-explorer-grid">
            
            {/* Left Column: API Groups Sidebar */}
            <div style={{
              background: 'rgba(24, 24, 27, 0.4)',
              border: '1px solid rgba(255, 255, 255, 0.05)',
              borderRadius: '16px',
              padding: '20px',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px'
            }}>
              <span style={{ fontSize: '10px', color: '#71717a', fontWeight: 700, fontFamily: 'var(--font-mono)', textTransform: 'uppercase', paddingLeft: '12px', marginBottom: '10px', display: 'block' }}>
                API Modules
              </span>
              {[
                { name: 'Authentication', count: 3 },
                { name: 'Threat Detection', count: 2 },
                { name: 'Audit Logging', count: 2 },
                { name: 'Dashboard', count: 1 },
                { name: 'AI Assistant', count: 1 },
                { name: 'Notifications', count: 1 }
              ].map((grp) => (
                <button
                  key={grp.name}
                  onClick={() => {
                    setActiveApiGroup(grp.name);
                    setExpandedEndpoint(null);
                  }}
                  style={{
                    background: activeApiGroup === grp.name ? 'rgba(59, 130, 246, 0.08)' : 'none',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '12px 16px',
                    color: activeApiGroup === grp.name ? '#3b82f6' : '#a1a1aa',
                    fontWeight: 600,
                    fontSize: '13.5px',
                    textAlign: 'left',
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    borderLeft: activeApiGroup === grp.name ? '3px solid #3b82f6' : '3px solid transparent',
                    transition: 'all 0.2s'
                  }}
                  className="sidebar-tab"
                >
                  <span>{grp.name}</span>
                  <span style={{
                    fontSize: '11px',
                    fontFamily: 'var(--font-mono)',
                    color: activeApiGroup === grp.name ? '#3b82f6' : '#52525b',
                    background: activeApiGroup === grp.name ? 'rgba(59, 130, 246, 0.15)' : 'rgba(255,255,255,0.02)',
                    padding: '2px 8px',
                    borderRadius: '10px'
                  }}>
                    {grp.count}
                  </span>
                </button>
              ))}
            </div>

            {/* Right Column: Endpoint details */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {(() => {
                const activeGroupData = [
                  {
                    name: 'Authentication',
                    endpoints: [
                      {
                        method: 'POST',
                        path: '/api/v1/auth/login',
                        desc: 'Validates credential claims and issues stateless bearer access tokens and refresh tokens.',
                        auth: false,
                        request: `{
  "username": "admin",
  "password": "SuperSecurePassword123!"
}`,
                        response: `{
  "accessToken": "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "7c98b6a1-09df-4cfa-811c-d7cfc561b34e",
  "expiresIn": 900
}`,
                        statuses: [
                          { code: 200, message: 'Authentication successful, tokens returned.' },
                          { code: 401, message: 'Invalid credentials or inactive account.' }
                        ]
                      },
                      {
                        method: 'POST',
                        path: '/api/v1/auth/refresh',
                        desc: 'Exchanges a valid refresh token for a newly rotated access token + refresh token pair.',
                        auth: false,
                        request: `{
  "refreshToken": "7c98b6a1-09df-4cfa-811c-d7cfc561b34e"
}`,
                        response: `{
  "accessToken": "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "1a2b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d",
  "expiresIn": 900
}`,
                        statuses: [
                          { code: 200, message: 'Tokens successfully rotated.' },
                          { code: 400, message: 'Refresh token invalid, expired, or already reused (tamper-alert).' }
                        ]
                      },
                      {
                        method: 'POST',
                        path: '/api/v1/auth/logout',
                        desc: 'Revokes the active refresh token and blacklists the current access token in Redis.',
                        auth: true,
                        request: `// Header: Authorization: Bearer <token>\n{}`,
                        response: `{
  "status": "success",
  "message": "Session invalidated successfully."
}`,
                        statuses: [
                          { code: 200, message: 'Session logged out and cached tokens blacklisted.' },
                          { code: 401, message: 'Missing or malformed Authorization header.' }
                        ]
                      }
                    ]
                  },
                  {
                    name: 'Threat Detection',
                    endpoints: [
                      {
                        method: 'GET',
                        path: '/api/v1/threats/anomalies',
                        desc: 'Fetches log traffic anomalies intercepted and parsed by the security regex filters.',
                        auth: true,
                        request: `// Header: Authorization: Bearer <token>`,
                        response: `[
  {
    "id": "anom-9817",
    "timestamp": "2026-07-03T16:10:00Z",
    "sourceIp": "198.51.100.42",
    "payload": "UNION SELECT username, password FROM users",
    "classification": "SQL_INJECTION",
    "riskScore": 9.2
  }
]`,
                        statuses: [
                          { code: 200, message: 'List of detected anomalies returned.' },
                          { code: 403, message: 'Access denied: Requires ROLE_ANALYST or ROLE_ADMIN.' }
                        ]
                      },
                      {
                        method: 'POST',
                        path: '/api/v1/threats/block',
                        desc: 'Blacklists an anomalous IP address or token identifier in Redis to block incoming calls.',
                        auth: true,
                        request: `{
  "target": "198.51.100.42",
  "reason": "Repeated SQL Injection attempts",
  "durationSeconds": 86400
}`,
                        response: `{
  "target": "198.51.100.42",
  "status": "BLOCKED",
  "expiry": "2026-07-04T16:10:00Z"
}`,
                        statuses: [
                          { code: 200, message: 'Target successfully blacklisted.' },
                          { code: 403, message: 'Requires ROLE_ADMIN privileges.' }
                        ]
                      }
                    ]
                  },
                  {
                    name: 'Audit Logging',
                    endpoints: [
                      {
                        method: 'GET',
                        path: '/api/v1/audit/logs',
                        desc: 'Retrieves security audit actions mapped into the tamper-evident ledger database.',
                        auth: true,
                        request: `// Header: Authorization: Bearer <token>\n// Query Params: ?page=0&size=10`,
                        response: `[
  {
    "id": "audit-uuid-1",
    "actor": "admin",
    "action": "USER_ACCESS",
    "resource": "/api/v1/threats/block",
    "timestamp": "2026-07-03T16:05:00Z",
    "previousHash": "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
    "currentHash": "a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2"
  }
]`,
                        statuses: [
                          { code: 200, message: 'Audit records successfully fetched.' },
                          { code: 403, message: 'Requires ROLE_AUDITOR privileges.' }
                        ]
                      },
                      {
                        method: 'GET',
                        path: '/api/v1/audit/verify',
                        desc: 'Initiates a verification walkthrough checking validation hashes for audit record tampering.',
                        auth: true,
                        request: `// Header: Authorization: Bearer <token>`,
                        response: `{
  "totalRecordsChecked": 4209,
  "tampered": false,
  "verdict": "Ledger integrity validated. Hash chain is unbroken."
}`,
                        statuses: [
                          { code: 200, message: 'Verification routine completed successfully.' },
                          { code: 500, message: 'Ledger integrity breach detected! Chain is broken.' }
                        ]
                      }
                    ]
                  },
                  {
                    name: 'Dashboard',
                    endpoints: [
                      {
                        method: 'GET',
                        path: '/api/v1/dashboard/metrics',
                        desc: 'Fetches aggregate statistics to feed developer metrics counters.',
                        auth: true,
                        request: `// Header: Authorization: Bearer <token>`,
                        response: `{
  "requestStatistics": {
    "totalCount": 845920,
    "successful": 845110,
    "blocked": 810
  },
  "threatAggregates": {
    "sqlInjection": 45,
    "xss": 12,
    "bruteForce": 753
  },
  "redisBlacklistCount": 84
}`,
                        statuses: [
                          { code: 200, message: 'Metrics aggregated and returned.' }
                        ]
                      }
                    ]
                  },
                  {
                    name: 'AI Assistant',
                    endpoints: [
                      {
                        method: 'POST',
                        path: '/api/v1/ai/explain',
                        desc: 'Queries dynamic log files and pushes matching contexts to Gemini model inputs to compile security alerts summaries.',
                        auth: true,
                        request: `{
  "anomalyId": "anom-9817",
  "model": "gemini-pro"
}`,
                        response: `{
  "anomalyId": "anom-9817",
  "explanation": "The incident logs record a SQL Injection query targeting users. A client from IP 198.51.100.42 sent SQL commands in the username parameter. Our security filter blocks this action immediately.",
  "recommendedAction": "Establish a permanent firewall drop rule for IP 198.51.100.42 and alert the system administrator."
}`,
                        statuses: [
                          { code: 200, message: 'AI diagnostics report generated.' },
                          { code: 429, message: 'Gemini API quota exceeded or rate limited.' }
                        ]
                      }
                    ]
                  },
                  {
                    name: 'Notifications',
                    endpoints: [
                      {
                        method: 'GET',
                        path: '/api/v1/notifications/stream',
                        desc: 'Subscribes client applications to real-time security alerts utilizing Server-Sent Events (SSE).',
                        auth: true,
                        request: `// Header: Authorization: Bearer <token>`,
                        response: `event: threat-alert\\ndata: {"id":"anom-9818","classification":"XSS","riskScore":8.5}\\n\\n`,
                        statuses: [
                          { code: 200, message: 'SSE channel opened successfully.' }
                        ]
                      }
                    ]
                  }
                ].find((g) => g.name === activeApiGroup)?.endpoints || [];

                return activeGroupData.map((endpoint) => {
                  const isExpanded = expandedEndpoint === endpoint.path;
                  const methodColor = 
                    endpoint.method === 'GET' ? '#10b981' :
                    endpoint.method === 'POST' ? '#3b82f6' :
                    endpoint.method === 'PUT' ? '#f59e0b' : '#ef4444';

                  return (
                    <div
                      key={endpoint.path}
                      style={{
                        background: 'rgba(24, 24, 27, 0.3)',
                        border: '1px solid rgba(255, 255, 255, 0.04)',
                        borderRadius: '12px',
                        overflow: 'hidden',
                        transition: 'all 0.25s'
                      }}
                      className="api-card"
                    >
                      {/* Card Header Bar */}
                      <div
                        onClick={() => setExpandedEndpoint(isExpanded ? null : endpoint.path)}
                        style={{
                          padding: '16px 20px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          cursor: 'pointer',
                          background: isExpanded ? 'rgba(255,255,255,0.01)' : 'transparent',
                          userSelect: 'none'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
                          <span style={{
                            fontSize: '11px',
                            fontWeight: 800,
                            color: methodColor,
                            background: `${methodColor}15`,
                            border: `1px solid ${methodColor}25`,
                            padding: '3px 8px',
                            borderRadius: '4px',
                            width: '64px',
                            textAlign: 'center',
                            fontFamily: 'var(--font-mono)'
                          }}>
                            {endpoint.method}
                          </span>
                          <span style={{
                            fontSize: '14px',
                            fontWeight: 700,
                            color: '#e4e4e7',
                            fontFamily: 'var(--font-mono)'
                          }}>
                            {endpoint.path}
                          </span>
                          <span style={{ fontSize: '13px', color: '#71717a' }} className="hidden-mobile">
                            — {endpoint.desc}
                          </span>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                          {endpoint.auth ? (
                            <span style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '4px',
                              fontSize: '10.5px',
                              color: '#fb7185',
                              background: 'rgba(251, 113, 133, 0.08)',
                              border: '1px solid rgba(251, 113, 133, 0.2)',
                              padding: '2px 8px',
                              borderRadius: '4px'
                            }}>
                              <Lock size={10} /> Auth
                            </span>
                          ) : (
                            <span style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '4px',
                              fontSize: '10.5px',
                              color: '#10b981',
                              background: 'rgba(16, 185, 129, 0.08)',
                              border: '1px solid rgba(16, 185, 129, 0.2)',
                              padding: '2px 8px',
                              borderRadius: '4px'
                            }}>
                              Public
                            </span>
                          )}
                          <span style={{
                            fontSize: '11px',
                            color: '#52525b',
                            fontFamily: 'var(--font-mono)'
                          }}>
                            {isExpanded ? '[ COLLAPSE ]' : '[ EXPAND ]'}
                          </span>
                        </div>
                      </div>

                      {/* Expandable Details Container */}
                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: 'auto' }}
                            exit={{ height: 0 }}
                            transition={{ duration: 0.25, ease: 'easeInOut' }}
                            style={{ overflow: 'hidden' }}
                          >
                            <div style={{
                              padding: '24px',
                              borderTop: '1px solid rgba(255, 255, 255, 0.04)',
                              background: 'rgba(9, 9, 11, 0.2)',
                              display: 'grid',
                              gridTemplateColumns: '1fr 1.2fr',
                              gap: '24px'
                            }} className="api-expanded-grid">
                              
                              {/* Specifications */}
                              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                                <div>
                                  <span style={{ fontSize: '10px', color: '#71717a', textTransform: 'uppercase', fontWeight: 700, fontFamily: 'var(--font-mono)', display: 'block', marginBottom: '6px' }}>
                                    Description
                                  </span>
                                  <p style={{ fontSize: '13px', color: '#94a3b8', lineHeight: 1.6, margin: 0 }}>
                                    {endpoint.desc}
                                  </p>
                                </div>

                                <div>
                                  <span style={{ fontSize: '10px', color: '#71717a', textTransform: 'uppercase', fontWeight: 700, fontFamily: 'var(--font-mono)', display: 'block', marginBottom: '8px' }}>
                                    HTTP Status Codes
                                  </span>
                                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                    {endpoint.statuses.map((st) => (
                                      <div key={st.code} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                                        <span style={{
                                          fontSize: '11px',
                                          fontWeight: 800,
                                          color: st.code >= 200 && st.code < 300 ? '#10b981' : '#fb7185',
                                          background: st.code >= 200 && st.code < 300 ? 'rgba(16, 185, 129, 0.08)' : 'rgba(251, 113, 133, 0.08)',
                                          padding: '2px 6px',
                                          borderRadius: '4px',
                                          minWidth: '32px',
                                          textAlign: 'center',
                                          fontFamily: 'var(--font-mono)'
                                        }}>
                                          {st.code}
                                        </span>
                                        <span style={{ fontSize: '12px', color: '#71717a', lineHeight: 1.4 }}>
                                          {st.message}
                                        </span>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </div>

                              {/* Payloads */}
                              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                {endpoint.method === 'POST' && (
                                  <div>
                                    <span style={{ fontSize: '9px', color: '#71717a', textTransform: 'uppercase', fontWeight: 700, fontFamily: 'var(--font-mono)', display: 'block', marginBottom: '6px' }}>
                                      Request Example (JSON)
                                    </span>
                                    <pre style={{
                                      fontFamily: 'var(--font-mono)',
                                      fontSize: '11.5px',
                                      color: '#94a3b8',
                                      background: '#09090b',
                                      padding: '16px',
                                      borderRadius: '8px',
                                      border: '1px solid rgba(255,255,255,0.03)',
                                      overflowX: 'auto',
                                      margin: 0
                                    }}>
                                      {endpoint.request}
                                    </pre>
                                  </div>
                                )}

                                <div>
                                  <span style={{ fontSize: '9px', color: '#71717a', textTransform: 'uppercase', fontWeight: 700, fontFamily: 'var(--font-mono)', display: 'block', marginBottom: '6px' }}>
                                    Response Example (JSON)
                                  </span>
                                  <pre style={{
                                    fontFamily: 'var(--font-mono)',
                                    fontSize: '11.5px',
                                    color: '#10b981',
                                    background: '#09090b',
                                    padding: '16px',
                                    borderRadius: '8px',
                                    border: '1px solid rgba(16, 185, 129, 0.08)',
                                    overflowX: 'auto',
                                    margin: 0
                                  }}>
                                    {endpoint.response}
                                  </pre>
                                </div>
                              </div>

                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                });
              })()}
            </div>

          </div>

        </div>
      </section>

      {/* SECTION 5: Premium Syvora Product Showcase */}
      <section id="product-showcase" style={{ padding: '96px 0', background: 'rgba(9, 9, 11, 0.4)', borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}>
        <div className="container" style={{ maxWidth: '1200px' }}>
          
          {/* Section Header */}
          <div style={{ textAlign: 'center', marginBottom: '72px' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 16px',
              borderRadius: '99px',
              background: 'rgba(37, 99, 235, 0.08)',
              border: '1px solid rgba(37, 99, 235, 0.2)',
              marginBottom: '16px'
            }}>
              <Sparkles size={14} style={{ color: '#60a5fa' }} />
              <span style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: '#60a5fa', fontFamily: 'var(--font-mono)' }}>
                Platform Interface Showcase
              </span>
            </div>
            <h3 style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', fontWeight: 900, color: '#f4f4f5', letterSpacing: '-0.02em', marginBottom: '12px' }}>
              Syvora Product Showcase
            </h3>
            <p style={{ fontSize: '15px', color: '#94a3b8', maxWidth: '640px', margin: '0 auto', lineHeight: 1.6 }}>
              Production application screenshots demonstrating authentication security, real-time SOC threat monitoring, AI security analytics, alerts, and audit tracking.
            </p>
          </div>

          {/* Product Showcase Items (Alternating Layout) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '88px' }}>
            {[
              {
                id: 'authentication',
                tag: '01 / AUTHENTICATION & ACCESS CONTROL',
                title: 'Secure Authentication',
                image: '/projects/syvora/authentication.png',
                badge: 'JWT + RBAC',
                badgeColor: '#3b82f6',
                explanation: 'The Syvora Authentication Portal enforces continuous identity verification for every access request. It features RS256 asymmetric public/private key signing for 15-minute access tokens paired with Refresh Token Rotation (RTR) to mitigate credential reuse. Role-Based Access Control (RBAC) maps granular permissions (Admin, Analyst, User) across endpoints, while a high-performance Redis cache instantly blacklists revoked tokens on logout.',
                bullets: [
                  { label: 'JWT Authentication', desc: 'Stateless 15-min RS256 signed bearer tokens with public key validation.' },
                  { label: 'Role-Based Access Control (RBAC)', desc: 'Method-level security filters protecting secure business endpoints.' },
                  { label: 'Enterprise Login Portal', desc: 'One-click Admin and Analyst demo access profiles for sandbox evaluation.' },
                  { label: 'Secure Session Management', desc: 'Redis token blacklist cache ensuring immediate session revocation.' }
                ],
                techChips: ['Java 21', 'Spring Security', 'RS256 JWT', 'Redis Blacklist', 'BCrypt']
              },
              {
                id: 'dashboard',
                tag: '02 / LIVE MONITORING',
                title: 'Security Dashboard',
                image: '/projects/syvora/dashboard.png',
                badge: 'Real-Time SOC',
                badgeColor: '#10b981',
                explanation: 'The Security Dashboard acts as the central command center for Security Operations Center (SOC) teams. It continuously aggregates platform telemetry to present dynamic risk posture scores, 24-hour threat counts (7 critical threats detected), 31 active incidents requiring attention, 13 active users, and 45 logged audit events. A 30-day threat timeline charts attack trends to guide proactive incident response.',
                bullets: [
                  { label: 'Real-Time Monitoring', desc: 'Sub-second event aggregation displaying live system protection state.' },
                  { label: 'Threat Metrics (24H)', desc: 'Live telemetry cards tracking 24-hour threat counts and active incidents.' },
                  { label: 'Audit Overview', desc: 'Live counters tracking overall transactional events and system operations.' },
                  { label: 'Active Users & Posture', desc: 'Monitors active user sessions and automated security posture scores.' }
                ],
                techChips: ['React 19', 'Tailwind CSS', 'Framer Motion', 'Recharts', 'Lucide']
              },
              {
                id: 'security-analytics',
                tag: '03 / THREAT INTELLIGENCE',
                title: 'Security Analytics',
                image: '/projects/syvora/security-analytics.png',
                badge: 'OpenAPI & AI',
                badgeColor: '#8b5cf6',
                explanation: 'The Security Analytics suite integrates a fully interactive OpenAPI / Swagger specification console. It exposes dedicated AI Security Assistant routes (/api/ai/explain-threat, /api/ai/generate-report, /api/ai/chat) powered by Gemini Pro to analyze log anomalies in natural language. Additionally, immutable audit log endpoints (/api/audit/logs, /api/audit/users/{userId}/history) allow security teams to verify hash-chain integrity.',
                bullets: [
                  { label: 'Interactive API Explorer', desc: 'Built-in sandbox with Bearer token authentication testing controls.' },
                  { label: 'Severity & Threat Monitoring', desc: 'Detailed endpoint schemas for retrieving threat classification logs.' },
                  { label: 'Threat Timeline & Charts', desc: 'Historical anomaly dataset queries feeding visual analytics dashboards.' },
                  { label: 'AI Incident Analysis', desc: 'Context-aware Gemini model endpoints for deep incident explanations.' }
                ],
                techChips: ['OpenAPI 3.0', 'Swagger UI', 'Gemini Pro API', 'RAG Engine', 'REST API']
              },
              {
                id: 'notifications',
                tag: '04 / REAL-TIME ALERTS',
                title: 'Notification Center',
                image: '/projects/syvora/notifications.png',
                badge: 'Instant Alerts',
                badgeColor: '#ef4444',
                explanation: 'The Notification Center delivers real-time security alerts directly to administrators via Server-Sent Events (SSE). It immediately highlights high-priority threat events—such as blocked SQL injection attempts, abnormal login frequency spikes, and AI-generated incident reports—with clear visual severity color coding (Critical Red, Warning Yellow, System Green).',
                bullets: [
                  { label: 'Real-Time Alerts', desc: 'Pushes instant notifications as security filters intercept attacks.' },
                  { label: 'Security Notifications', desc: 'Alerts analysts whenever SQL injections or XSS payloads are dropped.' },
                  { label: 'Abnormal Login Detection', desc: 'Flags suspicious authentication patterns and credential stuffing attempts.' },
                  { label: 'AI Incident Reports', desc: 'Notifies teams when the Gemini RAG pipeline completes a threat analysis.' }
                ],
                techChips: ['SSE Stream', 'Spring Events', 'Notification Engine', 'Real-Time Telemetry']
              },
              {
                id: 'activity',
                tag: '05 / AUDIT & TRANSACTION LOGS',
                title: 'Activity Analytics',
                image: '/projects/syvora/activity.png',
                badge: 'Audit Tracking',
                badgeColor: '#06b6d4',
                explanation: 'The Activity Analytics module provides a comprehensive audit trail of platform transaction events. It tracks total actions logged (54 platform events), failed transaction rates (0.0%), and plots an activity timeline curve over time. An Action Distribution bar chart breaks down operations into User Logout, User Login, and User Register events, maintaining tamper-evident audit transparency.',
                bullets: [
                  { label: 'User Activity Tracking', desc: 'Full transactional recording of every database write and API invocation.' },
                  { label: 'API Usage Analytics', desc: 'Monitors overall failure rates and transaction throughput across services.' },
                  { label: 'Action Distribution', desc: 'Visual bar charts categorizing user login, logout, and registration actions.' },
                  { label: 'Audit Log Tracking', desc: 'Displays the latest user security operations with exact timestamp details.' }
                ],
                techChips: ['PostgreSQL', 'SHA-256 Ledger', 'Audit Chain', 'Transaction Metrics']
              }
            ].map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={item.id}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1.1fr 0.9fr',
                    gap: '48px',
                    alignItems: 'center'
                  }}
                  className="showcase-grid"
                >
                  {/* Screenshot Image Container (Alternates desktop layout) */}
                  <motion.div
                    whileHover={{ y: -6, scale: 1.01 }}
                    transition={{ duration: 0.25 }}
                    onClick={() => setActiveScreenshot({
                      title: item.title,
                      image: item.image,
                      tag: item.tag,
                      explanation: item.explanation
                    })}
                    style={{
                      order: isEven ? 1 : 2,
                      cursor: 'pointer',
                      position: 'relative'
                    }}
                    className="showcase-img-wrap"
                  >
                    {/* Dark Browser Frame Mockup */}
                    <div style={{
                      background: '#18181b',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      borderRadius: '16px',
                      overflow: 'hidden',
                      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.05)'
                    }}>
                      {/* Browser Header Bar */}
                      <div style={{
                        height: '38px',
                        background: '#09090b',
                        borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
                        padding: '0 16px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between'
                      }}>
                        <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                          <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ef4444' }} />
                          <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#f59e0b' }} />
                          <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#10b981' }} />
                        </div>
                        <div style={{
                          fontSize: '11px',
                          color: '#71717a',
                          fontFamily: 'var(--font-mono)',
                          background: 'rgba(255, 255, 255, 0.03)',
                          border: '1px solid rgba(255, 255, 255, 0.05)',
                          padding: '2px 12px',
                          borderRadius: '6px'
                        }}>
                          syvora.app / {item.id}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: '#60a5fa', fontFamily: 'var(--font-mono)' }}>
                          <Maximize2 size={12} />
                          <span>Enlarge</span>
                        </div>
                      </div>

                      {/* Actual Screenshot Image */}
                      <div style={{ position: 'relative', overflow: 'hidden', background: '#09090b' }}>
                        <img
                          src={item.image}
                          alt={item.title}
                          style={{
                            width: '100%',
                            height: 'auto',
                            display: 'block',
                            transition: 'transform 0.3s ease'
                          }}
                        />
                        {/* Hover Overlay Hint */}
                        <div style={{
                          position: 'absolute',
                          inset: 0,
                          background: 'rgba(9, 9, 11, 0.35)',
                          backdropFilter: 'blur(2px)',
                          opacity: 0,
                          transition: 'opacity 0.25s ease',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }} className="img-hover-overlay">
                          <span style={{
                            fontSize: '12px',
                            fontWeight: 700,
                            color: '#fff',
                            background: 'rgba(24, 24, 27, 0.95)',
                            border: '1px solid rgba(255, 255, 255, 0.15)',
                            padding: '10px 20px',
                            borderRadius: '99px',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '8px',
                            boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
                            fontFamily: 'var(--font-mono)'
                          }}>
                            <Maximize2 size={13} /> Click to Enlarge
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* Text Explanation Column */}
                  <div style={{ order: isEven ? 2 : 1 }} className="showcase-text-wrap">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                      <span style={{
                        fontSize: '11px',
                        fontWeight: 700,
                        color: item.badgeColor,
                        fontFamily: 'var(--font-mono)',
                        letterSpacing: '0.1em'
                      }}>
                        {item.tag}
                      </span>
                      <span style={{
                        fontSize: '10px',
                        fontWeight: 700,
                        color: item.badgeColor,
                        background: `${item.badgeColor}15`,
                        border: `1px solid ${item.badgeColor}30`,
                        padding: '2px 8px',
                        borderRadius: '4px',
                        fontFamily: 'var(--font-mono)'
                      }}>
                        {item.badge}
                      </span>
                    </div>

                    <h4 style={{ fontSize: '26px', fontWeight: 900, color: '#f4f4f5', marginBottom: '14px', lineHeight: 1.25 }}>
                      {item.title}
                    </h4>

                    <p style={{ fontSize: '14.5px', color: '#94a3b8', lineHeight: 1.65, marginBottom: '24px' }}>
                      {item.explanation}
                    </p>

                    {/* Bullet Points */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
                      {item.bullets.map((bullet, bIdx) => (
                        <div key={bIdx} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                          <CheckCircle2 size={16} style={{ color: item.badgeColor, flexShrink: 0, marginTop: '3px' }} />
                          <div>
                            <span style={{ fontSize: '13px', fontWeight: 700, color: '#e4e4e7' }}>{bullet.label}: </span>
                            <span style={{ fontSize: '13px', color: '#94a3b8', lineHeight: 1.5 }}>{bullet.desc}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Tech Chips */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                      {item.techChips.map((tech) => (
                        <span key={tech} style={{
                          fontSize: '11px',
                          fontWeight: 600,
                          color: '#a1a1aa',
                          background: 'rgba(255, 255, 255, 0.02)',
                          border: '1px solid rgba(255, 255, 255, 0.06)',
                          padding: '4px 10px',
                          borderRadius: '6px',
                          fontFamily: 'var(--font-mono)'
                        }}>
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Lightbox for Full-Size Screenshot Modal */}
      <AnimatePresence>
        {activeScreenshot && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveScreenshot(null)}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(9, 9, 11, 0.94)',
              backdropFilter: 'blur(12px)',
              zIndex: 9999,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '24px'
            }}
          >
            <motion.div
              initial={{ scale: 0.95, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: '100%',
                maxWidth: '1200px',
                maxHeight: '92vh',
                background: '#18181b',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                borderRadius: '20px',
                overflow: 'hidden',
                boxShadow: '0 30px 60px -12px rgba(0,0,0,0.7)',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              {/* Header */}
              <div style={{
                padding: '18px 28px',
                background: '#09090b',
                borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div>
                  <span style={{ fontSize: '10px', fontWeight: 700, color: '#3b82f6', fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>
                    {typeof activeScreenshot === 'object' ? activeScreenshot.tag : 'SYSTEM SCREENSHOT'}
                  </span>
                  <h4 style={{ fontSize: '18px', fontWeight: 800, color: '#fff', margin: 0 }}>
                    {typeof activeScreenshot === 'object' ? activeScreenshot.title : activeScreenshot}
                  </h4>
                </div>
                <button
                  onClick={() => setActiveScreenshot(null)}
                  style={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '8px',
                    color: '#e4e4e7',
                    padding: '8px 16px',
                    cursor: 'pointer',
                    fontSize: '12px',
                    fontWeight: 600,
                    fontFamily: 'var(--font-mono)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  <X size={14} /> ESCAPE
                </button>
              </div>

              {/* Body: Full Screen Image View */}
              <div style={{
                flex: 1,
                overflowY: 'auto',
                padding: '24px',
                background: '#09090b',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center'
              }}>
                {typeof activeScreenshot === 'object' && activeScreenshot.image && (
                  <img
                    src={activeScreenshot.image}
                    alt={activeScreenshot.title}
                    style={{
                      maxWidth: '100%',
                      height: 'auto',
                      borderRadius: '12px',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      boxShadow: '0 20px 40px rgba(0,0,0,0.6)'
                    }}
                  />
                )}
                {typeof activeScreenshot === 'object' && activeScreenshot.explanation && (
                  <p style={{ fontSize: '13.5px', color: '#94a3b8', marginTop: '20px', textAlign: 'center', maxWidth: '800px', lineHeight: 1.6 }}>
                    {activeScreenshot.explanation}
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SECTION 6: Engineering Challenges */}
      <section style={{ padding: '96px 0', borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}>
        <div className="container" style={{ maxWidth: '1000px' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: '13px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.15em', color: '#10b981', marginBottom: '12px' }}>
              Resolution Timeline
            </h2>
            <h3 style={{ fontSize: '32px', fontWeight: 800, color: '#f4f4f5' }}>
              Engineering Challenges
            </h3>
            <p style={{ fontSize: '15px', color: '#71717a', maxWidth: '600px', margin: '12px auto 0 auto', lineHeight: 1.6 }}>
              Key architectural bottlenecks solved during the development lifecycle.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {challenges.map((c, i) => (
              <div key={i} style={{
                display: 'grid',
                gridTemplateColumns: '80px 1fr',
                gap: '24px',
                alignItems: 'start'
              }} className="challenge-item">
                <div style={{
                  fontSize: '24px',
                  fontWeight: 900,
                  fontFamily: 'var(--font-mono)',
                  color: 'rgba(255, 255, 255, 0.08)',
                  borderBottom: '2px solid rgba(255, 255, 255, 0.03)',
                  paddingBottom: '8px'
                }}>
                  {c.num}
                </div>
                <div style={{
                  background: '#18181b',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  borderRadius: '12px',
                  padding: '24px'
                }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div>
                      <span style={{ fontSize: '11px', color: '#ef4444', fontWeight: 700, textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>Challenge</span>
                      <h4 style={{ fontSize: '15px', fontWeight: 700, color: '#e4e4e7', marginTop: '2px' }}>{c.title}</h4>
                      <p style={{ fontSize: '13px', color: '#94a3b8', lineHeight: 1.6, marginTop: '6px' }}>{c.challenge}</p>
                    </div>
                    <div style={{
                      borderTop: '1px solid rgba(255,255,255,0.04)',
                      paddingTop: '12px',
                      marginTop: '4px'
                    }}>
                      <span style={{ fontSize: '11px', color: '#10b981', fontWeight: 700, textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>Solution Details</span>
                      <p style={{ fontSize: '13px', color: '#94a3b8', lineHeight: 1.6, marginTop: '2px' }}>{c.solution}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: Key Features */}
      <section style={{ padding: '96px 0', background: 'rgba(9, 9, 11, 0.4)', borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}>
        <div className="container" style={{ maxWidth: '1200px' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: '13px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.15em', color: '#8b5cf6', marginBottom: '12px' }}>
              Capabilities
            </h2>
            <h3 style={{ fontSize: '32px', fontWeight: 800, color: '#f4f4f5' }}>
              Platform Key Features
            </h3>
            <p style={{ fontSize: '15px', color: '#71717a', maxWidth: '600px', margin: '12px auto 0 auto', lineHeight: 1.6 }}>
              A high-level catalog of security integrations embedded in the backend codebase.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
            {keyFeatures.map((feat, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.02 }}
                style={{
                  padding: '20px',
                  background: '#18181b',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: '10px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CheckCircle2 size={14} className="text-emerald-500" />
                  <span style={{ fontSize: '13px', fontWeight: 700, color: '#f4f4f5' }}>{feat.title}</span>
                </div>
                <p style={{ fontSize: '12px', color: '#71717a', lineHeight: 1.5, margin: 0 }}>{feat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: Resume Worthy Highlights */}
      <section style={{ padding: '96px 0', borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}>
        <div className="container" style={{ maxWidth: '900px' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2 style={{ fontSize: '13px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.15em', color: '#3b82f6', marginBottom: '12px' }}>
              Engineering Skills
            </h2>
            <h3 style={{ fontSize: '32px', fontWeight: 800, color: '#f4f4f5' }}>
              Resume Worthy Highlights
            </h3>
            <p style={{ fontSize: '14px', color: '#71717a', marginTop: '6px' }}>
              Concrete technical competencies represented in this platform.
            </p>
          </div>

          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '12px',
            justifyContent: 'center',
            background: 'rgba(255, 255, 255, 0.02)',
            border: '1px solid rgba(255, 255, 255, 0.05)',
            padding: '32px',
            borderRadius: '16px'
          }}>
            {highlights.map((h, idx) => (
              <span
                key={idx}
                style={{
                  fontSize: '12.5px',
                  fontWeight: 600,
                  color: '#e4e4e7',
                  background: '#18181b',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  padding: '8px 16px',
                  borderRadius: '6px',
                  fontFamily: 'var(--font-mono)'
                }}
              >
                {h}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: GitHub */}
      <section style={{ padding: '96px 0', borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}>
        <div className="container" style={{ maxWidth: '1000px' }}>
          <div style={{
            background: 'linear-gradient(135deg, #18181b 0%, #09090b 100%)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '20px',
            padding: '48px',
            position: 'relative',
            overflow: 'hidden'
          }}>
            {/* Background design accents */}
            <div style={{
              position: 'absolute',
              top: '50%',
              right: '-10%',
              transform: 'translateY(-50%)',
              width: '300px',
              height: '300px',
              background: 'radial-gradient(circle, rgba(37, 99, 235, 0.05) 0%, transparent 70%)',
              pointerEvents: 'none'
            }} />

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '32px', alignItems: 'center' }} className="github-grid">
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                  <GitBranch size={22} className="text-zinc-400" />
                  <span style={{ fontSize: '14px', fontWeight: 700, color: '#a1a1aa', fontFamily: 'var(--font-mono)' }}>
                    Open Source Codebase
                  </span>
                </div>

                <h3 style={{ fontSize: '28px', fontWeight: 800, color: '#f4f4f5', marginBottom: '12px' }}>
                  Zero Trust Security Platform
                </h3>

                <p style={{ fontSize: '14px', color: '#94a3b8', lineHeight: 1.6, marginBottom: '28px', maxWidth: '520px' }}>
                  Explore the complete microservices codebase, infrastructure config, database migration scripts, and RAG configuration files directly in the repository.
                </p>

                <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '12px 24px',
                    borderRadius: '8px',
                    background: '#ffffff',
                    color: '#09090b',
                    fontWeight: 700,
                    fontSize: '13px',
                    textDecoration: 'none'
                  }}>
                    View Source Code
                  </a>
                  <a href={`${project.githubUrl}/releases`} target="_blank" rel="noopener noreferrer" style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '12px 24px',
                    borderRadius: '8px',
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    color: '#e4e4e7',
                    fontWeight: 600,
                    fontSize: '13px',
                    textDecoration: 'none'
                  }}>
                    View Release
                  </a>
                  <a href={`${project.githubUrl}#readme`} target="_blank" rel="noopener noreferrer" style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '12px 24px',
                    borderRadius: '8px',
                    background: 'transparent',
                    color: '#71717a',
                    fontWeight: 600,
                    fontSize: '13px',
                    textDecoration: 'none'
                  }}>
                    README
                  </a>
                </div>
              </div>

              {/* Right Side Info Box */}
              <div style={{
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                borderRadius: '12px',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px'
              }}>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <Terminal size={14} className="text-zinc-500" />
                  <span style={{ fontSize: '11px', fontWeight: 700, color: '#71717a', fontFamily: 'var(--font-mono)' }}>SYSTEM STACK</span>
                </div>
                <div style={{ fontSize: '13px', color: '#e4e4e7', lineHeight: 1.6 }}>
                  Includes full Docker setup: <br />
                  <span style={{ color: '#60a5fa', fontFamily: 'var(--font-mono)', fontSize: '11px' }}>docker compose up --build</span> <br />
                  spinning up database, cache, auth server, message broker, and UI client.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: Footer */}
      <footer style={{ padding: '80px 0 60px 0', background: '#09090b', borderTop: '1px solid rgba(255, 255, 255, 0.05)' }}>
        <div className="container" style={{ maxWidth: '800px', textAlign: 'center' }}>
          <p style={{
            fontSize: '16px',
            fontStyle: 'italic',
            color: '#a1a1aa',
            lineHeight: 1.6,
            maxWidth: '520px',
            margin: '0 auto 24px auto'
          }}>
            &ldquo;Security is not a feature. It is the foundation of every reliable system.&rdquo;
          </p>
          <div style={{ width: '40px', height: '1px', background: 'rgba(255,255,255,0.1)', margin: '0 auto 24px auto' }} />
          <p style={{ fontSize: '11px', color: '#52525b', fontFamily: 'var(--font-mono)' }}>
            AI-POWERED ZERO TRUST SECURITY PLATFORM CASE STUDY &copy; {new Date().getFullYear()}
          </p>
        </div>
      </footer>

      {/* Responsive adjustments styling */}
      <style>{`
        .showcase-img-wrap:hover .img-hover-overlay {
          opacity: 1 !important;
        }
        @media (max-width: 900px) {
          .hero-grid { grid-template-columns: 1fr !important; }
          .github-grid { grid-template-columns: 1fr !important; }
          .hidden-mobile { display: none !important; }
          .showcase-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
          .showcase-img-wrap { order: 1 !important; }
          .showcase-text-wrap { order: 2 !important; }
        }
      `}</style>

    </div>
  );
}
