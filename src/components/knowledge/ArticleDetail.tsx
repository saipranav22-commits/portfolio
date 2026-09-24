'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
  ArrowLeft, Bookmark, BookmarkCheck, Clock, BarChart2,
  RefreshCw, Hash, Copy, Check, ChevronRight,
  AlertCircle, Code2, List, BookOpen, Lightbulb,
  XCircle, HelpCircle, FileText, ExternalLink,
  Layers, Link2, Network, Shield, ChevronDown, ChevronUp, Lock, CheckCircle
} from 'lucide-react';
import { ARTICLE_SECTIONS, difficultyColor, type Article } from '@/data/knowledge';

/* ──────────────────────────────────────────────────
   TYPES
────────────────────────────────────────────────── */
interface ArticleDetailProps {
  article: Article;
  relatedArticles?: Article[];
}
//changes
/* ──────────────────────────────────────────────────
   LOCAL STORAGE HOOK
────────────────────────────────────────────────── */
function useLocalStorage<T>(key: string, initial: T) {
  const [val, setVal] = useState<T>(initial);
  useEffect(() => {
    try {
      const stored = localStorage.getItem(key);
      if (stored) setVal(JSON.parse(stored));
    } catch {}
  }, [key]);
  const set = useCallback((v: T) => {
    setVal(v);
    try { localStorage.setItem(key, JSON.stringify(v)); } catch {}
  }, [key]);
  return [val, set] as const;
}

/* ──────────────────────────────────────────────────
   READING PROGRESS BAR
────────────────────────────────────────────────── */
function ReadingProgressBar() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, height: '2px',
      background: 'var(--border)', zIndex: 1000,
    }}>
      <div style={{
        height: '100%', background: 'var(--accent)',
        width: `${progress}%`, transition: 'width 0.1s linear',
      }} />
    </div>
  );
}

/* ──────────────────────────────────────────────────
   SECTION ICON MAP
────────────────────────────────────────────────── */
const sectionIcon: Record<string, React.ReactNode> = {
  'overview':            <BookOpen size={13} />,
  'why-it-matters':      <Lightbulb size={13} />,
  'why-jwt':             <Lightbulb size={13} />,
  'core-concepts':       <Layers size={13} />,
  'token-structure':     <Layers size={13} />,
  'architecture':        <Code2 size={13} />,
  'auth-flow':           <Network size={13} />,
  'code-example':        <Code2 size={13} />,
  'spring-components':   <Code2 size={13} />,
  'token-comparison':        <FileText size={13} />,
  'best-practices':          <Check size={13} />,
  'common-mistakes':         <XCircle size={13} />,
  'interview-questions':     <HelpCircle size={13} />,
  'summary':                 <FileText size={13} />,
  'references':              <ExternalLink size={13} />,
  // Spring Security
  'ss-overview':             <BookOpen size={13} />,
  'why-spring-security':     <Lightbulb size={13} />,
  'ss-architecture':         <Network size={13} />,
  'filter-chain':            <Layers size={13} />,
  'authentication-flow':     <RefreshCw size={13} />,
  'authorization-flow':      <Shield size={13} />,
  'rbac':                    <Lock size={13} />,
  'security-annotations':    <Code2 size={13} />,
  'security-config':         <Code2 size={13} />,
  'ss-best-practices':       <Check size={13} />,
  'ss-common-mistakes':      <XCircle size={13} />,
  'how-i-used':              <CheckCircle size={13} />,
  'ss-interview-questions':  <HelpCircle size={13} />,
  'ss-summary':              <FileText size={13} />,
};

/* ──────────────────────────────────────────────────
   COPY HEADING LINK BUTTON
────────────────────────────────────────────────── */
function CopyLinkButton({ sectionId }: { sectionId: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    const url = `${window.location.origin}${window.location.pathname}#${sectionId}`;
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };
  return (
    <button
      onClick={copy}
      title="Copy link to section"
      style={{
        background: 'none', border: 'none', cursor: 'pointer',
        color: copied ? 'var(--accent)' : 'var(--text-dim)',
        padding: '2px', display: 'inline-flex', opacity: 0,
        transition: 'opacity 0.15s, color 0.15s',
      }}
      className="copy-link-btn"
    >
      {copied ? <Check size={13} /> : <Link2 size={13} />}
    </button>
  );
}

/* ──────────────────────────────────────────────────
   COPY CODE BUTTON
────────────────────────────────────────────────── */
function CopyCodeButton({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };
  return (
    <button
      onClick={copy}
      style={{
        position: 'absolute', top: '10px', right: '10px',
        display: 'flex', alignItems: 'center', gap: '4px',
        padding: '4px 10px', borderRadius: '5px', border: 'none',
        background: copied ? 'rgba(16,185,129,0.15)' : 'var(--bg-secondary)',
        color: copied ? '#10b981' : 'var(--text-dim)',
        fontSize: '11px', fontWeight: 600, cursor: 'pointer',
        fontFamily: 'var(--font-mono)', transition: 'all 0.15s',
        zIndex: 10,
      }}
    >
      {copied ? <><Check size={11} /> Copied</> : <><Copy size={11} /> Copy</>}
    </button>
  );
}

/* ──────────────────────────────────────────────────
   PLACEHOLDER CODE BLOCK
────────────────────────────────────────────────── */
function PlaceholderCodeBlock({ title }: { title: string }) {
  const placeholder = `// ${title} — Code example will be added here.\n// This section is currently being documented.\n\n// Placeholder structure:\npublic class Example {\n    // Implementation pending...\n}`;
  return (
    <div style={{ position: 'relative' }}>
      <CopyCodeButton code={placeholder} />
      <pre style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border-strong)',
        borderRadius: '8px', padding: '40px 20px 20px 20px',
        fontSize: '12px', color: 'var(--text-dim)',
        fontFamily: 'var(--font-mono)', lineHeight: 1.7,
        overflowX: 'auto', margin: 0,
      }}>
        <code>{placeholder}</code>
      </pre>
    </div>
  );
}

/* ══════════════════════════════════════════════════
   SPRING SECURITY ARTICLE COMPONENTS
══════════════════════════════════════════════════ */

