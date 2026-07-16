'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code, Shield, Server, Database, Key, Lock, Cpu, Sparkles, Terminal, Layers,
  ChevronDown, ChevronUp, AlertCircle, HelpCircle, Activity
} from 'lucide-react';

interface QuestionSpec {
  q: string;
  a: string;
  decisions: string;
  tradeoffs: string;
  code: string;
  diagram: string;
}

interface TopicSpec {
  category: string;
  icon: React.ReactNode;
  color: string;
  questions: QuestionSpec[];
}

export function InterviewPortal() {
  const [activeCategory, setActiveCategory] = useState<string>('Java');
  const [expandedQuestion, setExpandedQuestion] = useState<string | null>(null);

  const topics: TopicSpec[] = [
    {
      category: 'Java',
      icon: <Cpu size={18} />,
      color: '#f59e0b',
      questions: [
        {
          q: 'How does the JVM handle memory management and GC for high-throughput REST endpoints?',
          a: 'Java uses automatic garbage collection. In our Spring Boot projects, we configure the G1 Garbage Collector (G1GC) to optimize latency pauses for REST requests, ensuring predictable response profiles.',
          decisions: 'Configuring G1GC parameters explicitly instead of relying on default Parallel GC to bound latency pause times under 100ms.',
          tradeoffs: 'G1GC consumes slightly higher CPU overhead compared to Parallel GC but significantly eliminates request tail latency spikes.',
          code: 'java -XX:+UseG1GC -XX:MaxGCPauseMillis=100 -jar portfolio-api.jar',
          diagram: `[JVM Heap Memory Allocation]
 ├──► Eden Space (Short-lived objects)
 ├──► Survivor Spaces (S0/S1)
 └──► Tenured / Old Gen (Long-lived objects / GC Roots)
        └───► Managed by G1GC Region Compaction`
        }
      ]
    },
    {
      category: 'Spring Boot',
      icon: <Server size={18} />,
      color: '#10b981',
      questions: [
        {
          q: 'Why did you use Spring Boot Dependency Injection over manual constructor binding?',
          a: "Spring Boot's IoC container automates component lifecycle registration, enforces clean dependency inversion, and allows swap-in mocks for unit test suites.",
          decisions: 'Enforcing constructor injection via Lombok\'s @RequiredArgsConstructor to ensure absolute class immutability.',
          tradeoffs: 'Spring Boot context initialization adds bootstrap startup time (2-5 seconds) compared to manual instantiation but increases modular testing capabilities.',
          code: `@Service
@RequiredArgsConstructor
public class TransactionService {
    private final AuditLogRepository auditLogRepository;
    // Immutability guaranteed via final constructor fields
}`,
          diagram: `[Spring IoC Container Boot Cycle]
 ├──► Classpath Scan
 ├──► Instantiate Beans (Constructor Hook)
 ├──► Inject Dependencies (Autowire Context)
 └──► Service Registry ready for Controller requests`
        }
      ]
    },
    {
      category: 'Spring Security',
      icon: <Shield size={18} />,
      color: '#3b82f6',
      questions: [
        {
          q: 'How does the custom filter chain structure work in your Zero Trust platform?',
          a: 'We intercept incoming requests before reaching the DispatcherServlet. Custom security filters verify JWT access headers, validate payload regexes, and run Redis blacklist checks before granting access.',
          decisions: 'Enforcing state-free sessions and disabling session-based CSRF checks to support stateless backend scaling.',
          tradeoffs: 'Disabling session cookies requires client-side storage of JWT tokens, shifting payload integrity validation strictly to the Authorization header.',
          code: `@Bean
public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
    return http
        .csrf(csrf -> csrf.disable())
        .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
        .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class)
        .build();
}`,
          diagram: `[Spring Security Custom Filter Pipeline]
 Inbound Request 
    │
    ▼
 [Rate Limit Filter] ──► [JWT Parse Filter] ──► [Anomaly Scan Filter]
    │                                              │
    ▼ (Valid)                                      ▼ (Malicious Payload)
 [Security Context Holder]                     [401 Unauthorized Response]`
        }
      ]
    },
    {
      category: 'JWT',
      icon: <Key size={18} />,
      color: '#8b5cf6',
      questions: [
        {
          q: 'Explain your Refresh Token Rotation (RTR) mechanism and how you handle token theft.',
          a: 'Access tokens decay in 15 minutes. When refreshing, clients submit a one-time Refresh Token. We issue a new access/refresh pair. If a client submits a previously rotated token, we flag a compromise and instantly revoke all child tokens.',
          decisions: 'Caching rotated token signatures in Redis with matching TTL constraints to prevent replay attacks.',
          tradeoffs: 'RTR increases cache/db write calls on every token swap, but completely blocks token interception vulnerabilities.',
          code: `if (refreshToken.isUsed()) {
    tokenEvictionService.revokeFamily(refreshToken.getUserGroupId());
    throw new SecurityException("Token replay detected! Session compromised.");
}`,
          diagram: `[Refresh Token Rotation Life Cycle]
 Client                    Gateway                    Database / Cache
   │                          │                             │
   │─── POST /refresh ───────►│─── Verify Token status ────►│
   │    (Refresh Token A)     │◄── Token Valid (Not Used) ──│
   │                          │                             │
   │                          │─── Mark Token A Used ──────►│
   │                          │─── Generate Token B ───────►│
   │◄── Return Pair B ────────│                             │`
        }
      ]
    },
    {
      category: 'RBAC',
      icon: <Lock size={18} />,
      color: '#ec4899',
      questions: [
        {
          q: 'How did you design database table mapping for roles and permissions?',
          a: 'We implement a standard many-to-many relationship mapping: Users associate to Roles, and Roles map to Privileges. Dynamic controller endpoints are protected using declarative expression annotations.',
          decisions: 'Caching privilege lists in Redis during authentication to bypass db joins on subsequent queries.',
          tradeoffs: 'Privilege changes do not propagate instantly until cache TTL eviction triggers or users re-authenticate.',
          code: `@PreAuthorize("hasAuthority('WRITE_THREAT_BLOCK')")
@PostMapping("/threats/block")
public ResponseEntity<BlockResponse> enforceIpBlock(@RequestBody BlockRequest req) {
    return ResponseEntity.ok(threatService.blockIp(req));
}`,
          diagram: `[RBAC Entity Schema Mapper]
 [users] ◄───(N:M Join)───► [roles] ◄───(N:M Join)───► [privileges]
    │                         │                          │
    ▼                         ▼                          ▼
 Sai Pranav             ROLE_ADMIN                 WRITE_THREAT_BLOCK`
        }
      ]
    },
    {
      category: 'Docker',
      icon: <Layers size={18} />,
      color: '#06b6d4',
      questions: [
        {
          q: 'How do you isolate backend networks and restrict DB exposure using Docker Compose?',
          a: 'We configure isolated Docker network bridges. Databases and cache engines run on internal private networks, leaving only the security proxy container exposed to host public ports.',
          decisions: 'Running applications as non-root users inside Docker containers and mapping read-only volumes where possible.',
          tradeoffs: 'Internal DB debugging requires establishing secure shells directly into the bridge containers, but limits perimeter scanning vectors.',
          code: `services:
  db:
    image: postgres:15-alpine
    networks:
      - db-network
  web:
    image: portfolio-api:latest
    networks:
      - db-network
      - web-network
networks:
  db-network:
    internal: true
  web-network:
    driver: bridge`,
          diagram: `[Docker Container Network Isolation]
 [Public Port 443] ──► [Nginx Container] (web-network)
                           │
                           ▼
                      [Spring API] (web-network & db-network)
                           │
                           ▼ (Internal network only)
                      [PostgreSQL] (db-network)`
        }
      ]
    },
    {
      category: 'PostgreSQL',
      icon: <Database size={18} />,
      color: '#3b82f6',
      questions: [
        {
          q: 'How do you ensure audit logs are immutable and tamper-evident in PostgreSQL?',
          a: 'We employ a write-only ledger scheme. Each transaction log contains the SHA-256 hash of the previous record. A trigger blocks updates and deletes on the table.',
          decisions: 'Using native PL/pgSQL database triggers to fail write attempts rather than checking at the service layer.',
          tradeoffs: 'Write-only logic prevents admin corrections; mistake records must be resolved using subsequent correction logs.',
          code: `CREATE OR REPLACE FUNCTION prevent_audit_mod()
RETURNS TRIGGER AS $$
BEGIN
    RAISE EXCEPTION 'Audit logs are immutable. Changes are prohibited.';
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER lock_audit_table
BEFORE UPDATE OR DELETE ON audit_logs
FOR EACH ROW EXECUTE FUNCTION prevent_audit_mod();`,
          diagram: `[Chained Tamper-Evident Ledger Chain]
 [Audit Record 1] ◄─── Chained Hash ─── [Audit Record 2]
   ├─── Payload JSON                      ├─── Payload JSON
   └─── Hash: SHA(Record 1 Content)       └─── Hash: SHA(Record 1 Hash + Record 2 Content)`
        }
      ]
    },
    {
      category: 'REST APIs',
      icon: <Terminal size={18} />,
      color: '#f59e0b',
      questions: [
        {
          q: 'How do you implement pagination and filtering for large-scale transaction logs?',
          a: 'We query dynamic JPA Specifications converting web search params directly to SQL WHERE clauses, matching database indices on actor fields.',
          decisions: 'Utilizing cursor-based keyset pagination rather than page offset pagination to prevent slow index scans at scale.',
          tradeoffs: 'Keyset cursors restrict users from skipping to arbitrary pages, but guarantee flat O(1) query time profiles.',
          code: `public Page<AuditLog> fetchLogs(String actor, Pageable pageable) {
    return auditRepository.findByActor(actor, pageable);
    // pageable configuration specifies index offsets and sorting boundaries
}`,
          diagram: `[Keyset Pagination Query Flow]
 User (Page 1) ──► GET /logs?limit=20 ──► Scan Indices ──► Return max_id: 1045
 User (Page 2) ──► GET /logs?cursor=1045 ──► SELECT WHERE id > 1045 LIMIT 20`
        }
      ]
    },
    {
      category: 'System Design',
      icon: <Layers size={18} />,
      color: '#8b5cf6',
      questions: [
        {
          q: 'How does your URL Shortener service scale to support 10k+ redirects per second?',
          a: 'We use a write-behind caching flow. Hot short URL records redirect instantly via Redis cache values. Analytics are written asynchronously to Apache Kafka topics.',
          decisions: 'Encoding auto-incrementing Snowflake IDs to Base62 short codes for guaranteed uniqueness.',
          tradeoffs: 'Redirect counts are eventually consistent but the critical path executes in <5ms.',
          code: `public String getRedirect(String shortCode) {
    String cached = redis.opsForValue().get(shortCode);
    if (cached != null) {
        kafkaProducer.send("redirect-hits", shortCode);
        return cached;
    }
    return db.fetch(shortCode);
}`,
          diagram: `[High-Throughput Write-Behind Redirect Pipeline]
 Request ──► [Redis Cache Hit] ──► Return 302 Redirect
                 │
                 └──► (Async Stream) ──► [Kafka Topic] ──► Workers ──► [PostgreSQL]`
        }
      ]
    },
    {
      category: 'Zero Trust',
      icon: <Activity size={18} />,
      color: '#ef4444',
      questions: [
        {
          q: 'What does Zero Trust mean at the application API layer?',
          a: 'Zero Trust treats the corporate network as compromised. Every request must authenticate, prove attributes (ABAC context), validate inputs, and log to audit chains.',
          decisions: 'Enforcing a strict fail-closed state where validation failures instantly drop request execution.',
          tradeoffs: 'Validation checks consume processing cycles per request, but eliminate dependency on firewall perimeters.',
          code: `if (context.getRiskScore() > THRESHOLD || !context.isGeoVerified()) {
    auditLogger.logRiskAlert(context);
    throw new AccessDeniedException("Access rejected by Zero Trust policy engine.");
}`,
          diagram: `[Zero Trust Access Validation Path]
 Request ──► [JWT Auth Check] ──► [ABAC Policy Match] ──► [Input Threat Scan] ──► Service`
        }
      ]
    },
    {
      category: 'AI Integration',
      icon: <Sparkles size={18} />,
      color: '#8b5cf6',
      questions: [
        {
          q: 'How does your RAG security pipeline prevent Prompt Injection and hallucination?',
          a: 'We restrict model query contexts using tight system rules. Prompt designs only permit Gemini to explain log parameters, outputting details in schema JSON formats.',
          decisions: 'Configuring Gemini Pro system context rules natively to prevent response overrides.',
          tradeoffs: 'The model cannot resolve queries outside the diagnostic scope, which ensures system context integrity.',
          code: `Content systemContext = Content.systemInstruction("Analyze security logs. Output strictly in JSON format.");
GenerateContentResponse res = client.generateContent(
    new Prompt(List.of(systemContext, new UserMessage(logDetails)))
);`,
          diagram: `[RAG Prompt Context Constraint]
 [Raw JSON Log Details] ──► [Format System Prompt Box] ──► [Gemini Model]
                                                               │
                                                               ▼
                                                    [JSON Diagnostic Summary]`
        }
      ]
    }
  ];

  const activeTopic = topics.find(t => t.category === activeCategory) || topics[0];

  return (
    <section id="interview-portal" style={{ padding: '120px 0 100px 0', background: '#09090b', minHeight: '80vh' }}>
      <div className="container" style={{ maxWidth: '1200px' }}>
        
        {/* Title block */}
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <h2 style={{ fontSize: '13px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.15em', color: '#60a5fa', marginBottom: '12px' }}>
            Technical Evaluation Hub
          </h2>
          <h3 style={{ fontSize: '32px', fontWeight: 800, color: '#f4f4f5', marginBottom: '8px' }}>
            Interactive Interview Portal
          </h3>
          <p style={{ fontSize: '15px', color: '#71717a', maxWidth: '580px', margin: '0 auto', lineHeight: 1.5 }}>
            A structured preparation console detailing system trade-offs, architecture decisions, and code specifications mapping my project achievements.
          </p>
        </div>

        {/* Layout Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '280px 1fr',
          gap: '32px',
          alignItems: 'start'
        }} className="api-explorer-grid">

          {/* Left Column: Topic list */}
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
              Core Disciplines
            </span>
            {topics.map((t) => (
              <button
                key={t.category}
                onClick={() => {
                  setActiveCategory(t.category);
                  setExpandedQuestion(null);
                }}
                style={{
                  background: activeCategory === t.category ? 'rgba(96, 165, 250, 0.08)' : 'none',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '12px 16px',
                  color: activeCategory === t.category ? '#60a5fa' : '#a1a1aa',
                  fontWeight: 600,
                  fontSize: '13.5px',
                  textAlign: 'left',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  borderLeft: activeCategory === t.category ? '3px solid #60a5fa' : '3px solid transparent',
                  transition: 'all 0.2s'
                }}
                className="sidebar-tab"
              >
                <span style={{ color: activeCategory === t.category ? '#60a5fa' : '#71717a' }}>{t.icon}</span>
                <span>{t.category}</span>
              </button>
            ))}
          </div>

          {/* Right Column: Accordion Questions list */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {activeTopic.questions.map((qSpec, idx) => {
              const qId = `${activeTopic.category}-${idx}`;
              const isExpanded = expandedQuestion === qId;

              return (
                <div
                  key={qId}
                  style={{
                    background: 'rgba(24, 24, 27, 0.3)',
                    border: '1px solid rgba(255, 255, 255, 0.04)',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    transition: 'all 0.25s'
                  }}
                  className="api-card"
                >
                  {/* Accordion Trigger Header */}
                  <div
                    onClick={() => setExpandedQuestion(isExpanded ? null : qId)}
                    style={{
                      padding: '20px 24px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      cursor: 'pointer',
                      background: isExpanded ? 'rgba(255,255,255,0.01)' : 'transparent',
                      userSelect: 'none'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flex: 1, paddingRight: '16px' }}>
                      <HelpCircle size={18} style={{ color: activeTopic.color, flexShrink: 0 }} />
                      <span style={{
                        fontSize: '15px',
                        fontWeight: 700,
                        color: isExpanded ? '#fff' : '#e4e4e7',
                        lineHeight: 1.4
                      }}>
                        {qSpec.q}
                      </span>
                    </div>
                    <div style={{ color: '#71717a', flexShrink: 0 }}>
                      {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </div>
                  </div>

                  {/* Accordion Content Panel */}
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
                          padding: '24px 28px 28px 28px',
                          borderTop: '1px solid rgba(255, 255, 255, 0.04)',
                          background: 'rgba(9, 9, 11, 0.15)',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '24px'
                        }}>
                          
                          {/* Answer Box */}
                          <div>
                            <span style={{ fontSize: '10px', color: activeTopic.color, textTransform: 'uppercase', fontWeight: 700, fontFamily: 'var(--font-mono)', display: 'block', marginBottom: '8px' }}>
                              Answer Summary
                            </span>
                            <p style={{ fontSize: '14px', color: '#e4e4e7', lineHeight: 1.7, margin: 0 }}>
                              {qSpec.a}
                            </p>
                          </div>

                          {/* Split Details Section */}
                          <div style={{
                            display: 'grid',
                            gridTemplateColumns: '1fr 1fr',
                            gap: '24px'
                          }} className="api-expanded-grid">
                            
                            {/* Left Panel: Decs/Tradeoffs */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                              <div>
                                <span style={{ fontSize: '10.5px', color: '#71717a', textTransform: 'uppercase', fontWeight: 700, fontFamily: 'var(--font-mono)', display: 'block', marginBottom: '6px' }}>
                                  Key Engineering Decision
                                </span>
                                <p style={{ fontSize: '13px', color: '#94a3b8', lineHeight: 1.6, margin: 0 }}>
                                  {qSpec.decisions}
                                </p>
                              </div>

                              <div>
                                <span style={{ fontSize: '10.5px', color: '#71717a', textTransform: 'uppercase', fontWeight: 700, fontFamily: 'var(--font-mono)', display: 'block', marginBottom: '6px' }}>
                                  Architectural Trade-offs
                                </span>
                                <p style={{ fontSize: '13px', color: '#94a3b8', lineHeight: 1.6, margin: 0 }}>
                                  {qSpec.tradeoffs}
                                </p>
                              </div>
                            </div>

                            {/* Right Panel: Diagrams */}
                            <div>
                              <span style={{ fontSize: '10.5px', color: '#71717a', textTransform: 'uppercase', fontWeight: 700, fontFamily: 'var(--font-mono)', display: 'block', marginBottom: '8px' }}>
                                System Flow Diagram
                              </span>
                              <pre style={{
                                fontFamily: 'var(--font-mono)',
                                fontSize: '11px',
                                color: '#10b981',
                                background: '#09090b',
                                padding: '16px',
                                borderRadius: '8px',
                                border: '1px solid rgba(16, 185, 129, 0.12)',
                                overflowX: 'auto',
                                margin: 0,
                                whiteSpace: 'pre'
                              }}>
                                {qSpec.diagram}
                              </pre>
                            </div>

                          </div>

                          {/* Code Snippet Box */}
                          <div>
                            <span style={{ fontSize: '10.5px', color: '#71717a', textTransform: 'uppercase', fontWeight: 700, fontFamily: 'var(--font-mono)', display: 'block', marginBottom: '8px' }}>
                              Production Code / Implementation Snippet
                            </span>
                            <pre style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: '11.5px',
                              color: '#cbd5e1',
                              background: '#09090b',
                              padding: '20px',
                              borderRadius: '8px',
                              border: '1px solid rgba(255,255,255,0.03)',
                              overflowX: 'auto',
                              margin: 0
                            }}>
                              {qSpec.code}
                            </pre>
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

      </div>
    </section>
  );
}
