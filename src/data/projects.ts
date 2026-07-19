export interface BuildLog {
  date: string;
  title: string;
  description: string;
}

export interface Decision {
  question: string;
  choice: string;
  alternatives: string[];
  reasoning: string;
}

export interface Challenge {
  title: string;
  description: string;
  resolution: string;
  learned: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  status: "online" | "building" | "maintenance";
  featured: boolean;
  tech: string[];
  inDevelopment?: string[];
  planned?: string[];
  tags: string[];
  heroColor: string;
  problemStatement: string;
  solution: string;
  buildLogs: BuildLog[];
  decisions: Decision[];
  challenges: Challenge[];
  futureImprovements: string[];
  securityFeatures: string[];
  metrics: { label: string; value: string }[];
  githubUrl: string;
  liveUrl?: string;
  startDate: string;
  endDate?: string;
}

export const projects: Project[] = [
  {
    id: "1",
    slug: "zero-trust-platform",
    title: "AI-Powered Zero Trust Data Protection Platform",
    tagline: "A next-generation data protection platform implementing zero-trust principles and machine learning threat detection",
    status: "building",
    featured: true,
    tech: ["Java", "Spring Boot", "Spring Security", "JWT", "PostgreSQL", "Docker", "Docker Compose"],
    inDevelopment: ["Apache Kafka — Live Auditing", "Redis — Token Blacklist", "Gemini AI — Incident Copilot"],
    planned: ["AWS Deployment"],
    tags: ["Backend", "Security", "AI/ML"],
    heroColor: "from-blue-600 to-indigo-900",
    problemStatement: "Traditional network-perimeter security models fail once an adversary bypasses the firewall. Data protection requires a Zero Trust posture where every data access request is authenticated, authorized, and continuously monitored.",
    solution: "Developing a security gateway architecture with Spring Boot. Features role-based and attribute-based access control (RBAC/ABAC), token rotation, live event stream logging via Kafka, and ML anomaly detection to flag statistically irregular access patterns.",
    buildLogs: [
      { date: "Phase 1", title: "Architecture & Security Model", description: "Design Zero Trust data path, user schemas, and OAuth2 security configuration." }
    ],
    decisions: [
      {
        question: "Why select Kafka for security logging?",
        choice: "Apache Kafka",
        alternatives: ["RabbitMQ", "Direct DB Write"],
        reasoning: "Security audits require non-blocking, immutable high-throughput ingestion. Kafka decouples request execution from compliance logging."
      }
    ],
    challenges: [
      {
        title: "Establishing Context-Aware Authorization Policies",
        description: "RBAC alone does not prevent access based on anomalous time-of-day or location vectors.",
        resolution: "Integrated Attribute-Based Access Control (ABAC) dynamically filtering requests using real-time attributes.",
        learned: "Access context is as critical as static permissions."
      }
    ],
    futureImprovements: ["Distributed threat intelligence integration", "Argon2 key wrapping"],
    securityFeatures: ["OAuth2 with JWT token rotation", "Timing-safe hashing", "CORS/CSRF defense", "Context-based filters"],
    metrics: [
      { label: "Token Validation Latency", value: "Coming Soon" },
      { label: "Anomaly Pipeline Delay", value: "Coming Soon" },
    ],
    githubUrl: "https://github.com/saipranav22-commits/zero-trust-platform",
    startDate: "2024-05",
  },
  {
    id: "2",
    slug: "smart-expense-tracker",
    title: "Smart Expense Tracker",
    tagline: "A production-ready personal finance platform with intelligent budgeting, automated recurring transactions, and interactive analytics.",
    status: "online",
    featured: true,
    tech: ["Java 21", "Spring Boot", "Spring Security", "React", "PostgreSQL", "REST APIs", "Docker", "JPA / Hibernate", "Maven"],
    inDevelopment: [],
    planned: ["Bank Integration", "AI Expense Categorization"],
    tags: ["Backend", "Full Stack", "Finance", "REST API", "Spring Boot", "PostgreSQL", "React", "Docker", "JWT", "Analytics"],
    heroColor: "from-emerald-600 to-teal-900",
    problemStatement: "Personal finance apps are either too complex or too simple. I wanted a developer-built tool that shows spending patterns with real analytics, not just bar charts.",
    solution: "A full-stack app with a Spring Boot REST API and React frontend. Features multi-currency support, category budgets, recurring transaction detection, and a monthly spending heatmap.",
    buildLogs: [
      { date: "Phase 1", title: "Project Setup & DB Schema", description: "Design finance schemas: users, accounts, budgets, transactions, recurring rules." }
    ],
    decisions: [
      {
        question: "Why PostgreSQL over MongoDB?",
        choice: "PostgreSQL",
        alternatives: ["MongoDB", "MySQL"],
        reasoning: "Relational integrity, ACID compliance, and robust analytical functions make PostgreSQL ideal for financial transactions."
      }
    ],
    challenges: [
      {
        title: "Handling timezone drift in recurring transactions",
        description: "Automated cron jobs executed at wrong times depending on server location.",
        resolution: "Stored all transaction timestamps in UTC and processed rules with dynamic time offsets.",
        learned: "Always normalize time attributes to UTC at the persistence boundary."
      }
    ],
    futureImprovements: ["AI expense categorizer", "Plaid bank integration"],
    securityFeatures: ["Spring Security REST filter chain", "JWT Authentication", "BCrypt hashing"],
    metrics: [
      { label: "Avg API Response", value: "< 120ms" },
      { label: "Analytics Query", value: "< 50ms" }
    ],
    githubUrl: "https://github.com/saipranav22-commits",
    startDate: "2024-03"
  },
  {
    id: "3",
    slug: "auth-system",
    title: "Secure User Authentication System",
    tagline: "A production-inspired authentication platform implementing Spring Security, JWT Authentication, Refresh Token Rotation, Email Verification, and RBAC.",
    status: "online",
    featured: true,
    tech: ["Java 21", "Spring Boot", "Spring Security", "Spring Data JPA", "Hibernate", "JWT", "BCrypt", "PostgreSQL", "JavaMail", "REST APIs", "Validation", "DTO Pattern"],
    inDevelopment: [],
    planned: ["Redis Token Revocation", "Multi-Factor Authentication (MFA)", "OAuth2 Social Login"],
    tags: ["Spring Security", "JWT", "BCrypt", "Spring Boot", "REST APIs"],
    heroColor: "from-violet-600 to-indigo-900",
    problemStatement: "Many beginner applications implement authentication using insecure practices such as plain-text passwords, server-side sessions, or missing authorization controls. These implementations are difficult to scale and expose applications to unnecessary security risks.",
    solution: "The application provides secure user registration, email verification, JWT-based authentication, refresh token rotation, role-based authorization, password reset functionality, logout support, and protected REST APIs using Spring Security.",
    buildLogs: [
      { date: "Phase 1", title: "Project Setup & Security Chain", description: "Design configuration filter paths and token algorithms." }
    ],
    decisions: [
      {
        question: "Why JWT for auth?",
        choice: "JWT",
        alternatives: ["Sessions", "OAuth2 Opaque"],
        reasoning: "JWT enables stateless scalability."
      }
    ],
    challenges: [
      {
        title: "Preventing token leakage exploits",
        description: "Bearer tokens are susceptible to replay attacks if compromised.",
        resolution: "Shortened access token expiry and implemented refresh token rotation.",
        learned: "Minimizing token lifetimes bounds the exposure window."
      }
    ],
    futureImprovements: ["OAuth2 Login", "Multi-Factor Authentication (MFA)", "Redis Token Blacklisting", "API Rate Limiting", "Audit Logging"],
    securityFeatures: ["JWT Authentication", "Refresh Token Rotation", "BCrypt Hashing", "Email Verification"],
    metrics: [
      { label: "Token Validation Latency", value: "< 5ms" },
      { label: "Password Salt Cost", value: "BCrypt 10" }
    ],
    githubUrl: "https://github.com/saipranav22-commits",
    startDate: "2024-01"
  },
  {
    id: "4",
    slug: "rfid-packaging",
    title: "RFID Returnable Packaging Monitoring System",
    tagline: "An IoT-enabled industrial asset tracking platform that automates the monitoring of returnable packaging boxes using RFID technology, wireless communication, REST APIs, and real-time web dashboards.",
    status: "online",
    featured: false,
    tech: ["React", "REST APIs", "Node.js", "Express", "MongoDB", "ESP8266", "MFRC522", "RFID", "Socket.IO", "Arduino IDE"],
    inDevelopment: [],
    planned: ["AWS IoT Core Integration", "MQTT Protocol Support"],
    tags: ["IoT", "Full Stack", "Embedded", "RFID", "Node.js", "React", "MongoDB"],
    heroColor: "from-amber-500 to-orange-900",
    problemStatement: "Industries that rely on returnable packaging often struggle to monitor how many times each box has been used. Manual tracking leads to inaccurate records, delayed updates, increased operational costs, and difficulty identifying boxes that have reached their maximum usage limit.",
    solution: "The system combines RFID tags, MFRC522 readers, ESP8266 NodeMCU, backend REST APIs, MongoDB, and a React dashboard to automatically monitor box movement, calculate usage, classify box health, and provide administrators with real-time monitoring capabilities.",
    buildLogs: [
      { date: "Phase 1", title: "Hardware Integration & RFID Setup", description: "Configured MFRC522 RFID reader with ESP8266 NodeMCU for tag UID scanning." }
    ],
    decisions: [
      {
        question: "Why RFID over Barcode?",
        choice: "RFID",
        alternatives: ["Barcode", "QR Code"],
        reasoning: "RFID enables contactless, line-of-sight-free identification ideal for industrial environments."
      }
    ],
    challenges: [
      {
        title: "Preventing duplicate scan increments",
        description: "Repeated RFID scans incorrectly inflated usage counters.",
        resolution: "Implemented three-scan validation logic before incrementing usage.",
        learned: "Industrial IoT systems require noise filtering at the business logic layer."
      }
    ],
    futureImprovements: ["Cloud Deployment (AWS IoT Core)", "MQTT Protocol Support", "Machine Learning Anomaly Detection", "Mobile Application"],
    securityFeatures: ["Admin Authentication", "Input Validation"],
    metrics: [
      { label: "Scan-to-Dashboard Latency", value: "< 500ms" },
      { label: "Three-Scan Accuracy", value: "99.9%" }
    ],
    githubUrl: "https://github.com/saipranav22-commits",
    startDate: "2023-09"
  }
];

export const getFeaturedProjects = () => projects.filter((p) => p.featured);
export const getProjectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