// SS-1: Overview
function SS_Overview() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.8 }}>
        Spring Security is the de-facto standard for securing Spring-based applications. It provides comprehensive security services for Java EE-based enterprise software applications. Spring Security is a powerful and highly customizable authentication and access-control framework that focuses on providing both authentication and authorization to Java applications.
      </p>
      <div style={{
        padding: '16px 20px', borderLeft: '3px solid var(--accent)',
        borderRadius: '0 var(--radius) var(--radius) 0', background: 'var(--bg-secondary)',
      }}>
        <p style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text)', marginBottom: '4px' }}>Core Philosophy</p>
        <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.6, margin: 0 }}>
          Spring Security operates on a <strong>filter chain</strong> model — every HTTP request passes through a pipeline of security filters before reaching your controllers. Each filter has a single responsibility, making the system composable, testable, and easy to extend.
        </p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
        {[
          { label: 'Authentication', desc: 'Who are you? Verify identity via credentials.' },
          { label: 'Authorization', desc: 'What can you do? Enforce role-based permissions.' },
          { label: 'Protection', desc: 'CSRF, clickjacking, session fixation — all covered.' },
        ].map(item => (
          <div key={item.label} style={{
            padding: '14px 16px', borderRadius: 'var(--radius)',
            border: '1px solid var(--border)', background: 'var(--bg-card)',
          }}>
            <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--accent)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '6px' }}>{item.label}</div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.6 }}>{item.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// SS-2: Why Spring Security
function SS_Why() {
  const reasons = [
    { icon: '🔐', title: 'Battle-tested in production', desc: 'Used by thousands of enterprise Java applications globally. Security vulnerabilities are patched by a dedicated team and released on the Spring Security CVE list.' },
    { icon: '🧩', title: 'Native Spring Boot integration', desc: 'Zero configuration auto-setup via spring-boot-starter-security. Sensible defaults for form login, CSRF, headers, and session management that work out of the box.' },
    { icon: '⚙️', title: 'Highly composable', desc: 'Every layer is replaceable. Swap out UserDetailsService, write custom AuthenticationProvider, inject your own filter — the chain is fully customizable.' },
    { icon: '📋', title: 'Standards-compliant', desc: 'Native support for OAuth2, OpenID Connect, SAML2, LDAP, and JWT. First-class Spring MVC, WebFlux, and gRPC integration.' },
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.8 }}>
        You could implement your own security layer — but Spring Security solves problems you haven't considered yet: session fixation attacks, clickjacking, CORS misconfigurations, concurrent session control, and remember-me token security.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '14px' }}>
        {reasons.map(r => (
          <div key={r.title} style={{
            padding: '18px 20px', borderRadius: 'var(--radius)',
            border: '1px solid var(--border)', background: 'var(--bg-secondary)',
            display: 'flex', flexDirection: 'column', gap: '8px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '20px' }}>{r.icon}</span>
              <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text)' }}>{r.title}</span>
            </div>
            <p style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.65, margin: 0, paddingLeft: '30px' }}>{r.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// SS-3: Spring Security Architecture
function SS_Architecture() {
  const layers = [
    { id: '1', label: 'HTTP Request', sublabel: 'Incoming from client', color: '#6366f1', bg: 'rgba(99,102,241,0.08)' },
    { id: '2', label: 'DelegatingFilterProxy', sublabel: 'Bridges Servlet ↔ Spring context', color: '#8b5cf6', bg: 'rgba(139,92,246,0.08)' },
    { id: '3', label: 'FilterChainProxy', sublabel: 'Selects the right SecurityFilterChain', color: '#a78bfa', bg: 'rgba(167,139,250,0.08)' },
    { id: '4', label: 'SecurityFilterChain', sublabel: 'Your custom filter pipeline', color: '#c4b5fd', bg: 'rgba(196,181,253,0.08)' },
    { id: '5', label: 'AuthenticationManager', sublabel: 'Delegates to AuthenticationProvider(s)', color: '#10b981', bg: 'rgba(16,185,129,0.08)' },
    { id: '6', label: 'SecurityContext', sublabel: 'Holds authenticated principal', color: '#34d399', bg: 'rgba(52,211,153,0.08)' },
    { id: '7', label: 'Controller / Resource', sublabel: 'Your business logic (if authorized)', color: '#f59e0b', bg: 'rgba(245,158,11,0.08)' },
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.8 }}>
        Spring Security's architecture is layered. At the core is a servlet <code>Filter</code> called <strong>DelegatingFilterProxy</strong> which bridges the Servlet container lifecycle with Spring's ApplicationContext, enabling the security filter chain to access Spring beans.
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
        {layers.map((layer, i) => (
          <div key={layer.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{
              width: '100%', maxWidth: '520px',
              padding: '12px 20px', borderRadius: 'var(--radius)',
              border: `1px solid ${layer.color}30`, background: layer.bg,
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            }}>
              <div>
                <div style={{ fontSize: '12px', fontWeight: 700, color: layer.color, fontFamily: 'var(--font-mono)' }}>{layer.label}</div>
                <div style={{ fontSize: '11px', color: 'var(--text-dim)', marginTop: '2px' }}>{layer.sublabel}</div>
              </div>
              <div style={{
                fontSize: '10px', fontWeight: 700, fontFamily: 'var(--font-mono)',
                color: layer.color, opacity: 0.7,
              }}>Layer {layer.id}</div>
            </div>
            {i < layers.length - 1 && (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '4px 0' }}>
                <div style={{ width: '2px', height: '12px', background: 'var(--border-strong)' }} />
                <svg width="10" height="6" viewBox="0 0 10 6"><polygon points="5,6 0,0 10,0" fill="var(--border-strong)" /></svg>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// SS-4: Security Filter Chain
function SS_FilterChain() {
  const code = `@Bean
public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
    http
        // 1. Disable CSRF for stateless REST API
        .csrf(AbstractHttpConfigurer::disable)

        // 2. Configure endpoint authorization (RBAC Gates)
        .authorizeHttpRequests(auth -> auth
            .requestMatchers("/api/auth/**").permitAll()
            .requestMatchers("/api/admin/**").hasAuthority("ROLE_ADMIN")
            .requestMatchers("/api/user/**").hasAnyAuthority("ROLE_USER", "ROLE_ADMIN")
            .anyRequest().authenticated()
        )

        // 3. Stateless Session Management (no server-side sessions)
        .sessionManagement(session -> session
            .sessionCreationPolicy(SessionCreationPolicy.STATELESS)
        )

        // 4. Disable defaults that assume a browser client
        .httpBasic(AbstractHttpConfigurer::disable)
        .formLogin(AbstractHttpConfigurer::disable)
        .logout(logout -> logout.disable())

        // 5. Register custom JWT filter BEFORE UsernamePasswordAuthenticationFilter
        .addFilterBefore(jwtAuthenticationFilter,
            UsernamePasswordAuthenticationFilter.class);

    return http.build();
}`;

  const filters = [
    { name: 'DisableEncodeUrlFilter', purpose: 'Prevents session ID leaking via URL encoding' },
    { name: 'WebAsyncManagerIntegrationFilter', purpose: 'Integrates SecurityContext with async request processing' },
    { name: 'SecurityContextHolderFilter', purpose: 'Loads/saves SecurityContext for each request' },
    { name: 'HeaderWriterFilter', purpose: 'Adds security headers: X-Frame-Options, X-XSS-Protection, HSTS' },
    { name: 'CsrfFilter', purpose: 'Validates CSRF tokens (disabled for stateless REST APIs)' },
    { name: 'JwtAuthenticationFilter', purpose: '★ Custom filter — validates Bearer token & populates SecurityContext' },
    { name: 'UsernamePasswordAuthenticationFilter', purpose: 'Handles form-based login credentials (bypassed in JWT setup)' },
    { name: 'ExceptionTranslationFilter', purpose: 'Converts AuthenticationException / AccessDeniedException to HTTP responses' },
    { name: 'AuthorizationFilter', purpose: 'Final gatekeeper — checks authorization rules on the request' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.8 }}>
        The <strong>SecurityFilterChain</strong> is the core of Spring Security configuration. Every incoming request flows through a defined sequence of filters. The order of filters is fixed by Spring Security — you can add custom filters at specific positions using <code>addFilterBefore</code> or <code>addFilterAfter</code>.
      </p>

      <div style={{ position: 'relative' }}>
        <CopyCodeButton code={code} />
        <pre style={{
          background: 'var(--bg-card)', border: '1px solid var(--border-strong)',
          borderRadius: '8px', padding: '40px 20px 20px 20px',
          fontSize: '12px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)',
          lineHeight: 1.7, overflowX: 'auto', margin: 0,
        }}>
          <code>
            <span style={{ color: '#c4b5fd' }}>{'@Bean'}{'\n'}</span>
            <span style={{ color: '#93c5fd' }}>{'public '}</span><span style={{ color: '#86efac' }}>{'SecurityFilterChain'}</span><span style={{ color: 'var(--text-muted)' }}>{' securityFilterChain('}</span><span style={{ color: '#86efac' }}>{'HttpSecurity'}</span><span style={{ color: 'var(--text-muted)' }}>{' http) throws Exception {\n'}</span>
            <span style={{ color: 'var(--text-muted)' }}>{'    http\n'}</span>
            <span style={{ color: '#64748b' }}>{'        // 1. Disable CSRF for stateless REST API\n'}</span>
            <span style={{ color: 'var(--text-muted)' }}>{'        .csrf('}</span><span style={{ color: '#86efac' }}>{'AbstractHttpConfigurer'}</span><span style={{ color: 'var(--text-muted)' }}>{'::disable)\n\n'}</span>
            <span style={{ color: '#64748b' }}>{'        // 2. Configure endpoint authorization (RBAC Gates)\n'}</span>
            <span style={{ color: 'var(--text-muted)' }}>{'        .authorizeHttpRequests(auth -> auth\n'}</span>
            <span style={{ color: 'var(--text-muted)' }}>{'            .requestMatchers('}</span><span style={{ color: '#fbbf24' }}>{'"/api/auth/**"'}</span><span style={{ color: 'var(--text-muted)' }}>{')'}</span><span style={{ color: '#93c5fd' }}>{'.permitAll()\n'}</span>
            <span style={{ color: 'var(--text-muted)' }}>{'            .requestMatchers('}</span><span style={{ color: '#fbbf24' }}>{'"/api/admin/**"'}</span><span style={{ color: 'var(--text-muted)' }}>{')'}</span><span style={{ color: '#93c5fd' }}>{'.hasAuthority('}</span><span style={{ color: '#fbbf24' }}>{'\'ROLE_ADMIN\'\n'}</span>
            <span style={{ color: 'var(--text-muted)' }}>{'            .anyRequest()'}</span><span style={{ color: '#93c5fd' }}>{'.authenticated()\n'}</span>
            <span style={{ color: 'var(--text-muted)' }}>{'        )\n\n'}</span>
            <span style={{ color: '#64748b' }}>{'        // 3. Stateless Session — no server-side sessions\n'}</span>
            <span style={{ color: 'var(--text-muted)' }}>{'        .sessionManagement(session -> session\n'}</span>
            <span style={{ color: 'var(--text-muted)' }}>{'            .sessionCreationPolicy('}</span><span style={{ color: '#86efac' }}>{'SessionCreationPolicy'}</span><span style={{ color: 'var(--text-muted)' }}>{'.STATELESS)\n'}</span>
            <span style={{ color: 'var(--text-muted)' }}>{'        )\n\n'}</span>
            <span style={{ color: '#64748b' }}>{'        // 4. Register custom JWT filter BEFORE default auth filter\n'}</span>
            <span style={{ color: 'var(--text-muted)' }}>{'        .addFilterBefore(jwtAuthenticationFilter,\n'}</span>
            <span style={{ color: '#86efac' }}>{'            UsernamePasswordAuthenticationFilter'}</span><span style={{ color: 'var(--text-muted)' }}>{'.class);\n\n'}</span>
            <span style={{ color: '#93c5fd' }}>{'    return '}</span><span style={{ color: 'var(--text-muted)' }}>{'http.build();\n'}</span>
            <span style={{ color: 'var(--text-muted)' }}>{'}'}</span>
          </code>
        </pre>
      </div>

      <div>
        <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.08em', fontFamily: 'var(--font-mono)', marginBottom: '12px' }}>Default Filter Order (Simplified)</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {filters.map((f, i) => (
            <div key={f.name} style={{
              display: 'flex', alignItems: 'flex-start', gap: '12px',
              padding: '10px 14px', borderRadius: '6px',
              background: f.name === 'JwtAuthenticationFilter' ? 'rgba(99,102,241,0.08)' : 'var(--bg-secondary)',
              border: f.name === 'JwtAuthenticationFilter' ? '1px solid rgba(99,102,241,0.3)' : '1px solid transparent',
            }}>
              <span style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--text-dim)', width: '18px', flexShrink: 0, marginTop: '1px' }}>{i + 1}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '11px', fontWeight: 700, fontFamily: 'var(--font-mono)', color: f.name === 'JwtAuthenticationFilter' ? 'var(--accent)' : 'var(--text)' }}>{f.name}</div>
                <div style={{ fontSize: '11px', color: 'var(--text-dim)', marginTop: '2px' }}>{f.purpose}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// SS-5: Authentication Flow
function SS_AuthFlow() {
  const steps = [
    { step: '01', title: 'Request Arrives', desc: 'HTTP request hits the servlet container. DelegatingFilterProxy delegates to FilterChainProxy.' },
    { step: '02', title: 'JwtAuthenticationFilter', desc: 'Extracts JWT from Authorization header. Calls jwtService.isTokenValid(). If invalid or missing — passes through without authentication.' },
    { step: '03', title: 'Token Validation', desc: 'jwtService.extractEmail() and extractRoles() parse claims. Roles are mapped to List<SimpleGrantedAuthority>.' },
    { step: '04', title: 'Build Authentication Token', desc: 'Creates UsernamePasswordAuthenticationToken(email, null, authorities). Sets WebAuthenticationDetails from the request.' },
    { step: '05', title: 'SecurityContext Population', desc: 'SecurityContextHolder.getContext().setAuthentication(authToken) locks in the authenticated principal for the duration of the request.' },
    { step: '06', title: 'AuthorizationFilter', desc: 'Checks the authenticated principal against configured authorization rules (requestMatchers). Throws AccessDeniedException if unauthorized.' },
    { step: '07', title: 'Controller', desc: 'Request reaches your @RestController method. @PreAuthorize and @Secured annotations are evaluated at this point via method security.' },
  ];
  const filterCode = `@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private final JwtService jwtService;

    @Override
    protected void doFilterInternal(
            @NonNull HttpServletRequest request,
            @NonNull HttpServletResponse response,
            @NonNull FilterChain filterChain
    ) throws ServletException, IOException {

        final String authHeader = request.getHeader("Authorization");

        // Skip if no Bearer token present
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            filterChain.doFilter(request, response);
            return;
        }

        String jwt = authHeader.substring(7);

        if (jwtService.isTokenValid(jwt)) {
            String userEmail = jwtService.extractEmail(jwt);

            if (userEmail != null &&
                SecurityContextHolder.getContext().getAuthentication() == null) {

                // Map JWT roles to GrantedAuthorities
                List<String> roles = jwtService.extractRoles(jwt);
                List<SimpleGrantedAuthority> authorities = roles.stream()
                        .map(SimpleGrantedAuthority::new)
                        .collect(Collectors.toList());

                UsernamePasswordAuthenticationToken authToken =
                    new UsernamePasswordAuthenticationToken(
                        userEmail, null, authorities);

                authToken.setDetails(
                    new WebAuthenticationDetailsSource().buildDetails(request));

                // Lock security context
                SecurityContextHolder.getContext().setAuthentication(authToken);
            }
        }

        filterChain.doFilter(request, response);
    }
}`;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.8 }}>
        In a JWT-stateless setup, Spring Security's authentication flow is driven entirely by the custom <strong>JwtAuthenticationFilter</strong>. There is no form login, no session, and no UserDetailsService query on each request.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        {steps.map((s, i) => (
          <div key={s.step} style={{ display: 'flex', gap: '0' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginRight: '14px' }}>
              <div style={{
                width: '28px', height: '28px', borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: 'var(--accent)', color: 'white',
                fontSize: '9px', fontWeight: 700, fontFamily: 'var(--font-mono)', flexShrink: 0,
              }}>{s.step}</div>
              {i < steps.length - 1 && <div style={{ width: '2px', flex: 1, background: 'var(--border)', minHeight: '16px' }} />}
            </div>
            <div style={{
              flex: 1, paddingBottom: i < steps.length - 1 ? '14px' : '0',
              paddingTop: '4px',
            }}>
              <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text)', marginBottom: '3px' }}>{s.title}</div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.6 }}>{s.desc}</div>
            </div>
          </div>
        ))}
      </div>

      <div>
        <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.08em', fontFamily: 'var(--font-mono)', marginBottom: '10px' }}>JwtAuthenticationFilter.java — from auth-system</div>
        <div style={{ position: 'relative' }}>
          <CopyCodeButton code={filterCode} />
          <pre style={{
            background: 'var(--bg-card)', border: '1px solid var(--border-strong)',
            borderRadius: '8px', padding: '40px 20px 20px 20px',
            fontSize: '11.5px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)',
            lineHeight: 1.7, overflowX: 'auto', margin: 0,
          }}><code>{filterCode}</code></pre>
        </div>
      </div>
    </div>
  );
}

