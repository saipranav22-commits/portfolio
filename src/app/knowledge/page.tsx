'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
  Search, Bookmark, BookmarkCheck, Clock, BarChart2,
  RefreshCw, X, Hash, ChevronRight, Layers,
} from 'lucide-react';
import {
  articles, CATEGORIES, FILTER_TABS,
  difficultyColor, type Article, type Difficulty,
} from '@/data/knowledge';

/* ──────────────────────────────────────────────────
   UTILITY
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
   STATUS BADGE
────────────────────────────────────────────────── */
const statusMeta: Record<Article['status'], { label: string; color: string }> = {
  published:   { label: 'Published',   color: '#10b981' },
  'in-progress': { label: 'In Progress', color: '#f59e0b' },
  draft:       { label: 'Draft',       color: '#71717a' },
};

/* ──────────────────────────────────────────────────
   ARTICLE CARD
────────────────────────────────────────────────── */
function ArticleCard({
  article, bookmarks, onToggleBookmark,
}: {
  article: Article;
  bookmarks: string[];
  onToggleBookmark: (id: string) => void;
}) {
  const isBookmarked = bookmarks.includes(article.id);
  const sm = statusMeta[article.status];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.18 }}
    >
      <Link href={`/knowledge/${article.slug}`} style={{ textDecoration: 'none', display: 'block' }}>
        <div
          className="card"
          style={{
            padding: '20px 22px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            cursor: 'pointer',
            position: 'relative',
          }}
        >
          {/* Top row: category + bookmark */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{
                fontSize: '10px', fontWeight: 700, letterSpacing: '0.08em',
                textTransform: 'uppercase', color: 'var(--accent)',
                fontFamily: 'var(--font-mono)',
              }}>
                {article.category}
              </span>
              <span style={{
                width: '3px', height: '3px', borderRadius: '50%',
                background: 'var(--text-dim)', display: 'inline-block',
              }} />
              <span style={{
                fontSize: '10px', fontWeight: 700,
                color: sm.color,
                fontFamily: 'var(--font-mono)',
              }}>
                {sm.label}
              </span>
            </div>
            <button
              id={`bookmark-${article.id}`}
              onClick={(e) => { e.preventDefault(); onToggleBookmark(article.id); }}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                color: isBookmarked ? '#f59e0b' : 'var(--text-dim)',
                padding: '0', display: 'flex', flexShrink: 0,
                transition: 'color 0.15s',
              }}
              title={isBookmarked ? 'Remove bookmark' : 'Bookmark'}
            >
              {isBookmarked ? <BookmarkCheck size={15} /> : <Bookmark size={15} />}
            </button>
          </div>

          {/* Title */}
          <h3 style={{
            fontSize: '15px', fontWeight: 700, color: 'var(--text)',
            lineHeight: 1.35, letterSpacing: '-0.01em',
          }}>
            {article.title}
          </h3>

          {/* Excerpt */}
          <p style={{
            fontSize: '12.5px', color: 'var(--text-muted)',
            lineHeight: 1.65, margin: 0,
          }}>
            {article.excerpt}
          </p>

          {/* Tags */}
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {article.tags.slice(0, 3).map(tag => (
              <span key={tag} style={{
                fontSize: '10px', fontWeight: 600,
                color: 'var(--text-dim)',
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border)',
                padding: '2px 8px', borderRadius: '4px',
                fontFamily: 'var(--font-mono)',
              }}>
                #{tag}
              </span>
            ))}
          </div>

          {/* Footer: reading time + difficulty + last updated */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: '14px',
            paddingTop: '4px', borderTop: '1px solid var(--border)',
          }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: 'var(--text-dim)' }}>
              <Clock size={11} /> {article.readingTime} min read
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px' }}>
              <BarChart2 size={11} style={{ color: difficultyColor[article.difficulty] }} />
              <span style={{ color: difficultyColor[article.difficulty], fontWeight: 600, fontFamily: 'var(--font-mono)', fontSize: '10px' }}>
                {article.difficulty}
              </span>
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: 'var(--text-dim)', marginLeft: 'auto' }}>
              <RefreshCw size={10} />
              {new Date(article.lastUpdated).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: '2-digit' })}
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

