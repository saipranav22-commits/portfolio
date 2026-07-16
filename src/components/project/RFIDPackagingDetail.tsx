'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, Cpu, Wifi, Server, Database, Layout, RefreshCw, CheckCircle2,
  ChevronRight, GitBranch, Radio, Eye, Shield, Zap, Settings, Box,
  Layers, Activity, BarChart3, Search, X, FileText, BookOpen, Tag
} from 'lucide-react';
import Link from 'next/link';

interface ProjectDetailProps {
  project: any;
}

export function RFIDPackagingDetail({ project }: ProjectDetailProps) {
  const [activeWorkflowStep, setActiveWorkflowStep] = useState<number>(0);
  const [expandedFeature, setExpandedFeature] = useState<number | null>(null);
  const [expandedChallenge, setExpandedChallenge] = useState<number | null>(null);
  const [activeArchModule, setActiveArchModule] = useState<number | null>(null);

  const floatingCardDetails = [
    { label: 'Status', value: 'Production Ready', color: '#10b981' },
    { label: 'Version', value: 'v1.0.0', color: '#3b82f6' },
    { label: 'Frontend', value: 'React', color: '#06b6d4' },
    { label: 'Backend', value: 'Node.js', color: '#10b981' },
    { label: 'Database', value: 'MongoDB', color: '#8b5cf6' },
    { label: 'Hardware', value: 'ESP8266 + MFRC522', color: '#f59e0b' },
    { label: 'Communication', value: 'REST API', color: '#ef4444' },
    { label: 'Architecture', value: 'IoT + Full Stack', color: '#64748b' }
  ];

  const overviewCards = [
    { title: 'Problem Statement', text: 'Industries that rely on returnable packaging often struggle to monitor how many times each box has been used. Manual tracking leads to inaccurate records, delayed updates, increased operational costs, and difficulty identifying boxes that have reached their maximum usage limit.', color: '#ef4444' },
    { title: 'Motivation', text: 'The objective was to replace manual monitoring with an automated RFID-enabled tracking platform capable of identifying boxes, monitoring usage, updating records in real time, and improving operational efficiency through IoT and web technologies.', color: '#f59e0b' },
    { title: 'Solution', text: 'The system combines RFID tags, MFRC522 readers, ESP8266 NodeMCU, backend REST APIs, MongoDB, and a React dashboard to automatically monitor box movement, calculate usage, classify box health, and provide administrators with real-time monitoring capabilities.', color: '#10b981' },
    { title: 'Business Value', text: 'The solution reduces manual effort, improves tracking accuracy, minimizes packaging losses, enables proactive maintenance planning, and provides complete visibility into industrial returnable assets.', color: '#06b6d4' }
  ];

  const workflowSteps = [
    { label: 'Administrator Login', desc: 'Admin authenticates into the monitoring dashboard.', icon: <Shield size={18} /> },
    { label: 'Register Box', desc: 'New packaging box registered with RFID tag UID.', icon: <Box size={18} /> },
    { label: 'RFID Tag Scan', desc: 'RFID tag on box passes near the MFRC522 reader.', icon: <Radio size={18} /> },
    { label: 'ESP8266 Reads UID', desc: 'NodeMCU microcontroller reads unique tag identifier.', icon: <Cpu size={18} /> },
    { label: 'HTTP Request Sent', desc: 'ESP8266 sends POST request to backend over WiFi.', icon: <Wifi size={18} /> },
    { label: 'Backend Validation', desc: 'Node.js validates the request payload and UID.', icon: <Server size={18} /> },
    { label: 'Usage Counter Updated', desc: 'Business logic increments usage after three scans.', icon: <RefreshCw size={18} /> },
    { label: 'Status Calculated', desc: 'Box classified as Safe, Warning, or Exceeded.', icon: <Activity size={18} /> },
    { label: 'MongoDB Updated', desc: 'Updated usage record persisted to the database.', icon: <Database size={18} /> },
    { label: 'React Dashboard Refreshed', desc: 'Dashboard reflects updated box status in real time.', icon: <Layout size={18} /> }
  ];

  const architectureModules = [
    {
      title: 'Hardware Layer',
      icon: <Cpu size={20} />,
      color: '#f59e0b',
      flow: ['RFID Tags', 'MFRC522 Reader', 'ESP8266 NodeMCU'],
      purpose: 'Physical identification and data capture of returnable packaging assets.',
      responsibilities: ['Read RFID tag UIDs via MFRC522', 'Process tag data on ESP8266 microcontroller', 'Transmit scan events over WiFi to backend'],
      technologies: ['ESP8266 NodeMCU', 'MFRC522 RFID Reader', 'RFID Passive Tags', 'Arduino IDE', 'SPI Communication'],
      interviewPoints: ['Embedded systems programming', 'SPI protocol for hardware communication', 'WiFi-enabled microcontroller networking', 'IoT device lifecycle management'],
      futureImprovements: ['UHF long-range RFID readers', 'Battery-powered mobile scanners', 'BLE mesh networking', 'Edge computing for local validation']
    },
    {
      title: 'Communication Layer',
      icon: <Wifi size={20} />,
      color: '#3b82f6',
      flow: ['WiFi', 'REST API', 'HTTP POST'],
      purpose: 'Reliable data transfer between embedded hardware and cloud backend services.',
      responsibilities: ['Establish WiFi connection from ESP8266', 'Structure HTTP POST payloads with UID data', 'Handle network timeouts and retries'],
      technologies: ['WiFi 802.11 b/g/n', 'HTTP/1.1', 'REST API', 'JSON Payloads'],
      interviewPoints: ['IoT communication protocols', 'REST API design for embedded clients', 'Network resilience patterns', 'Payload serialization'],
      futureImprovements: ['MQTT for lightweight messaging', 'WebSocket for bidirectional updates', 'TLS encryption for data in transit', 'Message queuing for offline buffering']
    },
    {
      title: 'Backend Layer',
      icon: <Server size={20} />,
      color: '#10b981',
      flow: ['Node.js', 'Express', 'Business Logic', 'Validation', 'Usage Calculation'],
      purpose: 'Process incoming scan events, apply business rules, and manage asset lifecycle.',
      responsibilities: ['Validate incoming RFID scan requests', 'Apply three-scan counting logic', 'Calculate box status thresholds', 'Expose REST endpoints for dashboard'],
      technologies: ['Node.js', 'Express.js', 'REST APIs', 'Socket.IO'],
      interviewPoints: ['Backend service architecture', 'Business rule implementation', 'Input validation patterns', 'Real-time event broadcasting'],
      futureImprovements: ['Microservices decomposition', 'Rate limiting per device', 'Event sourcing for scan history', 'Background job processing']
    },
    {
      title: 'Database Layer',
      icon: <Database size={20} />,
      color: '#8b5cf6',
      flow: ['MongoDB', 'Usage Records', 'History', 'Status'],
      purpose: 'Persistent storage of box registrations, usage histories, and computed status records.',
      responsibilities: ['Store box registration metadata', 'Track cumulative usage counters', 'Maintain scan event history', 'Support query filtering by status'],
      technologies: ['MongoDB', 'Mongoose ODM'],
      interviewPoints: ['NoSQL document modeling', 'Schema design for IoT data', 'Indexing strategies for time-series queries', 'Data lifecycle management'],
      futureImprovements: ['Time-series collections for scan logs', 'Aggregation pipelines for analytics', 'Sharding for horizontal scaling', 'Data archival policies']
    },
    {
      title: 'Frontend Layer',
      icon: <Layout size={20} />,
      color: '#06b6d4',
      flow: ['React Dashboard', 'Real-time Monitoring', 'Status Cards', 'Box Table'],
      purpose: 'Administrative interface for real-time asset visibility and management.',
      responsibilities: ['Display live box status dashboard', 'Render status cards with color-coded health', 'Provide box registration and removal UI', 'Auto-refresh on scan events'],
      technologies: ['React', 'Vite', 'Axios', 'Socket.IO Client'],
      interviewPoints: ['Component-based UI architecture', 'Real-time data binding', 'State management for live feeds', 'Responsive dashboard design'],
      futureImprovements: ['Analytics charts and trends', 'Export reports to CSV/PDF', 'Role-based admin views', 'Mobile-responsive progressive web app']
    }
  ];

  const coreFeatures = [
    {
      title: 'RFID Identification',
      purpose: 'Automatically identifies every packaging box using unique RFID tags.',
      benefit: 'Eliminates manual identification errors and speeds up box tracking.',
      skills: ['Embedded Systems', 'SPI Communication', 'IoT Protocols'],
      technologies: ['MFRC522', 'ESP8266', 'RFID Tags']
    },
    {
      title: 'Automated Usage Tracking',
      purpose: 'Increases usage count only after every three RFID scans to prevent accidental duplicate counting.',
      benefit: 'Ensures accurate lifecycle tracking and prevents inflated usage records.',
      skills: ['Business Logic', 'State Management', 'Validation'],
      technologies: ['Node.js', 'Express', 'MongoDB']
    },
    {
      title: 'Real-Time Monitoring',
      purpose: 'Dashboard updates immediately whenever a box is scanned.',
      benefit: 'Provides instant visibility into asset movement and status changes.',
      skills: ['WebSocket Communication', 'Event-Driven Architecture', 'Frontend State'],
      technologies: ['Socket.IO', 'React', 'Axios']
    },
    {
      title: 'Status Monitoring',
      purpose: 'Categorizes boxes into Safe, Warning, and Exceeded states based on configurable usage limits.',
      benefit: 'Enables proactive maintenance planning and prevents overuse of packaging.',
      skills: ['Business Rules', 'Threshold Logic', 'Conditional Rendering'],
      technologies: ['Node.js', 'MongoDB', 'React']
    },
    {
      title: 'Wireless Communication',
      purpose: 'Transfers RFID scan data from embedded hardware to backend services through WiFi.',
      benefit: 'Eliminates wired infrastructure and enables flexible scanner placement.',
      skills: ['WiFi Networking', 'HTTP Protocols', 'REST API Design'],
      technologies: ['ESP8266 WiFi', 'HTTP POST', 'REST API']
    },
    {
      title: 'Asset Management',
      purpose: 'Allows administrators to register, remove, and monitor industrial packaging assets.',
      benefit: 'Provides full lifecycle control over returnable packaging inventory.',
      skills: ['CRUD Operations', 'Admin Interface Design', 'Data Management'],
      technologies: ['React', 'Express', 'MongoDB']
    }
  ];

  const engineeringDecisions = [
    {
      question: 'Why RFID?',
      answer: 'RFID enables fast, contactless identification without requiring line-of-sight scanning, making it ideal for industrial environments.',
      benefit: 'Reduces scanning time and works reliably in dusty or obstructed factory conditions.',
      interviewPoint: 'Understanding of IoT sensor selection and industrial requirements analysis.'
    },
    {
      question: 'Why ESP8266?',
      answer: 'ESP8266 provides affordable WiFi connectivity, allowing embedded devices to communicate directly with backend APIs.',
      benefit: 'Low-cost hardware with built-in networking eliminates the need for separate communication modules.',
      interviewPoint: 'Embedded systems cost-performance optimization and microcontroller selection.'
    },
    {
      question: 'Why MongoDB?',
      answer: "MongoDB's flexible document model efficiently stores RFID events and usage histories while supporting future scalability.",
      benefit: 'Schema-less design accommodates evolving data structures without migration overhead.',
      interviewPoint: 'NoSQL database selection criteria and document modeling for IoT workloads.'
    },
    {
      question: 'Why Three-Scan Logic?',
      answer: 'Industrial environments often generate repeated scans. Counting one usage after every three scans prevents duplicate usage increments and improves monitoring accuracy.',
      benefit: 'Filters out noise from accidental or repeated scans, ensuring data integrity.',
      interviewPoint: 'Business rule engineering and domain-specific validation logic.'
    },
    {
      question: 'Why React?',
      answer: 'React enables responsive dashboards that provide administrators with instant visibility into packaging status.',
      benefit: 'Component-based architecture allows rapid feature development and clean separation of concerns.',
      interviewPoint: 'Frontend framework selection for real-time data visualization.'
    }
  ];

  const engineeringChallenges = [
    {
      id: 1,
      title: 'Prevent repeated RFID scans from incorrectly increasing usage counts',
      solution: 'Implemented a three-scan validation mechanism before incrementing usage.',
      tradeoff: 'Adds slight delay before usage update but guarantees accurate counting.',
      learned: 'Industrial IoT systems require noise filtering at the business logic layer.',
      color: '#f59e0b'
    },
    {
      id: 2,
      title: 'Maintain reliable communication between embedded hardware and backend services',
      solution: 'Used WiFi-based REST communication with structured request validation.',
      tradeoff: 'WiFi dependency means scans are lost during network outages without local buffering.',
      learned: 'IoT systems need resilient communication with retry and fallback strategies.',
      color: '#3b82f6'
    },
    {
      id: 3,
      title: 'Provide real-time monitoring without manual refresh',
      solution: 'Optimized API communication and dashboard rendering for fast updates.',
      tradeoff: 'Increased server load from frequent polling or WebSocket connections.',
      learned: 'Real-time UIs require careful balance between freshness and server resources.',
      color: '#10b981'
    },
    {
      id: 4,
      title: 'Maintain accurate box status calculations',
      solution: 'Implemented configurable business rules for Safe, Warning, and Exceeded thresholds.',
      tradeoff: 'Threshold values must be manually configured per deployment context.',
      learned: 'Business rules should be externalized as configuration rather than hardcoded.',
      color: '#8b5cf6'
    }
  ];

  const techStack = [
    { category: 'Frontend', items: ['React', 'Vite', 'Axios', 'Socket.IO Client'], color: '#06b6d4' },
    { category: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs', 'Socket.IO'], color: '#10b981' },
    { category: 'Database', items: ['MongoDB', 'Mongoose ODM'], color: '#8b5cf6' },
    { category: 'Hardware', items: ['ESP8266 NodeMCU', 'MFRC522 RFID Reader', 'RFID Tags'], color: '#f59e0b' },
    { category: 'Development Tools', items: ['Visual Studio Code', 'Arduino IDE', 'MongoDB Compass', 'Postman', 'Git', 'GitHub'], color: '#64748b' },
    { category: 'Communication', items: ['WiFi 802.11', 'HTTP/REST', 'JSON', 'SPI Protocol'], color: '#ef4444' }
  ];

  const resumeHighlights = [
    'Built an IoT-enabled RFID asset monitoring platform.',
    'Integrated embedded hardware with backend REST APIs.',
    'Developed real-time monitoring dashboards using React.',
    'Implemented business rules for automated usage tracking.',
    'Designed scalable backend services using Node.js and MongoDB.',
    'Demonstrated full-stack development with IoT integration.'
  ];

  const futureImprovements = [
    'Cloud Deployment (AWS IoT Core)',
    'MQTT Protocol Support',
    'Machine Learning Anomaly Detection',
    'Mobile Application (React Native)',
    'Multi-Facility Support',
    'Barcode + QR Code Integration',
    'Historical Analytics Dashboard',
    'Export Reports (CSV/PDF)',
    'Role-Based Access Control',
    'Edge Computing Gateway'
  ];

  return (
    <div style={{ background: '#09090b', minHeight: '100vh', color: '#f4f4f5', paddingBottom: '80px' }}>

      {/* Navigation header */}
      <div style={{
        position: 'sticky', top: 0, zIndex: 100,
        background: 'rgba(9, 9, 11, 0.8)', backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)', padding: '16px 0'
      }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', maxWidth: '1200px' }}>
          <Link href="/projects" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)', textDecoration: 'none', fontSize: '13px', fontWeight: 600 }}>
            <ArrowLeft size={16} /> Back to Projects
          </Link>
          <span style={{ fontSize: '11px', fontWeight: 700, color: '#f59e0b', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Case Study // RFID Monitoring
          </span>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════ */}
      {/* HERO SECTION */}
      {/* ═══════════════════════════════════════════════════ */}
      <section style={{ padding: '80px 0 60px', position: 'relative', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', top: '-10%', right: '10%', width: '400px', height: '400px',
          background: 'radial-gradient(circle, rgba(245, 158, 11, 0.08) 0%, transparent 70%)',
          pointerEvents: 'none', filter: 'blur(40px)'
        }} />

        <div className="container" style={{ maxWidth: '1200px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '48px', alignItems: 'start' }} className="grid-desktop-2">

            {/* Hero Copy */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span style={{
                fontSize: '11px', fontWeight: 750, textTransform: 'uppercase', letterSpacing: '0.15em',
                color: '#f59e0b', background: 'rgba(245, 158, 11, 0.08)', border: '1px solid rgba(245, 158, 11, 0.15)',
                padding: '4px 10px', borderRadius: '4px', display: 'inline-block', marginBottom: '20px'
              }}>
                IoT + Full Stack Engineering
              </span>
              <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.2rem)', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.1, color: '#fff', marginBottom: '20px' }}>
                RFID Returnable Packaging Monitoring System
              </h1>
              <p style={{ fontSize: '17px', color: '#a1a1aa', fontWeight: 500, lineHeight: 1.5, marginBottom: '24px' }}>
                An IoT-enabled industrial asset tracking platform that automates the monitoring of returnable packaging boxes using RFID technology, wireless communication, REST APIs, and real-time web dashboards.
              </p>
              <p style={{ fontSize: '14.5px', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '32px' }}>
                This project demonstrates the integration of embedded systems, IoT communication, backend services, databases, and modern web technologies to solve industrial asset tracking challenges. It replaces manual monitoring with an automated RFID-based system that provides accurate usage tracking, real-time visibility, and intelligent status monitoring.
              </p>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <a href="https://github.com/saipranav22-commits" target="_blank" rel="noopener noreferrer" style={{
                  background: 'var(--text)', color: '#09090b', padding: '12px 24px', borderRadius: '8px',
                  fontWeight: 700, fontSize: '14px', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px'
                }}>
                  <GitBranch size={14} /> View GitHub
                </a>
                <a href="#architecture" style={{
                  background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', color: '#fff',
                  padding: '12px 24px', borderRadius: '8px', fontWeight: 650, fontSize: '14px', textDecoration: 'none',
                  display: 'inline-flex', alignItems: 'center', gap: '8px'
                }}>
                  <Layers size={14} /> Architecture
                </a>
                <a href="#features" style={{
                  background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', color: '#fff',
                  padding: '12px 24px', borderRadius: '8px', fontWeight: 650, fontSize: '14px', textDecoration: 'none',
                  display: 'inline-flex', alignItems: 'center', gap: '8px'
                }}>
                  <FileText size={14} /> Case Study
                </a>
                <a href="#workflow" style={{
                  background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', color: '#fff',
                  padding: '12px 24px', borderRadius: '8px', fontWeight: 650, fontSize: '14px', textDecoration: 'none',
                  display: 'inline-flex', alignItems: 'center', gap: '8px'
                }}>
                  <Activity size={14} /> Workflow
                </a>
              </div>
            </motion.div>

            {/* Hero Floating Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <div style={{
                background: 'rgba(24, 24, 27, 0.4)', border: '1px solid rgba(255, 255, 255, 0.06)',
                borderRadius: '20px', padding: '32px', position: 'relative', overflow: 'hidden',
                backdropFilter: 'blur(16px)'
              }}>
                <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', background: '#f59e0b' }} />
                <h3 style={{ fontSize: '15px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#fff', marginBottom: '24px' }}>
                  System Specifications
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                  {floatingCardDetails.map((detail, idx) => (
                    <div key={idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)', paddingBottom: '12px' }}>
                      <span style={{ fontSize: '10.5px', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '4px' }}>
                        {detail.label}
                      </span>
                      <span style={{ fontSize: '13.5px', fontWeight: 700, color: '#fff' }}>
                        {detail.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════ */}
      {/* PROJECT OVERVIEW */}
      {/* ═══════════════════════════════════════════════════ */}
      <section style={{ padding: '80px 0', borderTop: '1px solid rgba(255,255,255,0.05)', background: 'rgba(24, 24, 27, 0.2)' }}>
        <div className="container" style={{ maxWidth: '1200px' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span style={{ fontSize: '11px', fontWeight: 750, color: '#f59e0b', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Overview</span>
            <h2 style={{ fontSize: '32px', fontWeight: 850, letterSpacing: '-0.02em', color: 'var(--text)', marginTop: '8px' }}>Project Overview</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
            {overviewCards.map((card, idx) => (
              <motion.div
                key={idx}
                className="card"
                style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: card.color }} />
                  <h3 style={{ fontSize: '15px', fontWeight: 800, color: '#fff' }}>{card.title}</h3>
                </div>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.6, margin: 0 }}>
                  {card.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════ */}
      {/* SYSTEM WORKFLOW */}
      {/* ═══════════════════════════════════════════════════ */}
      <section id="workflow" style={{ padding: '80px 0', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container" style={{ maxWidth: '1200px' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span style={{ fontSize: '11px', fontWeight: 750, color: '#f59e0b', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Interactive Flow</span>
            <h2 style={{ fontSize: '32px', fontWeight: 850, letterSpacing: '-0.02em', color: 'var(--text)', marginTop: '8px' }}>System Workflow</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '32px' }} className="grid-desktop-2">

            {/* Left: Animated vertical timeline */}
            <div style={{ position: 'relative' }}>
              {workflowSteps.map((step, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', marginBottom: idx < workflowSteps.length - 1 ? '8px' : '0', cursor: 'pointer' }}
                  onClick={() => setActiveWorkflowStep(idx)}
                >
                  {/* Vertical line + dot */}
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
                    <div style={{
                      width: '32px', height: '32px', borderRadius: '50%',
                      background: activeWorkflowStep === idx ? 'rgba(245, 158, 11, 0.15)' : 'rgba(255,255,255,0.03)',
                      border: `2px solid ${activeWorkflowStep === idx ? '#f59e0b' : 'rgba(255,255,255,0.08)'}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: activeWorkflowStep === idx ? '#f59e0b' : 'var(--text-dim)',
                      transition: 'all 0.2s'
                    }}>
                      {step.icon}
                    </div>
                    {idx < workflowSteps.length - 1 && (
                      <div style={{
                        width: '2px', height: '24px',
                        background: activeWorkflowStep === idx ? 'rgba(245, 158, 11, 0.3)' : 'rgba(255,255,255,0.04)'
                      }} />
                    )}
                  </div>
                  {/* Step content */}
                  <div style={{ paddingTop: '4px' }}>
                    <h4 style={{
                      fontSize: '13.5px', fontWeight: 750,
                      color: activeWorkflowStep === idx ? '#fff' : 'var(--text-muted)',
                      transition: 'color 0.2s', marginBottom: '2px'
                    }}>
                      {step.label}
                    </h4>
                    <p style={{ fontSize: '11.5px', color: 'var(--text-dim)', margin: 0, lineHeight: 1.4 }}>
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Right: Active step visualization */}
            <div style={{
              background: 'rgba(24, 24, 27, 0.4)', border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: '16px', padding: '32px', display: 'flex', flexDirection: 'column',
              justifyContent: 'center', minHeight: '360px', position: 'relative'
            }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeWorkflowStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25 }}
                >
                  <span style={{
                    fontSize: '10px', fontWeight: 750, color: '#f59e0b', textTransform: 'uppercase',
                    letterSpacing: '0.08em', display: 'block', marginBottom: '8px'
                  }}>
                    Step {activeWorkflowStep + 1} of {workflowSteps.length}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                    <div style={{
                      width: '44px', height: '44px', borderRadius: '12px',
                      background: 'rgba(245, 158, 11, 0.1)', border: '1px solid rgba(245, 158, 11, 0.2)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#f59e0b'
                    }}>
                      {workflowSteps[activeWorkflowStep].icon}
                    </div>
                    <h3 style={{ fontSize: '20px', fontWeight: 850, color: '#fff', margin: 0 }}>
                      {workflowSteps[activeWorkflowStep].label}
                    </h3>
                  </div>
                  <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.6, margin: 0 }}>
                    {workflowSteps[activeWorkflowStep].desc}
                  </p>

                  {/* Micro-flow context */}
                  <div style={{ display: 'flex', gap: '8px', marginTop: '24px', alignItems: 'center', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '11px', color: 'var(--text-dim)', fontFamily: 'monospace' }}>Flow:</span>
                    {activeWorkflowStep > 0 && (
                      <span style={{ fontSize: '10.5px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', padding: '3px 8px', borderRadius: '4px', color: 'var(--text-dim)' }}>
                        {workflowSteps[activeWorkflowStep - 1].label}
                      </span>
                    )}
                    {activeWorkflowStep > 0 && <span style={{ color: 'var(--text-dim)', fontSize: '11px' }}>→</span>}
                    <span style={{ fontSize: '10.5px', background: 'rgba(245, 158, 11, 0.08)', border: '1px solid rgba(245, 158, 11, 0.15)', color: '#f59e0b', padding: '3px 8px', borderRadius: '4px', fontWeight: 700 }}>
                      {workflowSteps[activeWorkflowStep].label}
                    </span>
                    {activeWorkflowStep < workflowSteps.length - 1 && <span style={{ color: 'var(--text-dim)', fontSize: '11px' }}>→</span>}
                    {activeWorkflowStep < workflowSteps.length - 1 && (
                      <span style={{ fontSize: '10.5px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', padding: '3px 8px', borderRadius: '4px', color: 'var(--text-dim)' }}>
                        {workflowSteps[activeWorkflowStep + 1].label}
                      </span>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                backgroundImage: 'radial-gradient(rgba(255,255,255,0.01) 1px, transparent 1px)',
                backgroundSize: '20px 20px', pointerEvents: 'none', borderRadius: '16px'
              }} />
            </div>

          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════ */}
      {/* SYSTEM ARCHITECTURE */}
      {/* ═══════════════════════════════════════════════════ */}
      <section id="architecture" style={{ padding: '80px 0', borderTop: '1px solid rgba(255,255,255,0.05)', background: 'rgba(24, 24, 27, 0.2)' }}>
        <div className="container" style={{ maxWidth: '1200px' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span style={{ fontSize: '11px', fontWeight: 750, color: '#f59e0b', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Architecture Documentation</span>
            <h2 style={{ fontSize: '32px', fontWeight: 850, letterSpacing: '-0.02em', color: 'var(--text)', marginTop: '8px' }}>System Architecture</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '20px' }}>
            {architectureModules.map((mod, idx) => (
              <motion.div
                key={idx}
                className="card"
                style={{ padding: '24px', cursor: 'pointer' }}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                whileHover={{ y: -4 }}
                onClick={() => setActiveArchModule(idx)}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                  <div style={{
                    width: '40px', height: '40px', borderRadius: '10px', display: 'flex',
                    alignItems: 'center', justifyContent: 'center',
                    background: `${mod.color}12`, color: mod.color,
                    border: `1px solid ${mod.color}25`, flexShrink: 0
                  }}>
                    {mod.icon}
                  </div>
                  <div>
                    <h4 style={{ fontSize: '15px', fontWeight: 800, color: '#fff', margin: 0 }}>{mod.title}</h4>
                    <p style={{ fontSize: '11px', color: 'var(--text-dim)', margin: 0 }}>Click to explore</p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {mod.flow.map((item, fIdx) => (
                    <React.Fragment key={fIdx}>
                      <span style={{ fontSize: '10px', fontFamily: 'monospace', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', padding: '3px 8px', borderRadius: '4px', color: 'var(--text-muted)' }}>
                        {item}
                      </span>
                      {fIdx < mod.flow.length - 1 && <span style={{ color: 'var(--text-dim)', fontSize: '10px', display: 'flex', alignItems: 'center' }}>→</span>}
                    </React.Fragment>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Architecture Fullscreen Modal */}
        <AnimatePresence>
          {activeArchModule !== null && (() => {
            const mod = architectureModules[activeArchModule];
            return (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{
                  position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
                  zIndex: 100, background: 'rgba(9, 9, 11, 0.95)', backdropFilter: 'blur(16px)',
                  overflowY: 'auto', padding: '40px 20px', display: 'flex', justifyContent: 'center',
                  alignItems: 'start'
                }}
              >
                <div style={{ width: '100%', maxWidth: '1200px', position: 'relative', marginTop: '20px' }}>
                  <button
                    onClick={() => setActiveArchModule(null)}
                    style={{
                      position: 'absolute', top: '-10px', right: '0', background: 'rgba(255,255,255,0.03)',
                      border: '1px solid rgba(255,255,255,0.08)', color: 'var(--text)', borderRadius: '50%',
                      width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      cursor: 'pointer', zIndex: 110
                    }}
                  >
                    <X size={16} />
                  </button>

                  <div style={{ marginBottom: '32px' }}>
                    <span style={{ fontSize: '11px', fontWeight: 750, color: mod.color, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                      System Specification
                    </span>
                    <h2 style={{ fontSize: '28px', fontWeight: 850, color: '#fff', marginTop: '8px' }}>
                      {mod.title}
                    </h2>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '32px' }} className="grid-desktop-2">

                    {/* Left: Diagram Placeholder */}
                    <div style={{
                      background: 'rgba(24, 24, 27, 0.6)', border: '1px solid rgba(255,255,255,0.06)',
                      borderRadius: '16px', padding: '32px', minHeight: '360px', display: 'flex',
                      flexDirection: 'column', justifyContent: 'center', alignItems: 'center', position: 'relative',
                      overflow: 'hidden'
                    }}>
                      <div style={{
                        position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                        backgroundImage: 'radial-gradient(rgba(255,255,255,0.02) 1px, transparent 1px)',
                        backgroundSize: '20px 20px', pointerEvents: 'none'
                      }} />
                      <Layers size={40} style={{ color: mod.color, marginBottom: '16px', opacity: 0.6 }} />
                      <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '4px' }}>Architecture Diagram</span>
                      <span style={{ fontSize: '11px', color: 'var(--text-dim)' }}>Placeholder reserved for {mod.title} diagram</span>
                    </div>

                    {/* Right: Details */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                      <div className="card" style={{ padding: '20px' }}>
                        <h4 style={{ fontSize: '11px', fontWeight: 750, color: mod.color, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>Purpose</h4>
                        <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.5, margin: 0 }}>{mod.purpose}</p>
                      </div>
                      <div className="card" style={{ padding: '20px' }}>
                        <h4 style={{ fontSize: '11px', fontWeight: 750, color: mod.color, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>Responsibilities</h4>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          {mod.responsibilities.map((r, rIdx) => (
                            <li key={rIdx} style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'flex', alignItems: 'start', gap: '8px' }}>
                              <CheckCircle2 size={13} style={{ color: '#10b981', flexShrink: 0, marginTop: '2px' }} /> {r}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="card" style={{ padding: '20px' }}>
                        <h4 style={{ fontSize: '11px', fontWeight: 750, color: mod.color, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>Technologies</h4>
                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                          {mod.technologies.map((t, tIdx) => (
                            <span key={tIdx} style={{ fontSize: '10.5px', fontFamily: 'monospace', background: `${mod.color}08`, border: `1px solid ${mod.color}20`, color: mod.color, padding: '3px 10px', borderRadius: '4px' }}>
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="card" style={{ padding: '20px' }}>
                        <h4 style={{ fontSize: '11px', fontWeight: 750, color: '#f59e0b', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>Interview Talking Points</h4>
                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                          {mod.interviewPoints.map((p, pIdx) => (
                            <span key={pIdx} style={{ fontSize: '10.5px', background: 'rgba(245, 158, 11, 0.06)', border: '1px solid rgba(245, 158, 11, 0.15)', color: '#f59e0b', padding: '3px 10px', borderRadius: '4px' }}>
                              {p}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="card" style={{ padding: '20px' }}>
                        <h4 style={{ fontSize: '11px', fontWeight: 750, color: '#06b6d4', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>Future Improvements</h4>
                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                          {mod.futureImprovements.map((f, fIdx) => (
                            <span key={fIdx} style={{ fontSize: '10.5px', background: 'rgba(6, 182, 212, 0.06)', border: '1px solid rgba(6, 182, 212, 0.15)', color: '#06b6d4', padding: '3px 10px', borderRadius: '4px' }}>
                              {f}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })()}
        </AnimatePresence>
      </section>

      {/* ═══════════════════════════════════════════════════ */}
      {/* CORE FEATURES */}
      {/* ═══════════════════════════════════════════════════ */}
      <section id="features" style={{ padding: '80px 0', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container" style={{ maxWidth: '1200px' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span style={{ fontSize: '11px', fontWeight: 750, color: '#f59e0b', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Capabilities</span>
            <h2 style={{ fontSize: '32px', fontWeight: 850, letterSpacing: '-0.02em', color: 'var(--text)', marginTop: '8px' }}>Core Features</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '20px' }}>
            {coreFeatures.map((feat, idx) => {
              const isOpen = expandedFeature === idx;
              return (
                <motion.div
                  key={idx}
                  layout
                  className="card"
                  style={{ padding: '24px', cursor: 'pointer', height: 'fit-content' }}
                  onClick={() => setExpandedFeature(isOpen ? null : idx)}
                  whileHover={{ y: isOpen ? 0 : -3 }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <h4 style={{ fontSize: '15px', fontWeight: 800, color: '#fff', margin: 0 }}>{feat.title}</h4>
                    <motion.div animate={{ rotate: isOpen ? 90 : 0 }} transition={{ duration: 0.2 }}>
                      <ChevronRight size={16} style={{ color: isOpen ? '#f59e0b' : 'var(--text-dim)' }} />
                    </motion.div>
                  </div>
                  <p style={{ fontSize: '12.5px', color: 'var(--text-muted)', lineHeight: 1.5, margin: 0 }}>{feat.purpose}</p>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        style={{ overflow: 'hidden' }}
                      >
                        <div style={{ borderTop: '1px solid rgba(255,255,255,0.04)', paddingTop: '14px', marginTop: '14px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                          <div>
                            <span style={{ fontSize: '10px', fontWeight: 750, color: '#10b981', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block', marginBottom: '4px' }}>User Benefit</span>
                            <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: 0 }}>{feat.benefit}</p>
                          </div>
                          <div>
                            <span style={{ fontSize: '10px', fontWeight: 750, color: '#f59e0b', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block', marginBottom: '6px' }}>Engineering Skills</span>
                            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                              {feat.skills.map((s, sIdx) => (
                                <span key={sIdx} style={{ fontSize: '10px', background: 'rgba(245, 158, 11, 0.06)', border: '1px solid rgba(245, 158, 11, 0.15)', color: '#f59e0b', padding: '3px 8px', borderRadius: '4px' }}>
                                  {s}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div>
                            <span style={{ fontSize: '10px', fontWeight: 750, color: '#06b6d4', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block', marginBottom: '6px' }}>Technologies Used</span>
                            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                              {feat.technologies.map((t, tIdx) => (
                                <span key={tIdx} style={{ fontSize: '10px', fontFamily: 'monospace', background: 'rgba(6, 182, 212, 0.06)', border: '1px solid rgba(6, 182, 212, 0.15)', color: '#06b6d4', padding: '3px 8px', borderRadius: '4px' }}>
                                  {t}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════ */}
      {/* ENGINEERING DECISIONS */}
      {/* ═══════════════════════════════════════════════════ */}
      <section style={{ padding: '80px 0', borderTop: '1px solid rgba(255,255,255,0.05)', background: 'rgba(24, 24, 27, 0.2)' }}>
        <div className="container" style={{ maxWidth: '1200px' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span style={{ fontSize: '11px', fontWeight: 750, color: '#f59e0b', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Design Decisions</span>
            <h2 style={{ fontSize: '32px', fontWeight: 850, letterSpacing: '-0.02em', color: 'var(--text)', marginTop: '8px' }}>Engineering Decisions</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '20px' }}>
            {engineeringDecisions.map((dec, idx) => (
              <motion.div
                key={idx}
                className="card"
                style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
              >
                <h4 style={{ fontSize: '15px', fontWeight: 800, color: '#fff' }}>{dec.question}</h4>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.5, margin: 0 }}>{dec.answer}</p>
                <div style={{ borderTop: '1px solid rgba(255,255,255,0.04)', paddingTop: '10px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div>
                    <span style={{ fontSize: '10px', fontWeight: 750, color: '#10b981', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Engineering Benefit</span>
                    <p style={{ fontSize: '11.5px', color: 'var(--text-muted)', margin: '4px 0 0' }}>{dec.benefit}</p>
                  </div>
                  <div>
                    <span style={{ fontSize: '10px', fontWeight: 750, color: '#f59e0b', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Interview Talking Point</span>
                    <p style={{ fontSize: '11.5px', color: 'var(--text-muted)', margin: '4px 0 0', fontStyle: 'italic' }}>{dec.interviewPoint}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════ */}
      {/* ENGINEERING CHALLENGES */}
      {/* ═══════════════════════════════════════════════════ */}
      <section style={{ padding: '80px 0', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container" style={{ maxWidth: '1200px' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span style={{ fontSize: '11px', fontWeight: 750, color: '#f59e0b', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Engineering Depth</span>
            <h2 style={{ fontSize: '32px', fontWeight: 850, letterSpacing: '-0.02em', color: 'var(--text)', marginTop: '8px' }}>Engineering Challenges & Solutions</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '20px' }}>
            {engineeringChallenges.map((ch, idx) => {
              const isOpen = expandedChallenge === idx;
              return (
                <motion.div
                  key={idx}
                  layout
                  className="card"
                  style={{ padding: '24px', cursor: 'pointer', height: 'fit-content' }}
                  onClick={() => setExpandedChallenge(isOpen ? null : idx)}
                  whileHover={{ y: isOpen ? 0 : -3 }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <span style={{ fontSize: '11px', fontWeight: 750, color: ch.color }}>Challenge 0{ch.id}</span>
                    <motion.div animate={{ rotate: isOpen ? 90 : 0 }} transition={{ duration: 0.2 }}>
                      <ChevronRight size={16} style={{ color: isOpen ? ch.color : 'var(--text-dim)' }} />
                    </motion.div>
                  </div>
                  <h4 style={{ fontSize: '14.5px', fontWeight: 800, color: '#fff', marginBottom: isOpen ? '12px' : '0' }}>{ch.title}</h4>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        style={{ overflow: 'hidden' }}
                      >
                        <div style={{ borderTop: '1px solid rgba(255,255,255,0.04)', paddingTop: '12px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                          <div>
                            <span style={{ fontSize: '10px', fontWeight: 750, color: '#10b981', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block', marginBottom: '4px' }}>Solution</span>
                            <p style={{ fontSize: '12.5px', color: 'var(--text-muted)', lineHeight: 1.5, margin: 0 }}>{ch.solution}</p>
                          </div>
                          <div style={{ background: 'rgba(245, 158, 11, 0.04)', border: '1px solid rgba(245, 158, 11, 0.08)', borderRadius: '8px', padding: '10px' }}>
                            <span style={{ fontSize: '10px', fontWeight: 750, color: '#f59e0b', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block', marginBottom: '4px' }}>Trade-off</span>
                            <p style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.5, margin: 0 }}>{ch.tradeoff}</p>
                          </div>
                          <div style={{ background: 'rgba(16, 185, 129, 0.04)', border: '1px solid rgba(16, 185, 129, 0.08)', borderRadius: '8px', padding: '10px' }}>
                            <span style={{ fontSize: '10px', fontWeight: 750, color: '#10b981', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block', marginBottom: '4px' }}>Lessons Learned</span>
                            <p style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.5, margin: 0, fontStyle: 'italic' }}>{ch.learned}</p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════ */}
      {/* TECHNOLOGY STACK */}
      {/* ═══════════════════════════════════════════════════ */}
      <section style={{ padding: '80px 0', borderTop: '1px solid rgba(255,255,255,0.05)', background: 'rgba(24, 24, 27, 0.2)' }}>
        <div className="container" style={{ maxWidth: '1200px' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span style={{ fontSize: '11px', fontWeight: 750, color: '#f59e0b', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Technology</span>
            <h2 style={{ fontSize: '32px', fontWeight: 850, letterSpacing: '-0.02em', color: 'var(--text)', marginTop: '8px' }}>Technology Stack</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
            {techStack.map((cat, idx) => (
              <motion.div
                key={idx}
                className="card"
                style={{ padding: '24px' }}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
              >
                <h4 style={{ fontSize: '14px', fontWeight: 800, color: cat.color, marginBottom: '14px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{cat.category}</h4>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {cat.items.map((item, iIdx) => (
                    <span key={iIdx} style={{
                      fontSize: '11.5px', fontFamily: 'monospace', fontWeight: 600,
                      background: `${cat.color}08`, border: `1px solid ${cat.color}20`,
                      color: cat.color, padding: '5px 12px', borderRadius: '6px'
                    }}>
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════ */}
      {/* RESUME HIGHLIGHTS */}
      {/* ═══════════════════════════════════════════════════ */}
      <section style={{ padding: '80px 0', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container" style={{ maxWidth: '1200px' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span style={{ fontSize: '11px', fontWeight: 750, color: '#f59e0b', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Interview Highlights</span>
            <h2 style={{ fontSize: '32px', fontWeight: 850, letterSpacing: '-0.02em', color: 'var(--text)', marginTop: '8px' }}>Resume Highlights</h2>
          </div>

          <div className="card" style={{ padding: '32px', maxWidth: '800px', margin: '0 auto' }}>
            <ul style={{ listStyleType: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {resumeHighlights.map((highlight, idx) => (
                <li key={idx} style={{ display: 'flex', alignItems: 'start', gap: '12px', fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                  <CheckCircle2 size={18} style={{ color: '#10b981', flexShrink: 0, marginTop: '2px' }} />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════ */}
      {/* FUTURE IMPROVEMENTS */}
      {/* ═══════════════════════════════════════════════════ */}
      <section style={{ padding: '80px 0', borderTop: '1px solid rgba(255,255,255,0.05)', background: 'rgba(24, 24, 27, 0.2)' }}>
        <div className="container" style={{ maxWidth: '1200px' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span style={{ fontSize: '11px', fontWeight: 750, color: '#f59e0b', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Roadmap</span>
            <h2 style={{ fontSize: '32px', fontWeight: 850, letterSpacing: '-0.02em', color: 'var(--text)', marginTop: '8px' }}>Future Improvements</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
            {futureImprovements.map((imp, idx) => (
              <motion.div
                key={idx}
                className="card"
                style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '12px' }}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.25, delay: idx * 0.03 }}
                whileHover={{ y: -2 }}
              >
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#f59e0b' }} />
                <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)' }}>{imp}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════ */}
      {/* GITHUB REPOSITORY */}
      {/* ═══════════════════════════════════════════════════ */}
      <section style={{ padding: '80px 0', borderTop: '1px solid rgba(255,255,255,0.05)', background: 'linear-gradient(180deg, rgba(9, 9, 11, 0.3) 0%, rgba(9, 9, 11, 0.8) 100%)' }}>
        <div className="container" style={{ maxWidth: '800px', textAlign: 'center' }}>
          <div className="card" style={{ padding: '40px', display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'center' }}>
            <GitBranch size={40} style={{ color: '#f59e0b' }} />
            <h3 style={{ fontSize: '20px', fontWeight: 800, color: '#fff', margin: 0 }}>RFID Returnable Packaging Monitoring System</h3>
            <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.5, margin: 0, maxWidth: '500px' }}>
              Explore the complete IoT + Full Stack source code, documentation, and architecture on GitHub.
            </p>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
              <a href="https://github.com/saipranav22-commits" target="_blank" rel="noopener noreferrer" style={{
                background: '#f59e0b', color: '#09090b', padding: '12px 24px', borderRadius: '8px',
                fontWeight: 700, fontSize: '14px', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px'
              }}>
                <GitBranch size={14} /> View Repository
              </a>
              <a href="https://github.com/saipranav22-commits" target="_blank" rel="noopener noreferrer" style={{
                background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', color: '#fff',
                padding: '12px 24px', borderRadius: '8px', fontWeight: 650, fontSize: '14px', textDecoration: 'none',
                display: 'inline-flex', alignItems: 'center', gap: '8px'
              }}>
                <BookOpen size={14} /> Documentation
              </a>
              <a href="https://github.com/saipranav22-commits" target="_blank" rel="noopener noreferrer" style={{
                background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', color: '#fff',
                padding: '12px 24px', borderRadius: '8px', fontWeight: 650, fontSize: '14px', textDecoration: 'none',
                display: 'inline-flex', alignItems: 'center', gap: '8px'
              }}>
                <Tag size={14} /> Releases
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
