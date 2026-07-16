'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, Shield, Lock, Key, Mail, RefreshCw, Eye, CheckCircle2,
  AlertCircle, ChevronRight, FileText, Database, GitBranch, Server, Layers, Cpu, Code, Search
} from 'lucide-react';
import Link from 'next/link';

interface ProjectDetailProps {
  project: any;
}

export function UserAuthSystemDetail({ project }: ProjectDetailProps) {
  const [activeWorkflowStep, setActiveWorkflowStep] = useState<number>(0);
  const [expandedChallenge, setExpandedChallenge] = useState<number | null>(null);
  const [apiSearch, setApiSearch] = useState('');
  const [expandedApiEndpoint, setExpandedApiEndpoint] = useState<string | null>(null);
  const [expandedDbTable, setExpandedDbTable] = useState<string | null>(null);

  const floatingCardDetails = [
    { label: 'Status', value: 'Production Ready', color: '#10b981' },
    { label: 'Version', value: 'v1.0.0', color: '#3b82f6' },
    { label: 'Backend', value: 'Spring Boot', color: '#8b5cf6' },
    { label: 'Security', value: 'Spring Security', color: '#ef4444' },
    { label: 'Authentication', value: 'JWT', color: '#f59e0b' },
    { label: 'Authorization', value: 'RBAC', color: '#06b6d4' },
    { label: 'Database', value: 'PostgreSQL', color: '#10b981' },
    { label: 'Architecture', value: 'Layered Architecture', color: '#64748b' }
  ];

  const securityFeaturesList = [
    {
      title: 'JWT Authentication',
      desc: 'Implements stateless authentication using signed JSON Web Tokens for secure and scalable API communication.',
      icon: <Key size={20} />,
      color: '#3b82f6'
    },
    {
      title: 'Refresh Token Rotation',
      desc: 'Refresh tokens are rotated after every successful refresh request, reducing the impact of stolen refresh tokens.',
      icon: <RefreshCw size={20} />,
      color: '#8b5cf6'
    },
    {
      title: 'BCrypt Password Hashing',
      desc: 'Passwords are never stored in plain text. BCrypt hashing protects user credentials against database compromise.',
      icon: <Lock size={20} />,
      color: '#ef4444'
    },
    {
      title: 'Email Verification',
      desc: 'New accounts remain locked until email verification is completed, preventing unauthorized account activation.',
      icon: <Mail size={20} />,
      color: '#f59e0b'
    },
    {
      title: 'Role-Based Access Control',
      desc: 'Implements ROLE_USER and ROLE_ADMIN authorization using Spring Security to protect sensitive endpoints.',
      icon: <Shield size={20} />,
      color: '#06b6d4'
    },
    {
      title: 'Password Reset',
      desc: 'Supports secure password reset through time-limited verification tokens.',
      icon: <RefreshCw size={20} />,
      color: '#10b981'
    }
  ];

  const architectureLayers = [
    {
      title: 'High-Level Architecture',
      desc: 'Request routing through filters, controllers, and services down to the relational persistence boundary.',
      icon: <Layers size={18} />,
      color: '#3b82f6'
    },
    {
      title: 'Security Layer',
      desc: 'Custom security configuration handling stateless session policies, CORS, CSRF, and authorization rules.',
      icon: <Shield size={18} />,
      color: '#8b5cf6'
    },
    {
      title: 'JWT Processing',
      desc: 'JWT generation, claim parsing, signature verification using JJWT library, and request context user injection.',
      icon: <Key size={18} />,
      color: '#ef4444'
    },
    {
      title: 'Service Layer',
      desc: 'Transactional business logic encapsulating registration, email alerts, tokens, and password reset flows.',
      icon: <Server size={18} />,
      color: '#f59e0b'
    },
    {
      title: 'Repository Layer',
      desc: 'Spring Data JPA abstraction layer executing optimized database transactions and query filters.',
      icon: <Cpu size={18} />,
      color: '#06b6d4'
    },
    {
      title: 'Database Layer',
      desc: 'Relational schema model stored in PostgreSQL mapping relational constraints, indexes, and referential locks.',
      icon: <Database size={18} />,
      color: '#10b981'
    }
  ];

  const workflowSteps = [
    { label: 'User Registration', desc: 'Client posts sign up payload to the register endpoint.' },
    { label: 'Account Created (Locked)', desc: 'User entity persisted in database with locked and disabled flags.' },
    { label: 'Verification Email Generated', desc: 'Secure token created and mailed to client inbox with link.' },
    { label: 'User Verifies Email', desc: 'User clicks link, backend verifies token expiration and authenticity.' },
    { label: 'Account Activated', desc: 'User status updated to enabled, allowing authentication.' },
    { label: 'User Login', desc: 'Client submits credentials. Server validates against BCrypt hash.' },
    { label: 'JWT Access Token Issued', desc: 'Short-lived cryptographically signed token generated for client access.' },
    { label: 'Refresh Token Stored', desc: 'Long-lived database refresh token created and linked to session.' },
    { label: 'Protected API Access', desc: 'Client attaches JWT access token to header for REST verification.' },
    { label: 'Token Expiration', desc: 'Access token expires, requiring renewal cycle.' },
    { label: 'Refresh Token Rotation', desc: 'Client sends refresh token; server revokes old, issues new access + refresh pair.' },
    { label: 'Logout', desc: 'Client triggers sign out request.' },
    { label: 'Refresh Token Invalidated', desc: 'Refresh token deleted from database, ending the session.' }
  ];

  const engineeringDecisions = [
    {
      title: 'Why JWT?',
      desc: 'JWT enables stateless authentication, allowing backend services to scale horizontally without relying on server-side sessions.'
    },
    {
      title: 'Why Refresh Tokens?',
      desc: 'Short-lived access tokens improve security while refresh tokens maintain a seamless user experience.'
    },
    {
      title: 'Why BCrypt?',
      desc: 'BCrypt automatically salts passwords and is computationally expensive, making brute-force attacks significantly more difficult.'
    },
    {
      title: 'Why Spring Security?',
      desc: 'Spring Security provides a mature security framework with authentication filters, authorization rules, password encoding, and method-level security.'
    },
    {
      title: 'Why Layered Architecture?',
      desc: 'Separating controllers, services, repositories, and security components improves maintainability, testing, and scalability.'
    }
  ];

  const engineeringChallenges = [
    {
      id: 1,
      title: 'Secure JWT authentication without server-side sessions',
      solution: 'Implemented stateless authentication using JWT and Spring Security filters.',
      color: '#8b5cf6'
    },
    {
      id: 2,
      title: 'Prevent refresh token reuse',
      solution: 'Implemented Dynamic Token Rotation by deleting the previous refresh token before issuing a new one.',
      color: '#06b6d4'
    },
    {
      id: 3,
      title: 'Protect sensitive endpoints',
      solution: 'Implemented RBAC with ROLE_USER and ROLE_ADMIN using Spring Security authorization rules.',
      color: '#ef4444'
    },
    {
      id: 4,
      title: 'Secure password storage',
      solution: 'Used BCrypt hashing with password encoding before database persistence.',
      color: '#10b981'
    }
  ];

  const apiEndpoints = [
    {
      method: 'POST',
      path: '/api/auth/register',
      desc: 'Create a new user account with secure password encryption.',
      auth: 'None',
      params: 'None',
      body: `{ "fullName": "John Doe", "email": "john@example.com", "password": "securePassword123" }`,
      response: `{ "message": "User registered successfully. Please verify your email." }`,
      statuses: ['201 Created', '400 Bad Request', '409 Conflict'],
      validation: ['Email must be valid', 'Password must be at least 8 characters']
    },
    {
      method: 'POST',
      path: '/api/auth/login',
      desc: 'Authenticate users and generate JWT access tokens.',
      auth: 'None',
      params: 'None',
      body: `{ "email": "john@example.com", "password": "securePassword123" }`,
      response: `{ "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...", "refreshToken": "9d8b7c6a-...", "expiresIn": 900 }`,
      statuses: ['200 OK', '401 Unauthorized'],
      validation: ['Credentials cannot be blank']
    },
    {
      method: 'POST',
      path: '/api/auth/refresh',
      desc: 'Issue a new JWT without requiring users to log in again.',
      auth: 'None (Refresh Token)',
      params: 'None',
      body: `{ "refreshToken": "9d8b7c6a-..." }`,
      response: `{ "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...", "refreshToken": "e3f2g1h0-...", "expiresIn": 900 }`,
      statuses: ['200 OK', '401 Unauthorized'],
      validation: ['Refresh token must be valid']
    },
    {
      method: 'POST',
      path: '/api/auth/verify-email',
      desc: 'Activate a locked user account using verification token.',
      auth: 'None (Verification Token)',
      params: 'token (Query parameter)',
      body: 'None',
      response: `{ "message": "Email verified successfully. Account activated." }`,
      statuses: ['200 OK', '400 Bad Request'],
      validation: ['Token must exist and not be expired']
    },
    {
      method: 'POST',
      path: '/api/auth/logout',
      desc: 'Revoke and delete the refresh token from database.',
      auth: 'Bearer JWT Access Token',
      params: 'None',
      body: 'None',
      response: `{ "message": "Logged out successfully. Refresh token invalidated." }`,
      statuses: ['200 OK', '401 Unauthorized'],
      validation: ['Access token must be valid']
    }
  ];

  const databaseTables = [
    {
      name: 'users',
      desc: 'Main user account table containing credentials, registration flags, and verification status.',
      columns: [
        { name: 'id', type: 'BIGSERIAL (PK)', desc: 'Unique record identifier' },
        { name: 'email', type: 'VARCHAR(255) (UNIQUE)', desc: 'User email address used as username' },
        { name: 'password_hash', type: 'VARCHAR(255)', desc: 'Salted BCrypt password hash' },
        { name: 'full_name', type: 'VARCHAR(100)', desc: 'User full profile name' },
        { name: 'is_enabled', type: 'BOOLEAN', desc: 'Indicates if email verification is completed' },
        { name: 'created_at', type: 'TIMESTAMP', desc: 'Record creation timestamp' },
        { name: 'updated_at', type: 'TIMESTAMP', desc: 'Last update timestamp' }
      ]
    },
    {
      name: 'refresh_tokens',
      desc: 'Stores active database refresh tokens tied to enabled user accounts.',
      columns: [
        { name: 'id', type: 'BIGSERIAL (PK)', desc: 'Unique record identifier' },
        { name: 'token', type: 'VARCHAR(255) (UNIQUE)', desc: 'Random secure token string' },
        { name: 'user_id', type: 'BIGINT (FK)', desc: 'References users(id) with Cascade Delete' },
        { name: 'expiry_date', type: 'TIMESTAMP', desc: 'Refresh token expiration deadline' }
      ]
    },
    {
      name: 'verification_tokens',
      desc: 'Temporary tokens generated for email validation and reset password flows.',
      columns: [
        { name: 'id', type: 'BIGSERIAL (PK)', desc: 'Unique record identifier' },
        { name: 'token', type: 'VARCHAR(255) (UNIQUE)', desc: 'Time-limited verification string' },
        { name: 'user_id', type: 'BIGINT (FK)', desc: 'References users(id)' },
        { name: 'expiry_date', type: 'TIMESTAMP', desc: 'Verification link expiration time' }
      ]
    }
  ];

  const resumeHighlights = [
    'Implemented secure JWT Authentication using Spring Security.',
    'Designed stateless REST APIs following enterprise backend architecture.',
    'Implemented Dynamic Refresh Token Rotation for enhanced security.',
    'Integrated BCrypt password hashing and secure credential management.',
    'Built Role-Based Access Control using Spring Security.',
    'Implemented email verification and password reset workflows.',
    'Followed layered architecture with reusable service and repository layers.'
  ];

  const futureImprovements = [
    'OAuth2 Login',
    'Google Authentication',
    'Multi-Factor Authentication (MFA)',
    'Redis Token Blacklisting',
    'API Rate Limiting',
    'Audit Logging',
    'Account Lockout Policies',
    'Device Management',
    'Microservices Authentication',
    'Spring Authorization Server'
  ];

  return (
    <div style={{ background: '#09090b', minHeight: '100vh', color: '#f4f4f5', paddingBottom: '80px', fontFamily: 'var(--font-sans)' }}>
      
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
          <span style={{ fontSize: '11px', fontWeight: 700, color: '#10b981', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Case Study // Auth System
          </span>
        </div>
      </div>

      {/* Hero Section */}
      <section style={{ padding: '80px 0 60px', position: 'relative', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', top: '-10%', right: '10%', width: '400px', height: '400px',
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.08) 0%, transparent 70%)',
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
                color: '#8b5cf6', background: 'rgba(139, 92, 246, 0.08)', border: '1px solid rgba(139, 92, 246, 0.15)',
                padding: '4px 10px', borderRadius: '4px', display: 'inline-block', marginBottom: '20px'
              }}>
                Security Infrastructure
              </span>
              <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.2rem)', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.1, color: '#fff', marginBottom: '20px' }}>
                Secure User Authentication System
              </h1>
              <p style={{ fontSize: '17px', color: '#a1a1aa', fontWeight: 500, lineHeight: 1.5, marginBottom: '24px' }}>
                A production-inspired authentication platform implementing Spring Security, JWT Authentication, Refresh Token Rotation, Email Verification, Role-Based Access Control (RBAC), and secure REST APIs using Spring Boot.
              </p>
              <p style={{ fontSize: '14.5px', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '32px' }}>
                This project demonstrates secure backend engineering principles by implementing a modern authentication system designed for scalability, maintainability, and security. It includes stateless authentication, JWT token management, email verification, password encryption, refresh token rotation, and layered architecture following enterprise development practices.
              </p>
              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                <a href="https://github.com/saipranav22-commits" target="_blank" rel="noopener noreferrer" style={{
                  background: 'var(--text)', color: '#09090b', padding: '12px 24px', borderRadius: '8px',
                  fontWeight: 700, fontSize: '14px', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px'
                }}>
                  Clone Repository
                </a>
                <a href="#api-explorer" style={{
                  background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', color: '#fff',
                  padding: '12px 24px', borderRadius: '8px', fontWeight: 650, fontSize: '14px', textDecoration: 'none'
                }}>
                  Explore API
                </a>
              </div>
            </motion.div>

            {/* Hero Details Card */}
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
                <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', background: '#8b5cf6' }} />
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

      {/* Project Overview */}
      <section style={{ padding: '80px 0', borderTop: '1px solid rgba(255,255,255,0.05)', background: 'rgba(24, 24, 27, 0.2)' }}>
        <div className="container" style={{ maxWidth: '1200px' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span style={{ fontSize: '11px', fontWeight: 750, color: '#8b5cf6', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Overview</span>
            <h2 style={{ fontSize: '32px', fontWeight: 850, letterSpacing: '-0.02em', color: 'var(--text)', marginTop: '8px' }}>Project Overview</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
            {[
              { title: 'Problem Statement', text: 'Many beginner applications implement authentication using insecure practices such as plain-text passwords, server-side sessions, or missing authorization controls. These implementations are difficult to scale and expose applications to unnecessary security risks.', color: '#ef4444' },
              { title: 'Motivation', text: 'The objective of this project was to build a production-inspired authentication system that demonstrates secure backend engineering principles while providing a reusable authentication foundation for future enterprise applications.', color: '#8b5cf6' },
              { title: 'Solution', text: 'The application provides secure user registration, email verification, JWT-based authentication, refresh token rotation, role-based authorization, password reset functionality, logout support, and protected REST APIs using Spring Security.', color: '#10b981' },
              { title: 'Business Value', text: 'The project demonstrates how enterprise applications securely manage user identity, authentication, authorization, and session management while maintaining scalability through stateless JWT authentication.', color: '#06b6d4' }
            ].map((card, idx) => (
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

      {/* Core Security Features */}
      <section style={{ padding: '80px 0', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container" style={{ maxWidth: '1200px' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span style={{ fontSize: '11px', fontWeight: 750, color: '#8b5cf6', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Capabilities</span>
            <h2 style={{ fontSize: '32px', fontWeight: 850, letterSpacing: '-0.02em', color: 'var(--text)', marginTop: '8px' }}>Core Security Features</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '20px' }}>
            {securityFeaturesList.map((feat, idx) => (
              <motion.div
                key={idx}
                className="card"
                style={{ padding: '24px', display: 'flex', gap: '16px' }}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                whileHover={{ y: -4 }}
              >
                <div style={{
                  width: '40px', height: '40px', borderRadius: '10px', display: 'flex',
                  alignItems: 'center', justifyContent: 'center',
                  background: `${feat.color}12`, color: feat.color,
                  border: `1px solid ${feat.color}25`, flexShrink: 0
                }}>
                  {feat.icon}
                </div>
                <div>
                  <h4 style={{ fontSize: '15px', fontWeight: 800, color: '#fff', marginBottom: '6px' }}>{feat.title}</h4>
                  <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.5, margin: 0 }}>{feat.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* System Architecture */}
      <section style={{ padding: '80px 0', borderTop: '1px solid rgba(255,255,255,0.05)', background: 'rgba(24, 24, 27, 0.2)' }}>
        <div className="container" style={{ maxWidth: '1200px' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span style={{ fontSize: '11px', fontWeight: 750, color: '#8b5cf6', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Architecture Documentation</span>
            <h2 style={{ fontSize: '32px', fontWeight: 850, letterSpacing: '-0.02em', color: 'var(--text)', marginTop: '8px', marginBottom: '8px' }}>System Architecture</h2>
            <p style={{ fontSize: '15px', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
              A layered backend architecture designed for secure authentication, maintainability, and separation of concerns.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '20px' }}>
            {architectureLayers.map((layer, idx) => (
              <motion.div
                key={idx}
                className="card"
                style={{ padding: '24px', display: 'flex', gap: '16px' }}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
              >
                <div style={{
                  width: '36px', height: '36px', borderRadius: '8px', display: 'flex',
                  alignItems: 'center', justifyContent: 'center',
                  background: `${layer.color}10`, color: layer.color,
                  border: `1px solid ${layer.color}20`, flexShrink: 0
                }}>
                  {layer.icon}
                </div>
                <div>
                  <h4 style={{ fontSize: '14.5px', fontWeight: 800, color: '#fff', marginBottom: '6px' }}>{layer.title}</h4>
                  <p style={{ fontSize: '12.5px', color: 'var(--text-muted)', lineHeight: 1.5, margin: 0 }}>{layer.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Authentication Workflow */}
      <section style={{ padding: '80px 0', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container" style={{ maxWidth: '1200px' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span style={{ fontSize: '11px', fontWeight: 750, color: '#8b5cf6', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Interactive Flow</span>
            <h2 style={{ fontSize: '32px', fontWeight: 850, letterSpacing: '-0.02em', color: 'var(--text)', marginTop: '8px' }}>Authentication Workflow</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '32px' }} className="grid-desktop-2">
            
            {/* Left: Interactive list of steps */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '420px', overflowY: 'auto', paddingRight: '8px' }}>
              {workflowSteps.map((step, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveWorkflowStep(idx)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px',
                    borderRadius: '10px', border: '1px solid rgba(255,255,255,0.04)',
                    background: activeWorkflowStep === idx ? 'rgba(139, 92, 246, 0.08)' : 'rgba(9, 9, 11, 0.4)',
                    borderColor: activeWorkflowStep === idx ? '#8b5cf6' : 'rgba(255,255,255,0.04)',
                    cursor: 'pointer', textAlign: 'left', width: '100%', transition: 'all 0.2s'
                  }}
                >
                  <span style={{
                    fontSize: '11px', fontWeight: 800, minWidth: '22px', height: '22px', borderRadius: '50%',
                    background: activeWorkflowStep === idx ? '#8b5cf6' : 'rgba(255,255,255,0.03)',
                    color: activeWorkflowStep === idx ? '#fff' : 'var(--text-dim)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                  }}>
                    {idx + 1}
                  </span>
                  <span style={{ fontSize: '13px', fontWeight: 700, color: activeWorkflowStep === idx ? '#fff' : 'var(--text-muted)' }}>
                    {step.label}
                  </span>
                </button>
              ))}
            </div>

            {/* Right: Step visualization and explanation */}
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
                    fontSize: '10px', fontWeight: 750, color: '#8b5cf6', textTransform: 'uppercase',
                    letterSpacing: '0.08em', display: 'block', marginBottom: '8px'
                  }}>
                    Step {activeWorkflowStep + 1} of {workflowSteps.length}
                  </span>
                  <h3 style={{ fontSize: '20px', fontWeight: 850, color: '#fff', marginBottom: '12px' }}>
                    {workflowSteps[activeWorkflowStep].label}
                  </h3>
                  <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.6, margin: 0 }}>
                    {workflowSteps[activeWorkflowStep].desc}
                  </p>

                  {/* Micro-flow diagram indicator */}
                  <div style={{ display: 'flex', gap: '8px', marginTop: '24px', alignItems: 'center' }}>
                    <span style={{ fontSize: '11px', color: 'var(--text-dim)', fontFamily: 'monospace' }}>Flow Context:</span>
                    {activeWorkflowStep > 0 && (
                      <span style={{ fontSize: '10.5px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', padding: '3px 8px', borderRadius: '4px' }}>
                        {workflowSteps[activeWorkflowStep - 1].label}
                      </span>
                    )}
                    {activeWorkflowStep > 0 && <span style={{ color: 'var(--text-dim)', fontSize: '11px' }}>→</span>}
                    <span style={{ fontSize: '10.5px', background: 'rgba(139, 92, 246, 0.08)', border: '1px solid rgba(139, 92, 246, 0.15)', color: '#8b5cf6', padding: '3px 8px', borderRadius: '4px', fontWeight: 700 }}>
                      {workflowSteps[activeWorkflowStep].label}
                    </span>
                    {activeWorkflowStep < workflowSteps.length - 1 && <span style={{ color: 'var(--text-dim)', fontSize: '11px' }}>→</span>}
                    {activeWorkflowStep < workflowSteps.length - 1 && (
                      <span style={{ fontSize: '10.5px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', padding: '3px 8px', borderRadius: '4px' }}>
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

      {/* Engineering Decisions */}
      <section style={{ padding: '80px 0', borderTop: '1px solid rgba(255,255,255,0.05)', background: 'rgba(24, 24, 27, 0.2)' }}>
        <div className="container" style={{ maxWidth: '1200px' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span style={{ fontSize: '11px', fontWeight: 750, color: '#8b5cf6', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Design Decisions</span>
            <h2 style={{ fontSize: '32px', fontWeight: 850, letterSpacing: '-0.02em', color: 'var(--text)', marginTop: '8px' }}>Engineering Decisions</h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {engineeringDecisions.map((dec, idx) => (
              <motion.div
                key={idx}
                className="card"
                style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '8px' }}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
              >
                <h4 style={{ fontSize: '15px', fontWeight: 800, color: '#fff' }}>{dec.title}</h4>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.5, margin: 0 }}>{dec.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Engineering Challenges */}
      <section style={{ padding: '80px 0', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container" style={{ maxWidth: '1200px' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span style={{ fontSize: '11px', fontWeight: 750, color: '#8b5cf6', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Engineering Depth</span>
            <h2 style={{ fontSize: '32px', fontWeight: 850, letterSpacing: '-0.02em', color: 'var(--text)', marginTop: '8px' }}>Engineering Challenges</h2>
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
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ fontSize: '11px', fontWeight: 750, color: ch.color }}>Challenge 0{ch.id}</span>
                    </div>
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
                        style={{ overflow: 'hidden', borderTop: '1px solid rgba(255,255,255,0.04)', paddingTop: '12px' }}
                      >
                        <span style={{ fontSize: '10px', fontWeight: 750, color: '#10b981', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block', marginBottom: '4px' }}>Solution</span>
                        <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.5, margin: 0 }}>{ch.solution}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* REST API Explorer */}
      <section id="api-explorer" style={{ padding: '80px 0', borderTop: '1px solid rgba(255,255,255,0.05)', background: 'rgba(24, 24, 27, 0.2)' }}>
        <div className="container" style={{ maxWidth: '1200px' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <span style={{ fontSize: '11px', fontWeight: 750, color: '#8b5cf6', textTransform: 'uppercase', letterSpacing: '0.15em' }}>REST API Specification</span>
            <h2 style={{ fontSize: '32px', fontWeight: 850, letterSpacing: '-0.02em', color: 'var(--text)', marginTop: '8px', marginBottom: '8px' }}>REST API Explorer</h2>
            <p style={{ fontSize: '15px', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
              Detailed specification of the core authentication endpoints.
            </p>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '11px', fontWeight: 750, background: 'rgba(139, 92, 246, 0.08)', border: '1px solid rgba(139, 92, 246, 0.2)', color: '#8b5cf6', padding: '5px 12px', borderRadius: '6px' }}>API v1</span>
              <span style={{ fontSize: '11px', color: 'var(--text-dim)' }}>{apiEndpoints.length} endpoints</span>
            </div>
            <div style={{ position: 'relative' }}>
              <Search size={14} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} />
              <input
                type="text"
                placeholder="Search endpoints..."
                value={apiSearch}
                onChange={(e) => setApiSearch(e.target.value)}
                style={{
                  background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '8px', padding: '8px 12px 8px 32px', fontSize: '12px', color: '#fff',
                  outline: 'none', width: '220px'
                }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {apiEndpoints
              .filter(ep => apiSearch === '' || ep.path.toLowerCase().includes(apiSearch.toLowerCase()) || ep.desc.toLowerCase().includes(apiSearch.toLowerCase()))
              .map((ep, idx) => {
                const isOpen = expandedApiEndpoint === ep.path;
                return (
                  <div
                    key={idx}
                    style={{
                      background: 'rgba(9, 9, 11, 0.5)', border: isOpen ? '1px solid rgba(139, 92, 246, 0.25)' : '1px solid rgba(255,255,255,0.04)',
                      borderRadius: '10px', overflow: 'hidden'
                    }}
                  >
                    <button
                      onClick={() => setExpandedApiEndpoint(isOpen ? null : ep.path)}
                      style={{
                        width: '100%', display: 'flex', alignItems: 'center', gap: '12px',
                        padding: '14px 16px', background: 'transparent', border: 'none', cursor: 'pointer', textAlign: 'left'
                      }}
                    >
                      <span style={{
                        fontSize: '10px', fontWeight: 800, color: '#3b82f6',
                        background: 'rgba(59, 130, 246, 0.08)', border: '1px solid rgba(59, 130, 246, 0.2)',
                        padding: '3px 8px', borderRadius: '4px', minWidth: '52px', textAlign: 'center'
                      }}>
                        {ep.method}
                      </span>
                      <code style={{ fontSize: '12.5px', fontWeight: 600, color: '#fff', fontFamily: 'monospace' }}>{ep.path}</code>
                      <span style={{ fontSize: '12px', color: 'var(--text-dim)', marginLeft: '12px' }} className="hidden-mobile">{ep.desc}</span>
                      <motion.div animate={{ rotate: isOpen ? 90 : 0 }} transition={{ duration: 0.15 }} style={{ marginLeft: 'auto' }}>
                        <ChevronRight size={14} style={{ color: isOpen ? '#8b5cf6' : 'var(--text-dim)' }} />
                      </motion.div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <div style={{ padding: '16px', borderTop: '1px solid rgba(255,255,255,0.04)', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                            <div>
                              <h5 style={{ fontSize: '10px', fontWeight: 750, color: '#8b5cf6', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>Authentication</h5>
                              <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{ep.auth}</span>
                            </div>
                            {ep.body !== 'None' && (
                              <div>
                                <h5 style={{ fontSize: '10px', fontWeight: 750, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>Request Body</h5>
                                <pre style={{ fontSize: '11px', color: '#10b981', fontFamily: 'monospace', background: 'rgba(16, 185, 129, 0.04)', border: '1px solid rgba(16, 185, 129, 0.08)', borderRadius: '6px', padding: '10px' }}>
                                  {ep.body}
                                </pre>
                              </div>
                            )}
                            <div>
                              <h5 style={{ fontSize: '10px', fontWeight: 750, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>Response Example</h5>
                              <pre style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'monospace', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '6px', padding: '10px' }}>
                                {ep.response}
                              </pre>
                            </div>
                            <div>
                              <h5 style={{ fontSize: '10px', fontWeight: 750, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }}>Status Codes</h5>
                              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                                {ep.statuses.map((s, sIdx) => (
                                  <span key={sIdx} style={{ fontSize: '10px', fontFamily: 'monospace', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', padding: '3px 8px', borderRadius: '4px' }}>
                                    {s}
                                  </span>
                                ))}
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
        </div>
      </section>

      {/* Database Design */}
      <section style={{ padding: '80px 0', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container" style={{ maxWidth: '1200px' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span style={{ fontSize: '11px', fontWeight: 750, color: '#8b5cf6', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Relational Schemas</span>
            <h2 style={{ fontSize: '32px', fontWeight: 850, letterSpacing: '-0.02em', color: 'var(--text)', marginTop: '8px' }}>Database Design</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '20px' }}>
            {databaseTables.map((table, tIdx) => {
              const isOpen = expandedDbTable === table.name;
              return (
                <motion.div
                  key={tIdx}
                  layout
                  className="card"
                  style={{ padding: '24px', cursor: 'pointer', height: 'fit-content' }}
                  onClick={() => setExpandedDbTable(isOpen ? null : table.name)}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Database size={16} style={{ color: '#8b5cf6' }} />
                      <h4 style={{ fontSize: '15px', fontWeight: 800, color: '#fff', margin: 0 }}>{table.name}</h4>
                    </div>
                    <motion.div animate={{ rotate: isOpen ? 90 : 0 }} transition={{ duration: 0.2 }}>
                      <ChevronRight size={16} style={{ color: isOpen ? '#8b5cf6' : 'var(--text-dim)' }} />
                    </motion.div>
                  </div>
                  <p style={{ fontSize: '12.5px', color: 'var(--text-muted)', lineHeight: 1.4, margin: '0 0 12px' }}>{table.desc}</p>
                  
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', borderTop: '1px solid rgba(255,255,255,0.04)', paddingTop: '12px' }}>
                          {table.columns.map((col, colIdx) => (
                            <div key={colIdx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', fontSize: '11px', borderBottom: '1px solid rgba(255,255,255,0.02)', paddingBottom: '6px' }}>
                              <div>
                                <code style={{ color: '#fff', fontWeight: 700, fontFamily: 'monospace' }}>{col.name}</code>
                                <span style={{ color: 'var(--text-dim)', marginLeft: '8px' }}>({col.type})</span>
                              </div>
                              <span style={{ color: 'var(--text-muted)' }}>{col.desc}</span>
                            </div>
                          ))}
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

      {/* Resume Highlights */}
      <section style={{ padding: '80px 0', borderTop: '1px solid rgba(255,255,255,0.05)', background: 'rgba(24, 24, 27, 0.2)' }}>
        <div className="container" style={{ maxWidth: '1200px' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span style={{ fontSize: '11px', fontWeight: 750, color: '#8b5cf6', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Interview Highlights</span>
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

      {/* Future Improvements */}
      <section style={{ padding: '80px 0', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container" style={{ maxWidth: '1200px' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span style={{ fontSize: '11px', fontWeight: 750, color: '#8b5cf6', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Next Phases</span>
            <h2 style={{ fontSize: '32px', fontWeight: 850, letterSpacing: '-0.02em', color: 'var(--text)', marginTop: '8px' }}>Future Enhancements</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
            {futureImprovements.map((imp, idx) => (
              <div
                key={idx}
                className="card"
                style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '12px' }}
              >
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#8b5cf6' }} />
                <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)' }}>{imp}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GitHub Repository Banner */}
      <section style={{ padding: '80px 0', borderTop: '1px solid rgba(255,255,255,0.05)', background: 'linear-gradient(180deg, rgba(9, 9, 11, 0.3) 0%, rgba(9, 9, 11, 0.8) 100%)' }}>
        <div className="container" style={{ maxWidth: '800px', textAlign: 'center' }}>
          <div className="card" style={{ padding: '40px', display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'center' }}>
            <GitBranch size={40} style={{ color: '#8b5cf6' }} />
            <h3 style={{ fontSize: '20px', fontWeight: 800, color: '#fff', margin: 0 }}>Secure User Authentication System Repository</h3>
            <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.5, margin: 0, maxWidth: '500px' }}>
              Explore the complete Java and Spring Security implementation source code on GitHub.
            </p>
            <a href="https://github.com/saipranav22-commits" target="_blank" rel="noopener noreferrer" style={{
              background: '#8b5cf6', color: '#fff', padding: '12px 24px', borderRadius: '8px',
              fontWeight: 700, fontSize: '14px', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px'
            }}>
              View Repository on GitHub
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