// SS-6: Authorization Flow
function SS_AuthorizationFlow() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.8 }}>
        Once authentication is established (the SecurityContext has a valid Authentication object), Spring Security enforces authorization. Authorization happens at two levels: <strong>request-level</strong> via URL pattern matching in the filter chain, and <strong>method-level</strong> via annotations.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '14px' }}>
        {[
          {
            title: 'Request-Level Authorization',
            type: 'URL Pattern Matching',
            color: '#6366f1',
            items: [
              '.requestMatchers("/api/auth/**").permitAll()',
              '.requestMatchers("/api/admin/**").hasAuthority("ROLE_ADMIN")',
              '.requestMatchers("/api/user/**").hasAnyAuthority("ROLE_USER", "ROLE_ADMIN")',
              '.anyRequest().authenticated()',
            ]
          },
          {
            title: 'Method-Level Authorization',
            type: '@EnableMethodSecurity',
            color: '#10b981',
            items: [
              '@PreAuthorize("hasRole(\'ADMIN\')") — checks before method call',
              '@PostAuthorize("returnObject.owner == authentication.name") — checks after',
              '@Secured({"ROLE_ADMIN", "ROLE_MOD"}) — simpler role check',
              '@RolesAllowed("ADMIN") — JSR-250 annotation',
            ]
          }
        ].map(col => (
          <div key={col.title} style={{
            padding: '18px 20px', borderRadius: 'var(--radius)',
            border: `1px solid ${col.color}30`, background: 'var(--bg-secondary)',
          }}>
            <div style={{ fontSize: '10px', fontWeight: 700, color: col.color, fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '4px' }}>{col.type}</div>
            <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text)', marginBottom: '12px' }}>{col.title}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
              {col.items.map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                  <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: col.color, marginTop: '5px', flexShrink: 0 }} />
                  <code style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', lineHeight: 1.5 }}>{item}</code>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div style={{
        padding: '14px 18px', borderRadius: 'var(--radius)',
        background: 'rgba(245,158,11,0.06)', border: '1px solid rgba(245,158,11,0.25)',
        display: 'flex', gap: '10px', alignItems: 'flex-start',
      }}>
        <span style={{ fontSize: '16px', flexShrink: 0 }}>💡</span>
        <p style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.65, margin: 0 }}>
          <strong style={{ color: 'var(--text)' }}>Key insight:</strong> Request-level authorization is coarse-grained — it secures entire URL patterns. Method-level authorization (@PreAuthorize) is fine-grained — it can access the actual method arguments and return values to make contextual decisions.
        </p>
      </div>
    </div>
  );
}

// SS-7: Role-Based Access Control
function SS_RBAC() {
  const rbacCode = `// 1. Entity: User has a Set<Role>
@Entity
public class User {
    @ManyToMany(fetch = FetchType.EAGER)
    private Set<Role> roles;
}

// 2. Role Enum
public enum Role {
    ROLE_USER,
    ROLE_ADMIN
}

// 3. SecurityConfig — route gates
.authorizeHttpRequests(auth -> auth
    .requestMatchers("/api/auth/**").permitAll()
    .requestMatchers("/api/admin/**").hasAuthority("ROLE_ADMIN")
    .requestMatchers("/api/user/**").hasAnyAuthority("ROLE_USER", "ROLE_ADMIN")
    .anyRequest().authenticated()
)

// 4. Method-level security
@Configuration
@EnableMethodSecurity  // Enable @PreAuthorize, @PostAuthorize
public class SecurityConfig { ... }

// 5. Protect individual endpoints
@GetMapping("/api/admin/dashboard")
@PreAuthorize("hasAuthority('ROLE_ADMIN')")
public ResponseEntity<?> getDashboard() { ... }

// 6. AdminController — roles enforced at URL and method level
@RestController
@RequestMapping("/api/admin")
public class AdminController {
    @GetMapping("/dashboard")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getDashboard() {
        // Accessible only to ROLE_ADMIN — double-enforced by
        // SecurityConfig + @PreAuthorize
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalUsers", 450);
        stats.put("activeSessions", 125);
        return new ResponseEntity<>(ApiResponse.success("...", stats), OK);
    }
}`;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.8 }}>
        In my auth-system project, RBAC is implemented with two roles: <code>ROLE_USER</code> and <code>ROLE_ADMIN</code>. Roles are stored on the User entity, embedded in the JWT payload during token generation, and extracted by the JwtAuthenticationFilter to populate GrantedAuthorities.
      </p>
      <div style={{ position: 'relative' }}>
        <CopyCodeButton code={rbacCode} />
        <pre style={{
          background: 'var(--bg-card)', border: '1px solid var(--border-strong)',
          borderRadius: '8px', padding: '40px 20px 20px 20px',
          fontSize: '11.5px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)',
          lineHeight: 1.7, overflowX: 'auto', margin: 0,
        }}><code>{rbacCode}</code></pre>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px' }}>
        {[
          { role: 'ROLE_USER', access: ['/api/user/**'], denied: ['/api/admin/**'], color: '#10b981' },
          { role: 'ROLE_ADMIN', access: ['/api/user/**', '/api/admin/**'], denied: [], color: '#ef4444' },
        ].map(r => (
          <div key={r.role} style={{
            padding: '16px 18px', borderRadius: 'var(--radius)',
            border: `1px solid ${r.color}30`, background: 'var(--bg-secondary)',
          }}>
            <div style={{ fontSize: '11px', fontWeight: 700, color: r.color, fontFamily: 'var(--font-mono)', marginBottom: '10px' }}>{r.role}</div>
            <div style={{ fontSize: '11px', color: 'var(--text-dim)', marginBottom: '4px' }}>Permitted:</div>
            {r.access.map(a => <div key={a} style={{ fontSize: '11px', color: '#10b981', fontFamily: 'var(--font-mono)', marginBottom: '2px' }}>✓ {a}</div>)}
            {r.denied.length > 0 && <>
              <div style={{ fontSize: '11px', color: 'var(--text-dim)', marginTop: '6px', marginBottom: '4px' }}>Denied:</div>
              {r.denied.map(a => <div key={a} style={{ fontSize: '11px', color: '#ef4444', fontFamily: 'var(--font-mono)', marginBottom: '2px' }}>✗ {a}</div>)}
            </>}
          </div>
        ))}
      </div>
    </div>
  );
}

// SS-8: Common Security Annotations
function SS_Annotations() {
  const annotations = [
    {
      name: '@EnableWebSecurity',
      on: 'Config class',
      desc: 'Enables Spring Security\'s web security support and provides the Spring MVC integration. Required to define a SecurityFilterChain bean.',
      example: '@Configuration\n@EnableWebSecurity\npublic class SecurityConfig { ... }',
    },
    {
      name: '@EnableMethodSecurity',
      on: 'Config class',
      desc: 'Enables @PreAuthorize, @PostAuthorize, @Secured, and @RolesAllowed method-level security annotations. Replaces the deprecated @EnableGlobalMethodSecurity.',
      example: '@EnableMethodSecurity // Enables @PreAuthorize\n@Configuration\npublic class SecurityConfig { ... }',
    },
    {
      name: '@PreAuthorize',
      on: 'Method / Class',
      desc: 'Evaluates a Spring Expression Language (SpEL) expression BEFORE the method executes. Can inspect method arguments using parameter names.',
      example: '@GetMapping("/admin/dashboard")\n@PreAuthorize("hasAuthority(\'ROLE_ADMIN\')")\npublic ResponseEntity<?> getStats() { ... }',
    },
    {
      name: '@PostAuthorize',
      on: 'Method',
      desc: 'Evaluates a SpEL expression AFTER the method returns. Useful for domain-object-level security where you need to inspect the return value.',
      example: '@PostAuthorize("returnObject.body.owner == authentication.name")\npublic ResponseEntity<Report> getReport(Long id) { ... }',
    },
    {
      name: '@Secured',
      on: 'Method / Class',
      desc: 'A simpler, less expressive alternative to @PreAuthorize. Only accepts role name strings. Does not support SpEL expressions.',
      example: '@Secured({"ROLE_ADMIN", "ROLE_MODERATOR"})\npublic void deleteUser(Long id) { ... }',
    },
    {
      name: '@AuthenticationPrincipal',
      on: 'Method parameter',
      desc: 'Injects the currently authenticated principal directly into your controller method. Avoids manual SecurityContextHolder.getContext() lookups.',
      example: '@GetMapping("/profile")\npublic ResponseEntity<?> getProfile(\n    @AuthenticationPrincipal UserDetails user) {\n    return ResponseEntity.ok(user.getUsername());\n}',
    },
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.8 }}>
        Spring Security's annotation model allows you to express security rules directly in your code. Annotations keep security concerns co-located with the code they protect, making them easy to audit.
      </p>
      {annotations.map(a => (
        <div key={a.name} style={{
          borderRadius: 'var(--radius)', border: '1px solid var(--border)',
          background: 'var(--bg-secondary)', overflow: 'hidden',
        }}>
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            padding: '12px 16px', borderBottom: '1px solid var(--border)',
            background: 'var(--bg-card)',
          }}>
            <code style={{ fontSize: '12px', fontWeight: 700, color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>{a.name}</code>
            <span style={{ fontSize: '10px', fontWeight: 600, color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', background: 'var(--bg)', padding: '2px 8px', borderRadius: '20px', border: '1px solid var(--border)' }}>on {a.on}</span>
          </div>
          <div style={{ padding: '12px 16px' }}>
            <p style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.65, margin: '0 0 10px 0' }}>{a.desc}</p>
            <pre style={{
              background: 'var(--bg)', borderRadius: '5px', padding: '10px 14px',
              fontSize: '11px', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)',
              lineHeight: 1.6, margin: 0, overflowX: 'auto',
            }}><code>{a.example}</code></pre>
          </div>
        </div>
      ))}
    </div>
  );
}

// SS-9: Security Configuration (full SecurityConfig)
function SS_Config() {
  const securityConfigCode = `package com.edu.authsystem.config;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

/**
 * Configuration class for Spring Security.
 * Sets up custom JWT filtering pipelines and maps RBAC route gates.
 */
@Configuration
@EnableWebSecurity
@EnableMethodSecurity
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthenticationFilter;

    @Autowired
    public SecurityConfig(JwtAuthenticationFilter jwtAuthenticationFilter) {
        this.jwtAuthenticationFilter = jwtAuthenticationFilter;
    }

    /**
     * Password encoder bean using BCrypt hashing algorithm.
     */
    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    /**
     * Security filter chain configuring request security permissions.
     */
    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
            // 1. Disable CSRF — stateless REST API uses JWT, not cookies
            .csrf(AbstractHttpConfigurer::disable)

            // 2. Configure endpoint authorization (RBAC Gates)
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/api/auth/**").permitAll()
                .requestMatchers("/api/admin/**").hasAuthority("ROLE_ADMIN")
                .requestMatchers("/api/user/**").hasAnyAuthority("ROLE_USER", "ROLE_ADMIN")
                .anyRequest().authenticated()
            )

            // 3. Stateless Session Management
            .sessionManagement(session -> session
                .sessionCreationPolicy(SessionCreationPolicy.STATELESS)
            )

            // 4. Disable default authentication dialogs
            .httpBasic(AbstractHttpConfigurer::disable)
            .formLogin(AbstractHttpConfigurer::disable)
            .logout(logout -> logout.disable())

            // 5. Register the custom JWT filter interceptor
            .addFilterBefore(jwtAuthenticationFilter,
                UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }
}`;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.8 }}>
        This is the complete <strong>SecurityConfig.java</strong> from my <code>auth-system</code> project. It demonstrates all five configuration concerns in one class: CSRF disablement, RBAC route gates, stateless sessions, disabled defaults, and custom filter registration.
      </p>
      <div style={{ position: 'relative' }}>
        <CopyCodeButton code={securityConfigCode} />
        <pre style={{
          background: 'var(--bg-card)', border: '1px solid var(--border-strong)',
          borderRadius: '8px', padding: '40px 20px 20px 20px',
          fontSize: '11.5px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)',
          lineHeight: 1.7, overflowX: 'auto', margin: 0, maxHeight: '480px',
        }}><code>{securityConfigCode}</code></pre>
      </div>
    </div>
  );
}