/* ──────────────────────────────────────────────────
   SEARCH MODAL
────────────────────────────────────────────────── */
function SearchModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) { setQuery(''); setTimeout(() => inputRef.current?.focus(), 50); }
  }, [open]);

  const results = query.trim().length > 1
    ? articles.filter(a =>
        a.title.toLowerCase().includes(query.toLowerCase()) ||
        a.category.toLowerCase().includes(query.toLowerCase()) ||
        a.tags.some(t => t.toLowerCase().includes(query.toLowerCase()))
      ).slice(0, 8)
    : [];

  if (!open) return null;
  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 2000,
        background: 'rgba(9,9,11,0.7)', backdropFilter: 'blur(6px)',
        display: 'flex', alignItems: 'flex-start', justifyContent: 'center',
        paddingTop: '12vh',
      }}
      onClick={onClose}
    >
      <div
        style={{
          width: '100%', maxWidth: '580px', margin: '0 24px',
          background: 'var(--bg-card)', border: '1px solid var(--border-strong)',
          borderRadius: '12px', overflow: 'hidden',
          boxShadow: '0 24px 48px rgba(0,0,0,0.3)',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Search input */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '12px',
          padding: '16px 20px', borderBottom: '1px solid var(--border)',
        }}>
          <Search size={16} style={{ color: 'var(--text-dim)', flexShrink: 0 }} />
          <input
            ref={inputRef}
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search engineering notes..."
            style={{
              flex: 1, background: 'none', border: 'none', outline: 'none',
              color: 'var(--text)', fontSize: '15px', fontFamily: 'inherit',
            }}
          />
          {query && (
            <button onClick={() => setQuery('')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-dim)', display: 'flex' }}>
              <X size={14} />
            </button>
          )}
          <kbd style={{
            fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--text-dim)',
            border: '1px solid var(--border-strong)', borderRadius: '4px',
            padding: '2px 6px', background: 'var(--bg-secondary)',
          }}>ESC</kbd>
        </div>

        {/* Results */}
        <div style={{ maxHeight: '380px', overflowY: 'auto' }}>
          {results.length > 0 ? (
            results.map(a => (
              <Link
                key={a.id}
                href={`/knowledge/${a.slug}`}
                onClick={onClose}
                style={{ textDecoration: 'none', display: 'block' }}
              >
                <div style={{
                  padding: '14px 20px', display: 'flex', alignItems: 'center',
                  justifyContent: 'space-between', gap: '12px',
                  borderBottom: '1px solid var(--border)',
                  transition: 'background 0.1s',
                }}
                  onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg-secondary)')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                >
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text)', marginBottom: '2px' }}>
                      {a.title}
                    </div>
                    <div style={{ fontSize: '11px', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>
                      {a.category} · {a.readingTime} min
                    </div>
                  </div>
                  <ChevronRight size={14} style={{ color: 'var(--text-dim)', flexShrink: 0 }} />
                </div>
              </Link>
            ))
          ) : query.trim().length > 1 ? (
            <div style={{ padding: '32px', textAlign: 'center', color: 'var(--text-dim)', fontSize: '13px' }}>
              No results for "{query}"
            </div>
          ) : (
            <div style={{ padding: '24px 20px' }}>
              <div style={{ fontSize: '10px', fontWeight: 700, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '12px', fontFamily: 'var(--font-mono)' }}>
                Recent Categories
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {['Authentication', 'Backend', 'Database', 'Security', 'Kafka', 'System Design'].map(cat => (
                  <span key={cat} onClick={() => setQuery(cat)} style={{
                    fontSize: '11px', fontWeight: 600, padding: '4px 10px',
                    borderRadius: '20px', border: '1px solid var(--border)',
                    color: 'var(--text-muted)', cursor: 'pointer',
                    fontFamily: 'var(--font-mono)',
                    transition: 'border-color 0.15s',
                  }}>
                    {cat}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div style={{
          padding: '10px 20px', borderTop: '1px solid var(--border)',
          display: 'flex', gap: '16px',
        }}>
          {[['↑↓', 'Navigate'], ['↵', 'Open'], ['ESC', 'Close']].map(([key, label]) => (
            <span key={key} style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '11px', color: 'var(--text-dim)' }}>
              <kbd style={{ fontFamily: 'var(--font-mono)', border: '1px solid var(--border-strong)', borderRadius: '4px', padding: '1px 5px', fontSize: '10px', background: 'var(--bg-secondary)' }}>{key}</kbd>
              {label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────
   MAIN PAGE
────────────────────────────────────────────────── */
export default function KnowledgePage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [bookmarks, setBookmarks] = useLocalStorage<string[]>('kb-bookmarks', []);

  /* Ctrl+K shortcut */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault(); setSearchOpen(true);
      }
      if (e.key === 'Escape') setSearchOpen(false);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const toggleBookmark = (id: string) =>
    setBookmarks(bookmarks.includes(id)
      ? bookmarks.filter(b => b !== id)
      : [...bookmarks, id]);

  /* Filter logic */
  const filtered = articles.filter(a => {
    const catMatch =
      activeCategory === 'all'      ? true :
      activeCategory === 'bookmarks'? bookmarks.includes(a.id) :
      a.category.toLowerCase().replace(/\s+/g, '-') === activeCategory;

    const tabMatch =
      activeFilter === 'All'               ? true :
      activeFilter === 'Interview Notes'   ? a.category === 'Interview' :
      activeFilter === 'Distributed Systems' ? a.category === 'Distributed Systems' :
      a.category === activeFilter;

    const searchMatch = searchQuery.trim().length < 2
      ? true
      : a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));

    return catMatch && tabMatch && searchMatch;
  });

  return (
    <>
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />

      <div style={{ background: 'var(--bg)', minHeight: '100vh', paddingTop: '64px' }}>

        {/* ── Hero ─────────────────────────────── */}
        <div style={{
          borderBottom: '1px solid var(--border)',
          padding: '56px 0 40px',
        }}>
          <div className="container" style={{ maxWidth: '1200px' }}>
            <div style={{ marginBottom: '8px' }}>
              <span style={{
                fontSize: '10px', fontWeight: 700, letterSpacing: '0.12em',
                textTransform: 'uppercase', color: 'var(--accent)',
                fontFamily: 'var(--font-mono)',
              }}>
                SAIOS · Knowledge Hub
              </span>
            </div>
            <h1 style={{
              fontSize: 'clamp(2rem, 5vw, 3.2rem)',
              fontWeight: 800, color: 'var(--text)',
              letterSpacing: '-0.03em', lineHeight: 1.1,
              marginBottom: '16px',
            }}>
              Knowledge Hub
            </h1>
            <p style={{
              fontSize: '15px', color: 'var(--text-muted)',
              lineHeight: 1.75, maxWidth: '600px', marginBottom: '32px',
            }}>
              A collection of engineering notes, architecture concepts, backend development practices,
              security concepts, and software engineering learnings documented throughout my journey.
            </p>

            {/* Search bar */}
            <button
              id="kb-search-trigger"
              onClick={() => setSearchOpen(true)}
              style={{
                display: 'flex', alignItems: 'center', gap: '12px',
                width: '100%', maxWidth: '480px',
                padding: '12px 16px',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-strong)',
                borderRadius: '8px',
                cursor: 'pointer', textAlign: 'left',
                transition: 'border-color 0.15s, box-shadow 0.15s',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)';
                (e.currentTarget as HTMLElement).style.boxShadow = '0 0 0 3px var(--accent-glow)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-strong)';
                (e.currentTarget as HTMLElement).style.boxShadow = 'none';
              }}
            >
              <Search size={15} style={{ color: 'var(--text-dim)', flexShrink: 0 }} />
              <span style={{ flex: 1, fontSize: '13px', color: 'var(--text-dim)' }}>
                Search engineering notes...
              </span>
              <kbd style={{
                fontSize: '10px', fontFamily: 'var(--font-mono)',
                color: 'var(--text-dim)', border: '1px solid var(--border-strong)',
                borderRadius: '4px', padding: '2px 7px',
                background: 'var(--bg-secondary)',
              }}>
                Ctrl K
              </kbd>
            </button>
          </div>
        </div>

        {/* ── Filter Tabs ──────────────────────── */}
        <div style={{ borderBottom: '1px solid var(--border)', background: 'var(--bg)', position: 'sticky', top: '64px', zIndex: 100 }}>
          <div className="container" style={{ maxWidth: '1200px' }}>
            <div style={{ display: 'flex', gap: '2px', overflowX: 'auto', padding: '8px 0', whiteSpace: 'nowrap' }}>
              {FILTER_TABS.map(tab => (
                <button
                  key={tab}
                  onClick={() => { setActiveFilter(tab); setActiveCategory('all'); }}
                  style={{
                    padding: '6px 14px', border: 'none',
                    fontSize: '12.5px', fontWeight: 600, cursor: 'pointer',
                    fontFamily: 'inherit',
                    background: activeFilter === tab ? 'var(--bg-secondary)' : 'transparent',
                    color: activeFilter === tab ? 'var(--text)' : 'var(--text-dim)',
                    borderBottom: activeFilter === tab ? '2px solid var(--accent)' : '2px solid transparent',
                    borderRadius: activeFilter === tab ? '6px 6px 0 0' : '6px',
                    transition: 'all 0.15s',
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── Main layout: sidebar + content ── */}
        <div className="container" style={{ maxWidth: '1200px', display: 'flex', gap: '32px', paddingTop: '36px', paddingBottom: '80px' }}>

          {/* Left Sidebar */}
          <aside style={{
            width: '220px', flexShrink: 0,
            position: 'sticky', top: '128px',
            height: 'calc(100vh - 148px)',
            overflowY: 'auto',
          }} className="hidden-mobile">

            {/* Categories */}
            <div style={{ marginBottom: '28px' }}>
              <div style={{
                fontSize: '10px', fontWeight: 700, color: 'var(--text-dim)',
                textTransform: 'uppercase', letterSpacing: '0.09em',
                marginBottom: '10px', fontFamily: 'var(--font-mono)',
              }}>
                Categories
              </div>
              <nav style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                {CATEGORIES.filter(c => c.id !== 'bookmarks').map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => { setActiveCategory(cat.id); setActiveFilter('All'); }}
                    style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      textAlign: 'left', border: 'none', cursor: 'pointer', padding: '7px 10px',
                      borderRadius: '6px', fontSize: '12.5px', fontFamily: 'inherit',
                      fontWeight: activeCategory === cat.id ? 700 : 500,
                      color: activeCategory === cat.id ? 'var(--text)' : 'var(--text-muted)',
                      background: activeCategory === cat.id ? 'var(--bg-secondary)' : 'transparent',
                      borderLeft: activeCategory === cat.id ? '2px solid var(--accent)' : '2px solid transparent',
                      transition: 'all 0.15s',
                    }}
                  >
                    <span>{cat.label}</span>
                    <span style={{
                      fontSize: '10px', fontWeight: 600,
                      color: activeCategory === cat.id ? 'var(--accent)' : 'var(--text-dim)',
                      fontFamily: 'var(--font-mono)',
                    }}>
                      {cat.count}
                    </span>
                  </button>
                ))}
              </nav>
            </div>

            {/* Bookmarks */}
            <div>
              <div style={{
                fontSize: '10px', fontWeight: 700, color: 'var(--text-dim)',
                textTransform: 'uppercase', letterSpacing: '0.09em',
                marginBottom: '10px', fontFamily: 'var(--font-mono)',
              }}>
                Bookmarks
              </div>
              <button
                onClick={() => { setActiveCategory('bookmarks'); setActiveFilter('All'); }}
                style={{
                  display: 'flex', alignItems: 'center', gap: '8px',
                  width: '100%', textAlign: 'left', border: 'none', cursor: 'pointer',
                  padding: '7px 10px', borderRadius: '6px', fontFamily: 'inherit',
                  fontSize: '12.5px', fontWeight: activeCategory === 'bookmarks' ? 700 : 500,
                  color: activeCategory === 'bookmarks' ? 'var(--text)' : 'var(--text-muted)',
                  background: activeCategory === 'bookmarks' ? 'var(--bg-secondary)' : 'transparent',
                  borderLeft: activeCategory === 'bookmarks' ? '2px solid #f59e0b' : '2px solid transparent',
                  transition: 'all 0.15s',
                }}
              >
                <BookmarkCheck size={13} style={{ color: '#f59e0b' }} />
                Saved Articles
                {bookmarks.length > 0 && (
                  <span style={{
                    marginLeft: 'auto', fontSize: '10px', fontWeight: 700,
                    color: '#f59e0b', fontFamily: 'var(--font-mono)',
                  }}>
                    {bookmarks.length}
                  </span>
                )}
              </button>
            </div>
          </aside>

          {/* Main Content */}
          <main style={{ flex: 1, minWidth: 0 }}>

            {/* Inline search + count */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: '12px',
              marginBottom: '20px', flexWrap: 'wrap',
            }}>
              <div style={{
                flex: 1, minWidth: '200px',
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '8px 12px',
                background: 'var(--bg-card)', border: '1px solid var(--border)',
                borderRadius: '6px',
              }}>
                <Search size={13} style={{ color: 'var(--text-dim)' }} />
                <input
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Filter articles..."
                  style={{
                    flex: 1, background: 'none', border: 'none', outline: 'none',
                    color: 'var(--text)', fontSize: '13px', fontFamily: 'inherit',
                  }}
                />
                {searchQuery && (
                  <button onClick={() => setSearchQuery('')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-dim)', display: 'flex' }}>
                    <X size={12} />
                  </button>
                )}
              </div>
              <span style={{ fontSize: '12px', color: 'var(--text-dim)', whiteSpace: 'nowrap', fontFamily: 'var(--font-mono)' }}>
                {filtered.length} {filtered.length === 1 ? 'note' : 'notes'}
              </span>
            </div>

            {/* Article grid */}
            <AnimatePresence mode="wait">
              {filtered.length > 0 ? (
                <motion.div
                  key={`${activeCategory}-${activeFilter}-${searchQuery}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                    gap: '14px',
                  }}
                >
                  {filtered.map(article => (
                    <ArticleCard
                      key={article.id}
                      article={article}
                      bookmarks={bookmarks}
                      onToggleBookmark={toggleBookmark}
                    />
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  style={{
                    padding: '64px 24px', textAlign: 'center',
                    border: '1px dashed var(--border-strong)',
                    borderRadius: 'var(--radius)',
                  }}
                >
                  <Layers size={32} style={{ color: 'var(--text-dim)', marginBottom: '12px' }} />
                  <p style={{ fontSize: '14px', color: 'var(--text-dim)' }}>No notes match your search.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </main>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
        }
      `}</style>
    </>
  );
}
