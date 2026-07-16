'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, GitBranch, Layers, Cpu, Code, PieChart,
  TrendingUp, Wallet, Clock, Activity, FileText, CheckCircle2,
  AlertCircle, ChevronRight, DollarSign, Calendar, RefreshCw, BarChart3, Users,
  Database, Search, Shield, Table
} from 'lucide-react';
import Link from 'next/link';

interface ProjectDetailProps {
  project: any;
}

export function SmartExpenseTrackerDetail({ project }: ProjectDetailProps) {
  const [activeFeature, setActiveFeature] = useState<'tracking' | 'budgets' | 'recurring' | 'analytics'>('tracking');
  const [activeTechCategory, setActiveTechCategory] = useState<'backend' | 'frontend' | 'database' | 'devops'>('backend');
  const [expandedFeature, setExpandedFeature] = useState<number | null>(null);
  const [activeArchModule, setActiveArchModule] = useState<number | null>(null);
  const [expandedDbModule, setExpandedDbModule] = useState<number | null>(null);
  const [dbTableSearch, setDbTableSearch] = useState('');
  const [expandedApiGroup, setExpandedApiGroup] = useState<number | null>(null);
  const [expandedApiEndpoint, setExpandedApiEndpoint] = useState<string | null>(null);
  const [apiSearch, setApiSearch] = useState('');
  const [activePreviewTab, setActivePreviewTab] = useState(0);
  const [expandedChallenge, setExpandedChallenge] = useState<number | null>(null);

  const highlightCards = [
    { title: 'Expense Tracking', icon: <Wallet size={20} />, desc: 'Real-time financial transaction tracking across multiple account categories.' },
    { title: 'Budget Management', icon: <TrendingUp size={20} />, desc: 'Intelligent budget allocation with real-time spending limits and alert notifications.' },
    { title: 'Recurring Transactions', icon: <RefreshCw size={20} />, desc: 'Automated recurring expense scheduling for subscriptions and utility bills.' },
    { title: 'Financial Analytics', icon: <BarChart3 size={20} />, desc: 'Interactive charts and category distributions for comprehensive spending insights.' },
    { title: 'Interactive Dashboard', icon: <PieChart size={20} />, desc: 'Unified workspace showing monthly aggregates, budget progress, and transaction histories.' },
    { title: 'Export Reports', icon: <FileText size={20} />, desc: 'Exportable financial sheets and statements to PDF/CSV formats.' }
  ];

  const featuresData = {
    tracking: {
      title: 'Expense Ingestion & Tracking',
      desc: 'Enables real-time ingestion of financial transactions with automated category grouping and balance adjustments.',
      demo: (
        <div className="features-demo-box" style={{ background: 'rgba(9, 9, 11, 0.6)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '12px', padding: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '8px' }}>
            <span style={{ fontSize: '12px', fontWeight: 650, color: 'var(--text-muted)' }}>RECENT TRANSACTIONS</span>
            <span style={{ fontSize: '11px', background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', padding: '2px 6px', borderRadius: '4px' }}>LIVE FEED</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {[
              { desc: 'Cloud Server Instance', category: 'Infrastructure', amount: '-$120.00', date: 'Today' },
              { desc: 'SaaS Tool Subscription', category: 'Software', amount: '-$15.00', date: 'Yesterday' },
              { desc: 'Domain Registration', category: 'Operations', amount: '-$12.00', date: '3 days ago' }
            ].map((tx, idx) => (
              <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255, 255, 255, 0.02)', padding: '10px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.03)' }}>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text)' }}>{tx.desc}</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-dim)', marginTop: '2px' }}>{tx.category} • {tx.date}</div>
                </div>
                <span style={{ fontSize: '13px', fontWeight: 700, color: '#f87171' }}>{tx.amount}</span>
              </div>
            ))}
          </div>
        </div>
      )
    },
    budgets: {
      title: 'Intelligent Budgeting & Limits',
      desc: 'Set category-based spending targets and receive dynamic threshold warning alerts when approaching bounds.',
      demo: (
        <div className="features-demo-box" style={{ background: 'rgba(9, 9, 11, 0.6)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '12px', padding: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '8px' }}>
            <span style={{ fontSize: '12px', fontWeight: 650, color: 'var(--text-muted)' }}>CATEGORY BUDGETS</span>
            <span style={{ fontSize: '11px', color: '#f59e0b' }}>LIMIT WARNINGS ACTIVE</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {[
              { name: 'Infrastructure', current: 150, limit: 200, color: '#10b981' },
              { name: 'Software Licenses', current: 80, limit: 100, color: '#06b6d4' },
              { name: 'Operations', current: 135, limit: 120, color: '#ef4444' }
            ].map((budget, idx) => {
              const ratio = Math.min((budget.current / budget.limit) * 100, 100);
              const isOver = budget.current > budget.limit;
              return (
                <div key={idx}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '4px' }}>
                    <span style={{ fontWeight: 600, color: 'var(--text)' }}>{budget.name}</span>
                    <span style={{ color: isOver ? '#ef4444' : 'var(--text-muted)', fontWeight: 700 }}>
                      ${budget.current} / ${budget.limit} {isOver && '⚠️'}
                    </span>
                  </div>
                  <div style={{ width: '100%', height: '6px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '99px', overflow: 'hidden' }}>
                    <div style={{ width: `${ratio}%`, height: '100%', background: budget.color, borderRadius: '99px' }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )
    },
    recurring: {
      title: 'Automated Transactions Queue',
      desc: 'Automates subscriptions, recurring charges, and bills via a resilient backend cron scheduling queue.',
      demo: (
        <div className="features-demo-box" style={{ background: 'rgba(9, 9, 11, 0.6)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '12px', padding: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '8px' }}>
            <span style={{ fontSize: '12px', fontWeight: 650, color: 'var(--text-muted)' }}>AUTOMATION SCHEDULER</span>
            <span style={{ fontSize: '11px', color: '#3b82f6', display: 'flex', alignItems: 'center', gap: '4px' }}><RefreshCw size={10} className="spin-slow" /> ACTIVE CRON</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {[
              { service: 'AWS Cloud Hosting', interval: 'Monthly (1st)', status: 'Pending', color: '#f59e0b' },
              { service: 'SaaS License Renewal', interval: 'Weekly (Mon)', status: 'Active', color: '#10b981' },
              { service: 'API Access Token Fee', interval: 'Monthly (15th)', status: 'Active', color: '#10b981' }
            ].map((cron, idx) => (
              <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255, 255, 255, 0.02)', padding: '10px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.03)' }}>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text)' }}>{cron.service}</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-dim)', marginTop: '2px' }}>Runs {cron.interval}</div>
                </div>
                <span style={{ fontSize: '11px', fontWeight: 600, color: cron.color, background: `${cron.color}15`, padding: '2px 6px', borderRadius: '4px' }}>
                  {cron.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )
    },
    analytics: {
      title: 'Interactive Analytics & Insights',
      desc: 'Render dynamic aggregates, monthly heatmaps, and circular category breakdowns of your spending behaviors.',
      demo: (
        <div className="features-demo-box" style={{ background: 'rgba(9, 9, 11, 0.6)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '12px', padding: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '8px' }}>
            <span style={{ fontSize: '12px', fontWeight: 650, color: 'var(--text-muted)' }}>SPENDING CATEGORIES</span>
            <span style={{ fontSize: '11px', color: 'var(--accent)' }}>ANALYTICS VISUALIZER</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', width: '100%' }}>
            {/* Simple Circular SVG Chart Mockup */}
            <div style={{ position: 'relative', width: '80px', height: '80px' }}>
              <svg width="80" height="80" viewBox="0 0 36 36" style={{ transform: 'rotate(-90deg)' }}>
                <circle cx="18" cy="18" r="15.915" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="3" />
                <circle cx="18" cy="18" r="15.915" fill="none" stroke="#10b981" strokeWidth="3.5" strokeDasharray="50 100" strokeDashoffset="0" />
                <circle cx="18" cy="18" r="15.915" fill="none" stroke="#06b6d4" strokeWidth="3.5" strokeDasharray="30 100" strokeDashoffset="-50" />
                <circle cx="18" cy="18" r="15.915" fill="none" stroke="#f59e0b" strokeWidth="3.5" strokeDasharray="20 100" strokeDashoffset="-80" />
              </svg>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: 700 }}>
                $362
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 }}>
              {[
                { name: 'Infrastructure (50%)', color: '#10b981' },
                { name: 'Software (30%)', color: '#06b6d4' },
                { name: 'Operations (20%)', color: '#f59e0b' }
              ].map((item, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: item.color }} />
                  <span style={{ color: 'var(--text-muted)' }}>{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )
    }
  };

  const techCategories = {
    backend: {
      title: 'Backend Infrastructure',
      tech: ['Java 21', 'Spring Boot', 'Spring Security', 'JPA', 'Hibernate', 'REST APIs', 'Maven']
    },
    frontend: {
      title: 'Frontend Architecture',
      tech: ['React 19', 'TypeScript', 'CSS Variables', 'Framer Motion', 'Lucide Icons']
    },
    database: {
      title: 'Persistence Boundary',
      tech: ['PostgreSQL', 'Relational Schemas', 'Indexes', 'ACID Compliance']
    },
    devops: {
      title: 'Orchestration & DevOps',
      tech: ['Docker Compose', 'Containerization', 'Environment Variables']
    }
  };

  const coreFeaturesList = [
    {
      name: '💰 Expense Management',
      whyExists: 'Users need a fast and intuitive way to record, organize, update, and manage daily financial transactions.',
      userBenefit: 'Provides complete visibility into daily spending habits while keeping financial records organized.',
      skills: ['CRUD Operations', 'REST APIs', 'Validation', 'Exception Handling', 'Database Design'],
      technologies: ['Spring Boot', 'React', 'PostgreSQL', 'Hibernate']
    },
    {
      name: '📊 Budget Management',
      whyExists: 'Tracking expenses alone is not enough. Users need spending limits to improve financial discipline.',
      userBenefit: 'Receive alerts before exceeding monthly budgets and maintain better financial control.',
      skills: ['Business Logic', 'Scheduled Calculations', 'Service Layer Design', 'Data Validation'],
      technologies: ['Spring Boot', 'JPA', 'PostgreSQL']
    },
    {
      name: '🔁 Recurring Expenses',
      whyExists: 'Many expenses repeat automatically every month. Manual entry becomes repetitive and error-prone.',
      userBenefit: 'Automatically records recurring expenses, reducing manual work while improving accuracy.',
      skills: ['Scheduling', 'Automation', 'Cron Jobs', 'Database Optimization'],
      technologies: ['Spring Scheduler', 'PostgreSQL', 'JPA']
    },
    {
      name: '📈 Financial Dashboard',
      whyExists: 'Financial data becomes valuable only when users can easily understand trends and patterns.',
      userBenefit: 'Provides visual insights into spending habits, category distribution, and monthly summaries.',
      skills: ['Aggregation Queries', 'Dashboard APIs', 'Frontend Visualization', 'Analytics'],
      technologies: ['React', 'Chart.js', 'Spring Boot']
    },
    {
      name: '🧠 Smart Insights',
      whyExists: 'Users often overlook spending patterns that could help them save money.',
      userBenefit: 'Highlights unusual spending trends, category growth, and personalized financial recommendations.',
      skills: ['Rule Engine', 'Analytics', 'Backend Processing', 'Data Analysis'],
      technologies: ['Java', 'Spring Boot', 'PostgreSQL']
    },
    {
      name: '📄 Export Reports',
      whyExists: 'Users may need expense records for budgeting, taxation, reimbursement, or personal record keeping.',
      userBenefit: 'Export financial reports in multiple formats for offline analysis and documentation.',
      skills: ['File Generation', 'Streaming', 'Report Services', 'REST APIs'],
      technologies: ['Spring Boot', 'Apache POI', 'OpenPDF', 'CSV']
    }
  ];

  const archModulesList = [
    {
      title: 'High-Level Architecture',
      description: 'Illustrates how the React frontend, Spring Boot backend, PostgreSQL database, authentication layer, analytics engine, and reporting services interact to provide a complete expense management platform.',
      purpose: 'Provide a structured, unified view of the system components and their integration boundaries.',
      responsibilities: [
        'Decouple client rendering from server business domains',
        'Secure communication boundaries via RESTful resources',
        'Ensure persistent storage consistency and analytics query processing'
      ],
      technologies: ['React', 'Spring Boot', 'PostgreSQL', 'Docker Compose'],
      talkingPoints: [
        'Explain how standard HTTP/REST endpoints decouple frontend client state from database models.',
        'Detail the scaling strategy utilizing Docker container isolation for quick deployment.'
      ],
      improvements: [
        'Introduce a Spring Cloud Gateway service mesh layer for decoupled microservice communication.',
        'Migrate storage nodes into primary-replica PostgreSQL clusters for read-heavy scaling.'
      ]
    },
    {
      title: 'Frontend Architecture',
      description: 'Shows the component hierarchy, reusable UI components, routing, API communication layer, state management strategy, and responsive design approach.',
      purpose: 'Expose a component-first frontend hierarchy that maintains state integrity and scales with new dashboards.',
      responsibilities: [
        'Render analytical widgets and dynamic charts responsively',
        'Handle client-side JWT authorization context and route-guards',
        'Optimize asset loads through modular bundle structures'
      ],
      technologies: ['React 19', 'TypeScript', 'CSS Variables', 'Framer Motion'],
      talkingPoints: [
        'Explain how local state is managed through React Context hooks to avoid prop drilling.',
        'Describe how transition layouts are animated dynamically using Framer Motion wrappers.'
      ],
      improvements: [
        'Migrate from CSR to Next.js App Router to leverage Server Components and incremental static regeneration.',
        'Implement visual caching with TanStack Query to reduce API roundtrips.'
      ]
    },
    {
      title: 'Backend Layered Architecture',
      description: 'Demonstrates the separation of controllers, services, repositories, DTOs, entities, validation, exception handling, and security configuration following clean layered architecture.',
      purpose: 'Maintain clean separation of concerns using industry-standard layered architecture patterns.',
      responsibilities: [
        'Expose controller endpoints validation via JSR-380 rules',
        'Process core business logic inside stateless transactional service beans',
        'Handle data access operations via Spring Data JPA repository interfaces'
      ],
      technologies: ['Spring Boot', 'Spring Security', 'JPA / Hibernate', 'PostgreSQL'],
      talkingPoints: [
        'Discuss why layered architecture patterns prevent business rule leak into controller routing logic.',
        'Explain how @Transactional annotations manage database commit boundaries consistently.'
      ],
      improvements: [
        'Transition to Hexagonal/Clean Architecture to decouple entities from the relational ORM boundary.',
        'Introduce MapStruct for type-safe and automatic DTO-to-entity mappings.'
      ]
    },
    {
      title: 'Database Architecture',
      description: 'Visualizes normalized database relationships including users, expenses, categories, budgets, recurring expenses, reports, and export history.',
      purpose: 'Design a highly normalized database schema enforcing referential integrity and optimized constraints.',
      responsibilities: [
        'Maintain user account mappings and transactional ledger boundaries',
        'Store recurring schedules and budget threshold configurations',
        'Ensure quick indexed lookups on transaction date ranges'
      ],
      technologies: ['PostgreSQL', 'Spring Data JPA', 'Hibernate ORM'],
      talkingPoints: [
        'Discuss the relational design: mapping many-to-one between transactions and categories/users.',
        'Explain query optimization strategies including compound indexes on userId and transaction date.'
      ],
      improvements: [
        'Add partitioning on transactions tables by month or year to keep hot indexes in memory.',
        'Incorporate database migrations via Flyway/Liquibase for safe deployment tracking.'
      ]
    },
    {
      title: 'REST API Flow',
      description: 'Explains how client requests travel through authentication, controllers, business services, repositories, and database before returning structured API responses.',
      purpose: 'Detail the request lifecycle from ingress validation to database commit and JSON serialization.',
      responsibilities: [
        'Authorize requests using stateless security filters',
        'Sanitize inputs and handle exceptions gracefully',
        'Execute transactions safely and return consistent REST payloads'
      ],
      technologies: ['Spring Security', 'Spring MVC Controllers', 'Spring Boot'],
      talkingPoints: [
        'Explain how custom global exception handlers map internal faults to clean REST responses.',
        'Describe the role of DTO mappings in preventing data leakage of database fields.'
      ],
      improvements: [
        'Introduce rate-limiting filters (using Bucket4j or Redis) to protect resources.',
        'Generate automatic Swagger/OpenAPI specifications using springdoc-openapi.'
      ]
    },
    {
      title: 'Authentication Flow',
      description: 'Illustrates secure user registration, login, JWT generation, authorization, token validation, and protected resource access.',
      purpose: 'Enforce absolute authentication integrity on all protected REST endpoints.',
      responsibilities: [
        'Issue cryptographically signed JSON Web Tokens (JWT) upon login',
        'Extract and validate token signatures in the security filter chain',
        'Support role-based access control (RBAC) validations'
      ],
      technologies: ['Spring Security', 'JJWT Library', 'BCrypt Password Encoder'],
      talkingPoints: [
        'Detail the filter chain pipeline: validating Authorization headers, parsing claims, and setting SecurityContext.',
        'Explain how BCrypt password hashing prevents brute-force account cracking.'
      ],
      improvements: [
        'Introduce refresh token rotation with one-time use token reuse detection.',
        'Add OAuth2 integration for social login providers (GitHub, Google).'
      ]
    },
    {
      title: 'Recurring Expense Scheduler',
      description: 'Explains how scheduled jobs identify recurring transactions, prevent duplicate processing, create new expense entries, and maintain database consistency.',
      purpose: 'Automate transaction posting for repeating subscriptions and bills without operational overhead.',
      responsibilities: [
        'Trigger background cron sweeps on configured intervals',
        'Validate next-run parameters to prevent double-posting anomalies',
        'Persist generated transactions within transactional boundaries'
      ],
      technologies: ['Spring Scheduler', 'Spring Data JPA', 'PostgreSQL'],
      talkingPoints: [
        'Explain how database constraints and locking state flags block duplicate scheduler cron executions.',
        'Discuss why cron runs are optimized to run async on separate execution threads.'
      ],
      improvements: [
        'Migrate from local Spring Scheduler to Quartz Scheduler for distributed locking and failover.',
        'Add execution logging tables to track automated runs and failure reports.'
      ]
    },
    {
      title: 'Budget Warning Engine',
      description: 'Demonstrates the business rules responsible for monitoring category-wise and monthly budgets, triggering alerts before spending limits are exceeded.',
      purpose: 'Track spending against budget ceilings and deliver quick threshold alert flags.',
      responsibilities: [
        'Compute real-time category spends upon new transaction writes',
        'Compare aggregates against user budget ceilings',
        'Generate warning states when budgets cross threshold values (e.g., 90%)'
      ],
      technologies: ['Spring Boot Service Layer', 'JPA Aggregate Queries', 'PostgreSQL'],
      talkingPoints: [
        'Explain how spending sums are aggregated dynamically using database SUM queries.',
        'Describe how warnings are returned in transaction responses for active client indicators.'
      ],
      improvements: [
        'Cache active budget status in Redis to avoid database aggregate scans on every write.',
        'Introduce real-time email warning alerts when budgets are exceeded.'
      ]
    },
    {
      title: 'Smart Insights Engine',
      description: 'Illustrates the analytics workflow that processes historical expenses, identifies spending trends, and generates meaningful financial recommendations.',
      purpose: 'Process spending history to discover anomalies, category trends, and saving recommendations.',
      responsibilities: [
        'Scan historical transaction bounds for trends (e.g., month-over-month growth)',
        'Classify behavior patterns based on rule-engine criteria',
        'Format actionable messages for the frontend dashboard insights panel'
      ],
      technologies: ['Java Streams API', 'PostgreSQL Aggregate Functions', 'Spring Boot'],
      talkingPoints: [
        'Discuss how rule-based algorithms detect patterns like Groceries spend exceeding 20% average.',
        'Explain how historical database ranges are queried efficiently for comparison.'
      ],
      improvements: [
        'Incorporate lightweight machine learning model services in Python to predict future expense spikes.',
        'Add classification tag models to refine rule configurations dynamically.'
      ]
    },
    {
      title: 'Report Generation Pipeline',
      description: 'Shows how expense data is transformed into downloadable PDF, CSV, and Excel reports while maintaining performance and data accuracy.',
      purpose: 'Export financial ledger data into standardized, clean file formats.',
      responsibilities: [
        'Stream transaction rows efficiently from the database without heap overflows',
        'Format documents professionally with tables, styling, and metadata summaries',
        'Provide file resources as HTTP streaming response entities'
      ],
      technologies: ['Apache POI', 'OpenPDF', 'CSV Writer', 'Spring MVC streaming'],
      talkingPoints: [
        'Discuss why standard streaming responses are preferred over loading full arrays into server memory.',
        'Explain how formatting libraries (POI, OpenPDF) structure the generated files.'
      ],
      improvements: [
        'Move file generation to async background tasks, posting a download link when finished.',
        'Store completed reports in an AWS S3 bucket for quick retrieval and archive tracking.'
      ]
    }
  ];

  const dbTablesList = [
    { name: 'Users', description: 'Stores user profile information, authentication details, and account metadata.', columns: ['id', 'email', 'password_hash', 'full_name', 'role', 'created_at', 'updated_at'] },
    { name: 'Expenses', description: 'Stores every financial transaction including amount, category, payment method, notes, and transaction date.', columns: ['id', 'user_id', 'category_id', 'amount', 'payment_method', 'notes', 'transaction_date', 'created_at'] },
    { name: 'Categories', description: 'Maintains reusable expense categories that organize financial transactions.', columns: ['id', 'name', 'icon', 'color', 'is_default', 'user_id'] },
    { name: 'Budgets', description: 'Stores monthly spending limits for users and individual categories.', columns: ['id', 'user_id', 'category_id', 'amount_limit', 'month', 'year', 'created_at'] },
    { name: 'Recurring Expenses', description: 'Stores scheduling information used by the recurring expense engine to automatically create future transactions.', columns: ['id', 'user_id', 'category_id', 'amount', 'frequency', 'next_run_date', 'is_active', 'created_at'] },
    { name: 'Notifications', description: 'Stores budget alerts, reminder messages, and important system notifications delivered to users.', columns: ['id', 'user_id', 'type', 'message', 'is_read', 'created_at'] },
    { name: 'Export History', description: 'Tracks generated reports including export format, creation date, and download history.', columns: ['id', 'user_id', 'format', 'file_path', 'status', 'created_at'] },
    { name: 'Audit Logs', description: 'Maintains important system events such as login activity, data modifications, and report generation for future auditing.', columns: ['id', 'user_id', 'action', 'entity_type', 'entity_id', 'ip_address', 'timestamp'] }
  ];

  const dbModulesList = [
    {
      title: 'Entity Relationship Diagram',
      icon: <GitBranch size={16} />,
      color: '#10b981',
      content: 'Visualizes the relationships between Users, Expenses, Categories, Budgets, Recurring Expenses, Notifications, Export History, and Audit Records.',
      hasDiagram: true
    },
    {
      title: 'Table Explorer',
      icon: <Table size={16} />,
      color: '#3b82f6',
      content: 'Interactive documentation of all database tables including column definitions, data types, and purpose descriptions.',
      hasTableExplorer: true
    },
    {
      title: 'Relationships',
      icon: <GitBranch size={16} />,
      color: '#8b5cf6',
      content: null,
      details: [
        'Each User owns multiple Expenses.',
        'Each Expense belongs to one Category.',
        'Each User can configure multiple Budgets.',
        'Recurring Expenses automatically generate Expense records.',
        'Export History belongs to a specific User.',
        'Audit Logs capture important actions performed by Users.'
      ]
    },
    {
      title: 'Constraints',
      icon: <Shield size={16} />,
      color: '#ef4444',
      content: null,
      details: [
        'Primary Keys',
        'Foreign Keys',
        'Unique Constraints',
        'NOT NULL Constraints',
        'Check Constraints for positive monetary values',
        'Referential Integrity'
      ]
    },
    {
      title: 'Indexing Strategy',
      icon: <Search size={16} />,
      color: '#f59e0b',
      content: 'Indexes on User ID, Expense Date, Category ID, Budget Month, and Recurring Status to improve filtering, dashboard analytics, and reporting performance.',
      details: null
    },
    {
      title: 'Normalization Decisions',
      icon: <Layers size={16} />,
      color: '#06b6d4',
      content: null,
      details: [
        'Designed using Third Normal Form (3NF) to reduce redundancy while maintaining efficient query performance.',
        'Lookup tables are separated from transactional tables to improve maintainability and scalability.'
      ]
    },
    {
      title: 'Query Optimization Notes',
      icon: <Cpu size={16} />,
      color: '#10b981',
      content: null,
      details: [
        'Use indexed filtering for dashboard APIs.',
        'Aggregate monthly statistics using optimized GROUP BY queries.',
        'Avoid N+1 problems through efficient JPA fetch strategies.',
        'Use pagination for large transaction histories.'
      ]
    },
    {
      title: 'Future Scaling Strategy',
      icon: <TrendingUp size={16} />,
      color: '#8b5cf6',
      content: null,
      details: [
        'Introduce Redis caching for dashboard statistics.',
        'Partition large transaction tables by year.',
        'Implement asynchronous report generation.',
        'Move analytics into dedicated microservices as the platform grows.'
      ]
    }
  ];

  const methodColors: Record<string, string> = {
    GET: '#22c55e', POST: '#3b82f6', PUT: '#f59e0b', DELETE: '#ef4444', PATCH: '#8b5cf6'
  };

  const apiGroupsList = [
    {
      group: 'Authentication APIs',
      endpoints: [
        { method: 'POST', path: '/api/auth/register', purpose: 'Create a new user account with secure password encryption.', auth: false, params: null, body: '{ "fullName": "string", "email": "string", "password": "string" }', response: '{ "id": 1, "email": "user@example.com", "token": "jwt..." }', statuses: ['201 Created', '400 Bad Request', '409 Conflict'], validation: ['Email must be valid', 'Password minimum 8 characters', 'Full name required'], errors: ['Email already registered', 'Invalid request body'] },
        { method: 'POST', path: '/api/auth/login', purpose: 'Authenticate users and generate JWT access tokens.', auth: false, params: null, body: '{ "email": "string", "password": "string" }', response: '{ "token": "jwt...", "refreshToken": "rt...", "expiresIn": 3600 }', statuses: ['200 OK', '401 Unauthorized', '400 Bad Request'], validation: ['Email required', 'Password required'], errors: ['Invalid credentials', 'Account not found'] },
        { method: 'POST', path: '/api/auth/refresh', purpose: 'Issue a new JWT without requiring users to log in again.', auth: true, params: null, body: '{ "refreshToken": "string" }', response: '{ "token": "jwt...", "expiresIn": 3600 }', statuses: ['200 OK', '401 Unauthorized'], validation: ['Refresh token required'], errors: ['Token expired', 'Invalid refresh token'] }
      ]
    },
    {
      group: 'Expense APIs',
      endpoints: [
        { method: 'GET', path: '/api/expenses', purpose: 'Retrieve all expenses belonging to the authenticated user.', auth: true, params: 'page, size, category, startDate, endDate', body: null, response: '{ "content": [...], "totalPages": 5, "totalElements": 48 }', statuses: ['200 OK', '401 Unauthorized'], validation: ['Date range must be valid'], errors: ['Unauthorized access'] },
        { method: 'POST', path: '/api/expenses', purpose: 'Create a new expense transaction.', auth: true, params: null, body: '{ "amount": 45.99, "categoryId": 2, "notes": "Groceries", "date": "2024-07-10" }', response: '{ "id": 12, "amount": 45.99, "category": "Food", ... }', statuses: ['201 Created', '400 Bad Request', '401 Unauthorized'], validation: ['Amount must be positive', 'Category required', 'Date required'], errors: ['Category not found', 'Invalid amount'] },
        { method: 'PUT', path: '/api/expenses/{id}', purpose: 'Modify an existing expense record.', auth: true, params: 'id (path)', body: '{ "amount": 50.00, "notes": "Updated groceries" }', response: '{ "id": 12, "amount": 50.00, ... }', statuses: ['200 OK', '404 Not Found', '401 Unauthorized'], validation: ['Expense must belong to user', 'Amount must be positive'], errors: ['Expense not found', 'Forbidden'] },
        { method: 'DELETE', path: '/api/expenses/{id}', purpose: 'Permanently remove an expense entry.', auth: true, params: 'id (path)', body: null, response: '{ "message": "Expense deleted successfully" }', statuses: ['200 OK', '404 Not Found', '401 Unauthorized'], validation: ['Expense must belong to user'], errors: ['Expense not found'] }
      ]
    },
    {
      group: 'Budget APIs',
      endpoints: [
        { method: 'GET', path: '/api/budgets', purpose: 'Retrieve all budgets for the authenticated user.', auth: true, params: 'month, year', body: null, response: '[ { "id": 1, "category": "Food", "limit": 500, "spent": 320 } ]', statuses: ['200 OK', '401 Unauthorized'], validation: null, errors: ['Unauthorized access'] },
        { method: 'POST', path: '/api/budgets', purpose: 'Create a new monthly or category budget.', auth: true, params: null, body: '{ "categoryId": 2, "amountLimit": 500, "month": 7, "year": 2024 }', response: '{ "id": 5, "amountLimit": 500, ... }', statuses: ['201 Created', '400 Bad Request'], validation: ['Amount must be positive', 'Month/year required'], errors: ['Budget already exists for this period'] },
        { method: 'PUT', path: '/api/budgets/{id}', purpose: 'Update an existing budget limit.', auth: true, params: 'id (path)', body: '{ "amountLimit": 600 }', response: '{ "id": 5, "amountLimit": 600, ... }', statuses: ['200 OK', '404 Not Found'], validation: ['Amount must be positive'], errors: ['Budget not found'] }
      ]
    },
    {
      group: 'Dashboard APIs',
      endpoints: [
        { method: 'GET', path: '/api/dashboard/summary', purpose: 'Get overall financial summary for the current month.', auth: true, params: null, body: null, response: '{ "totalExpenses": 1250.50, "totalBudget": 3000, "savings": 1749.50 }', statuses: ['200 OK', '401 Unauthorized'], validation: null, errors: ['Unauthorized access'] },
        { method: 'GET', path: '/api/dashboard/monthly', purpose: 'Get month-by-month expense breakdown.', auth: true, params: 'year', body: null, response: '[ { "month": "January", "total": 980 }, ... ]', statuses: ['200 OK'], validation: ['Year must be valid'], errors: null },
        { method: 'GET', path: '/api/dashboard/categories', purpose: 'Get category-wise expense distribution.', auth: true, params: 'month, year', body: null, response: '[ { "category": "Food", "total": 450, "percentage": 36 } ]', statuses: ['200 OK'], validation: null, errors: null }
      ]
    },
    {
      group: 'Recurring Expense APIs',
      endpoints: [
        { method: 'GET', path: '/api/recurring', purpose: 'List all recurring expense schedules.', auth: true, params: null, body: null, response: '[ { "id": 1, "amount": 9.99, "frequency": "MONTHLY", ... } ]', statuses: ['200 OK'], validation: null, errors: null },
        { method: 'POST', path: '/api/recurring', purpose: 'Create a new recurring expense schedule.', auth: true, params: null, body: '{ "amount": 9.99, "categoryId": 5, "frequency": "MONTHLY", "nextRunDate": "2024-08-01" }', response: '{ "id": 3, "amount": 9.99, "frequency": "MONTHLY", ... }', statuses: ['201 Created', '400 Bad Request'], validation: ['Amount must be positive', 'Frequency required'], errors: ['Invalid frequency type'] },
        { method: 'PUT', path: '/api/recurring/{id}', purpose: 'Update an existing recurring expense.', auth: true, params: 'id (path)', body: '{ "amount": 12.99 }', response: '{ "id": 3, "amount": 12.99, ... }', statuses: ['200 OK', '404 Not Found'], validation: ['Amount must be positive'], errors: ['Schedule not found'] },
        { method: 'DELETE', path: '/api/recurring/{id}', purpose: 'Deactivate a recurring expense schedule.', auth: true, params: 'id (path)', body: null, response: '{ "message": "Recurring expense deactivated" }', statuses: ['200 OK', '404 Not Found'], validation: null, errors: ['Schedule not found'] }
      ]
    },
    {
      group: 'Smart Insights API',
      endpoints: [
        { method: 'GET', path: '/api/insights', purpose: 'Generate personalized financial insights from historical spending.', auth: true, params: 'months (default: 3)', body: null, response: '[ { "type": "TREND", "message": "Food spending increased 20% this month", "severity": "WARNING" } ]', statuses: ['200 OK', '401 Unauthorized'], validation: ['Months must be 1-12'], errors: ['Insufficient data'] }
      ]
    },
    {
      group: 'Report APIs',
      endpoints: [
        { method: 'GET', path: '/api/reports/pdf', purpose: 'Generate a downloadable PDF financial report.', auth: true, params: 'startDate, endDate', body: null, response: 'Binary PDF stream', statuses: ['200 OK', '400 Bad Request'], validation: ['Date range required'], errors: ['No data for selected period'] },
        { method: 'GET', path: '/api/reports/csv', purpose: 'Generate a CSV export of expense data.', auth: true, params: 'startDate, endDate', body: null, response: 'Binary CSV stream', statuses: ['200 OK', '400 Bad Request'], validation: ['Date range required'], errors: ['No data for selected period'] },
        { method: 'GET', path: '/api/reports/excel', purpose: 'Generate an Excel spreadsheet of expense data.', auth: true, params: 'startDate, endDate', body: null, response: 'Binary XLSX stream', statuses: ['200 OK', '400 Bad Request'], validation: ['Date range required'], errors: ['No data for selected period'] }
      ]
    }
  ];

  const apiEngineeringNotes = [
    'All protected endpoints require JWT authentication.',
    'All APIs follow REST principles.',
    'Validation is performed at both frontend and backend.',
    'Consistent JSON response models are used across all endpoints.',
    'Global exception handling provides meaningful error responses.',
    'Pagination is supported for large datasets.',
    'Future versions will include API versioning and rate limiting.'
  ];

  const productScreens = [
    {
      tab: 'Dashboard',
      title: 'Financial Dashboard',
      description: 'Provides a centralized overview of monthly expenses, remaining budget, recent transactions, spending trends, and financial summaries.',
      features: ['Monthly expense overview', 'Budget utilization progress', 'Recent transactions list', 'Spending trend graphs', 'Category-wise breakdown'],
      technologies: ['React', 'Chart.js', 'REST API', 'JWT Auth'],
      concepts: ['Component composition', 'State management', 'Data fetching', 'Responsive layout'],
      color: '#10b981',
      mockElements: ['Total Spent: ₹12,450', 'Budget Left: ₹7,550', 'Savings: 37.75%', '↑ 12% vs last month']
    },
    {
      tab: 'Expenses',
      title: 'Expense Management',
      description: 'Manage daily expenses through a clean interface supporting filtering, searching, editing, categorization, and transaction history.',
      features: ['Add/Edit/Delete expenses', 'Category filters', 'Date range search', 'Pagination', 'Bulk actions'],
      technologies: ['Spring Boot', 'JPA', 'PostgreSQL', 'React Table'],
      concepts: ['CRUD operations', 'Server-side pagination', 'Validation', 'Optimistic updates'],
      color: '#3b82f6',
      mockElements: ['Food — ₹450', 'Transport — ₹120', 'Utilities — ₹2,100', 'Entertainment — ₹800']
    },
    {
      tab: 'Budget',
      title: 'Budget Tracker',
      description: 'Monitor monthly spending limits with proactive budget warnings and category-wise financial tracking.',
      features: ['Monthly budget setup', 'Category limits', 'Progress indicators', 'Warning thresholds', 'Budget vs Actual'],
      technologies: ['Spring Boot', 'PostgreSQL', 'React', 'Recharts'],
      concepts: ['Business rules', 'Threshold alerts', 'Aggregate queries', 'Real-time feedback'],
      color: '#f59e0b',
      mockElements: ['Food: 64% used', 'Transport: 32% used', 'Shopping: 89% ⚠️', 'Total: ₹12,450 / ₹20,000']
    },
    {
      tab: 'Analytics',
      title: 'Financial Analytics',
      description: 'Visualize spending behavior using interactive charts, category breakdowns, monthly comparisons, and personalized financial insights.',
      features: ['Monthly comparisons', 'Category pie charts', 'Trend analysis', 'Spending heatmap', 'Custom date ranges'],
      technologies: ['Recharts', 'D3.js', 'REST API', 'PostgreSQL'],
      concepts: ['Data aggregation', 'GROUP BY queries', 'Chart rendering', 'Data normalization'],
      color: '#8b5cf6',
      mockElements: ['Jan: ₹14,200', 'Feb: ₹11,800', 'Mar: ₹16,500', 'Trend: ↑ 8.3%']
    },
    {
      tab: 'Recurring',
      title: 'Recurring Expenses',
      description: 'Automate recurring transactions through configurable schedules that reduce manual expense entry.',
      features: ['Schedule setup', 'Frequency options', 'Auto-execution', 'Pause/Resume', 'Next run preview'],
      technologies: ['Spring Scheduler', 'Cron Jobs', 'JPA', 'React'],
      concepts: ['Task scheduling', 'Cron expressions', 'Idempotency', 'Background jobs'],
      color: '#06b6d4',
      mockElements: ['Netflix — ₹649/mo', 'Rent — ₹15,000/mo', 'Gym — ₹1,200/mo', 'Next: Jul 15']
    },
    {
      tab: 'Reports',
      title: 'Report Generation',
      description: 'Generate professional PDF, CSV, and Excel reports for budgeting, reimbursements, taxation, and financial planning.',
      features: ['PDF export', 'CSV download', 'Excel generation', 'Date range filter', 'Category filter'],
      technologies: ['Apache POI', 'iText PDF', 'OpenCSV', 'REST API'],
      concepts: ['File generation', 'Stream handling', 'Content-Type headers', 'Binary responses'],
      color: '#ef4444',
      mockElements: ['report_july.pdf', 'expenses_q2.csv', 'budget_2024.xlsx', 'Last exported: Jul 10']
    },
    {
      tab: 'Settings',
      title: 'User Settings',
      description: 'Manage profile information, security preferences, notification settings, categories, and application personalization.',
      features: ['Profile management', 'Password change', 'Notification prefs', 'Custom categories', 'Theme toggle'],
      technologies: ['Spring Security', 'BCrypt', 'JPA', 'React Forms'],
      concepts: ['Profile CRUD', 'Password hashing', 'Preference storage', 'Form validation'],
      color: '#64748b',
      mockElements: ['Profile: Sai Kumar', 'Email: sai@example.com', 'Notifications: On', 'Theme: Dark']
    }
  ];

  const engineeringChallenges = [
    {
      num: '01',
      label: 'Secure Authentication',
      icon: <Shield size={16} />,
      color: '#8b5cf6',
      challenge: 'Design a secure authentication system that protects user data while keeping the login experience simple.',
      difficulty: 'Authentication involves multiple layers — password storage, token management, session handling, and role enforcement — each with its own failure modes.',
      solution: 'Implemented JWT-based authentication with Spring Security, BCrypt password hashing, role-based authorization, and protected REST endpoints.',
      tradeoff: 'JWT enables stateless authentication and scalability but requires careful token management and secure storage.',
      learned: 'Authentication is more than login—it is the foundation of application security.',
      talkingPoints: ['JWT vs Session-based auth', 'BCrypt cost factor tuning', 'Stateless architecture benefits', 'Refresh token rotation strategy']
    },
    {
      num: '02',
      label: 'Recurring Expenses',
      icon: <RefreshCw size={16} />,
      color: '#06b6d4',
      challenge: 'Automatically create recurring expenses without generating duplicate transactions.',
      difficulty: 'Scheduling background jobs that interact with the database requires idempotency guarantees, failure recovery, and precise date logic.',
      solution: 'Designed a scheduler that checks recurrence rules, validates execution dates, and ensures each scheduled expense is created only once.',
      tradeoff: 'Automation improves user experience but increases backend complexity and requires careful scheduling logic.',
      learned: 'Background jobs should always be idempotent and resilient.',
      talkingPoints: ['Spring @Scheduled annotation', 'Cron expression design', 'Idempotency patterns', 'Failure recovery strategies']
    },
    {
      num: '03',
      label: 'Dashboard Performance',
      icon: <Activity size={16} />,
      color: '#10b981',
      challenge: 'Generate dashboard statistics without slowing down the application as transaction history grows.',
      difficulty: 'Aggregate queries on growing datasets can become bottlenecks. Naive implementations lead to full table scans and slow response times.',
      solution: 'Used optimized aggregation queries, indexes, pagination, and reusable service methods to reduce unnecessary database operations.',
      tradeoff: 'Complex analytics improve user value but require efficient query design.',
      learned: 'Performance starts with good database design.',
      talkingPoints: ['Query optimization techniques', 'Database indexing strategy', 'Pagination vs infinite scroll', 'N+1 query prevention']
    },
    {
      num: '04',
      label: 'Budget Alerts',
      icon: <AlertCircle size={16} />,
      color: '#f59e0b',
      challenge: 'Notify users before they exceed their monthly spending limits.',
      difficulty: 'Real-time budget validation requires comparing live spending data against configured thresholds on every transaction without introducing latency.',
      solution: 'Implemented service-layer business rules that compare current spending against configured budgets and trigger warning notifications.',
      tradeoff: 'Real-time validation improves usability but increases backend processing.',
      learned: 'Business logic belongs in the service layer, not the UI.',
      talkingPoints: ['Service layer design', 'Business rule encapsulation', 'Threshold-based alerting', 'Event-driven notifications']
    },
    {
      num: '05',
      label: 'Report Generation',
      icon: <FileText size={16} />,
      color: '#ef4444',
      challenge: 'Generate downloadable reports without blocking normal application usage.',
      difficulty: 'File generation is CPU and memory intensive. Supporting multiple formats (PDF, CSV, Excel) requires different libraries and output strategies.',
      solution: 'Separated report generation into dedicated services capable of exporting PDF, CSV, and Excel formats.',
      tradeoff: 'Supporting multiple export formats increases maintenance but greatly improves usability.',
      learned: 'Well-designed services should have a single responsibility.',
      talkingPoints: ['Apache POI for Excel', 'iText for PDF generation', 'Stream-based file responses', 'Single Responsibility Principle']
    },
    {
      num: '06',
      label: 'Scalable Architecture',
      icon: <Layers size={16} />,
      color: '#3b82f6',
      challenge: 'Design the project so new features can be added without rewriting existing modules.',
      difficulty: 'Monolithic codebases tend to accumulate coupling. Without deliberate layering, adding features requires modifying existing code throughout the stack.',
      solution: 'Adopted a layered architecture with clear separation between controllers, services, repositories, entities, and DTOs.',
      tradeoff: 'A modular architecture introduces more classes but significantly improves maintainability.',
      learned: 'Scalability starts with clean architecture, not with servers.',
      talkingPoints: ['Layered architecture benefits', 'DTO pattern usage', 'Dependency inversion', 'Open/Closed principle in practice']
    }
  ];

  return (
    <div style={{ background: '#09090b', minHeight: '100vh', color: '#f4f4f5', paddingBottom: '80px', fontFamily: 'var(--font-sans)' }}>
      {/* Sticky Case Study Navigation header */}
      <div style={{
        position: 'sticky', top: 0, zIndex: 50,
        background: 'rgba(9, 9, 11, 0.8)', backdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(255,255,255,0.05)', padding: '16px 0'
      }}>
        <div className="container" style={{ maxWidth: '1200px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link href="/" style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            color: 'var(--text-muted)', fontSize: '13px', fontWeight: 600,
            textDecoration: 'none', transition: 'color 0.2s'
          }} onMouseEnter={(e) => e.currentTarget.style.color = '#fff'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}>
            <ArrowLeft size={16} /> Back to Portfolio
          </Link>
          <div style={{ display: 'flex', gap: '20px', fontSize: '13px', fontWeight: 500, color: 'var(--text-dim)' }} className="hidden-mobile">
            <a href="#overview" style={{ color: 'inherit', textDecoration: 'none' }} className="hover-white">Overview</a>
            <a href="#features" style={{ color: 'inherit', textDecoration: 'none' }} className="hover-white">Live Features</a>
            <a href="#tech" style={{ color: 'inherit', textDecoration: 'none' }} className="hover-white">Technology Stack</a>
            <a href="#metrics" style={{ color: 'inherit', textDecoration: 'none' }} className="hover-white">Quick Metrics</a>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section id="hero" style={{ padding: '80px 0 60px', position: 'relative', overflow: 'hidden' }}>
        {/* Glow effect */}
        <div style={{
          position: 'absolute', top: '-10%', right: '10%', width: '400px', height: '400px',
          background: 'radial-gradient(circle, rgba(16, 185, 129, 0.08) 0%, transparent 70%)',
          pointerEvents: 'none', filter: 'blur(40px)'
        }} />

        <div className="container" style={{ maxWidth: '1200px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '48px', alignItems: 'start' }} className="grid-desktop-2">
            
            {/* Left Col: Hero copy */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span style={{
                fontSize: '11px', fontWeight: 750, textTransform: 'uppercase', letterSpacing: '0.15em',
                color: '#10b981', background: 'rgba(16, 185, 129, 0.08)', padding: '6px 12px',
                borderRadius: '99px', border: '1px solid rgba(16, 185, 129, 0.15)', display: 'inline-block',
                marginBottom: '24px'
              }}>
                Enterprise Finance Platform
              </span>
              <h1 style={{
                fontSize: 'clamp(36px, 6vw, 56px)', fontWeight: 850, letterSpacing: '-0.03em',
                lineHeight: 1.1, background: 'linear-gradient(135deg, #fff 40%, rgba(255,255,255,0.7) 100%)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '20px'
              }}>
                Smart Expense Tracker
              </h1>
              <p style={{
                fontSize: '18px', color: 'var(--text-muted)', lineHeight: 1.5,
                fontWeight: 500, marginBottom: '20px'
              }}>
                A production-ready personal finance platform that helps users track expenses, manage budgets, automate recurring transactions, visualize spending patterns, and make data-driven financial decisions through an intuitive full-stack web application.
              </p>
              <p style={{
                fontSize: '14.5px', color: 'var(--text-dim)', lineHeight: 1.6,
                marginBottom: '32px'
              }}>
                Designed as a scalable full-stack application using Spring Boot, React, PostgreSQL, and REST APIs, this project demonstrates secure backend development, clean architecture, financial data management, interactive dashboards, and production-ready engineering practices.
              </p>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '40px' }}>
                <a href="https://github.com/saipranav22-commits" target="_blank" rel="noopener noreferrer" style={{
                  display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '14px 28px',
                  borderRadius: '8px', background: '#10b981', color: '#09090b', fontWeight: 700,
                  fontSize: '13.5px', textDecoration: 'none', border: 'none', cursor: 'pointer',
                  boxShadow: '0 4px 20px rgba(16, 185, 129, 0.25)', transition: 'all 0.2s'
                }} className="btn-primary-glow">
                  <GitBranch size={16} /> View GitHub
                </a>
                <a href="#overview" style={{
                  display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '14px 28px',
                  borderRadius: '8px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)',
                  color: 'var(--text)', fontWeight: 600, fontSize: '13.5px', textDecoration: 'none', cursor: 'pointer'
                }}>
                  <FileText size={16} /> Case Study
                </a>
                <a href="#tech" style={{
                  display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '14px 28px',
                  borderRadius: '8px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)',
                  color: 'var(--text)', fontWeight: 600, fontSize: '13.5px', textDecoration: 'none', cursor: 'pointer'
                }}>
                  <Layers size={16} /> Architecture
                </a>
                <a href="#features" style={{
                  display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '14px 28px',
                  borderRadius: '8px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)',
                  color: 'var(--text)', fontWeight: 600, fontSize: '13.5px', textDecoration: 'none', cursor: 'pointer'
                }}>
                  <Code size={16} /> API Explorer
                </a>
              </div>
            </motion.div>

            {/* Right Col: Floating Specs Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              style={{
                background: 'rgba(24, 24, 27, 0.4)', border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: '16px', padding: '28px', backdropFilter: 'blur(12px)',
                boxShadow: '0 20px 40px rgba(0,0,0,0.3)', width: '100%', maxWidth: '440px',
                justifySelf: 'center'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <span style={{ fontSize: '11px', fontWeight: 750, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  Platform Spec
                </span>
                <span style={{ fontSize: '11px', background: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16, 185, 129, 0.15)', color: '#10b981', padding: '4px 8px', borderRadius: '4px', fontWeight: 650 }}>
                  Active Development
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {[
                  { label: 'Status', value: 'Under Active Development' },
                  { label: 'Version', value: 'v1.0.0' },
                  { label: 'Backend', value: 'Spring Boot' },
                  { label: 'Frontend', value: 'React' },
                  { label: 'Database', value: 'PostgreSQL' },
                  { label: 'Security', value: 'JWT Authentication' },
                  { label: 'Architecture', value: 'Layered Architecture' },
                  { label: 'Category', value: 'Enterprise Finance Platform' }
                ].map((spec, idx) => (
                  <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: idx !== 7 ? '1px solid rgba(255,255,255,0.03)' : 'none', paddingBottom: idx !== 7 ? '12px' : 0 }}>
                    <span style={{ fontSize: '13px', color: 'var(--text-dim)' }}>{spec.label}</span>
                    <span style={{ fontSize: '13px', fontWeight: 650, color: 'var(--text)' }}>{spec.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Small Highlight Cards Grid */}
      <section style={{ padding: '0 0 80px' }}>
        <div className="container" style={{ maxWidth: '1200px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
            {highlightCards.map((card, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                style={{
                  background: 'rgba(24, 24, 27, 0.3)', border: '1px solid rgba(255,255,255,0.05)',
                  borderRadius: '12px', padding: '20px', transition: 'border-color 0.2s'
                }}
                className="hover-card-border"
              >
                <div style={{
                  width: '38px', height: '38px', borderRadius: '8px', display: 'flex',
                  alignItems: 'center', justifyContent: 'center', background: 'rgba(16, 185, 129, 0.06)',
                  color: '#10b981', border: '1px solid rgba(16, 185, 129, 0.1)', marginBottom: '16px'
                }}>
                  {card.icon}
                </div>
                <h3 style={{ fontSize: '15px', fontWeight: 750, color: 'var(--text)', marginBottom: '8px' }}>{card.title}</h3>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.5 }}>{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section id="overview" style={{ padding: '80px 0', borderTop: '1px solid rgba(255,255,255,0.05)', background: 'rgba(9, 9, 11, 0.3)' }}>
        <div className="container" style={{ maxWidth: '1200px' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span style={{ fontSize: '11px', fontWeight: 750, color: '#10b981', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Project Overview</span>
            <h2 style={{ fontSize: '32px', fontWeight: 850, letterSpacing: '-0.02em', color: 'var(--text)', marginTop: '8px', marginBottom: '16px' }}>Project Overview</h2>
            <p style={{ fontSize: '16px', color: 'var(--text-muted)', maxWidth: '800px', margin: '0 auto', lineHeight: 1.5 }}>
              Building a production-ready financial management platform that demonstrates enterprise backend engineering, scalable architecture, and user-centric design.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '24px', marginBottom: '56px' }}>
            {/* Card 1: Problem Statement */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              style={{
                background: 'rgba(24, 24, 27, 0.4)', border: '1px solid rgba(255,255,255,0.05)',
                borderRadius: '16px', padding: '32px', display: 'flex', flexDirection: 'column', gap: '16px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '32px', height: '32px', borderRadius: '8px', display: 'flex',
                  alignItems: 'center', justifyContent: 'center', background: 'rgba(239, 68, 68, 0.08)',
                  color: '#ef4444', border: '1px solid rgba(239, 68, 68, 0.15)'
                }}>
                  <AlertCircle size={16} />
                </div>
                <h3 style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text)' }}>Problem Statement</h3>
              </div>
              <p style={{ fontSize: '13.5px', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                Many people struggle to understand where their money goes every month. Traditional expense tracking applications often focus only on recording transactions while providing limited insights into spending behavior, budgeting, and financial planning. Users need a platform that not only records expenses but also helps them make better financial decisions through meaningful analytics and automation.
              </p>
            </motion.div>

            {/* Card 2: Motivation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              style={{
                background: 'rgba(24, 24, 27, 0.4)', border: '1px solid rgba(255,255,255,0.05)',
                borderRadius: '16px', padding: '32px', display: 'flex', flexDirection: 'column', gap: '16px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '32px', height: '32px', borderRadius: '8px', display: 'flex',
                  alignItems: 'center', justifyContent: 'center', background: 'rgba(59, 130, 246, 0.08)',
                  color: '#3b82f6', border: '1px solid rgba(59, 130, 246, 0.15)'
                }}>
                  <Activity size={16} />
                </div>
                <h3 style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text)' }}>Motivation</h3>
              </div>
              <p style={{ fontSize: '13.5px', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                The goal of this project is to build more than a CRUD application. It is designed as a production-inspired finance platform that demonstrates secure backend development, scalable REST APIs, clean architecture, financial analytics, and real-world software engineering practices while solving an everyday problem.
              </p>
            </motion.div>

            {/* Card 3: Solution */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              style={{
                background: 'rgba(24, 24, 27, 0.4)', border: '1px solid rgba(16, 185, 129, 0.15)',
                borderRadius: '16px', padding: '32px', display: 'flex', flexDirection: 'column', gap: '16px',
                boxShadow: 'inset 0 0 12px rgba(16, 185, 129, 0.03)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '32px', height: '32px', borderRadius: '8px', display: 'flex',
                  alignItems: 'center', justifyContent: 'center', background: 'rgba(16, 185, 129, 0.08)',
                  color: '#10b981', border: '1px solid rgba(16, 185, 129, 0.15)'
                }}>
                  <CheckCircle2 size={16} />
                </div>
                <h3 style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text)' }}>Solution</h3>
              </div>
              <p style={{ fontSize: '13.5px', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                The application enables users to securely manage their personal finances by tracking expenses, organizing transactions into categories, setting monthly budgets, automating recurring expenses, generating financial insights, visualizing spending patterns, and exporting reports for analysis.
              </p>
            </motion.div>

            {/* Card 4: Target Users */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              style={{
                background: 'rgba(24, 24, 27, 0.4)', border: '1px solid rgba(255,255,255,0.05)',
                borderRadius: '16px', padding: '32px', display: 'flex', flexDirection: 'column', gap: '16px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '32px', height: '32px', borderRadius: '8px', display: 'flex',
                  alignItems: 'center', justifyContent: 'center', background: 'rgba(245, 158, 11, 0.08)',
                  color: '#f59e0b', border: '1px solid rgba(245, 158, 11, 0.15)'
                }}>
                  <Users size={16} />
                </div>
                <h3 style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text)' }}>Target Users</h3>
              </div>
              <ul style={{ listStyleType: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {[
                  'Students managing monthly expenses',
                  'Working professionals monitoring personal finances',
                  'Families planning household budgets',
                  'Freelancers tracking business expenses',
                  'Anyone seeking better financial awareness'
                ].map((user, idx) => (
                  <li key={idx} style={{ fontSize: '13px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ color: '#f59e0b' }}>•</span> {user}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Card 5: Business Value */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              style={{
                background: 'rgba(24, 24, 27, 0.4)', border: '1px solid rgba(255,255,255,0.05)',
                borderRadius: '16px', padding: '32px', display: 'flex', flexDirection: 'column', gap: '16px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '32px', height: '32px', borderRadius: '8px', display: 'flex',
                  alignItems: 'center', justifyContent: 'center', background: 'rgba(16, 185, 129, 0.08)',
                  color: '#10b981', border: '1px solid rgba(16, 185, 129, 0.15)'
                }}>
                  <DollarSign size={16} />
                </div>
                <h3 style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text)' }}>Business Value</h3>
              </div>
              <p style={{ fontSize: '13.5px', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                The platform transforms raw expense data into meaningful financial insights that help users control spending, improve budgeting habits, identify unnecessary expenses, and make informed financial decisions.
              </p>
            </motion.div>

            {/* Card 6: Engineering Goals */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              style={{
                background: 'rgba(24, 24, 27, 0.4)', border: '1px solid rgba(255,255,255,0.05)',
                borderRadius: '16px', padding: '32px', display: 'flex', flexDirection: 'column', gap: '16px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '32px', height: '32px', borderRadius: '8px', display: 'flex',
                  alignItems: 'center', justifyContent: 'center', background: 'rgba(139, 92, 246, 0.08)',
                  color: '#8b5cf6', border: '1px solid rgba(139, 92, 246, 0.15)'
                }}>
                  <Code size={16} />
                </div>
                <h3 style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text)' }}>Engineering Goals</h3>
              </div>
              <ul style={{ listStyleType: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {[
                  'Build scalable REST APIs',
                  'Design a normalized PostgreSQL database',
                  'Implement secure JWT authentication',
                  'Develop reusable React components',
                  'Follow clean layered architecture',
                  'Build production-ready backend services',
                  'Demonstrate enterprise development practices',
                  'Create an interview-ready portfolio project'
                ].map((goal, idx) => (
                  <li key={idx} style={{ fontSize: '12.5px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ color: '#8b5cf6' }}>•</span> {goal}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Bottom Quote Banner */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{
              textAlign: 'center', padding: '32px', borderRadius: '12px',
              background: 'linear-gradient(90deg, transparent, rgba(16, 185, 129, 0.03), transparent)',
              borderTop: '1px dashed rgba(255,255,255,0.05)', borderBottom: '1px dashed rgba(255,255,255,0.05)'
            }}
          >
            <p style={{ fontSize: '16px', color: 'var(--text-dim)', fontStyle: 'italic', margin: 0 }}>
              "Great software doesn't just collect data. It transforms data into better decisions."
            </p>
          </motion.div>
        </div>
      </section>

      {/* Core Features Section */}
      <section id="core-features" style={{ padding: '80px 0', borderTop: '1px solid rgba(255,255,255,0.05)', background: 'linear-gradient(180deg, rgba(9, 9, 11, 0.3) 0%, rgba(9, 9, 11, 0.98) 100%)' }}>
        <div className="container" style={{ maxWidth: '1200px' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span style={{ fontSize: '11px', fontWeight: 750, color: '#10b981', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Core Features</span>
            <h2 style={{ fontSize: '32px', fontWeight: 850, letterSpacing: '-0.02em', color: 'var(--text)', marginTop: '8px', marginBottom: '16px' }}>Core Features</h2>
            <p style={{ fontSize: '16px', color: 'var(--text-muted)', maxWidth: '800px', margin: '0 auto', lineHeight: 1.5 }}>
              Every feature is designed to solve a real financial problem while demonstrating production-ready software engineering practices.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '24px', marginBottom: '56px' }}>
            {coreFeaturesList.map((feat, idx) => {
              const isExpanded = expandedFeature === idx;
              return (
                <motion.div
                  key={idx}
                  layout
                  onClick={() => setExpandedFeature(isExpanded ? null : idx)}
                  style={{
                    background: 'rgba(24, 24, 27, 0.4)',
                    border: isExpanded ? '1px solid rgba(16, 185, 129, 0.3)' : '1px solid rgba(255,255,255,0.05)',
                    borderRadius: '16px',
                    padding: '28px',
                    cursor: 'pointer',
                    boxShadow: isExpanded ? '0 10px 30px rgba(16, 185, 129, 0.05)' : 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '16px',
                    height: 'fit-content'
                  }}
                  whileHover={{ y: isExpanded ? 0 : -4, borderColor: isExpanded ? 'rgba(16, 185, 129, 0.3)' : 'rgba(255,255,255,0.1)' }}
                  transition={{ duration: 0.2 }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h3 style={{ fontSize: '17px', fontWeight: 800, color: '#fff', margin: 0 }}>{feat.name}</h3>
                    <motion.div
                      animate={{ rotate: isExpanded ? 90 : 0 }}
                      transition={{ duration: 0.2 }}
                      style={{ color: isExpanded ? '#10b981' : 'var(--text-dim)' }}
                    >
                      <ChevronRight size={18} />
                    </motion.div>
                  </div>

                  <AnimatePresence initial={false}>
                    {isExpanded ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: 'easeInOut' }}
                        style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column', gap: '16px', borderTop: '1px solid rgba(255,255,255,0.04)', paddingTop: '16px', marginTop: '4px' }}
                      >
                        <div>
                          <h4 style={{ fontSize: '11px', fontWeight: 750, color: '#10b981', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }}>Why It Exists</h4>
                          <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.5, margin: 0 }}>{feat.whyExists}</p>
                        </div>

                        <div>
                          <h4 style={{ fontSize: '11px', fontWeight: 750, color: '#10b981', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }}>User Benefit</h4>
                          <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.5, margin: 0 }}>{feat.userBenefit}</p>
                        </div>

                        <div>
                          <h4 style={{ fontSize: '11px', fontWeight: 750, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>Engineering Skills Demonstrated</h4>
                          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                            {feat.skills.map((skill, sIdx) => (
                              <span key={sIdx} style={{ fontSize: '11.5px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', color: 'var(--text-dim)', padding: '4px 10px', borderRadius: '6px' }}>
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4 style={{ fontSize: '11px', fontWeight: 750, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>Technologies Used</h4>
                          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                            {feat.technologies.map((tech, tIdx) => (
                              <span key={tIdx} style={{ fontSize: '11.5px', background: 'rgba(16, 185, 129, 0.05)', border: '1px solid rgba(16, 185, 129, 0.1)', color: '#10b981', padding: '4px 10px', borderRadius: '6px', fontWeight: 550 }}>
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    ) : (
                      <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.5, margin: 0, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                        {feat.whyExists}
                      </p>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom Quote Banner */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{
              textAlign: 'center', padding: '32px', borderRadius: '12px',
              background: 'linear-gradient(90deg, transparent, rgba(16, 185, 129, 0.03), transparent)',
              borderTop: '1px dashed rgba(255,255,255,0.05)', borderBottom: '1px dashed rgba(255,255,255,0.05)'
            }}
          >
            <p style={{ fontSize: '16px', color: 'var(--text-dim)', fontStyle: 'italic', margin: 0 }}>
              "Great products don't just provide features—they solve real problems through thoughtful engineering."
            </p>
          </motion.div>
        </div>
      </section>

      {/* System Architecture Section */}
      <section id="architecture" style={{ padding: '80px 0', borderTop: '1px solid rgba(255,255,255,0.05)', background: 'rgba(9, 9, 11, 0.2)' }}>
        <div className="container" style={{ maxWidth: '1200px' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span style={{ fontSize: '11px', fontWeight: 750, color: '#10b981', textTransform: 'uppercase', letterSpacing: '0.15em' }}>System Architecture</span>
            <h2 style={{ fontSize: '32px', fontWeight: 850, letterSpacing: '-0.02em', color: 'var(--text)', marginTop: '8px', marginBottom: '16px' }}>System Architecture</h2>
            <p style={{ fontSize: '16px', color: 'var(--text-muted)', maxWidth: '800px', margin: '0 auto', lineHeight: 1.5 }}>
              A modular, scalable architecture designed using clean software engineering principles to support secure, maintainable, and production-ready financial applications.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '24px', marginBottom: '56px' }}>
            {archModulesList.map((module, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                style={{
                  background: 'rgba(24, 24, 27, 0.4)', border: '1px solid rgba(255,255,255,0.05)',
                  borderRadius: '16px', padding: '28px', display: 'flex', flexDirection: 'column',
                  justifyContent: 'space-between', minHeight: '260px'
                }}
              >
                <div>
                  <h3 style={{ fontSize: '17px', fontWeight: 800, color: '#fff', marginBottom: '12px' }}>{module.title}</h3>
                  <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '24px' }}>
                    {module.description}
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  <button
                    onClick={() => setActiveArchModule(idx)}
                    style={{
                      background: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16, 185, 129, 0.2)',
                      color: '#10b981', padding: '8px 14px', borderRadius: '6px', fontSize: '12px',
                      fontWeight: 650, cursor: 'pointer', transition: 'all 0.15s'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(16, 185, 129, 0.15)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(16, 185, 129, 0.08)';
                    }}
                  >
                    View Architecture
                  </button>
                  <button
                    onClick={() => setActiveArchModule(idx)}
                    style={{
                      background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)',
                      color: 'var(--text-dim)', padding: '8px 14px', borderRadius: '6px', fontSize: '12px',
                      fontWeight: 600, cursor: 'pointer'
                    }}
                  >
                    Expand
                  </button>
                  <button
                    onClick={() => alert(`Downloading ${module.title} design schema (mock)...`)}
                    style={{
                      background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)',
                      color: 'var(--text-dim)', padding: '8px 14px', borderRadius: '6px', fontSize: '12px',
                      fontWeight: 600, cursor: 'pointer'
                    }}
                  >
                    Download
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom Quote Banner */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{
              textAlign: 'center', padding: '32px', borderRadius: '12px',
              background: 'linear-gradient(90deg, transparent, rgba(16, 185, 129, 0.03), transparent)',
              borderTop: '1px dashed rgba(255,255,255,0.05)', borderBottom: '1px dashed rgba(255,255,255,0.05)'
            }}
          >
            <p style={{ fontSize: '16px', color: 'var(--text-dim)', fontStyle: 'italic', margin: 0 }}>
              "Good architecture allows software to evolve without forcing developers to rewrite everything."
            </p>
          </motion.div>
        </div>
      </section>

      {/* Fullscreen Architecture Explorer Modal */}
      <AnimatePresence>
        {activeArchModule !== null && (() => {
          const activeModule = archModulesList[activeArchModule];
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
                {/* Close Button */}
                <button
                  onClick={() => setActiveArchModule(null)}
                  style={{
                    position: 'absolute', top: '-10px', right: '0', background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.08)', color: 'var(--text)', borderRadius: '50%',
                    width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer', zIndex: 110
                  }}
                >
                  ✕
                </button>

                <div style={{ marginBottom: '32px' }}>
                  <span style={{ fontSize: '11px', fontWeight: 750, color: '#10b981', textTransform: 'uppercase', letterSpacing: '0.15em' }}>
                    SYSTEM SPECIFICATION
                  </span>
                  <h2 style={{ fontSize: '28px', fontWeight: 850, color: '#fff', marginTop: '8px' }}>
                    {activeModule.title}
                  </h2>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '32px' }} className="grid-desktop-2">
                  
                  {/* Left Side: Beautiful Diagram Placeholder */}
                  <div style={{
                    background: 'rgba(24, 24, 27, 0.6)', border: '1px solid rgba(255,255,255,0.06)',
                    borderRadius: '16px', padding: '32px', minHeight: '360px', display: 'flex',
                    flexDirection: 'column', justifyContent: 'center', alignItems: 'center', position: 'relative',
                    overflow: 'hidden'
                  }}>
                    {/* Background Grid Pattern */}
                    <div style={{
                      position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                      backgroundImage: 'radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)',
                      backgroundSize: '16px 16px', pointerEvents: 'none'
                    }} />

                    <div style={{ textAlign: 'center', zIndex: 10 }}>
                      <span style={{
                        fontSize: '11px', fontWeight: 750, color: '#10b981', textTransform: 'uppercase',
                        letterSpacing: '0.1em', background: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16, 185, 129, 0.15)',
                        padding: '4px 10px', borderRadius: '4px', display: 'inline-block', marginBottom: '20px'
                      }}>
                        Schema Map Placeholder
                      </span>
                      <h4 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text)', marginBottom: '8px' }}>
                        {activeModule.title} Diagram
                      </h4>
                      <p style={{ fontSize: '12.5px', color: 'var(--text-muted)', maxWidth: '280px', margin: '0 auto 24px', lineHeight: 1.5 }}>
                        This placeholder represents the architectural schema layout for the {activeModule.title} boundary.
                      </p>

                      {/* Mock visual node connection */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center' }}>
                        <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '6px', padding: '8px 12px', fontSize: '11px', fontWeight: 600 }}>
                          Client Ingress
                        </div>
                        <span style={{ color: '#10b981', fontWeight: 700 }}>──►</span>
                        <div style={{ background: 'rgba(16, 185, 129, 0.06)', border: '1px solid rgba(16, 185, 129, 0.15)', borderRadius: '6px', padding: '8px 12px', fontSize: '11px', fontWeight: 700, color: '#10b981' }}>
                          Core Engine
                        </div>
                        <span style={{ color: '#10b981', fontWeight: 700 }}>──►</span>
                        <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '6px', padding: '8px 12px', fontSize: '11px', fontWeight: 600 }}>
                          DB Commit
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Side: Structural Specifications */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    
                    {/* Purpose */}
                    <div>
                      <h4 style={{ fontSize: '12px', fontWeight: 750, color: '#10b981', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }}>Purpose</h4>
                      <p style={{ fontSize: '13.5px', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                        {activeModule.purpose}
                      </p>
                    </div>

                    {/* Responsibilities */}
                    <div>
                      <h4 style={{ fontSize: '12px', fontWeight: 750, color: '#10b981', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>Core Responsibilities</h4>
                      <ul style={{ listStyleType: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {activeModule.responsibilities.map((resp, rIdx) => (
                          <li key={rIdx} style={{ fontSize: '13px', color: 'var(--text-muted)', display: 'flex', alignItems: 'start', gap: '8px' }}>
                            <span style={{ color: '#10b981', marginTop: '2px' }}>•</span>
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies */}
                    <div>
                      <h4 style={{ fontSize: '12px', fontWeight: 750, color: '#10b981', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>Technologies</h4>
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        {activeModule.technologies.map((tech, tIdx) => (
                          <span key={tIdx} style={{ fontSize: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', color: 'var(--text-dim)', padding: '6px 12px', borderRadius: '6px', fontWeight: 550 }}>
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Interview Talking Points */}
                    <div>
                      <h4 style={{ fontSize: '12px', fontWeight: 750, color: 'var(--accent-2)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>Interview Talking Points</h4>
                      <ul style={{ listStyleType: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {activeModule.talkingPoints.map((point, pIdx) => (
                          <li key={pIdx} style={{ fontSize: '13px', color: 'var(--text-muted)', display: 'flex', alignItems: 'start', gap: '8px' }}>
                            <span style={{ color: 'var(--accent-2)', marginTop: '2px' }}>•</span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Future Improvements */}
                    <div>
                      <h4 style={{ fontSize: '12px', fontWeight: 750, color: 'var(--accent-2)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>Future Improvements</h4>
                      <ul style={{ listStyleType: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {activeModule.improvements.map((imp, iIdx) => (
                          <li key={iIdx} style={{ fontSize: '13px', color: 'var(--text-muted)', display: 'flex', alignItems: 'start', gap: '8px' }}>
                            <span style={{ color: 'var(--accent-2)', marginTop: '2px' }}>•</span>
                            <span>{imp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>

                </div>
              </div>
            </motion.div>
          );
        })()}
      </AnimatePresence>

      {/* Database Design Explorer Section */}
      <section id="database" style={{ padding: '80px 0', borderTop: '1px solid rgba(255,255,255,0.05)', background: 'linear-gradient(180deg, rgba(9, 9, 11, 0.15) 0%, rgba(9, 9, 11, 0.5) 100%)' }}>
        <div className="container" style={{ maxWidth: '1200px' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span style={{ fontSize: '11px', fontWeight: 750, color: '#10b981', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Database Design Explorer</span>
            <h2 style={{ fontSize: '32px', fontWeight: 850, letterSpacing: '-0.02em', color: 'var(--text)', marginTop: '8px', marginBottom: '16px' }}>Database Design Explorer</h2>
            <p style={{ fontSize: '16px', color: 'var(--text-muted)', maxWidth: '800px', margin: '0 auto', lineHeight: 1.5 }}>
              A normalized relational database designed to support secure, scalable, and maintainable financial management operations.
            </p>
          </div>

          {/* ER Diagram + Table Explorer Side-by-Side */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '32px', marginBottom: '48px' }} className="grid-desktop-2">

            {/* Left: ER Diagram Placeholder */}
            <div style={{
              background: 'rgba(24, 24, 27, 0.5)', border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: '16px', padding: '32px', minHeight: '420px', display: 'flex',
              flexDirection: 'column', justifyContent: 'center', alignItems: 'center', position: 'relative',
              overflow: 'hidden'
            }}>
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                backgroundImage: 'radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)',
                backgroundSize: '20px 20px', pointerEvents: 'none'
              }} />
              <div style={{ textAlign: 'center', zIndex: 10 }}>
                <span style={{
                  fontSize: '11px', fontWeight: 750, color: '#10b981', textTransform: 'uppercase',
                  letterSpacing: '0.1em', background: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16, 185, 129, 0.15)',
                  padding: '4px 10px', borderRadius: '4px', display: 'inline-block', marginBottom: '20px'
                }}>
                  ER Diagram Placeholder
                </span>
                <h4 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text)', marginBottom: '8px' }}>
                  Entity Relationship Diagram
                </h4>
                <p style={{ fontSize: '12.5px', color: 'var(--text-muted)', maxWidth: '300px', margin: '0 auto 24px', lineHeight: 1.5 }}>
                  Visualizes the relationships between Users, Expenses, Categories, Budgets, Recurring Expenses, Notifications, Export History, and Audit Records.
                </p>
                {/* Mock ER nodes */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'center' }}>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    {['Users', 'Expenses', 'Categories'].map((t) => (
                      <div key={t} style={{ background: 'rgba(16, 185, 129, 0.06)', border: '1px solid rgba(16, 185, 129, 0.15)', borderRadius: '6px', padding: '6px 12px', fontSize: '11px', fontWeight: 700, color: '#10b981' }}>
                        {t}
                      </div>
                    ))}
                  </div>
                  <span style={{ color: 'rgba(255,255,255,0.12)', fontSize: '20px' }}>│</span>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    {['Budgets', 'Recurring', 'Notifications'].map((t) => (
                      <div key={t} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '6px', padding: '6px 12px', fontSize: '11px', fontWeight: 600 }}>
                        {t}
                      </div>
                    ))}
                  </div>
                  <span style={{ color: 'rgba(255,255,255,0.12)', fontSize: '20px' }}>│</span>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    {['Exports', 'Audit Logs'].map((t) => (
                      <div key={t} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '6px', padding: '6px 12px', fontSize: '11px', fontWeight: 600 }}>
                        {t}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '10px', marginTop: '24px', zIndex: 10 }}>
                <button style={{ background: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16, 185, 129, 0.2)', color: '#10b981', padding: '7px 14px', borderRadius: '6px', fontSize: '11px', fontWeight: 650, cursor: 'pointer' }}>View Diagram</button>
                <button style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', color: 'var(--text-dim)', padding: '7px 14px', borderRadius: '6px', fontSize: '11px', fontWeight: 600, cursor: 'pointer' }}>Download</button>
              </div>
            </div>

            {/* Right: Table Explorer */}
            <div style={{
              background: 'rgba(24, 24, 27, 0.5)', border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: '16px', padding: '28px', display: 'flex', flexDirection: 'column'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
                <h3 style={{ fontSize: '16px', fontWeight: 800, color: '#fff', margin: 0 }}>Table Explorer</h3>
                <div style={{ position: 'relative' }}>
                  <Search size={14} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} />
                  <input
                    type="text"
                    placeholder="Search tables..."
                    value={dbTableSearch}
                    onChange={(e) => setDbTableSearch(e.target.value)}
                    style={{
                      background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)',
                      borderRadius: '8px', padding: '8px 12px 8px 32px', fontSize: '12px', color: '#fff',
                      outline: 'none', width: '180px'
                    }}
                  />
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', overflowY: 'auto', maxHeight: '360px' }}>
                {dbTablesList
                  .filter(t => t.name.toLowerCase().includes(dbTableSearch.toLowerCase()))
                  .map((table, tIdx) => (
                  <motion.div
                    key={tIdx}
                    layout
                    style={{
                      background: 'rgba(9, 9, 11, 0.5)', border: '1px solid rgba(255,255,255,0.04)',
                      borderRadius: '10px', padding: '14px 16px', cursor: 'pointer'
                    }}
                    whileHover={{ borderColor: 'rgba(16, 185, 129, 0.2)' }}
                    onClick={() => setExpandedDbModule(expandedDbModule === tIdx ? null : tIdx)}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Database size={14} style={{ color: '#10b981' }} />
                        <span style={{ fontSize: '13px', fontWeight: 700, color: '#fff' }}>{table.name}</span>
                      </div>
                      <motion.div animate={{ rotate: expandedDbModule === tIdx ? 90 : 0 }} transition={{ duration: 0.2 }}>
                        <ChevronRight size={14} style={{ color: expandedDbModule === tIdx ? '#10b981' : 'var(--text-dim)' }} />
                      </motion.div>
                    </div>
                    <AnimatePresence initial={false}>
                      {expandedDbModule === tIdx && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          style={{ overflow: 'hidden' }}
                        >
                          <p style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.5, margin: '12px 0 12px 0', borderTop: '1px solid rgba(255,255,255,0.04)', paddingTop: '12px' }}>
                            {table.description}
                          </p>
                          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                            {table.columns.map((col, cIdx) => (
                              <span key={cIdx} style={{
                                fontSize: '10.5px', fontFamily: 'monospace', background: 'rgba(16, 185, 129, 0.05)',
                                border: '1px solid rgba(16, 185, 129, 0.1)', color: '#10b981',
                                padding: '3px 8px', borderRadius: '4px'
                              }}>
                                {col}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Database Module Cards Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '20px', marginBottom: '56px' }}>
            {dbModulesList.filter(m => !m.hasTableExplorer && !m.hasDiagram).map((module, idx) => {
              const modKey = idx + 100;
              const isOpen = expandedDbModule === modKey;
              return (
                <motion.div
                  key={modKey}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  style={{
                    background: 'rgba(24, 24, 27, 0.4)', border: isOpen ? `1px solid ${module.color}33` : '1px solid rgba(255,255,255,0.05)',
                    borderRadius: '16px', padding: '24px', cursor: 'pointer', height: 'fit-content'
                  }}
                  onClick={() => setExpandedDbModule(isOpen ? null : modKey)}
                  whileHover={{ y: isOpen ? 0 : -3 }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div style={{
                        width: '28px', height: '28px', borderRadius: '6px', display: 'flex',
                        alignItems: 'center', justifyContent: 'center',
                        background: `${module.color}12`, color: module.color,
                        border: `1px solid ${module.color}25`
                      }}>
                        {module.icon}
                      </div>
                      <h4 style={{ fontSize: '14px', fontWeight: 800, color: '#fff', margin: 0 }}>{module.title}</h4>
                    </div>
                    <motion.div animate={{ rotate: isOpen ? 90 : 0 }} transition={{ duration: 0.2 }}>
                      <ChevronRight size={16} style={{ color: isOpen ? module.color : 'var(--text-dim)' }} />
                    </motion.div>
                  </div>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        style={{ overflow: 'hidden', borderTop: '1px solid rgba(255,255,255,0.04)', paddingTop: '14px', marginTop: '4px' }}
                      >
                        {module.content && (
                          <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: module.details ? '14px' : '0' }}>
                            {module.content}
                          </p>
                        )}
                        {module.details && (
                          <ul style={{ listStyleType: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            {module.details.map((item, dIdx) => (
                              <li key={dIdx} style={{ fontSize: '12.5px', color: 'var(--text-muted)', display: 'flex', alignItems: 'start', gap: '8px' }}>
                                <span style={{ color: module.color, marginTop: '2px' }}>•</span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                        <div style={{ display: 'flex', gap: '8px', marginTop: '16px' }}>
                          <button style={{ background: `${module.color}12`, border: `1px solid ${module.color}30`, color: module.color, padding: '6px 12px', borderRadius: '6px', fontSize: '11px', fontWeight: 650, cursor: 'pointer' }}>View Diagram</button>
                          <button style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', color: 'var(--text-dim)', padding: '6px 12px', borderRadius: '6px', fontSize: '11px', fontWeight: 600, cursor: 'pointer' }}>Expand</button>
                          <button style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', color: 'var(--text-dim)', padding: '6px 12px', borderRadius: '6px', fontSize: '11px', fontWeight: 600, cursor: 'pointer' }}>Download</button>
                        </div>
                      </motion.div>
                    ) : (
                      <p style={{ fontSize: '12px', color: 'var(--text-dim)', margin: 0, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                        {module.content || (module.details ? module.details[0] : '')}
                      </p>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          {/* Footer Quote */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{
              textAlign: 'center', padding: '32px', borderRadius: '12px',
              background: 'linear-gradient(90deg, transparent, rgba(16, 185, 129, 0.03), transparent)',
              borderTop: '1px dashed rgba(255,255,255,0.05)', borderBottom: '1px dashed rgba(255,255,255,0.05)'
            }}
          >
            <p style={{ fontSize: '16px', color: 'var(--text-dim)', fontStyle: 'italic', margin: 0 }}>
              "A well-designed database is the foundation of every reliable software system."
            </p>
          </motion.div>
        </div>
      </section>

      {/* REST API Explorer Section */}
      <section id="api-explorer" style={{ padding: '80px 0', borderTop: '1px solid rgba(255,255,255,0.05)', background: 'rgba(9, 9, 11, 0.3)' }}>
        <div className="container" style={{ maxWidth: '1200px' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <span style={{ fontSize: '11px', fontWeight: 750, color: '#10b981', textTransform: 'uppercase', letterSpacing: '0.15em' }}>REST API Explorer</span>
            <h2 style={{ fontSize: '32px', fontWeight: 850, letterSpacing: '-0.02em', color: 'var(--text)', marginTop: '8px', marginBottom: '16px' }}>REST API Explorer</h2>
            <p style={{ fontSize: '16px', color: 'var(--text-muted)', maxWidth: '800px', margin: '0 auto', lineHeight: 1.5 }}>
              Well-structured REST APIs designed using resource-oriented principles, secure authentication, validation, and consistent response models.
            </p>
          </div>

          {/* Toolbar: Search + Version + Swagger */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', flexWrap: 'wrap', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '11px', fontWeight: 750, background: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16, 185, 129, 0.2)', color: '#10b981', padding: '5px 12px', borderRadius: '6px' }}>API v1</span>
              <span style={{ fontSize: '11px', color: 'var(--text-dim)' }}>{apiGroupsList.reduce((acc, g) => acc + g.endpoints.length, 0)} endpoints</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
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
              <button style={{
                background: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16, 185, 129, 0.2)',
                color: '#10b981', padding: '8px 16px', borderRadius: '6px', fontSize: '12px',
                fontWeight: 650, cursor: 'pointer'
              }}>
                Open Swagger
              </button>
            </div>
          </div>

          {/* API Groups */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '48px' }}>
            {apiGroupsList.map((group, gIdx) => {
              const filteredEndpoints = group.endpoints.filter(ep =>
                apiSearch === '' ||
                ep.path.toLowerCase().includes(apiSearch.toLowerCase()) ||
                ep.method.toLowerCase().includes(apiSearch.toLowerCase()) ||
                ep.purpose.toLowerCase().includes(apiSearch.toLowerCase())
              );
              if (filteredEndpoints.length === 0 && apiSearch !== '') return null;
              const isGroupOpen = expandedApiGroup === gIdx;

              return (
                <motion.div
                  key={gIdx}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: gIdx * 0.04 }}
                  style={{
                    background: 'rgba(24, 24, 27, 0.4)', border: isGroupOpen ? '1px solid rgba(16, 185, 129, 0.15)' : '1px solid rgba(255,255,255,0.05)',
                    borderRadius: '16px', overflow: 'hidden'
                  }}
                >
                  {/* Group Header */}
                  <button
                    onClick={() => setExpandedApiGroup(isGroupOpen ? null : gIdx)}
                    style={{
                      width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                      padding: '20px 24px', background: 'transparent', border: 'none', cursor: 'pointer',
                      borderBottom: isGroupOpen ? '1px solid rgba(255,255,255,0.04)' : 'none'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <h3 style={{ fontSize: '15px', fontWeight: 800, color: '#fff', margin: 0 }}>{group.group}</h3>
                      <span style={{ fontSize: '11px', color: 'var(--text-dim)', background: 'rgba(255,255,255,0.03)', padding: '2px 8px', borderRadius: '4px' }}>
                        {filteredEndpoints.length} endpoint{filteredEndpoints.length !== 1 ? 's' : ''}
                      </span>
                    </div>
                    <motion.div animate={{ rotate: isGroupOpen ? 90 : 0 }} transition={{ duration: 0.2 }}>
                      <ChevronRight size={16} style={{ color: isGroupOpen ? '#10b981' : 'var(--text-dim)' }} />
                    </motion.div>
                  </button>

                  {/* Endpoints */}
                  <AnimatePresence initial={false}>
                    {isGroupOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        style={{ overflow: 'hidden' }}
                      >
                        <div style={{ padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                          {filteredEndpoints.map((ep, eIdx) => {
                            const epKey = `${gIdx}-${eIdx}`;
                            const isEpOpen = expandedApiEndpoint === epKey;
                            const mColor = methodColors[ep.method] || '#888';

                            return (
                              <div
                                key={eIdx}
                                style={{
                                  background: 'rgba(9, 9, 11, 0.5)', border: isEpOpen ? `1px solid ${mColor}40` : '1px solid rgba(255,255,255,0.04)',
                                  borderRadius: '10px', overflow: 'hidden'
                                }}
                              >
                                {/* Endpoint Header */}
                                <button
                                  onClick={() => setExpandedApiEndpoint(isEpOpen ? null : epKey)}
                                  style={{
                                    width: '100%', display: 'flex', alignItems: 'center', gap: '12px',
                                    padding: '14px 16px', background: 'transparent', border: 'none', cursor: 'pointer', textAlign: 'left'
                                  }}
                                >
                                  <span style={{
                                    fontSize: '10px', fontWeight: 800, color: mColor,
                                    background: `${mColor}15`, border: `1px solid ${mColor}30`,
                                    padding: '3px 8px', borderRadius: '4px', minWidth: '52px', textAlign: 'center',
                                    letterSpacing: '0.05em'
                                  }}>
                                    {ep.method}
                                  </span>
                                  <code style={{ fontSize: '12.5px', fontWeight: 600, color: '#fff', fontFamily: 'monospace' }}>{ep.path}</code>
                                  {ep.auth && (
                                    <span style={{ fontSize: '9px', fontWeight: 700, color: '#f59e0b', background: 'rgba(245, 158, 11, 0.08)', border: '1px solid rgba(245, 158, 11, 0.15)', padding: '2px 6px', borderRadius: '3px', marginLeft: 'auto' }}>
                                      AUTH
                                    </span>
                                  )}
                                  <motion.div animate={{ rotate: isEpOpen ? 90 : 0 }} transition={{ duration: 0.15 }} style={{ marginLeft: ep.auth ? '0' : 'auto' }}>
                                    <ChevronRight size={14} style={{ color: isEpOpen ? mColor : 'var(--text-dim)' }} />
                                  </motion.div>
                                </button>

                                {/* Endpoint Details */}
                                <AnimatePresence initial={false}>
                                  {isEpOpen && (
                                    <motion.div
                                      initial={{ height: 0, opacity: 0 }}
                                      animate={{ height: 'auto', opacity: 1 }}
                                      exit={{ height: 0, opacity: 0 }}
                                      transition={{ duration: 0.2 }}
                                      style={{ overflow: 'hidden' }}
                                    >
                                      <div style={{ padding: '0 16px 16px', display: 'flex', flexDirection: 'column', gap: '14px', borderTop: '1px solid rgba(255,255,255,0.04)', paddingTop: '14px' }}>
                                        {/* Description */}
                                        <div>
                                          <h5 style={{ fontSize: '10px', fontWeight: 750, color: '#10b981', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>Description</h5>
                                          <p style={{ fontSize: '12.5px', color: 'var(--text-muted)', margin: 0, lineHeight: 1.4 }}>{ep.purpose}</p>
                                        </div>

                                        {/* Parameters */}
                                        {ep.params && (
                                          <div>
                                            <h5 style={{ fontSize: '10px', fontWeight: 750, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>Request Parameters</h5>
                                            <code style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'monospace' }}>{ep.params}</code>
                                          </div>
                                        )}

                                        {/* Request Body */}
                                        {ep.body && (
                                          <div>
                                            <h5 style={{ fontSize: '10px', fontWeight: 750, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>Request Body</h5>
                                            <pre style={{ fontSize: '11px', color: '#10b981', fontFamily: 'monospace', background: 'rgba(16, 185, 129, 0.04)', border: '1px solid rgba(16, 185, 129, 0.08)', borderRadius: '6px', padding: '10px 12px', margin: 0, whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>
                                              {ep.body}
                                            </pre>
                                          </div>
                                        )}

                                        {/* Response */}
                                        <div>
                                          <h5 style={{ fontSize: '10px', fontWeight: 750, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>Response Example</h5>
                                          <pre style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'monospace', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '6px', padding: '10px 12px', margin: 0, whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>
                                            {ep.response}
                                          </pre>
                                        </div>

                                        {/* Status Codes */}
                                        <div>
                                          <h5 style={{ fontSize: '10px', fontWeight: 750, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }}>Status Codes</h5>
                                          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                                            {ep.statuses.map((s, sIdx) => (
                                              <span key={sIdx} style={{ fontSize: '10px', fontFamily: 'monospace', background: s.startsWith('2') ? 'rgba(34,197,94,0.06)' : s.startsWith('4') ? 'rgba(239,68,68,0.06)' : 'rgba(255,255,255,0.03)', border: s.startsWith('2') ? '1px solid rgba(34,197,94,0.15)' : s.startsWith('4') ? '1px solid rgba(239,68,68,0.15)' : '1px solid rgba(255,255,255,0.08)', color: s.startsWith('2') ? '#22c55e' : s.startsWith('4') ? '#ef4444' : 'var(--text-dim)', padding: '3px 8px', borderRadius: '4px' }}>
                                                {s}
                                              </span>
                                            ))}
                                          </div>
                                        </div>

                                        {/* Validation */}
                                        {ep.validation && ep.validation.length > 0 && (
                                          <div>
                                            <h5 style={{ fontSize: '10px', fontWeight: 750, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }}>Validation Rules</h5>
                                            <ul style={{ listStyleType: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                              {ep.validation.map((v, vIdx) => (
                                                <li key={vIdx} style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                  <span style={{ color: '#f59e0b' }}>•</span> {v}
                                                </li>
                                              ))}
                                            </ul>
                                          </div>
                                        )}

                                        {/* Errors */}
                                        {ep.errors && ep.errors.length > 0 && (
                                          <div>
                                            <h5 style={{ fontSize: '10px', fontWeight: 750, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }}>Common Error Responses</h5>
                                            <ul style={{ listStyleType: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                              {ep.errors.map((err, errIdx) => (
                                                <li key={errIdx} style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                  <span style={{ color: '#ef4444' }}>•</span> {err}
                                                </li>
                                              ))}
                                            </ul>
                                          </div>
                                        )}
                                      </div>
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </div>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          {/* Engineering Notes */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            style={{
              background: 'rgba(24, 24, 27, 0.4)', border: '1px solid rgba(255,255,255,0.05)',
              borderRadius: '16px', padding: '24px', marginBottom: '48px'
            }}
          >
            <h4 style={{ fontSize: '13px', fontWeight: 800, color: '#fff', marginBottom: '14px' }}>Engineering Notes</h4>
            <ul style={{ listStyleType: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {apiEngineeringNotes.map((note, nIdx) => (
                <li key={nIdx} style={{ fontSize: '12.5px', color: 'var(--text-muted)', display: 'flex', alignItems: 'start', gap: '8px' }}>
                  <span style={{ color: '#10b981', marginTop: '2px' }}>•</span>
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Bottom Quote */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{
              textAlign: 'center', padding: '32px', borderRadius: '12px',
              background: 'linear-gradient(90deg, transparent, rgba(16, 185, 129, 0.03), transparent)',
              borderTop: '1px dashed rgba(255,255,255,0.05)', borderBottom: '1px dashed rgba(255,255,255,0.05)'
            }}
          >
            <p style={{ fontSize: '16px', color: 'var(--text-dim)', fontStyle: 'italic', margin: 0 }}>
              &ldquo;A well-designed API is a contract that enables software to evolve without breaking.&rdquo;
            </p>
          </motion.div>
        </div>
      </section>

      {/* Interactive Product Preview Section */}
      <section id="product-preview" style={{ padding: '80px 0', borderTop: '1px solid rgba(255,255,255,0.05)', background: 'linear-gradient(180deg, rgba(9,9,11,0.2) 0%, rgba(9,9,11,0.6) 100%)' }}>
        <div className="container" style={{ maxWidth: '1200px' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span style={{ fontSize: '11px', fontWeight: 750, color: '#10b981', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Product Walkthrough</span>
            <h2 style={{ fontSize: '32px', fontWeight: 850, letterSpacing: '-0.02em', color: 'var(--text)', marginTop: '8px', marginBottom: '16px' }}>Interactive Product Preview</h2>
            <p style={{ fontSize: '16px', color: 'var(--text-muted)', maxWidth: '800px', margin: '0 auto', lineHeight: 1.5 }}>
              Explore the major modules of the Smart Expense Tracker through an interactive product walkthrough demonstrating real-world financial management workflows.
            </p>
          </div>

          {/* Laptop Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{ maxWidth: '900px', margin: '0 auto 40px' }}
          >
            {/* Laptop Top Bezel */}
            <div style={{
              background: 'linear-gradient(180deg, #2a2a2e, #1e1e22)',
              borderRadius: '16px 16px 0 0', padding: '10px 16px',
              display: 'flex', alignItems: 'center', gap: '6px',
              borderTop: '1px solid rgba(255,255,255,0.08)',
              borderLeft: '1px solid rgba(255,255,255,0.06)',
              borderRight: '1px solid rgba(255,255,255,0.06)'
            }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ff5f57' }} />
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#febd2e' }} />
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#27c840' }} />
              <div style={{ flex: 1, textAlign: 'center' }}>
                <span style={{ fontSize: '11px', color: 'var(--text-dim)', fontFamily: 'monospace' }}>
                  Smart Expense Tracker — {productScreens[activePreviewTab].tab}
                </span>
              </div>
            </div>

            {/* Laptop Screen */}
            <div style={{
              background: '#0c0c0f', border: '1px solid rgba(255,255,255,0.06)',
              borderTop: 'none', minHeight: '420px', position: 'relative', overflow: 'hidden'
            }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePreviewTab}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.3 }}
                  style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '24px' }}
                >
                  {/* Screen Header */}
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                      <div style={{
                        width: '8px', height: '8px', borderRadius: '50%',
                        background: productScreens[activePreviewTab].color,
                        boxShadow: `0 0 8px ${productScreens[activePreviewTab].color}60`
                      }} />
                      <span style={{ fontSize: '11px', fontWeight: 750, color: productScreens[activePreviewTab].color, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                        {productScreens[activePreviewTab].tab} Module
                      </span>
                    </div>
                    <h3 style={{ fontSize: '22px', fontWeight: 800, color: '#fff', margin: '0 0 8px' }}>
                      {productScreens[activePreviewTab].title}
                    </h3>
                    <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0, lineHeight: 1.5, maxWidth: '600px' }}>
                      {productScreens[activePreviewTab].description}
                    </p>
                  </div>

                  {/* Mock UI Elements */}
                  <div style={{
                    background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)',
                    borderRadius: '12px', padding: '20px', minHeight: '160px', position: 'relative',
                    display: 'flex', flexDirection: 'column', gap: '12px'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                      <span style={{ fontSize: '10px', fontWeight: 700, color: productScreens[activePreviewTab].color, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                        Screenshot Placeholder
                      </span>
                      <span style={{
                        fontSize: '9px', fontWeight: 650, color: 'var(--text-dim)',
                        background: 'rgba(255,255,255,0.03)', padding: '3px 8px', borderRadius: '4px',
                        border: '1px solid rgba(255,255,255,0.05)'
                      }}>
                        Reserved for actual screenshot
                      </span>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '10px' }}>
                      {productScreens[activePreviewTab].mockElements.map((el, elIdx) => (
                        <motion.div
                          key={`${activePreviewTab}-${elIdx}`}
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.25, delay: elIdx * 0.08 }}
                          style={{
                            background: `${productScreens[activePreviewTab].color}08`,
                            border: `1px solid ${productScreens[activePreviewTab].color}18`,
                            borderRadius: '8px', padding: '12px 14px', fontSize: '12.5px',
                            fontWeight: 600, color: 'var(--text-muted)', fontFamily: 'monospace'
                          }}
                        >
                          {el}
                        </motion.div>
                      ))}
                    </div>
                    {/* Grid pattern overlay */}
                    <div style={{
                      position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                      backgroundImage: 'radial-gradient(rgba(255,255,255,0.015) 1px, transparent 1px)',
                      backgroundSize: '24px 24px', pointerEvents: 'none', borderRadius: '12px'
                    }} />
                  </div>

                  {/* Metadata Grid */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
                    {/* Features */}
                    <div>
                      <h5 style={{ fontSize: '10px', fontWeight: 750, color: '#10b981', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>Key Features</h5>
                      <ul style={{ listStyleType: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        {productScreens[activePreviewTab].features.map((f, fIdx) => (
                          <li key={fIdx} style={{ fontSize: '11.5px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <span style={{ color: productScreens[activePreviewTab].color }}>•</span> {f}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies */}
                    <div>
                      <h5 style={{ fontSize: '10px', fontWeight: 750, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>Technologies Used</h5>
                      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                        {productScreens[activePreviewTab].technologies.map((t, tIdx) => (
                          <span key={tIdx} style={{
                            fontSize: '10px', fontWeight: 650, background: 'rgba(255,255,255,0.03)',
                            border: '1px solid rgba(255,255,255,0.06)', color: 'var(--text-muted)',
                            padding: '3px 8px', borderRadius: '4px'
                          }}>
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Engineering Concepts */}
                    <div>
                      <h5 style={{ fontSize: '10px', fontWeight: 750, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>Engineering Concepts</h5>
                      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                        {productScreens[activePreviewTab].concepts.map((c, cIdx) => (
                          <span key={cIdx} style={{
                            fontSize: '10px', fontWeight: 650,
                            background: `${productScreens[activePreviewTab].color}08`,
                            border: `1px solid ${productScreens[activePreviewTab].color}15`,
                            color: productScreens[activePreviewTab].color,
                            padding: '3px 8px', borderRadius: '4px'
                          }}>
                            {c}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Laptop Bottom Bezel */}
            <div style={{
              background: 'linear-gradient(180deg, #1e1e22, #2a2a2e)',
              borderRadius: '0 0 16px 16px', padding: '8px',
              borderBottom: '1px solid rgba(255,255,255,0.06)',
              borderLeft: '1px solid rgba(255,255,255,0.06)',
              borderRight: '1px solid rgba(255,255,255,0.06)'
            }}>
              <div style={{ width: '60px', height: '4px', borderRadius: '2px', background: 'rgba(255,255,255,0.08)', margin: '0 auto' }} />
            </div>

            {/* Laptop Stand */}
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <div style={{
                width: '180px', height: '3px', borderRadius: '0 0 4px 4px',
                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.04), transparent)'
              }} />
            </div>
          </motion.div>

          {/* Navigation Tabs */}
          <div style={{
            display: 'flex', justifyContent: 'center', gap: '4px', flexWrap: 'wrap',
            marginBottom: '40px', padding: '6px',
            background: 'rgba(24, 24, 27, 0.4)', borderRadius: '12px',
            border: '1px solid rgba(255,255,255,0.05)', maxWidth: '720px', margin: '0 auto 40px'
          }}>
            {productScreens.map((screen, sIdx) => (
              <button
                key={sIdx}
                onClick={() => setActivePreviewTab(sIdx)}
                style={{
                  padding: '8px 16px', borderRadius: '8px', fontSize: '12px', fontWeight: 650,
                  border: 'none', cursor: 'pointer', transition: 'all 0.2s ease',
                  background: activePreviewTab === sIdx ? `${screen.color}18` : 'transparent',
                  color: activePreviewTab === sIdx ? screen.color : 'var(--text-dim)',
                  borderBottom: activePreviewTab === sIdx ? `2px solid ${screen.color}` : '2px solid transparent'
                }}
              >
                {screen.tab}
              </button>
            ))}
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginBottom: '56px', flexWrap: 'wrap' }}>
            <button style={{
              background: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16, 185, 129, 0.2)',
              color: '#10b981', padding: '10px 20px', borderRadius: '8px', fontSize: '12px',
              fontWeight: 700, cursor: 'pointer'
            }}>
              View Full Screen
            </button>
            <button style={{
              background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)',
              color: 'var(--text-muted)', padding: '10px 20px', borderRadius: '8px', fontSize: '12px',
              fontWeight: 600, cursor: 'pointer'
            }}>
              Open Case Study
            </button>
            <button style={{
              background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)',
              color: 'var(--text-muted)', padding: '10px 20px', borderRadius: '8px', fontSize: '12px',
              fontWeight: 600, cursor: 'pointer'
            }}>
              View Architecture
            </button>
          </div>

          {/* Footer Quote */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{
              textAlign: 'center', padding: '32px', borderRadius: '12px',
              background: 'linear-gradient(90deg, transparent, rgba(16, 185, 129, 0.03), transparent)',
              borderTop: '1px dashed rgba(255,255,255,0.05)', borderBottom: '1px dashed rgba(255,255,255,0.05)'
            }}
          >
            <p style={{ fontSize: '16px', color: 'var(--text-dim)', fontStyle: 'italic', margin: 0 }}>
              &ldquo;Beautiful interfaces attract users. Well-designed workflows keep them coming back.&rdquo;
            </p>
          </motion.div>
        </div>
      </section>

      {/* Engineering Challenges & Trade-offs Section */}
      <section id="challenges" style={{ padding: '80px 0', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container" style={{ maxWidth: '1200px' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span style={{ fontSize: '11px', fontWeight: 750, color: '#10b981', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Engineering Depth</span>
            <h2 style={{ fontSize: '32px', fontWeight: 850, letterSpacing: '-0.02em', color: 'var(--text)', marginTop: '8px', marginBottom: '16px' }}>Engineering Challenges &amp; Trade-offs</h2>
            <p style={{ fontSize: '16px', color: 'var(--text-muted)', maxWidth: '800px', margin: '0 auto', lineHeight: 1.5 }}>
              Building production-ready software requires balancing performance, maintainability, scalability, and user experience. These are the key engineering decisions made during development.
            </p>
          </div>

          {/* Challenge Cards Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '20px', marginBottom: '56px' }}>
            {engineeringChallenges.map((ch, cIdx) => {
              const isOpen = expandedChallenge === cIdx;
              return (
                <motion.div
                  key={cIdx}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: cIdx * 0.06 }}
                  style={{
                    background: isOpen ? 'rgba(24, 24, 27, 0.55)' : 'rgba(24, 24, 27, 0.4)',
                    border: isOpen ? `1px solid ${ch.color}30` : '1px solid rgba(255,255,255,0.05)',
                    borderRadius: '16px', padding: '24px', cursor: 'pointer', height: 'fit-content',
                    transition: 'border-color 0.3s ease'
                  }}
                  onClick={() => setExpandedChallenge(isOpen ? null : cIdx)}
                  whileHover={{ y: isOpen ? 0 : -3 }}
                >
                  {/* Card Header */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{
                        width: '32px', height: '32px', borderRadius: '8px', display: 'flex',
                        alignItems: 'center', justifyContent: 'center',
                        background: `${ch.color}12`, color: ch.color,
                        border: `1px solid ${ch.color}25`, fontSize: '11px', fontWeight: 800
                      }}>
                        {ch.num}
                      </div>
                      <div>
                        <h4 style={{ fontSize: '14px', fontWeight: 800, color: '#fff', margin: 0 }}>{ch.label}</h4>
                      </div>
                    </div>
                    <motion.div animate={{ rotate: isOpen ? 90 : 0 }} transition={{ duration: 0.2 }}>
                      <ChevronRight size={16} style={{ color: isOpen ? ch.color : 'var(--text-dim)' }} />
                    </motion.div>
                  </div>

                  {/* Collapsed: Challenge preview */}
                  {!isOpen && (
                    <p style={{ fontSize: '12.5px', color: 'var(--text-dim)', margin: 0, lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {ch.challenge}
                    </p>
                  )}

                  {/* Expanded: Full content */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        style={{ overflow: 'hidden' }}
                      >
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', borderTop: '1px solid rgba(255,255,255,0.04)', paddingTop: '16px' }}>
                          {/* Challenge */}
                          <div>
                            <h5 style={{ fontSize: '10px', fontWeight: 750, color: ch.color, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>Challenge</h5>
                            <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0, lineHeight: 1.5 }}>{ch.challenge}</p>
                          </div>

                          {/* Why it was difficult */}
                          <div>
                            <h5 style={{ fontSize: '10px', fontWeight: 750, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>Why It Was Difficult</h5>
                            <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0, lineHeight: 1.5 }}>{ch.difficulty}</p>
                          </div>

                          {/* Solution */}
                          <div>
                            <h5 style={{ fontSize: '10px', fontWeight: 750, color: '#10b981', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>Solution</h5>
                            <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0, lineHeight: 1.5 }}>{ch.solution}</p>
                          </div>

                          {/* Trade-off */}
                          <div style={{
                            background: 'rgba(245, 158, 11, 0.04)', border: '1px solid rgba(245, 158, 11, 0.1)',
                            borderRadius: '8px', padding: '12px'
                          }}>
                            <h5 style={{ fontSize: '10px', fontWeight: 750, color: '#f59e0b', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>Trade-off</h5>
                            <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0, lineHeight: 1.5 }}>{ch.tradeoff}</p>
                          </div>

                          {/* What I Learned */}
                          <div style={{
                            background: 'rgba(16, 185, 129, 0.04)', border: '1px solid rgba(16, 185, 129, 0.1)',
                            borderRadius: '8px', padding: '12px'
                          }}>
                            <h5 style={{ fontSize: '10px', fontWeight: 750, color: '#10b981', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>What I Learned</h5>
                            <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0, lineHeight: 1.5, fontStyle: 'italic' }}>{ch.learned}</p>
                          </div>

                          {/* Interview Talking Points */}
                          <div>
                            <h5 style={{ fontSize: '10px', fontWeight: 750, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>Interview Talking Points</h5>
                            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                              {ch.talkingPoints.map((tp, tpIdx) => (
                                <span key={tpIdx} style={{
                                  fontSize: '10px', fontWeight: 650,
                                  background: `${ch.color}08`, border: `1px solid ${ch.color}18`,
                                  color: ch.color, padding: '4px 10px', borderRadius: '4px'
                                }}>
                                  {tp}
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

          {/* Footer Quote */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{
              textAlign: 'center', padding: '32px', borderRadius: '12px',
              background: 'linear-gradient(90deg, transparent, rgba(16, 185, 129, 0.03), transparent)',
              borderTop: '1px dashed rgba(255,255,255,0.05)', borderBottom: '1px dashed rgba(255,255,255,0.05)'
            }}
          >
            <p style={{ fontSize: '16px', color: 'var(--text-dim)', fontStyle: 'italic', margin: 0 }}>
              &ldquo;The best engineering decisions are the ones that make future development easier.&rdquo;
            </p>
          </motion.div>
        </div>
      </section>

      {/* Live Features Section (Interactive Mockup) */}
      <section id="features" style={{ padding: '80px 0', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container" style={{ maxWidth: '1200px' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span style={{ fontSize: '11px', fontWeight: 750, color: '#10b981', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Interactive Preview</span>
            <h2 style={{ fontSize: '32px', fontWeight: 850, letterSpacing: '-0.02em', color: 'var(--text)', marginTop: '8px' }}>Live Core Features</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '32px', alignItems: 'center' }} className="grid-desktop-2">
            {/* Left: Tab controls */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { id: 'tracking', label: 'Expense Ingestion & Tracking', icon: <Wallet size={16} />, desc: 'Real-time transaction posting with tags.' },
                { id: 'budgets', label: 'Intelligent Budgeting & Limits', icon: <TrendingUp size={16} />, desc: 'Spend limits with threshold alerts.' },
                { id: 'recurring', label: 'Automated Transactions Queue', icon: <RefreshCw size={16} />, desc: 'Auto recurring subscription billing.' },
                { id: 'analytics', label: 'Interactive Analytics & Insights', icon: <PieChart size={16} />, desc: 'Circular aggregate dashboards.' }
              ].map((tab) => {
                const isActive = activeFeature === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveFeature(tab.id as any)}
                    style={{
                      background: isActive ? 'rgba(16, 185, 129, 0.05)' : 'transparent',
                      border: isActive ? '1px solid rgba(16, 185, 129, 0.2)' : '1px solid rgba(255,255,255,0.05)',
                      borderRadius: '12px', padding: '16px 20px', display: 'flex', alignItems: 'start',
                      gap: '16px', cursor: 'pointer', textAlign: 'left', width: '100%', transition: 'all 0.2s'
                    }}
                  >
                    <div style={{
                      width: '32px', height: '32px', borderRadius: '6px', display: 'flex',
                      alignItems: 'center', justifyContent: 'center', background: isActive ? 'rgba(16, 185, 129, 0.1)' : 'rgba(255,255,255,0.02)',
                      color: isActive ? '#10b981' : 'var(--text-dim)', border: isActive ? '1px solid rgba(16, 185, 129, 0.15)' : '1px solid rgba(255,255,255,0.04)'
                    }}>
                      {tab.icon}
                    </div>
                    <div>
                      <div style={{ fontSize: '14.5px', fontWeight: 750, color: isActive ? '#fff' : 'var(--text)' }}>{tab.label}</div>
                      <div style={{ fontSize: '12.5px', color: 'var(--text-muted)', marginTop: '4px' }}>{tab.desc}</div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right: Mockup container */}
            <div style={{
              background: 'rgba(24, 24, 27, 0.4)', border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: '16px', padding: '32px', minHeight: '320px', display: 'flex',
              flexDirection: 'column', justifyContent: 'center', position: 'relative'
            }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeFeature}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                >
                  <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#fff', marginBottom: '8px' }}>
                    {featuresData[activeFeature].title}
                  </h3>
                  <p style={{ fontSize: '13.5px', color: 'var(--text-muted)', lineHeight: 1.5, marginBottom: '20px' }}>
                    {featuresData[activeFeature].desc}
                  </p>
                  {featuresData[activeFeature].demo}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Stack Section */}
      <section id="tech" style={{ padding: '80px 0', borderTop: '1px solid rgba(255,255,255,0.05)', background: 'rgba(9, 9, 11, 0.3)' }}>
        <div className="container" style={{ maxWidth: '1200px' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span style={{ fontSize: '11px', fontWeight: 750, color: '#10b981', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Technology</span>
            <h2 style={{ fontSize: '32px', fontWeight: 850, letterSpacing: '-0.02em', color: 'var(--text)', marginTop: '8px' }}>System Architecture Stack</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '32px' }} className="grid-desktop-2-1fr-2fr">
            {/* Sidebar selection */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }} className="flex-row-mobile">
              {[
                { id: 'backend', label: 'Backend Server' },
                { id: 'frontend', label: 'Frontend Interface' },
                { id: 'database', label: 'Relational Database' },
                { id: 'devops', label: 'DevOps & Orchestration' }
              ].map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveTechCategory(category.id as any)}
                  style={{
                    background: activeTechCategory === category.id ? 'rgba(16, 185, 129, 0.05)' : 'transparent',
                    border: activeTechCategory === category.id ? '1px solid rgba(16, 185, 129, 0.2)' : '1px solid rgba(255,255,255,0.05)',
                    color: activeTechCategory === category.id ? '#10b981' : 'var(--text)',
                    borderRadius: '8px', padding: '12px 18px', cursor: 'pointer',
                    fontSize: '13.5px', fontWeight: 650, textAlign: 'left', width: '100%', transition: 'all 0.15s'
                  }}
                >
                  {category.label}
                </button>
              ))}
            </div>

            {/* Tech badges box */}
            <div style={{
              background: 'rgba(24, 24, 27, 0.4)', border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: '16px', padding: '36px', display: 'flex', flexDirection: 'column',
              justifyContent: 'center'
            }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTechCategory}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <h3 style={{ fontSize: '17px', fontWeight: 800, color: 'var(--text)', marginBottom: '20px' }}>
                    {techCategories[activeTechCategory].title}
                  </h3>
                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    {techCategories[activeTechCategory].tech.map((t, idx) => (
                      <span
                        key={idx}
                        style={{
                          fontSize: '13px', fontWeight: 600, color: '#fff',
                          background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)',
                          padding: '8px 16px', borderRadius: '8px'
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Metrics Section */}
      <section id="metrics" style={{ padding: '80px 0', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container" style={{ maxWidth: '1200px' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <span style={{ fontSize: '11px', fontWeight: 750, color: '#10b981', textTransform: 'uppercase', letterSpacing: '0.15em' }}>Performance</span>
            <h2 style={{ fontSize: '32px', fontWeight: 850, letterSpacing: '-0.02em', color: 'var(--text)', marginTop: '8px' }}>Benchmark Metrics</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            {[
              { val: '< 120ms', label: 'Average REST API Response Time', desc: 'Optimized stateless controller-service-repository database roundtrips.' },
              { val: '< 50ms', label: 'Analytical Query Execution Time', desc: 'Indexed analytical aggregate query execution latency in PostgreSQL.' },
              { val: '10,000+', label: 'Supported Transactions Limit', desc: 'Designed to scale up to tens of thousands of ledger records per workspace.' }
            ].map((metric, idx) => (
              <div
                key={idx}
                style={{
                  background: 'rgba(24, 24, 27, 0.4)', border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: '16px', padding: '32px', textAlign: 'center'
                }}
              >
                <div style={{
                  fontSize: '44px', fontWeight: 900, color: '#10b981', letterSpacing: '-0.03em',
                  fontFamily: 'var(--font-mono)', marginBottom: '12px'
                }}>
                  {metric.val}
                </div>
                <h4 style={{ fontSize: '14.5px', fontWeight: 750, color: 'var(--text)', marginBottom: '8px' }}>{metric.label}</h4>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.5 }}>{metric.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Banner */}
      <section style={{ padding: '60px 0', borderTop: '1px solid rgba(255,255,255,0.05)', background: 'linear-gradient(180deg, rgba(9, 9, 11, 0.2) 0%, rgba(16, 185, 129, 0.02) 100%)' }}>
        <div className="container" style={{ maxWidth: '800px', textAlign: 'center' }}>
          <p style={{ fontSize: '18px', color: 'var(--text-dim)', fontStyle: 'italic', lineHeight: 1.6, marginBottom: '0' }}>
            "Managing money is not just about tracking expenses—it's about understanding financial behavior and making smarter decisions."
          </p>
        </div>
      </section>

      {/* Call-to-Action Buttons */}
      <section style={{ padding: '60px 0', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container" style={{ maxWidth: '1200px', textAlign: 'center' }}>
          <div style={{ background: 'rgba(24, 24, 27, 0.4)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '16px', padding: '48px 32px' }}>
            <h3 style={{ fontSize: '24px', fontWeight: 850, color: '#fff', marginBottom: '16px' }}>Ready to Explore the Smart Expense Tracker Code?</h3>
            <p style={{ fontSize: '14.5px', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto 32px', lineHeight: 1.5 }}>
              Check out the clean architecture implementation on GitHub, including the Spring Boot REST API code and React dashboard.
            </p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a href="https://github.com/saipranav22-commits" target="_blank" rel="noopener noreferrer" style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '14px 28px',
                borderRadius: '8px', background: '#10b981', color: '#09090b', fontWeight: 700,
                fontSize: '13.5px', textDecoration: 'none', border: 'none', cursor: 'pointer',
                boxShadow: '0 4px 20px rgba(16, 185, 129, 0.25)', transition: 'all 0.2s'
              }} className="btn-primary-glow">
                <GitBranch size={16} /> View Code on GitHub
              </a>
              <Link href="/" style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '14px 28px',
                borderRadius: '8px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)',
                color: 'var(--text)', fontWeight: 600, fontSize: '13.5px', textDecoration: 'none', cursor: 'pointer'
              }}>
                <ArrowLeft size={16} /> Return to Portfolio
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