// SS-10: Best Practices
function SS_BestPractices() {
  const practices = [
    { ok: true,  text: 'Use SessionCreationPolicy.STATELESS for REST APIs — eliminates server-side session overhead.' },
    { ok: true,  text: 'Disable CSRF only for stateless APIs authenticated via Bearer tokens (not cookies).' },
    { ok: true,  text: 'Prefer @PreAuthorize over URL-based security for fine-grained, contextual access control.' },
    { ok: true,  text: 'Always use BCryptPasswordEncoder with cost factor ≥ 12 for password hashing.' },
    { ok: true,  text: 'Use @EnableMethodSecurity — it\'s the replacement for the deprecated @EnableGlobalMethodSecurity.' },
    { ok: true,  text: 'Add X-Frame-Options, X-XSS-Protection, and HSTS headers via Spring Security\'s built-in header configuration.' },
    { ok: true,  text: 'Use OncePerRequestFilter as the base class for custom filters — guarantees single execution per request.' },
    { ok: true,  text: 'Validate JWT signature on EVERY request in the filter. Never trust the payload without signature verification.' },
    { ok: true,  text: 'Implement ExceptionTranslationFilter-aware exceptions — throw AuthenticationException or AccessDeniedException so Spring Security handles HTTP response codes correctly.' },
    { ok: true,  text: 'Scope SecurityFilterChain beans by path when you have multiple chains (e.g., one for /api/, one for /actuator/).' },
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {practices.map((p, i) => (
        <div key={i} style={{
          display: 'flex', alignItems: 'flex-start', gap: '12px',
          padding: '12px 16px', borderRadius: '7px',
          background: 'rgba(16,185,129,0.05)',
          border: '1px solid rgba(16,185,129,0.18)',
        }}>
          <span style={{ color: '#10b981', flexShrink: 0, marginTop: '1px' }}><CheckCircle size={14} /></span>
          <span style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.65 }}>{p.text}</span>
        </div>
      ))}
    </div>
  );
}

// SS-11: Common Mistakes
function SS_CommonMistakes() {
  const mistakes = [
    { text: 'Disabling CSRF without understanding the implication — only disable it for token-authenticated (Bearer) APIs, not cookie-based auth.' },
    { text: 'Using .antMatchers() — this was deprecated in Spring Security 6. Use .requestMatchers() instead.' },
    { text: 'Forgetting @EnableMethodSecurity when using @PreAuthorize — the annotations silently do nothing without the enabler.' },
    { text: 'Letting the SecurityContext leak between threads — always use DelegatingSecurityContextExecutor when spawning async tasks.' },
    { text: 'Exposing /actuator/** endpoints without authentication in production — always secure or exclude these behind a separate filter chain.' },
    { text: 'Using HTTP Basic auth in production REST APIs — it sends credentials on every request with only Base64 encoding (easily decoded).' },
    { text: 'Catching exceptions inside OncePerRequestFilter without re-throwing — SecurityExceptionTranslationFilter never gets to convert them to proper HTTP 401/403 responses.' },
    { text: 'Calling filterChain.doFilter() after setting an error response — this can result in the filter chain continuing even after a rejection.' },
    { text: 'Using WebSecurityConfigurerAdapter — it was deprecated in Spring Security 5.7. The correct approach is to define SecurityFilterChain beans directly.' },
    { text: 'Trusting roles embedded in the JWT without server-side re-validation of user status — a disabled user can still authenticate until their token expires.' },
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {mistakes.map((m, i) => (
        <div key={i} style={{
          display: 'flex', alignItems: 'flex-start', gap: '12px',
          padding: '12px 16px', borderRadius: '7px',
          background: 'rgba(239,68,68,0.05)',
          border: '1px solid rgba(239,68,68,0.18)',
        }}>
          <span style={{ color: '#ef4444', flexShrink: 0, marginTop: '1px' }}><XCircle size={14} /></span>
          <span style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.65 }}>{m.text}</span>
        </div>
      ))}
    </div>
  );
}

// SS-12: How I Used Spring Security
function SS_HowIUsedIt() {
  const decisions = [
    {
      title: 'Chose JwtAuthenticationFilter over UserDetailsService',
      desc: 'Since JWTs are self-contained, I don\'t call the database on every request. Roles are embedded in the JWT payload and extracted directly by jwtService.extractRoles(). This keeps authentication at < 5ms.',
    },
    {
      title: 'Double-enforced RBAC: URL + method level',
      desc: 'SecurityConfig blocks wrong-role requests at the URL gate (/api/admin/** → ROLE_ADMIN only). @EnableMethodSecurity enables a second guard at the controller level. Defense in depth — one misconfigured route doesn\'t open the system.',
    },
    {
      title: 'STATELESS session — no Redis for sessions',
      desc: 'SessionCreationPolicy.STATELESS means Spring Security never creates or looks up a session. Redis is only used for token blacklisting (logout/revocation), not for session state. This halves Redis read traffic.',
    },
    {
      title: 'Disabled form login and HTTP Basic',
      desc: 'Explicitly disabled to prevent Spring Security\'s auto-configured login page from appearing. A REST API should return 401 JSON, not a redirect to /login. Disabling also removes unnecessary filter overhead.',
    },
  ];

  const projectCode = `// From: com.edu.authsystem.config.SecurityConfig
// Real production-grade configuration used in the auth-system project

.authorizeHttpRequests(auth -> auth
    // Public routes — no token required
    .requestMatchers("/api/auth/**").permitAll()

    // Admin-only routes — ROLE_ADMIN authority required
    .requestMatchers("/api/admin/**").hasAuthority("ROLE_ADMIN")

    // User routes — ROLE_USER or ROLE_ADMIN
    .requestMatchers("/api/user/**").hasAnyAuthority("ROLE_USER", "ROLE_ADMIN")

    // Everything else — authenticated only
    .anyRequest().authenticated()
)`;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{
        padding: '16px 20px', borderRadius: 'var(--radius)',
        background: 'rgba(99,102,241,0.06)', border: '1px solid rgba(99,102,241,0.2)',
      }}>
        <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--accent)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '6px' }}>Project: auth-system</div>
        <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.65, margin: 0 }}>
          I used Spring Security in the <strong style={{ color: 'var(--text)' }}>Secure Auth System</strong> project to secure a production-grade REST API. The implementation combines JWT-stateless authentication, RBAC route gates, and BCrypt password hashing. Below are the key engineering decisions I made.
        </p>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {decisions.map((d, i) => (
          <div key={i} style={{
            padding: '14px 18px', borderRadius: 'var(--radius)',
            border: '1px solid var(--border)', background: 'var(--bg-secondary)',
          }}>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
              <div style={{
                width: '20px', height: '20px', borderRadius: '50%',
                background: 'var(--accent)', color: 'white', display: 'flex',
                alignItems: 'center', justifyContent: 'center',
                fontSize: '9px', fontWeight: 700, flexShrink: 0, marginTop: '1px',
              }}>{i + 1}</div>
              <div>
                <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text)', marginBottom: '5px' }}>{d.title}</div>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.65 }}>{d.desc}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div>
        <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.08em', fontFamily: 'var(--font-mono)', marginBottom: '10px' }}>RBAC Gate Configuration — auth-system</div>
        <div style={{ position: 'relative' }}>
          <CopyCodeButton code={projectCode} />
          <pre style={{
            background: 'var(--bg-card)', border: '1px solid var(--border-strong)',
            borderRadius: '8px', padding: '40px 20px 20px 20px',
            fontSize: '12px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)',
            lineHeight: 1.7, overflowX: 'auto', margin: 0,
          }}><code>{projectCode}</code></pre>
        </div>
      </div>
    </div>
  );
}

// SS-13: Interview Questions
function SS_InterviewQuestions() {
  const qas = [
    {
      q: 'What is the difference between Authentication and Authorization in Spring Security?',
      a: 'Authentication answers "Who are you?" — it verifies identity by validating credentials (password, token, certificate). Authorization answers "What can you do?" — it checks if the authenticated principal has permission to perform the requested action. Spring Security separates these concerns into the AuthenticationManager (authentication) and the AuthorizationFilter (authorization). Authentication always happens before authorization.',
    },
    {
      q: 'How does the Spring Security filter chain work?',
      a: 'Every HTTP request passes through a pipeline of security Filters registered as a SecurityFilterChain. The DelegatingFilterProxy bridges the Servlet container to the Spring ApplicationContext. The FilterChainProxy selects the matching SecurityFilterChain based on request path patterns. Each filter in the chain has a single responsibility (CSRF check, header writing, JWT validation, etc.) and the fixed order ensures security properties are maintained.',
    },
    {
      q: 'Why would you disable CSRF protection in a REST API?',
      a: 'CSRF attacks exploit the browser\'s automatic inclusion of session cookies in cross-site requests. Stateless REST APIs authenticated with Bearer tokens (JWT) are immune to CSRF because the Authorization header is never sent automatically by the browser. Disabling CSRF removes unnecessary filter processing and avoids CSRF token management overhead. However, if your API uses cookie-based authentication, CSRF protection MUST remain enabled.',
    },
    {
      q: 'What is SessionCreationPolicy.STATELESS and why use it?',
      a: 'STATELESS tells Spring Security to never create or look up an HttpSession. Each request is authenticated independently via its token. This enables true horizontal scalability (no shared session state across nodes), eliminates session fixation vulnerabilities, and reduces server memory overhead. It pairs naturally with JWT authentication where all user state is encoded in the token itself.',
    },
    {
      q: 'Explain the SecurityContext and SecurityContextHolder.',
      a: 'The SecurityContext holds the Authentication object representing the current user. SecurityContextHolder provides static access to the SecurityContext using a ThreadLocal strategy by default, meaning the security context is thread-scoped. After authentication, the filter stores the Authentication in the SecurityContextHolder. All Spring Security authorization decisions and @AuthenticationPrincipal injections read from this context.',
    },
    {
      q: 'What is the difference between @PreAuthorize and @Secured?',
      a: '@PreAuthorize accepts Spring Expression Language (SpEL) and can inspect method arguments (e.g., #userId == authentication.principal.id). @Secured only accepts a list of role string literals and does not support SpEL. @PreAuthorize is more expressive and is the recommended approach. Both require @EnableMethodSecurity on your config class. @PostAuthorize is similar to @PreAuthorize but evaluates after the method returns, useful for object-ownership checks.',
    },
    {
      q: 'How do you handle authentication failures in a custom filter?',
      a: 'In a custom OncePerRequestFilter, if the token is invalid or missing and the endpoint requires authentication, you should call filterChain.doFilter(request, response) without populating the SecurityContext. Spring Security\'s ExceptionTranslationFilter downstream will detect the empty SecurityContext, trigger the AuthenticationEntryPoint, and return a 401 response. Never manually write error responses inside the filter — it bypasses Spring Security\'s exception handling.',
    },
    {
      q: 'What is the role of GrantedAuthority in Spring Security?',
      a: 'GrantedAuthority represents a permission or role granted to an Authentication principal. Spring Security stores these as a Collection<? extends GrantedAuthority> on the Authentication object. In my auth-system, JWT roles are extracted and mapped to SimpleGrantedAuthority objects (e.g., new SimpleGrantedAuthority("ROLE_ADMIN")). The hasAuthority() and hasRole() expressions in authorization rules compare against these GrantedAuthority values.',
    },
  ];

  return <SS_AccordionList items={qas} />;
}

