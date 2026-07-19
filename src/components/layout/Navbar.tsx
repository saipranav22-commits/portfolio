'use client';
import { useState, useEffect } from 'react';
import { motion, useScroll } from 'framer-motion';
import { useTheme } from '@/lib/theme';
import { profile } from '@/data/profile';
import Link from 'next/link';
import { usePathname } from 'next/navigation';



interface NavLink {
  label: string;
  href: string;
  external?: boolean;
}

const navLinks: NavLink[] = [
  { label: 'Home', href: '/#hero' },
  { label: 'About', href: '/about' },
  { label: 'Featured Projects', href: '/#project-case-studies' },
  { label: 'Projects', href: '/projects' },
  { label: 'Knowledge Hub', href: '/knowledge' },
  { label: 'Engineering Notebook', href: '/notebook' },
  { label: 'Certifications', href: '/certifications' },
  { label: 'Resume', href: '/#resume' },
  { label: 'Contact', href: '/#contact' },
];

export function Navbar() {
  const { recruiterMode, setRecruiterMode, interviewMode, setInterviewMode } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');
  const pathname = usePathname();
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Sense scroll direction to show/hide navbar
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setVisible(false);
      } else {
        setVisible(true);
      }
      setLastScrollY(currentScrollY);
      setScrolled(currentScrollY > 20);

      // Track active section for homepage links
      if (pathname === '/') {
        const sections = ['hero', 'featured-project', 'project-case-studies', 'resume', 'contact'];
        const scrollPosition = currentScrollY + 240; // offset
        for (const section of sections) {
          const el = document.getElementById(section);
          if (el) {
            const top = el.offsetTop;
            const height = el.offsetHeight;
            if (scrollPosition >= top && scrollPosition < top + height) {
              setActiveSection(section);
              
              // Sync URL hash dynamically to avoid stale state
              const targetHash = section === 'hero' 
                ? '/' 
                : section === 'featured-project' 
                  ? '#project-case-studies' 
                  : `#${section}`;
              
              if (typeof window !== 'undefined') {
                const currentHash = window.location.hash || '/';
                if (currentHash !== targetHash) {
                  window.history.replaceState(null, '', targetHash === '/' ? window.location.pathname : targetHash);
                }
              }
              break;
            }
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY, pathname]);



  const isLinkActive = (href: string) => {
    if (href.startsWith('/#') && pathname === '/') {
      const sectionId = href.split('#')[1];
      if (sectionId === 'project-case-studies') {
        return activeSection === 'project-case-studies' || activeSection === 'featured-project';
      }
      return activeSection === sectionId;
    }
    return pathname === href || (href !== '/' && pathname.startsWith(href));
  };

  return (
    <header
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 800,
        transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), background 0.25s, border 0.25s, backdrop-filter 0.25s',
        transform: visible ? 'translateY(0)' : 'translateY(-100%)',
        background: scrolled ? 'rgba(9, 9, 11, 0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
      }}
    >

      <div className="container" style={{ display: 'flex', alignItems: 'center', height: '80px', justifyContent: 'space-between' }}>
        {/* Logo */}
        <div className="logo" style={{
          display: 'flex',
          alignItems: 'center',
          flexShrink: 0,
          marginRight: '36px'
        }}>
          <Link href="/" style={{
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            {/* Terminal-inspired Logo Badge */}
            <div className="logo-badge-wrapper" style={{
              width: '38px',
              height: '38px',
              borderRadius: '12px',
              padding: '1px',
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}>
              <div className="logo-badge-inner" style={{
                width: '100%',
                height: '100%',
                borderRadius: '11px',
                background: 'rgba(9, 9, 11, 0.85)',
                backdropFilter: 'blur(8px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden',
              }}>
                {/* SVG Icon representing </>, with slightly increased stroke weight */}
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="logo-icon"
                >
                  <path d="M5 4L2 8L5 12" />
                  <path d="M11 4L14 8L11 12" />
                  <path d="M9.5 3L6.5 13" />
                </svg>

                {/* Shine Sweep Overlay */}
                <div className="logo-shine" />
              </div>
            </div>
            
            {/* Name Text */}
            <span style={{
              fontWeight: 700,
              fontSize: '17px',
              color: 'var(--text)',
              letterSpacing: '-0.5px',
              whiteSpace: 'nowrap',
              display: 'block'
            }}>
              Sai Pranav
            </span>
          </Link>
        </div>

        {/* Nav links - desktop */}
        <nav style={{ display: 'flex', gap: '8px', alignItems: 'center' }} className="hidden-mobile">
          {navLinks.map((link) => {
            const isActive = isLinkActive(link.href);
            const linkStyle: React.CSSProperties = {
              padding: '6px 14px',
              fontSize: '13px',
              fontWeight: isActive ? 600 : 500,
              color: isActive ? 'var(--text)' : 'var(--text-muted)',
              textDecoration: 'none',
              transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
              textShadow: isActive ? '0 0 8px rgba(255, 255, 255, 0.25)' : 'none',
              position: 'relative'
            };



            const content = (
              <>
                {link.label}
                <span className="nav-hover-line" style={{
                  position: 'absolute',
                  bottom: '2px',
                  left: '14px',
                  right: '14px',
                  height: '1.5px',
                  background: 'var(--text)',
                  transform: isActive ? 'scaleX(1)' : 'scaleX(0)',
                  transformOrigin: isActive ? 'left' : 'right',
                  transition: 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                  opacity: 0.8
                }} />
              </>
            );

            return link.external ? (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                style={linkStyle}
                className="nav-link-premium"
              >
                {content}
              </a>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                style={linkStyle}
                className="nav-link-premium"
              >
                {content}
              </Link>
            );
          })}



          {/* Recruiter Mode Toggle */}
          <button
            onClick={() => setRecruiterMode(!recruiterMode)}
            style={{
              background: recruiterMode ? 'rgba(139, 92, 246, 0.15)' : 'rgba(255, 255, 255, 0.03)',
              border: recruiterMode ? '1px solid rgba(139, 92, 246, 0.3)' : '1px solid rgba(255, 255, 255, 0.08)',
              color: recruiterMode ? '#c084fc' : 'var(--text-muted)',
              padding: '6px 14px',
              borderRadius: '20px',
              fontSize: '11.5px',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              marginLeft: '12px',
              transition: 'all 0.2s',
              fontFamily: 'var(--font-mono)'
            }}
            className="hover-glow"
          >
            <span style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: recruiterMode ? '#10b981' : '#71717a',
              boxShadow: recruiterMode ? '0 0 6px #10b981' : 'none'
            }} />
            RECRUITER
          </button>

          {/* Interview Mode Toggle */}
          <button
            onClick={() => setInterviewMode(!interviewMode)}
            style={{
              background: interviewMode ? 'rgba(59, 130, 246, 0.15)' : 'rgba(255, 255, 255, 0.03)',
              border: interviewMode ? '1px solid rgba(59, 130, 246, 0.3)' : '1px solid rgba(255, 255, 255, 0.08)',
              color: interviewMode ? '#60a5fa' : 'var(--text-muted)',
              padding: '6px 14px',
              borderRadius: '20px',
              fontSize: '11.5px',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              marginLeft: '8px',
              transition: 'all 0.2s',
              fontFamily: 'var(--font-mono)'
            }}
            className="hover-glow"
          >
            <span style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: interviewMode ? '#10b981' : '#71717a',
              boxShadow: interviewMode ? '0 0 6px #10b981' : 'none'
            }} />
            INTERVIEW
          </button>
        </nav>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{
            display: 'none', background: 'none', border: 'none',
            color: 'var(--text)', cursor: 'pointer', fontSize: '20px',
          }}
          className="show-mobile"
        >
          {mobileOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Recruiter sticky sub-bar */}
      {recruiterMode && (
        <div style={{
          background: 'rgba(24, 24, 27, 0.8)',
          borderTop: '1px solid rgba(139, 92, 246, 0.15)',
          borderBottom: '1px solid rgba(139, 92, 246, 0.25)',
          padding: '8px 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          backdropFilter: 'blur(12px)',
          width: '100%'
        }} className="recruiter-bar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: '#10b981',
              boxShadow: '0 0 8px #10b981'
            }} />
            <span style={{ fontSize: '11px', fontWeight: 700, color: '#c084fc', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>
              Recruiter View Enabled
            </span>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              disabled
              style={{
                fontSize: '11px',
                fontWeight: 700,
                color: 'var(--text-dim)',
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                padding: '4px 12px',
                borderRadius: '4px',
                cursor: 'not-allowed',
                display: 'inline-flex',
                alignItems: 'center'
              }}
            >
              Resume Coming Soon
            </button>
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontSize: '11px',
                fontWeight: 700,
                color: '#fff',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                padding: '4px 12px',
                borderRadius: '4px',
                textDecoration: 'none',
                transition: 'all 0.2s',
                display: 'inline-flex',
                alignItems: 'center'
              }}
              className="hover-glow"
            >
              View GitHub
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontSize: '11px',
                fontWeight: 700,
                color: '#fff',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                padding: '4px 12px',
                borderRadius: '4px',
                textDecoration: 'none',
                transition: 'all 0.2s',
                display: 'inline-flex',
                alignItems: 'center'
              }}
              className="hover-glow"
            >
              LinkedIn
            </a>
          </div>
        </div>
      )}

      {/* Mobile nav */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            position: 'absolute',
            top: '80px',
            left: 0,
            right: 0,
            background: 'rgba(9, 9, 11, 0.96)',
            backdropFilter: 'blur(16px)',
            borderBottom: '1px solid var(--border)',
            padding: '20px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
          }}
        >
          {navLinks.map((link) => {
            if (link.label === 'Resume') {
              return (
                <span
                  key={link.label}
                  style={{
                    padding: '8px 0', fontSize: '14px', fontWeight: 500,
                    color: 'var(--text-dim)', cursor: 'not-allowed',
                    opacity: 0.5
                  }}
                  title="Resume Coming Soon"
                >
                  Resume (Coming Soon)
                </span>
              );
            }
            return link.external ? (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                style={{
                  padding: '8px 0', fontSize: '14px', fontWeight: 500,
                  color: 'var(--text-muted)', textDecoration: 'none',
                }}
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                style={{
                  padding: '8px 0', fontSize: '14px', fontWeight: 500,
                  color: 'var(--text-muted)', textDecoration: 'none',
                }}
              >
                {link.label}
              </Link>
            );
          })}

          <button
            onClick={() => { setRecruiterMode(!recruiterMode); setMobileOpen(false); }}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              padding: '8px 0', fontSize: '14px', textAlign: 'left', color: recruiterMode ? '#c084fc' : 'var(--text-muted)',
              fontWeight: 700,
              fontFamily: 'var(--font-mono)'
            }}
          >
            RECRUITER MODE: {recruiterMode ? 'ENABLED' : 'DISABLED'}
          </button>
          <button
            onClick={() => { setInterviewMode(!interviewMode); setMobileOpen(false); }}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              padding: '8px 0', fontSize: '14px', textAlign: 'left', color: interviewMode ? '#60a5fa' : 'var(--text-muted)',
              fontWeight: 700,
              fontFamily: 'var(--font-mono)'
            }}
          >
            INTERVIEW MODE: {interviewMode ? 'ENABLED' : 'DISABLED'}
          </button>
        </motion.div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: block !important; }
        }
      `}</style>
    </header>
  );
}
