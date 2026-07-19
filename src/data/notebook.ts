export interface NotebookEntry {
  id: string;
  slug: string;
  title: string;
  date: string;
  category: string;
  tags: string[];
  color: string;
  project?: {
    name: string;
    slug: string;
  };
  summary: string;
  context: string;
  problem: string;
  investigation: string;
  whatILearned: string;
  solution: string;
  tradeOffs: string;
  keyTakeaway: string;
  codeSnippet?: string;
  relatedKnowledge?: {
    title: string;
    slug: string;
  }[];
}

export const NOTEBOOK_ENTRIES: NotebookEntry[] = [
  {
    id: '1',
    slug: 'jwt-expiry-revocation',
    title: 'Why JWT expiry alone wasn\'t enough for my authentication flow',
    date: 'Jul 2026',
    category: 'Security',
    tags: ['Security', 'JWT', 'Auth'],
    color: '#7c3aed',
    project: {
      name: 'Secure User Authentication System',
      slug: 'auth-system'
    },
    summary: 'Wired refresh token rotation with a Redis blacklist to handle immediate session revocation. Short expiry alone left a security gap during the token lifetime.',
    context: 'While building the Secure User Authentication System, I used standard JWTs for stateless access control. The access tokens had a 15-minute expiration period to ensure they remain relatively short-lived.',
    problem: 'If a user logs out or is explicitly deactivated by an admin, their access token remains fully valid in the wild until its natural expiration (up to 15 minutes). For a security-focused application, this window of vulnerability is unacceptably long.',
    investigation: 'I researched stateless vs stateful logout strategies. Standard JWTs cannot be invalidated without server state. I verified that maintaining a database blacklist for all active tokens defeats the performance benefits of JWTs. A hybrid approach was needed.',
    whatILearned: 'A hybrid approach is optimal: Keep access tokens short-lived (15 mins) and stateless for regular endpoints. Use a fast, in-memory cache (Redis) only to blacklist revoked tokens until their natural expiration time. Check this blacklist during token validation in the filter.',
    solution: 'Implemented Redis token blacklisting on logout using the token\'s unique identifier (jti). Access tokens are validated against Redis in the Spring Security filter. On logout, the token\'s remaining time-to-live is calculated, and it is stored in Redis with that TTL so it auto-expires.',
    tradeOffs: 'This introduces a fast network call (Redis lookup) to the filter chain, which slightly offsets the pure stateless nature of JWTs. However, using Redis keeps the overhead minimal (< 2ms).',
    keyTakeaway: 'Stateless security is a trade-off. Immediate revocation requires some state; Redis is the optimal way to manage this state without hitting database bottlenecks.',
    codeSnippet: `// Blacklist access token in Redis with matching TTL
long remainingTtl = expirationDate.getTime() - System.currentTimeMillis();
redisTemplate.opsForValue().set(jti, "revoked", Duration.ofMillis(remainingTtl));`,
    relatedKnowledge: [
      { title: 'JWT Authentication', slug: 'jwt-authentication' },
      { title: 'Spring Security', slug: 'spring-security' }
    ]
  },
  {
    id: '2',
    slug: 'spring-security-filter-chain',
    title: 'Understanding what actually runs through the Spring Security filter chain',
    date: 'Jul 2026',
    category: 'Security',
    tags: ['Security', 'Spring Boot', 'Filter'],
    color: '#7c3aed',
    project: {
      name: 'Secure User Authentication System',
      slug: 'auth-system'
    },
    summary: 'Traced and mapped the exact sequence of filters in Spring\'s SecurityFilterChain to fix duplicate filter executions and incorrect security contexts.',
    context: 'I was configuring custom JWT authentication in my Spring Boot service. I needed to ensure that my filter intercepts requests, extracts the JWT, validates it, and sets the security context.',
    problem: 'My custom filter was running twice on every request. Additionally, requests to public endpoints (like /api/auth/register) were still triggering token parsing errors.',
    investigation: 'I enabled debug logging for Spring Security filter chains. I realized that registering the filter as a Spring @Bean automatically registers it with the servlet container as a global filter, in addition to adding it to Spring Security\'s filter chain.',
    whatILearned: 'Spring Security filters are separate from servlet filters. If a filter bean is exposed, Spring Boot registers it twice. Also, public paths must be bypassed explicitly in the filter logic itself using shouldNotFilter().',
    solution: 'Removed the @Component annotation from the custom filter class to prevent automatic servlet registration. Instead, instantiated it manually in the SecurityFilterChain configuration and configured shouldNotFilter() for public endpoints.',
    tradeOffs: 'Configuring filters manually requires more explicit setup, but prevents side effects and gives full control over the execution order.',
    keyTakeaway: 'Exposing filter classes as Spring Beans leads to duplicate servlet registration. Always instantiate security filters manually inside the configuration.',
    codeSnippet: `@Override
protected boolean shouldNotFilter(HttpServletRequest request) {
    String path = request.getServletPath();
    return path.startsWith("/api/auth/public/");
}`,
    relatedKnowledge: [
      { title: 'Spring Security', slug: 'spring-security' }
    ]
  },
  {
    id: '3',
    slug: 'postgresql-explain-analyze',
    title: 'Using EXPLAIN ANALYZE to investigate a slow PostgreSQL query',
    date: 'Jun 2026',
    category: 'Database',
    tags: ['Database', 'PostgreSQL', 'Performance'],
    color: '#10b981',
    project: {
      name: 'Smart Expense Tracker',
      slug: 'smart-expense-tracker'
    },
    summary: 'Investigated a sequential scan on a transaction query that scaled poorly. Replaced it with a composite index, dropping query execution time from 2.3s to 12ms.',
    context: 'In the Smart Expense Tracker, users can view their recent transaction history sorted by date. As the test database grew to over 50,000 transactions, the dashboard load time became visibly slow.',
    problem: 'The SQL query fetching user transactions ordered by date was taking over 2 seconds to run.',
    investigation: 'Ran EXPLAIN ANALYZE on the query. The output revealed a Seq Scan on the transactions table, followed by an in-memory Sort operation (using Disk/WorkMem). The database was scanning every row because it lacked a unified index.',
    whatILearned: 'Indexing individual columns (user_id and created_at separately) doesn\'t help when sorting by one and filtering by the other. A composite index is required so the database can filter and sort in a single step.',
    solution: 'Created a composite index covering both user_id and created_at in descending order. Verified using EXPLAIN ANALYZE that the database now performs a highly efficient Index Scan.',
    tradeOffs: 'Composite indexes increase write overhead and consume disk space. However, for a read-heavy dashboard query, the 200x speedup justifies the small storage cost.',
    keyTakeaway: 'For filter-and-sort queries, single-column indexes are insufficient. Always analyze with EXPLAIN to verify composite index usage.',
    codeSnippet: `-- Create composite index for user filtering + date sorting
CREATE INDEX idx_transactions_user_date 
ON transactions(user_id, created_at DESC);`
  },
  {
    id: '4',
    slug: 'redis-vs-postgresql-sessions',
    title: 'Redis vs PostgreSQL for session storage — the trade-off I explored',
    date: 'Jun 2026',
    category: 'Architecture',
    tags: ['Architecture', 'Redis', 'Database'],
    color: '#f59e0b',
    project: {
      name: 'AI-Powered Zero Trust Data Protection Platform',
      slug: 'zero-trust-platform'
    },
    summary: 'Evaluated performance, latency, and persistency trade-offs between Redis and Postgres. Chose Redis for session tokens and Postgres for audit logging.',
    context: 'I needed to store active sessions and revokable tokens for the Zero Trust platform. The storage mechanism had to support high read traffic and handle automatic expiry.',
    problem: 'PostgreSQL handles durability perfectly, but session lookups on every request add database load. Redis is extremely fast but memory-bound and lacks complex querying.',
    investigation: 'Benchmarked lookups. Postgres averages 8-15ms under load, while Redis consistently responds in <1.5ms. Tested Postgres table partitioning for expired sessions, but it was complex to manage compared to Redis TTL.',
    whatILearned: 'Active sessions do not require permanent relational persistence. They require speed and expiration. Audit logs, however, must be immutable and permanent.',
    solution: 'Designed a split-state architecture. Session tokens are stored in Redis with a Time-To-Live (TTL) matching session expiration. Security logs and login history are asynchronously written to PostgreSQL for permanent auditing.',
    tradeOffs: 'This introduces Redis as a critical system dependency. If Redis goes down, active sessions are lost. We mitigated this by configuring Redis AOF (Append Only File) persistence.',
    keyTakeaway: 'Do not load your main relational database with high-frequency session lookups. Split your state: speed in cache, history in database.',
    codeSnippet: `// Configure Redis Session template with automatic TTL expiration
public RedisTemplate<String, Object> redisTemplate(RedisConnectionFactory factory) {
    RedisTemplate<String, Object> template = new RedisTemplate<>();
    template.setConnectionFactory(factory);
    return template;
}`
  },
  {
    id: '5',
    slug: 'refresh-token-rotation',
    title: 'Debugging refresh-token rotation in Spring Security',
    date: 'Jul 2026',
    category: 'Security',
    tags: ['Security', 'Auth', 'Spring Boot'],
    color: '#7c3aed',
    project: {
      name: 'Secure User Authentication System',
      slug: 'auth-system'
    },
    summary: 'Fixed concurrent request race conditions in refresh-token rotation where rapid page loads triggered invalid reuse alerts.',
    context: 'Implemented refresh token rotation (RTR) where a new access/refresh token pair is issued on every refresh request, and the old refresh token is immediately invalidated.',
    problem: 'In the frontend, multiple parallel API calls triggered during page load sent concurrent token refresh requests. The second request used the old refresh token, triggering a false positive reuse alert and logging out the user.',
    investigation: 'Logged request timings. The concurrent requests arrived within 50 milliseconds of each other. The server processed the first request, rotated the token, and marked the old token as used. The second request arrived before the client received the new token.',
    whatILearned: 'Token rotation requires a short grace period. If concurrent requests arrive within a few hundred milliseconds, they must be allowed to succeed or return the cached new token.',
    solution: 'Modified the database schema to store the replaced token\'s ID and added a 1-second grace period. If a revoked refresh token is presented within 1 second of its revocation, the server returns the newly generated token pair instead of flagging fraud.',
    tradeOffs: 'A 1-second grace period slightly widens the attack window, but practically resolves the race condition without impacting security.',
    keyTakeaway: 'Token rotation in real-world apps must tolerate client concurrency. Implement a tight grace period to prevent concurrent request failures.',
    codeSnippet: `// Check grace period before triggering reuse alert
if (token.isRevoked() && token.getRevokedAt().plusSeconds(1).isBefore(LocalDateTime.now())) {
    throw new TokenReuseAlertException("Fraudulent token reuse detected!");
}`
  },
  {
    id: '6',
    slug: 'dto-validation-filters',
    title: 'Why DTO validation failed before reaching my controller',
    date: 'May 2026',
    category: 'Backend',
    tags: ['Backend', 'Spring Boot', 'Validation'],
    color: '#06b6d4',
    project: {
      name: 'Secure User Authentication System',
      slug: 'auth-system'
    },
    summary: 'Resolved mapping exceptions that bypassed validation constraints by understanding Spring\'s HttpMessageConverter execution order.',
    context: 'I added `@Valid` annotations to registration request DTOs in the Auth System. I expected invalid payloads to return clean validation error messages (e.g., \'Email is required\').',
    problem: 'When client payloads had malformed JSON syntax, the server returned generic 500 Internal Server Errors or 400 Bad Request messages without detail, completely bypassing custom validation messages.',
    investigation: 'Traced exception handlers. Spring\'s Jackson deserializer throws `HttpMessageNotReadableException` before Bean Validation (`@Valid`) runs. Validation only triggers after deserialization succeeds.',
    whatILearned: 'Deserialization failures block validation. To return clean error messages for malformed input fields (like invalid enums or formatting), you must handle Jackson deserialization errors specifically.',
    solution: 'Added a global `@ControllerAdvice` handler for `HttpMessageNotReadableException` to parse Jackson deserialization errors and map them to human-readable field errors.',
    tradeOffs: 'Parsing exception trace strings is slightly brittle, but it is necessary for providing a premium API error experience.',
    keyTakeaway: 'Validation constraints run AFTER deserialization. Capture deserialization exceptions to handle malformed input gracefully.',
    codeSnippet: `@ExceptionHandler(HttpMessageNotReadableException.class)
public ResponseEntity<ErrorResponse> handleDeserializationError(HttpMessageNotReadableException ex) {
    return ResponseEntity.badRequest().body(new ErrorResponse("Malformed JSON request payload"));
}`
  },
  {
    id: '7',
    slug: 'docker-compose-local-env',
    title: 'What Docker Compose simplified in my local development setup',
    date: 'Apr 2026',
    category: 'DevOps',
    tags: ['DevOps', 'Docker', 'Local-Env'],
    color: '#f97316',
    project: {
      name: 'AI-Powered Zero Trust Data Protection Platform',
      slug: 'zero-trust-platform'
    },
    summary: 'Standardized local development environments using multi-stage docker-compose files, resolving \'works on my machine\' database mismatches.',
    context: 'The Zero Trust platform relies on multiple services: PostgreSQL, Redis, Kafka, and the Spring Boot backend. Setting these up manually on different developer OS environments caused frequent connection configuration errors.',
    problem: 'Developers were using different local database versions, leading to SQL syntax mismatches and unstable integration tests.',
    investigation: 'I created a unified `docker-compose.yml` for local dependencies. I observed that simply starting containers doesn\'t ensure order; the Spring app would fail to start if PostgreSQL wasn\'t ready to accept connections.',
    whatILearned: 'Docker\'s `depends_on` only waits for container startup, not service readiness. A health check is required to ensure database ports are fully listening.',
    solution: 'Configured Docker Compose health checks for PostgreSQL and Redis, and utilized `condition: service_healthy` in dependencies. This guarantees that services bootstrap in correct, stable sequences.',
    tradeOffs: 'Starting services in sequence adds about 5-10 seconds to the environment bootstrap time, but guarantees connection stability.',
    keyTakeaway: 'Use Docker health checks rather than simple container dependency declarations to ensure service readiness.',
    codeSnippet: `postgres:
  image: postgres:15-alpine
  healthcheck:
    test: ["CMD-SHELL", "pg_isready -U user -d db"]
    interval: 5s
    timeout: 5s
    retries: 5`
  },
  {
    id: '8',
    slug: 'immutable-audit-trail',
    title: 'Designing an immutable audit trail for my Zero Trust platform',
    date: 'Mar 2026',
    category: 'Architecture',
    tags: ['Architecture', 'Security', 'Audit-Log'],
    color: '#f59e0b',
    project: {
      name: 'AI-Powered Zero Trust Data Protection Platform',
      slug: 'zero-trust-platform'
    },
    summary: 'Designed an immutable append-only ledger audit logging model leveraging cryptographically chained database blocks.',
    context: 'For the Zero Trust platform, I needed to design an audit logging system to record security-critical events (like access denied, policy changes). This log must be tamper-evident.',
    problem: 'If an administrator account is compromised, the attacker could modify or delete database logs to cover their tracks.',
    investigation: 'Researched ledger databases and cryptographic hashes. I determined that creating a cryptographically chained log (similar to blockchain concepts) ensures that editing any log entry invalidates all subsequent entries.',
    whatILearned: 'To create a tamper-evident audit trail, each log entry must store a cryptographic hash of the current record data combined with the hash of the preceding record.',
    solution: 'Implemented an audit log database table in PostgreSQL. When writing an entry, the application fetches the previous entry\'s hash, computes the SHA-256 hash of the new record combined with that previous hash, and saves it. A nightly service validates the chain integrity.',
    tradeOffs: 'This makes log writes sequential and prevents concurrent log insert optimizations. However, for audit compliance, integrity outweighs insert concurrency.',
    keyTakeaway: 'Use SHA-256 block chaining to convert standard relational tables into tamper-evident audit records.',
    codeSnippet: `// Compute cryptographic hash chain link
String dataToHash = currentLog.getData() + previousLogHash;
String currentHash = DigestUtils.sha256Hex(dataToHash);
currentLog.setLogHash(currentHash);`
  },
  {
    id: '9',
    slug: 'rbac-authorization-spring',
    title: 'What I learned implementing role-based authorization',
    date: 'Feb 2026',
    category: 'Security',
    tags: ['Security', 'RBAC', 'Spring Boot'],
    color: '#7c3aed',
    project: {
      name: 'Secure User Authentication System',
      slug: 'auth-system'
    },
    summary: 'Learned Spring Security\'s authority-vs-role hierarchies and implemented method-level authorization with clean custom annotations.',
    context: 'I wanted to restrict specific API endpoints (like deleting users or modifying configurations) in the Auth System to specific user tiers (User, Admin).',
    problem: 'Using hardcoded strings like `@PreAuthorize("hasRole(\'ROLE_ADMIN\')")` across controllers is error-prone, hard to refactor, and cluttering.',
    investigation: 'Spring Security maps user permissions to `GrantedAuthority`. By convention, roles are prefixed with `ROLE_`. Using custom meta-annotations can encapsulate authorization rules cleanly.',
    whatILearned: 'Spring Security allows custom annotations to act as security conditions. This centralizes access control declarations and cleans up controller code.',
    solution: 'Created a custom annotation `@IsAdmin` and `@IsUser` using Spring Security\'s meta-annotation support, replacing all raw security strings.',
    tradeOffs: 'Custom annotations hide the underlying Spring expression, requiring developers to learn custom app-specific security decorators.',
    keyTakeaway: 'Use meta-annotations to abstract `@PreAuthorize` expressions. It prevents security configuration drift and simplifies audits.',
    codeSnippet: `@Target({ElementType.METHOD, ElementType.TYPE})
@Retention(RetentionPolicy.RUNTIME)
@PreAuthorize("hasRole('ROLE_ADMIN')")
public @interface IsAdmin {}`
  },
  {
    id: '10',
    slug: 'jpa-relationship-queries',
    title: 'Why my JPA entity relationships caused unexpected queries',
    date: 'Jan 2026',
    category: 'Backend',
    tags: ['Backend', 'Database', 'Hibernate'],
    color: '#06b6d4',
    project: {
      name: 'Smart Expense Tracker',
      slug: 'smart-expense-tracker'
    },
    summary: 'Diagnosed and resolved the classic N+1 query issue in Hibernate by using entity graphs and JOIN FETCH queries.',
    context: 'In the Smart Expense Tracker, Transaction entities have a ManyToOne relationship with Category entities. In the dashboard view, I listed recent transactions along with their category labels.',
    problem: 'While checking Hibernate query logs, I noticed that fetching 10 transactions triggered 11 database queries: 1 to get the transactions, and 10 separate queries to fetch the category for each transaction (N+1 query problem).',
    investigation: 'Hibernate\'s default lazy loading fetch plan loads referenced entities only when accessed. However, in a list loop, accessing `.getCategory().getName()` on every transaction forces Hibernate to execute a query for each row.',
    whatILearned: 'Lazy loading is good for single entity details, but catastrophic for list views. The query must be instructed to fetch relational dependencies eagerly in a single database join.',
    solution: 'Rewrote the JPA repository query using JPQL `JOIN FETCH` to load transactions and categories in a single query. Also verified Hibernate query count dropped back to exactly 1.',
    tradeOffs: 'Using JOIN FETCH fetches all columns, which consumes slightly more network bandwidth, but is infinitely better than executing multiple network roundtrips to the DB.',
    keyTakeaway: 'Never iterate over lazy relationship collections in lists without using JOIN FETCH or Entity Graphs.',
    codeSnippet: `@Query("SELECT t FROM Transaction t JOIN FETCH t.category WHERE t.user.id = :userId")
List<Transaction> findAllByUserIdWithCategory(@Param("userId") Long userId);`
  }
];