function SS_AccordionList({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
      {items.map((item, i) => (
        <div key={i} style={{
          borderRadius: 'var(--radius)', border: '1px solid var(--border)',
          overflow: 'hidden', background: 'var(--bg-secondary)',
          transition: 'border-color 0.15s',
          ...(open === i ? { borderColor: 'var(--border-strong)' } : {}),
        }}>
          <button
            onClick={() => setOpen(open === i ? null : i)}
            style={{
              width: '100%', display: 'flex', alignItems: 'center',
              justifyContent: 'space-between', gap: '12px',
              padding: '13px 16px', background: 'none', border: 'none',
              cursor: 'pointer', textAlign: 'left',
            }}
          >
            <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text)', lineHeight: 1.4 }}>{item.q}</span>
            <span style={{ color: 'var(--text-dim)', flexShrink: 0, transition: 'transform 0.2s', transform: open === i ? 'rotate(180deg)' : 'none', display: 'flex' }}>
              <ChevronDown size={15} />
            </span>
          </button>
          {open === i && (
            <div style={{ padding: '4px 16px 16px 16px', borderTop: '1px solid var(--border)' }}>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.75, margin: 0 }}>{item.a}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// SS-14: Summary
function SS_Summary() {
  const points = [
    { label: 'Filter Chain', value: 'Every request flows through a SecurityFilterChain. Order is fixed; custom filters inserted via addFilterBefore.' },
    { label: 'Authentication', value: 'Custom JwtAuthenticationFilter extracts Bearer token, validates it, and populates SecurityContext with GrantedAuthorities.' },
    { label: 'Authorization', value: 'Two-layer RBAC: URL pattern gates in SecurityConfig + method-level @PreAuthorize annotations.' },
    { label: 'Session Policy', value: 'STATELESS — no server-side sessions. JWT is the only source of truth for authentication state per request.' },
    { label: 'Password Hashing', value: 'BCryptPasswordEncoder with default cost factor. Safe against rainbow table and brute-force attacks.' },
    { label: 'Disabled Defaults', value: 'CSRF, form login, HTTP Basic, and logout all explicitly disabled for the REST API context.' },
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{
        padding: '16px 20px', borderRadius: 'var(--radius)',
        background: 'rgba(99,102,241,0.06)', border: '1px solid rgba(99,102,241,0.2)',
      }}>
        <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.75, margin: 0 }}>
          Spring Security is the production standard for Java security — not because it's the only option, but because it correctly separates authentication, authorization, and protection into composable, auditable layers. Understanding the filter chain model makes you capable of debugging any Spring Security behavior.
        </p>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {points.map(p => (
          <div key={p.label} style={{
            display: 'flex', gap: '0', borderRadius: 'var(--radius)',
            border: '1px solid var(--border)', overflow: 'hidden',
          }}>
            <div style={{
              width: '140px', flexShrink: 0, padding: '10px 14px',
              background: 'var(--bg-card)', borderRight: '1px solid var(--border)',
              display: 'flex', alignItems: 'center',
            }}>
              <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>{p.label}</span>
            </div>
            <div style={{ padding: '10px 14px', background: 'var(--bg-secondary)', flex: 1 }}>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.6 }}>{p.value}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────
   JWT CUSTOM SECTIONS & RENDERING
────────────────────────────────────────────────── */

// 1. JWT Overview
function JwtOverview() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.8 }}>
        JSON Web Token (JWT) is an open standard (<strong>RFC 7519</strong>) that defines a compact and self-contained way for securely transmitting information between parties as a JSON object. This information can be verified and trusted because it is digitally signed. JWTs can be signed using a secret (with the <strong>HMAC</strong> algorithm) or a public/private key pair using <strong>RSA</strong> or <strong>ECDSA</strong>.
      </p>
      <div style={{
        padding: '16px 20px', borderLeft: '3px solid var(--accent)',
        borderRadius: '0 var(--radius) var(--radius) 0', background: 'var(--bg-secondary)',
      }}>
        <p style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text)', marginBottom: '4px' }}>Stateless Design Principle</p>
        <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.6, margin: 0 }}>
          In a stateless authentication model, the server does not store user session states in memory or a database. Instead, user authentication claims are bundled directly inside the token, signed cryptographically, and sent with each HTTP request in the <code>Authorization: Bearer &lt;token&gt;</code> header.
        </p>
      </div>
    </div>
  );
}

// 2. Why JWT (Session vs Token)
function JwtWhy() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.8 }}>
        Traditional sessions require stateful storage. While secure, stateful session-based authentication presents severe scaling bottlenecks for modern distributed systems and microservices.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
        {/* Stateful Sessions Card */}
        <div style={{
          border: '1px solid var(--border)', borderRadius: 'var(--radius)',
          background: 'var(--bg-secondary)', padding: '20px 24px',
          display: 'flex', flexDirection: 'column', gap: '10px'
        }}>
          <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--red)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Stateful Sessions</span>
          <h4 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text)' }}>Centralized Session Store</h4>
          <ul style={{ paddingLeft: '16px', fontSize: '13px', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '6px', margin: 0 }}>
            <li>Requires a database hit or distributed cache (Redis) check on <strong>every</strong> request.</li>
            <li>Session replication overhead across multi-region server clusters.</li>
            <li>Susceptible to memory exhaustion under high concurrency.</li>
          </ul>
        </div>

        {/* Stateless JWTs Card */}
        <div style={{
          border: '1px solid var(--border-strong)', borderRadius: 'var(--radius)',
          background: 'var(--bg-card)', padding: '20px 24px',
          display: 'flex', flexDirection: 'column', gap: '10px',
          boxShadow: '0 0 0 1px var(--accent-glow)'
        }}>
          <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--green)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Stateless JWTs</span>
          <h4 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text)' }}>Decentralized Cryptographic Verification</h4>
          <ul style={{ paddingLeft: '16px', fontSize: '13px', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '6px', margin: 0 }}>
            <li>No database query required to authenticate incoming requests — local verification takes <strong>&lt; 1ms</strong>.</li>
            <li>Perfect for horizontal scaling and decoupled microservice architectures.</li>
            <li>Built-in support for federated and third-party integrations (OAuth2/OIDC).</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

// 3. Token Structure
function JwtStructure() {
  const headerCode = `{
  "alg": "HS256",
  "typ": "JWT"
}`;
  const payloadCode = `{
  "sub": "saipranav2124@gmail.com",
  "userId": 2124,
  "roles": [
    "ROLE_USER",
    "ROLE_ADMIN"
  ],
  "iat": 1717977600,
  "exp": 1717978500
}`;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.8 }}>
        A JWT is represented as a compact string of three Base64URL-encoded parts separated by dots (<code>.</code>):
      </p>

      {/* Structured Token Layout */}
      <div style={{
        fontFamily: 'var(--font-mono)', fontSize: '12px', padding: '16px 20px',
        background: 'var(--bg-secondary)', border: '1px solid var(--border-strong)',
        borderRadius: '6px', display: 'flex', flexWrap: 'wrap', gap: '4px',
        alignItems: 'center', lineHeight: 1.6
      }}>
        <span style={{ color: '#ef4444', fontWeight: 700 }}>eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9</span>
        <span style={{ color: 'var(--text-dim)' }}>.</span>
        <span style={{ color: '#f59e0b', fontWeight: 700 }}>eyJ1c2VySWQiOjIxMjQsInJvbGVzIjpbIlJPTEVfVVNFUiJdfQ</span>
        <span style={{ color: 'var(--text-dim)' }}>.</span>
        <span style={{ color: '#3b82f6', fontWeight: 700 }}>SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px', marginTop: '8px' }}>
        {/* Header Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <span style={{ fontSize: '11px', fontWeight: 700, color: '#ef4444', fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>1. Header (Red)</span>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0, lineHeight: 1.5 }}>
            Identifies the token type (JWT) and the signing algorithm (e.g. HS256, RS256).
          </p>
          <pre style={{ background: 'var(--bg-card)', padding: '12px 16px', borderRadius: '6px', fontSize: '11.5px', color: 'var(--text-muted)', border: '1px solid var(--border)', margin: 0 }}>
            <code>{headerCode}</code>
          </pre>
        </div>

        {/* Payload Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <span style={{ fontSize: '11px', fontWeight: 700, color: '#f59e0b', fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>2. Payload (Yellow)</span>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0, lineHeight: 1.5 }}>
            Contains the claims. Claims are statements about the entity (user details, roles, and expirations).
          </p>
          <pre style={{ background: 'var(--bg-card)', padding: '12px 16px', borderRadius: '6px', fontSize: '11.5px', color: 'var(--text-muted)', border: '1px solid var(--border)', margin: 0 }}>
            <code>{payloadCode}</code>
          </pre>
        </div>
      </div>

      {/* Signature segment */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', borderTop: '1px solid var(--border)', paddingTop: '16px' }}>
        <span style={{ fontSize: '11px', fontWeight: 700, color: '#3b82f6', fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>3. Signature (Blue)</span>
        <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0, lineHeight: 1.7 }}>
          Formed by encoding the header and payload with Base64URL, concatenating them with a period, and signing it using a secret key (or private key) with the specified algorithm.
        </p>
        <pre style={{
          background: 'var(--bg-card)', padding: '12px 16px', borderRadius: '6px',
          fontSize: '11px', color: 'var(--text-dim)', border: '1px solid var(--border)',
          fontFamily: 'var(--font-mono)', overflowX: 'auto', margin: 0
        }}>
          <code>{`HMACSHA256(
  base64UrlEncode(header) + "." +
  base64UrlEncode(payload),
  secretKey
)`}</code>
        </pre>
      </div>
    </div>
  );
}

// 4. Authentication Flow (Cards & Arrows Diagram)
function JwtAuthFlow() {
  const steps = [
    {
      num: '01',
      sender: 'Client',
      receiver: 'Auth Service',
      title: 'Credentials Submit',
      desc: 'Client POSTs username + password to /api/auth/login over HTTPS.',
    },
    {
      num: '02',
      sender: 'Auth Service',
      receiver: 'Database',
      title: 'Password Compare',
      desc: 'Auth Service checks user exist and compares hash via BCrypt.',
    },
    {
      num: '03',
      sender: 'Auth Service',
      receiver: 'Client',
      title: 'Tokens Return',
      desc: 'Generates Access Token (JWT) + stores hashed Refresh Token, returns to client.',
    },
    {
      num: '04',
      sender: 'Client',
      receiver: 'Resource Service',
      title: 'Bearer Authorization',
      desc: 'Sends Access Token in Authorization header: Bearer <token>.',
    },
    {
      num: '05',
      sender: 'Filter Interceptor',
      receiver: 'Security Context',
      title: 'Signature Verification',
      desc: 'Parser decodes token, validates expiration, checks blacklist, locks Context.',
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.8 }}>
        Authentication flow utilizing JWT access tokens and stateful refresh tokens:
      </p>

      {/* Horizontal Flow Steps */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {steps.map((step, idx) => (
          <div key={step.num} style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            padding: '16px 20px',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius)',
            background: 'var(--bg-secondary)',
          }}>
            {/* Step number badge */}
            <div style={{
              width: '28px', height: '28px', borderRadius: '50%',
              background: 'var(--accent)', color: '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '11px', fontWeight: 700, flexShrink: 0,
              fontFamily: 'var(--font-mono)'
            }}>{step.num}</div>

            {/* Step Content */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text)' }}>{step.title}</span>
                <span style={{ fontSize: '10px', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>
                  ({step.sender} → {step.receiver})
                </span>
              </div>
              <p style={{ fontSize: '12.5px', color: 'var(--text-muted)', margin: 0, lineHeight: 1.5 }}>
                {step.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// 5. Spring Boot Components
function JwtSpringComponents() {
  const codeFilter = `package com.edu.authsystem.config;

import com.edu.authsystem.service.JwtService;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.List;
import java.util.stream.Collectors;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private final JwtService jwtService;

    public JwtAuthenticationFilter(JwtService jwtService) {
        this.jwtService = jwtService;
    }

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain
    ) throws ServletException, IOException {
        
        final String authHeader = request.getHeader("Authorization");
        final String jwt;
        final String userEmail;

        // 1. Check Bearer format
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            filterChain.doFilter(request, response);
            return;
        }

        jwt = authHeader.substring(7);
        
        // 2. Validate token and populate context
        if (jwtService.isTokenValid(jwt)) {
            userEmail = jwtService.extractEmail(jwt);
            
            if (userEmail != null && SecurityContextHolder.getContext().getAuthentication() == null) {
                List<String> roles = jwtService.extractRoles(jwt);
                List<SimpleGrantedAuthority> authorities = roles.stream()
                        .map(SimpleGrantedAuthority::new)
                        .collect(Collectors.toList());

                UsernamePasswordAuthenticationToken authToken = new UsernamePasswordAuthenticationToken(
                        userEmail, null, authorities
                );
                authToken.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
                SecurityContextHolder.getContext().setAuthentication(authToken);
            }
        }
        filterChain.doFilter(request, response);
    }
}`;

  const codeSecurity = `@Configuration
@EnableWebSecurity
@EnableMethodSecurity
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthenticationFilter;

    public SecurityConfig(JwtAuthenticationFilter jwtAuthenticationFilter) {
        this.jwtAuthenticationFilter = jwtAuthenticationFilter;
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
            .csrf(AbstractHttpConfigurer::disable)
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/api/auth/**").permitAll()
                .requestMatchers("/api/admin/**").hasAuthority("ROLE_ADMIN")
                .requestMatchers("/api/user/**").hasAnyAuthority("ROLE_USER", "ROLE_ADMIN")
                .anyRequest().authenticated()
            )
            .sessionManagement(session -> session
                .sessionCreationPolicy(SessionCreationPolicy.STATELESS)
            )
            .httpBasic(AbstractHttpConfigurer::disable)
            .formLogin(AbstractHttpConfigurer::disable)
            .addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }
}`;

  const codeService = `@Service
public class JwtService {

    @Value("\${security.jwt.secret-key}")
    private String secretKeyString;

    @Value("\${security.jwt.expiration-ms:900000}")
    private long jwtExpirationMs;

    private SecretKey getSigningKey() {
        byte[] keyBytes = secretKeyString.getBytes(StandardCharsets.UTF_8);
        return Keys.hmacShaKeyFor(keyBytes);
    }

    public String generateToken(String email, Set<Role> roles, Long userId) {
        Map<String, Object> extraClaims = new HashMap<>();
        extraClaims.put("userId", userId);
        
        List<String> roleList = roles.stream()
                .map(Enum::name)
                .collect(Collectors.toList());
        extraClaims.put("roles", roleList);

        return Jwts.builder()
                .setClaims(extraClaims)
                .setSubject(email)
                .setIssuedAt(new Date(System.currentTimeMillis()))
                .setExpiration(new Date(System.currentTimeMillis() + jwtExpirationMs))
                .signWith(getSigningKey(), SignatureAlgorithm.HS256)
                .compact();
    }

    public boolean isTokenValid(String token) {
        try {
            final Date expiration = extractClaim(token, Claims::getExpiration);
            return expiration.after(new Date());
        } catch (Exception e) {
            return false;
        }
    }
}`;

  const [activeCode, setActiveCode] = useState('filter');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.8 }}>
        Production-grade Spring Security implementation from the application codebase:
      </p>

      {/* Code tab buttons */}
      <div style={{ display: 'flex', gap: '4px', overflowX: 'auto', borderBottom: '1px solid var(--border)', paddingBottom: '8px' }}>
        {[
          { id: 'filter', label: 'JwtAuthenticationFilter.java' },
          { id: 'security', label: 'SecurityConfig.java' },
          { id: 'service', label: 'JwtService.java' },
        ].map(t => (
          <button
            key={t.id}
            onClick={() => setActiveCode(t.id)}
            style={{
              padding: '6px 12px', borderRadius: '4px', border: 'none',
              fontSize: '12px', fontWeight: 650, cursor: 'pointer',
              background: activeCode === t.id ? 'var(--bg-secondary)' : 'transparent',
              color: activeCode === t.id ? 'var(--accent)' : 'var(--text-dim)',
              fontFamily: 'var(--font-mono)', transition: 'all 0.15s'
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div style={{ position: 'relative' }}>
        {activeCode === 'filter' && (
          <>
            <CopyCodeButton code={codeFilter} />
            <pre style={{ background: 'var(--bg-card)', border: '1px solid var(--border-strong)', borderRadius: '8px', padding: '40px 20px 20px 20px', fontSize: '12px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', overflowX: 'auto', lineHeight: 1.7, margin: 0 }}>
              <code>{codeFilter}</code>
            </pre>
          </>
        )}
        {activeCode === 'security' && (
          <>
            <CopyCodeButton code={codeSecurity} />
            <pre style={{ background: 'var(--bg-card)', border: '1px solid var(--border-strong)', borderRadius: '8px', padding: '40px 20px 20px 20px', fontSize: '12px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', overflowX: 'auto', lineHeight: 1.7, margin: 0 }}>
              <code>{codeSecurity}</code>
            </pre>
          </>
        )}
        {activeCode === 'service' && (
          <>
            <CopyCodeButton code={codeService} />
            <pre style={{ background: 'var(--bg-card)', border: '1px solid var(--border-strong)', borderRadius: '8px', padding: '40px 20px 20px 20px', fontSize: '12px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', overflowX: 'auto', lineHeight: 1.7, margin: 0 }}>
              <code>{codeService}</code>
            </pre>
          </>
        )}
      </div>
    </div>
  );
}

// 6. Access Token vs Refresh Token (Comparison Table)
function JwtComparison() {
  const headers = ['Property', 'Access Token', 'Refresh Token'];
  const rows = [
    ['Lifetime', 'Short-lived (typically 15 minutes)', 'Long-lived (typically 7 to 30 days)'],
    ['Storage Location', 'Memory (React state / closure) — never in localStorage', 'Secure, HttpOnly Cookie (CSRF protected)'],
    ['Transmission', 'Authorization header as Bearer token', 'Sent automatically in Cookie header on refresh path'],
    ['Payload size', 'Medium-Large (contains roles, scopes, user ID claims)', 'Minimal (typically a unique token ID or random hash)'],
    ['Revocation capability', 'Difficult (requires stateless Redis blacklist until TTL expires)', 'Easy (server-side session revocation in refresh database)'],
    ['Rotation strategy', 'None (remains valid until expiration timestamp)', 'Rotated on every refresh call (single-use constraint)'],
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.8 }}>
        Comparative breakdown of token configurations utilized in production authentication designs:
      </p>
      <div style={{ overflowX: 'auto', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              {headers.map(h => (
                <td key={h} style={{
                  padding: '12px 16px',
                  background: 'var(--bg-card)',
                  fontSize: '11px',
                  fontWeight: 700,
                  color: 'var(--text-dim)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  borderBottom: '1px solid var(--border)',
                }}>{h}</td>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i}>
                <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)', fontSize: '12.5px', fontWeight: 600, color: 'var(--text)', fontFamily: 'var(--font-mono)' }}>{row[0]}</td>
                <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)', fontSize: '12.5px', color: 'var(--text-muted)', lineHeight: 1.5 }}>{row[1]}</td>
                <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)', fontSize: '12.5px', color: 'var(--text-muted)', lineHeight: 1.5 }}>{row[2]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// 7. Best Practices (Checklist Cards)
function JwtBestPractices() {
  const practices = [
    { title: 'Use Cryptographically Strong Keys', desc: 'Symmetric HMAC-SHA keys must be at least 256-bits (32 bytes). Asymmetric RS256 keys must be at least 2048-bits.' },
    { title: 'Enforce Short Expirations', desc: 'Keep Access Token TTL short (10–15 minutes). Mitigates risk of intercept exploitation.' },
    { title: 'Store Refresh Tokens in HttpOnly Cookies', desc: 'Protects refresh tokens from Cross-Site Scripting (XSS) extraction by disabling document.cookie access.' },
    { title: 'Implement Refresh Token Rotation (RTR)', desc: 'Generate a new refresh token on every validation request. Immediately revoke the entire token family if reuse is detected.' },
    { title: 'Define Clock Skew Tolerances', desc: 'Include a 30-second leeway in verification to account for time drift between servers in distributed networks.' },
    { title: 'Validate algorithm in header', desc: 'Always hardcode supported algorithms inside the validation code to avoid signature bypass (alg: none attacks).' },
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '12px' }}>
      {practices.map((item, idx) => (
        <div key={idx} style={{
          padding: '16px 20px', border: '1px solid var(--border)',
          borderRadius: 'var(--radius)', background: 'var(--bg-secondary)',
          display: 'flex', gap: '12px', alignItems: 'flex-start',
        }}>
          <CheckCircle size={16} style={{ color: 'var(--green)', flexShrink: 0, marginTop: '2px' }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text)' }}>{item.title}</span>
            <span style={{ fontSize: '12.5px', color: 'var(--text-muted)', lineHeight: 1.5 }}>{item.desc}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

// 8. Common Mistakes (Warning Cards)
function JwtCommonMistakes() {
  const mistakes = [
    { title: 'Storing Tokens in LocalStorage', desc: 'Makes tokens accessible to any malicious script executing on the page (XSS vulnerabilities).' },
    { title: 'Putting Sensitive PII in Payload', desc: 'JWT payloads are only Base64URL-encoded, not encrypted. Passwords, secrets, or PII must never be stored there.' },
    { title: 'Using Static, Predictable Secrets', desc: 'Short strings like "secret" can be cracked via brute-force in seconds using standard offline GPUs.' },
    { title: 'No Session/Token Revocation Mechanism', desc: 'Leaving access tokens un-revocable before expiry is dangerous. Implement high-speed Redis blacklisting for logout routes.' },
    { title: 'Relying Solely on JWT Expiration', desc: 'Failing to verify the cryptographical integrity signature first before reading expiration attributes.' },
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '12px' }}>
      {mistakes.map((item, idx) => (
        <div key={idx} style={{
          padding: '16px 20px', border: '1px solid var(--border)',
          borderRadius: 'var(--radius)', background: 'var(--bg-secondary)',
          display: 'flex', gap: '12px', alignItems: 'flex-start',
        }}>
          <XCircle size={16} style={{ color: 'var(--red)', flexShrink: 0, marginTop: '2px' }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text)' }}>{item.title}</span>
            <span style={{ fontSize: '12.5px', color: 'var(--text-muted)', lineHeight: 1.5 }}>{item.desc}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

// 9. Interview Questions (Collapsible Accordions)
function JwtInterviewQuestions() {
  const questions = [
    {
      q: 'How does a JWT protect against tampering?',
      a: 'JWT guarantees tamper-resistance via the cryptographic Signature. The signature is formed by taking the Base64URL-encoded header, appending a dot, appending the Base64URL-encoded payload, and hashing them with a secret key (symmetric HMAC) or signing with a private key (asymmetric RSA). If a client alters the payload (e.g., changes roles from USER to ADMIN), the signature calculated by the server during validation will not match the signature appended to the token, causing verification to fail immediately.',
    },
    {
      q: 'What is Refresh Token Rotation (RTR), and how does it prevent token theft?',
      a: 'Refresh Token Rotation is a security constraint where the client must exchange the active refresh token for a brand-new refresh token on every access token validation request. The database marks the old token as revoked. If a malicious actor intercepts a refresh token, they will try to use it. If the server detects that a revoked refresh token is submitted again, it assumes a theft has occurred. Spring Boot immediately revokes the entire family group of tokens associated with that session lineage, forcing the user to log in again.',
    },
    {
      q: 'Where should JWTs be stored in a web browser, and what are the security trade-offs?',
      a: 'Access tokens should be stored in memory (e.g., inside a local React component state or variable) so they are cleared on tab closure. Storing them in localStorage makes them vulnerable to extraction via Cross-Site Scripting (XSS). Refresh tokens should be stored in HttpOnly cookies with the Secure and SameSite=Strict properties configured. This completely disables client-side Javascript access (preventing XSS extraction), while Spring security configures CSRF filters to mitigate Cross-Site Request Forgery risks.',
    },
    {
      q: 'How do you handle token revocation or user logout in a completely stateless system?',
      a: 'Stateless systems do not consult a database on every request. To handle logout or revocation before expiration, a high-performance distributed cache like Redis is used. On logout, the Access Token is added to a Redis blacklist with a TTL matching the token\'s remaining lifetime. When the JWT filter intercepts a request, it performs an O(1) Redis check (e.g. SISMEMBER). If the token exists in the blacklist, access is denied. Once the expiration time passes, the token naturally invalidates and is automatically cleaned up by Redis.',
    },
    {
      q: 'What is the structural difference between JWS and JWE?',
      a: 'JWS (JSON Web Signature) represents signed tokens. The contents of the payload are Base64URL-encoded but NOT encrypted, meaning anyone can read the header and payload claims. JWE (JSON Web Encryption) represents encrypted tokens, where the payload claims are fully encrypted using symmetric key wrappers and content encryption algorithms. JWE is used when payload attributes must be kept completely private from public observation.',
    },
  ];

  const [expandedIdx, setExpandedIdx] = useState<number | null>(null);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      {questions.map((item, idx) => {
        const isExp = expandedIdx === idx;
        return (
          <div key={idx} style={{
            border: '1px solid var(--border)', borderRadius: 'var(--radius)',
            background: 'var(--bg-secondary)', overflow: 'hidden',
          }}>
            <div
              onClick={() => setExpandedIdx(isExp ? null : idx)}
              style={{
                padding: '16px 20px', display: 'flex', justifyContent: 'space-between',
                alignItems: 'center', cursor: 'pointer', gap: '12px',
              }}
            >
              <h4 style={{ fontSize: '13.5px', fontWeight: 700, color: 'var(--text)', margin: 0 }}>
                {item.q}
              </h4>
              <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                {isExp ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
            </div>
            <AnimatePresence>
              {isExp && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  style={{ overflow: 'hidden', borderTop: '1px solid var(--border)' }}
                >
                  <div style={{ padding: '20px', fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.7, background: 'var(--bg-card)' }}>
                    {item.a}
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

// 10. Summary
function JwtSummary() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.8 }}>
        JWT stateless authentication offers massive scalability and sub-millisecond verification overhead. However, it shifts security responsibilities to key lifecycle management, secure storage patterns, token rotation configurations, and high-performance blacklist revocation capabilities. By utilizing robust Spring Security filter chain configurations and secure refresh policies, developers can construct secure, enterprise-grade distributed microservices platforms.
      </p>
    </div>
  );
}

// 11. References
function JwtReferences() {
  const refs = [
    { title: 'RFC 7519 — JSON Web Token Standard Specification', url: 'https://datatracker.ietf.org/doc/html/rfc7519' },
    { title: 'Spring Security Reference Documentation', url: 'https://docs.spring.io/spring-security/reference/index.html' },
    { title: 'OWASP JSON Web Token Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/JSON_Web_Token_for_Java_Cheat_Sheet.html' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      {refs.map((item, idx) => (
        <a
          key={idx}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            padding: '14px 18px', border: '1px solid var(--border)',
            borderRadius: 'var(--radius)', background: 'var(--bg-secondary)',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            textDecoration: 'none', transition: 'border-color 0.15s'
          }}
          onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--border-strong)'}
          onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
        >
          <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text)' }}>
            {item.title}
          </span>
          <ExternalLink size={13} style={{ color: 'var(--text-dim)' }} />
        </a>
      ))}
    </div>
  );
}

/* ──────────────────────────────────────────────────
   SECTION PLACEHOLDER
────────────────────────────────────────────────── */
function SectionPlaceholder({ label, type }: { label: string; type: string }) {
  if (type === 'architecture') {
    return (
      <div style={{
        border: '1px dashed var(--border-strong)',
        borderRadius: 'var(--radius)',
        background: 'var(--bg-secondary)',
        padding: '48px 24px', textAlign: 'center',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px',
      }}>
        <Layers size={28} style={{ color: 'var(--text-dim)' }} />
        <p style={{ fontSize: '13px', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>
          // Architecture diagram will be added here.
        </p>
        <p style={{ fontSize: '11px', color: 'var(--text-dim)' }}>
          This section is reserved for visual architecture documentation.
        </p>
      </div>
    );
  }
  if (type === 'code-example') {
    return <PlaceholderCodeBlock title={label} />;
  }
  if (type === 'best-practices' || type === 'common-mistakes' || type === 'interview-questions') {
    const items = type === 'best-practices'
      ? ['Best practice 1', 'Best practice 2', 'Best practice 3']
      : type === 'common-mistakes'
      ? ['Common mistake 1', 'Common mistake 2', 'Common mistake 3']
      : ['Interview question 1', 'Interview question 2', 'Interview question 3'];
    const color = type === 'common-mistakes' ? 'var(--red)' : type === 'best-practices' ? 'var(--green)' : 'var(--accent)';
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {items.map((item, i) => (
          <div key={i} style={{
            padding: '12px 16px', borderRadius: 'var(--radius)',
            border: '1px solid var(--border)', background: 'var(--bg-secondary)',
            display: 'flex', gap: '10px', alignItems: 'flex-start',
          }}>
            <span style={{ color, fontWeight: 700, fontSize: '12px', flexShrink: 0, marginTop: '1px', fontFamily: 'var(--font-mono)' }}>
              {String(i + 1).padStart(2, '0')}
            </span>
            <span style={{ fontSize: '13px', color: 'var(--text-dim)', fontStyle: 'italic' }}>
              {item} — content pending
            </span>
          </div>
        ))}
      </div>
    );
  }
  if (type === 'references') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {['Official Documentation', 'Related Article', 'Further Reading'].map((ref, i) => (
          <div key={i} style={{
            padding: '12px 16px', borderRadius: 'var(--radius)',
            border: '1px solid var(--border)', background: 'var(--bg-secondary)',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          }}>
            <span style={{ fontSize: '13px', color: 'var(--text-dim)', fontStyle: 'italic' }}>{ref} — link pending</span>
            <ExternalLink size={13} style={{ color: 'var(--text-dim)' }} />
          </div>
        ))}
      </div>
    );
  }
  /* default: overview, why-it-matters, core-concepts, summary */
  return (
    <div style={{
      padding: '20px 24px',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius)',
      background: 'var(--bg-secondary)',
    }}>
      <p style={{ fontSize: '13px', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', lineHeight: 1.7 }}>
        // {label} — Content will be documented here.
      </p>
      <p style={{ fontSize: '12px', color: 'var(--text-dim)', marginTop: '8px', lineHeight: 1.6 }}>
        This section is actively being written. Check back for updates.
      </p>
    </div>
  );
}

/* ──────────────────────────────────────────────────
   MAIN ARTICLE DETAIL COMPONENT
────────────────────────────────────────────────── */
export function ArticleDetail({ article, relatedArticles = [] }: ArticleDetailProps) {
  const [activeSection, setActiveSection] = useState('overview');
  const [bookmarks, setBookmarks] = useLocalStorage<string[]>('kb-bookmarks', []);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const isBookmarked = bookmarks.includes(article.id);

  const isJwtAuth       = article.slug === 'jwt-authentication';
  const isSpringAuth    = article.slug === 'spring-security';

  const sections = isJwtAuth ? [
    { id: 'overview',          label: 'Overview' },
    { id: 'why-jwt',           label: 'Why JWT' },
    { id: 'token-structure',   label: 'Token Structure' },
    { id: 'auth-flow',         label: 'Authentication Flow' },
    { id: 'spring-components', label: 'Spring Boot Components' },
    { id: 'token-comparison',  label: 'Access Token vs Refresh Token' },
    { id: 'best-practices',   label: 'Best Practices' },
    { id: 'common-mistakes',  label: 'Common Mistakes' },
    { id: 'interview-questions', label: 'Interview Questions' },
    { id: 'summary',          label: 'Summary' },
    { id: 'references',       label: 'References' },
  ] : isSpringAuth ? [
    { id: 'ss-overview',            label: 'Overview' },
    { id: 'why-spring-security',    label: 'Why Spring Security' },
    { id: 'ss-architecture',        label: 'Spring Security Architecture' },
    { id: 'filter-chain',           label: 'Security Filter Chain' },
    { id: 'authentication-flow',    label: 'Authentication Flow' },
    { id: 'authorization-flow',     label: 'Authorization Flow' },
    { id: 'rbac',                   label: 'Role-Based Access Control' },
    { id: 'security-annotations',   label: 'Common Security Annotations' },
    { id: 'security-config',        label: 'Security Configuration' },
    { id: 'ss-best-practices',      label: 'Best Practices' },
    { id: 'ss-common-mistakes',     label: 'Common Mistakes' },
    { id: 'how-i-used',             label: 'How I Used Spring Security' },
    { id: 'ss-interview-questions', label: 'Interview Questions' },
    { id: 'ss-summary',             label: 'Summary' },
  ] : ARTICLE_SECTIONS;

  /* Track recently viewed */
  useEffect(() => {
    try {
      const recent: string[] = JSON.parse(localStorage.getItem('kb-recent') || '[]');
      const updated = [article.slug, ...recent.filter(s => s !== article.slug)].slice(0, 8);
      localStorage.setItem('kb-recent', JSON.stringify(updated));
    } catch {}
  }, [article.slug]);

  /* IntersectionObserver for active TOC link */
  useEffect(() => {
    const handler = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setActiveSection(entry.target.id);
      });
    };
    observerRef.current = new IntersectionObserver(handler, { rootMargin: '-20% 0px -65% 0px' });
    sections.forEach(s => {
      const el = document.getElementById(s.id);
      if (el) observerRef.current?.observe(el);
    });
    return () => observerRef.current?.disconnect();
  }, [sections]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const toggleBookmark = () =>
    setBookmarks(isBookmarked
      ? bookmarks.filter(b => b !== article.id)
      : [...bookmarks, article.id]);

  const statusMeta: Record<Article['status'], { label: string; color: string }> = {
    published:     { label: 'Published',   color: '#10b981' },
    'in-progress': { label: 'In Progress', color: '#f59e0b' },
    draft:         { label: 'Draft',       color: '#71717a' },
  };
  const sm = statusMeta[article.status];

  // Article content renderer — dispatches to article-specific components
  const renderContent = (secId: string, secLabel: string) => {
    // JWT Authentication article
    if (isJwtAuth) {
      switch (secId) {
        case 'overview':          return <JwtOverview />;
        case 'why-jwt':           return <JwtWhy />;
        case 'token-structure':   return <JwtStructure />;
        case 'auth-flow':         return <JwtAuthFlow />;
        case 'spring-components': return <JwtSpringComponents />;
        case 'token-comparison':  return <JwtComparison />;
        case 'best-practices':    return <JwtBestPractices />;
        case 'common-mistakes':   return <JwtCommonMistakes />;
        case 'interview-questions': return <JwtInterviewQuestions />;
        case 'summary':           return <JwtSummary />;
        case 'references':        return <JwtReferences />;
        default:                  return <SectionPlaceholder label={secLabel} type={secId} />;
      }
    }
    // Spring Security article
    if (isSpringAuth) {
      switch (secId) {
        case 'ss-overview':            return <SS_Overview />;
        case 'why-spring-security':    return <SS_Why />;
        case 'ss-architecture':        return <SS_Architecture />;
        case 'filter-chain':           return <SS_FilterChain />;
        case 'authentication-flow':    return <SS_AuthFlow />;
        case 'authorization-flow':     return <SS_AuthorizationFlow />;
        case 'rbac':                   return <SS_RBAC />;
        case 'security-annotations':   return <SS_Annotations />;
        case 'security-config':        return <SS_Config />;
        case 'ss-best-practices':      return <SS_BestPractices />;
        case 'ss-common-mistakes':     return <SS_CommonMistakes />;
        case 'how-i-used':             return <SS_HowIUsedIt />;
        case 'ss-interview-questions': return <SS_InterviewQuestions />;
        case 'ss-summary':             return <SS_Summary />;
        default:                       return <SectionPlaceholder label={secLabel} type={secId} />;
      }
    }
    // All other articles — placeholder
    return <SectionPlaceholder label={secLabel} type={secId} />;
  };

  return (
    <>
      <ReadingProgressBar />

      <div style={{ background: 'var(--bg)', minHeight: '100vh', paddingTop: '64px' }}>
        <div style={{
          maxWidth: '1300px', margin: '0 auto', padding: '0 24px',
          display: 'flex', gap: '0',
        }}>

          {/* ── Left Sidebar ────────────────── */}
          <aside style={{
            width: '220px', flexShrink: 0,
            position: 'sticky', top: '66px',
            height: 'calc(100vh - 66px)',
            overflowY: 'auto', paddingRight: '0',
            borderRight: '1px solid var(--border)',
            paddingTop: '32px', paddingBottom: '32px',
          }} className="hidden-mobile">

            <Link href="/knowledge" style={{
              display: 'inline-flex', alignItems: 'center', gap: '7px',
              fontSize: '12px', fontWeight: 600, color: 'var(--text-dim)',
              textDecoration: 'none', marginBottom: '28px',
            }}>
              <ArrowLeft size={13} /> Knowledge Hub
            </Link>

            <div style={{
              fontSize: '10px', fontWeight: 700, color: 'var(--text-dim)',
              textTransform: 'uppercase', letterSpacing: '0.09em',
              marginBottom: '10px', fontFamily: 'var(--font-mono)',
            }}>
              On This Page
            </div>

            <nav style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
              {sections.map(s => (
                <button
                  key={s.id}
                  onClick={() => scrollTo(s.id)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '8px',
                    textAlign: 'left', border: 'none', cursor: 'pointer',
                    padding: '6px 10px', borderRadius: '5px',
                    fontSize: '12px', fontFamily: 'inherit',
                    fontWeight: activeSection === s.id ? 700 : 400,
                    color: activeSection === s.id ? 'var(--text)' : 'var(--text-dim)',
                    background: activeSection === s.id ? 'var(--bg-secondary)' : 'transparent',
                    borderLeft: activeSection === s.id ? '2px solid var(--accent)' : '2px solid transparent',
                    transition: 'all 0.12s',
                  }}
                >
                  <span style={{ color: activeSection === s.id ? 'var(--accent)' : 'var(--text-dim)', display: 'flex' }}>
                    {sectionIcon[s.id]}
                  </span>
                  {s.label}
                </button>
              ))}
            </nav>
          </aside>

          {/* ── Main Article Content ─────────── */}
          <main style={{
            flex: 1, minWidth: 0,
            padding: '36px 40px 100px 40px',
            maxWidth: '720px',
          }} className="article-main">

            {/* Article Header */}
            <div style={{ marginBottom: '40px', paddingBottom: '32px', borderBottom: '1px solid var(--border)' }}>

              {/* Breadcrumb */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '16px' }}>
                <Link href="/knowledge" style={{ fontSize: '12px', color: 'var(--text-dim)', textDecoration: 'none' }}>Knowledge Hub</Link>
                <ChevronRight size={12} style={{ color: 'var(--text-dim)' }} />
                <span style={{ fontSize: '12px', color: 'var(--text-dim)' }}>{article.category}</span>
                <ChevronRight size={12} style={{ color: 'var(--text-dim)' }} />
                <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{article.title}</span>
              </div>

              {/* Meta row */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '16px' }}>
                <span style={{
                  fontSize: '10px', fontWeight: 700, color: 'var(--accent)',
                  textTransform: 'uppercase', letterSpacing: '0.09em',
                  fontFamily: 'var(--font-mono)',
                }}>
                  {article.category}
                </span>
                <span style={{ width: '3px', height: '3px', borderRadius: '50%', background: 'var(--text-dim)', display: 'inline-block' }} />
                <span style={{
                  fontSize: '10px', fontWeight: 700,
                  color: sm.color, fontFamily: 'var(--font-mono)',
                }}>
                  {sm.label}
                </span>
                <span style={{ width: '3px', height: '3px', borderRadius: '50%', background: 'var(--text-dim)', display: 'inline-block' }} />
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: 'var(--text-dim)' }}>
                  <Clock size={11} /> {article.readingTime} min read
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px' }}>
                  <BarChart2 size={11} style={{ color: difficultyColor[article.difficulty] }} />
                  <span style={{ color: difficultyColor[article.difficulty], fontWeight: 600, fontFamily: 'var(--font-mono)', fontSize: '10px' }}>
                    {article.difficulty}
                  </span>
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: 'var(--text-dim)' }}>
                  <RefreshCw size={10} />
                  {new Date(article.lastUpdated).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                </span>
              </div>

              {/* Title */}
              <h1 style={{
                fontSize: 'clamp(1.6rem, 4vw, 2.2rem)',
                fontWeight: 800, color: 'var(--text)',
                letterSpacing: '-0.025em', lineHeight: 1.2,
                marginBottom: '14px',
              }}>
                {article.title}
              </h1>

              {/* Excerpt */}
              <p style={{ fontSize: '15px', color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '20px' }}>
                {article.excerpt}
              </p>

              {/* Tags + Bookmark */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {article.tags.map(tag => (
                    <span key={tag} style={{
                      fontSize: '11px', fontWeight: 600, padding: '3px 10px',
                      borderRadius: '20px', border: '1px solid var(--border)',
                      color: 'var(--text-dim)', fontFamily: 'var(--font-mono)',
                      background: 'var(--bg-secondary)',
                    }}>
                      #{tag}
                    </span>
                  ))}
                </div>
                <button
                  id="article-bookmark-btn"
                  onClick={toggleBookmark}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '6px',
                    padding: '7px 14px', borderRadius: '6px',
                    border: `1px solid ${isBookmarked ? '#f59e0b' : 'var(--border)'}`,
                    background: isBookmarked ? 'rgba(245,158,11,0.08)' : 'transparent',
                    color: isBookmarked ? '#f59e0b' : 'var(--text-dim)',
                    fontSize: '12px', fontWeight: 600, cursor: 'pointer',
                    fontFamily: 'inherit', transition: 'all 0.15s',
                  }}
                >
                  {isBookmarked ? <BookmarkCheck size={13} /> : <Bookmark size={13} />}
                  {isBookmarked ? 'Saved' : 'Save'}
                </button>
              </div>
            </div>

            {/* ── Status Banner ────────────── */}
            {article.status !== 'published' && (
              <div style={{
                display: 'flex', alignItems: 'flex-start', gap: '10px',
                padding: '14px 18px', borderRadius: 'var(--radius)',
                background: 'rgba(245,158,11,0.06)',
                border: '1px solid rgba(245,158,11,0.25)',
                marginBottom: '36px',
              }}>
                <AlertCircle size={15} style={{ color: '#f59e0b', flexShrink: 0, marginTop: '1px' }} />
                <div>
                  <p style={{ fontSize: '13px', fontWeight: 600, color: '#f59e0b', marginBottom: '2px' }}>
                    {article.status === 'in-progress' ? 'In Progress' : 'Draft'}
                  </p>
                  <p style={{ fontSize: '12px', color: 'var(--text-dim)', lineHeight: 1.5 }}>
                    This article is currently being documented. The structure is in place — content will be filled in progressively.
                  </p>
                </div>
              </div>
            )}

            {/* ── Article Sections ────────── */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '56px' }}>
              {sections.map(sec => (
                <section
                  key={sec.id}
                  id={sec.id}
                  style={{ scrollMarginTop: '90px' }}
                >
                  <div
                    style={{
                      display: 'flex', alignItems: 'center', gap: '10px',
                      marginBottom: '18px', paddingBottom: '10px',
                      borderBottom: '1px solid var(--border)',
                    }}
                    className="section-heading-group"
                  >
                    <span style={{ color: 'var(--accent)', display: 'flex' }}>
                      {sectionIcon[sec.id]}
                    </span>
                    <h2 style={{
                      fontSize: '17px', fontWeight: 750, color: 'var(--text)',
                      letterSpacing: '-0.01em',
                    }}>
                      {sec.label}
                    </h2>
                    <CopyLinkButton sectionId={sec.id} />
                  </div>

                  {renderContent(sec.id, sec.label)}
                </section>
              ))}
            </div>

            {/* ── Related Articles ─────────── */}
            {relatedArticles.length > 0 && (
              <div style={{ marginTop: '64px', paddingTop: '32px', borderTop: '1px solid var(--border)' }}>
                <div style={{
                  fontSize: '10px', fontWeight: 700, color: 'var(--text-dim)',
                  textTransform: 'uppercase', letterSpacing: '0.09em',
                  marginBottom: '16px', fontFamily: 'var(--font-mono)',
                }}>
                  Related Articles
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {relatedArticles.map(rel => (
                    <Link key={rel.id} href={`/knowledge/${rel.slug}`} style={{ textDecoration: 'none', display: 'block' }}>
                      <div style={{
                        padding: '14px 18px', borderRadius: 'var(--radius)',
                        border: '1px solid var(--border)', background: 'var(--bg-secondary)',
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px',
                        transition: 'border-color 0.15s',
                      }}
                        onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--border-strong)')}
                        onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border)')}
                      >
                        <div>
                          <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text)', marginBottom: '2px' }}>{rel.title}</div>
                          <div style={{ fontSize: '11px', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>
                            {rel.category} · {rel.readingTime} min · {rel.difficulty}
                          </div>
                        </div>
                        <ChevronRight size={14} style={{ color: 'var(--text-dim)', flexShrink: 0 }} />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </main>

          {/* ── Right TOC ───────────────────── */}
          <aside style={{
            width: '200px', flexShrink: 0,
            position: 'sticky', top: '66px',
            height: 'calc(100vh - 66px)',
            overflowY: 'auto', paddingLeft: '28px',
            paddingTop: '32px', paddingBottom: '32px',
            borderLeft: '1px solid var(--border)',
          }} className="hidden-toc">

            <div style={{
              fontSize: '10px', fontWeight: 700, color: 'var(--text-dim)',
              textTransform: 'uppercase', letterSpacing: '0.09em',
              marginBottom: '12px', fontFamily: 'var(--font-mono)',
            }}>
              Table of Contents
            </div>

            <nav style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
              {sections.map(s => (
                <button
                  key={s.id}
                  onClick={() => scrollTo(s.id)}
                  style={{
                    textAlign: 'left', border: 'none', cursor: 'pointer',
                    padding: '5px 8px', borderRadius: '5px',
                    fontSize: '11.5px', fontFamily: 'inherit',
                    fontWeight: activeSection === s.id ? 700 : 400,
                    color: activeSection === s.id ? 'var(--accent)' : 'var(--text-dim)',
                    background: 'transparent',
                    borderLeft: activeSection === s.id ? '2px solid var(--accent)' : '2px solid transparent',
                    transition: 'all 0.12s',
                  }}
                >
                  {s.label}
                </button>
              ))}
            </nav>

            {/* Article meta */}
            <div style={{ marginTop: '28px', paddingTop: '20px', borderTop: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {[
                  { label: 'Category', value: article.category },
                  { label: 'Difficulty', value: article.difficulty },
                  { label: 'Reading Time', value: `${article.readingTime} min` },
                ].map(item => (
                  <div key={item.label}>
                    <div style={{ fontSize: '9px', fontWeight: 700, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.08em', fontFamily: 'var(--font-mono)', marginBottom: '2px' }}>
                      {item.label}
                    </div>
                    <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text)' }}>{item.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </aside>

        </div>
      </div>

      <style>{`
        @media (max-width: 1100px) {
          .hidden-toc { display: none !important; }
          .article-main { padding-right: 24px !important; }
        }
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .article-main { padding-left: 0 !important; padding-right: 0 !important; }
        }
        .section-heading-group:hover .copy-link-btn { opacity: 1 !important; }
      `}</style>
    </>
  );
}
