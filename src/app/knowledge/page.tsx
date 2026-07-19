'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
  Search, Bookmark, BookmarkCheck, Clock, BarChart2,
  RefreshCw, X, Layers,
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
   STATUS BADGES
   ────────────────────────────────────────────────── */
const statusMeta: Record<Article['status'], { label: string; color: string; bg: string; border: string }> = {
  published:   { label: 'PUBLISHED',   color: '#10b981', bg: 'rgba(16, 185, 129, 0.08)', border: 'rgba(16, 185, 129, 0.15)' },
  'in-progress': { label: 'IN PROGRESS', color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.08)', border: 'rgba(245, 158, 11, 0.15)' },
  draft:       { label: 'DRAFT',       color: '#94a3b8', bg: 'rgba(148, 163, 184, 0.08)', border: 'rgba(148, 163, 184, 0.15)' },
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
  const isClickable = article.slug === 'jwt-authentication' || article.slug === 'spring-security';

  const CardBody = (
    <div
      className="card"
      style={{
        padding: '20px 22px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        cursor: isClickable ? 'pointer' : 'default',
        position: 'relative',
        opacity: isClickable ? 1 : 0.82,
        height: '100%',
        transition: 'transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease',
      }}
    >
      {/* Top row: category + status + bookmark */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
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
            fontSize: '9px',
            fontWeight: 700,
            padding: '2px 8px',
            borderRadius: '4px',
            background: sm.bg,
            border: `1px solid ${sm.border}`,
            color: sm.color,
            fontFamily: 'var(--font-mono)',
            letterSpacing: '0.05em'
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
          title={isBookmarked ? 'Remove from saved articles' : 'Save article'}
          aria-label={isBookmarked ? 'Remove from saved articles' : 'Save article'}
        >
          {isBookmarked ? <BookmarkCheck size={15} /> : <Bookmark size={15} />}
        </button>
      </div>

      {/* Title */}
      <h3 style={{
        fontSize: '15px', fontWeight: 700, color: 'var(--text)',
        lineHeight: 1.35, letterSpacing: '-0.01em',
        marginTop: 0, marginBottom: 0
      }}>
        {article.title}
      </h3>

      {/* Excerpt */}
      <p className="card-excerpt" style={{
        fontSize: '12.5px', color: 'var(--text-muted)',
        lineHeight: 1.65, margin: 0,
      }}>
        {article.excerpt}
      </p>

      {/* Tags */}
      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: 'auto' }}>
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
        paddingTop: '10px', borderTop: '1px solid var(--border)',
        marginTop: '8px'
      }}>
        {isClickable ? (
          <>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: 'var(--text-dim)' }}>
              <Clock size={11} /> {article.readingTime} min read
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px' }}>
              <BarChart2 size={11} style={{ color: difficultyColor[article.difficulty] }} />
              <span style={{ color: difficultyColor[article.difficulty], fontWeight: 650, fontFamily: 'var(--font-mono)', fontSize: '10px' }}>
                {article.difficulty}
              </span>
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', color: 'var(--text-dim)', marginLeft: 'auto' }}>
              <RefreshCw size={10} />
              {new Date(article.lastUpdated).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
            </span>
          </>
        ) : (
          <>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px' }}>
              <BarChart2 size={11} style={{ color: difficultyColor[article.difficulty] }} />
              <span style={{ color: difficultyColor[article.difficulty], fontWeight: 650, fontFamily: 'var(--font-mono)', fontSize: '10px' }}>
                {article.difficulty}
              </span>
            </span>
            <span style={{ fontSize: '11px', color: 'var(--text-dim)', marginLeft: 'auto', fontFamily: 'var(--font-mono)' }}>
              Draft Note
            </span>
          </>
        )}
      </div>
    </div>
  );

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.18 }}
      style={{ height: '100%' }}
    >
      {isClickable ? (
        <Link href={`/knowledge/${article.slug}`} style={{ textDecoration: 'none', display: 'block', height: '100%' }}>
          {CardBody}
        </Link>
      ) : (
        CardBody
      )}
    </motion.div>
  );
}

/* ──────────────────────────────────────────────────
   MAIN PAGE
   ────────────────────────────────────────────────── */
export default function KnowledgePage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [bookmarks, setBookmarks] = useLocalStorage<string[]>('kb-bookmarks', []);
  const [visibleCount, setVisibleCount] = useState(12);
  const searchInputRef = useRef<HTMLInputElement>(null);

  /* Reset pagination limit on filter updates */
  useEffect(() => {
    setVisibleCount(12);
  }, [activeCategory, searchQuery]);

  /* Ctrl+K / Cmd+K listener to focus global search */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const toggleBookmark = (id: string) =>
    setBookmarks(bookmarks.includes(id)
      ? bookmarks.filter(b => b !== id)
      : [...bookmarks, id]);

  /* Calculate dynamic counts from the dataset */
  const getCategoryCount = (catId: string) => {
    if (catId === 'all') return articles.length;
    if (catId === 'bookmarks') return bookmarks.length;
    
    if (catId === 'security') {
      return articles.filter(a => a.category === 'Security' || a.category === 'Authentication').length;
    }
    
    const mappedCategory = 
      catId === 'interview' ? 'Interview' : 
      catId === 'distributed-systems' ? 'Distributed Systems' : 
      catId === 'system-design' ? 'System Design' : 
      catId === 'authentication' ? 'Authentication' :
      catId === 'backend' ? 'Backend' :
      catId === 'database' ? 'Database' :
      catId === 'devops' ? 'DevOps' :
      catId === 'ai' ? 'AI' : '';
      
    return articles.filter(a => a.category === mappedCategory).length;
  };

  const getTabCount = (tabName: string) => {
    if (tabName === 'All') return articles.length;
    
    if (tabName === 'Security') {
      return articles.filter(a => a.category === 'Security' || a.category === 'Authentication').length;
    }
    
    const mappedCategory = 
      tabName === 'Interview Notes' ? 'Interview' : 
      tabName === 'Distributed Systems' ? 'Distributed Systems' : 
      tabName;
      
    return articles.filter(a => a.category === mappedCategory).length;
  };

  /* Unified Active Tab Helpers */
  const isTabActive = (tabLabel: string) => {
    if (tabLabel === 'All') return activeCategory === 'all';
    if (tabLabel === 'Backend') return activeCategory === 'backend';
    if (tabLabel === 'Security') return activeCategory === 'security' || activeCategory === 'authentication';
    if (tabLabel === 'Database') return activeCategory === 'database';
    if (tabLabel === 'DevOps') return activeCategory === 'devops';
    if (tabLabel === 'Distributed Systems') return activeCategory === 'distributed-systems';
    if (tabLabel === 'AI') return activeCategory === 'ai';
    if (tabLabel === 'System Design') return activeCategory === 'system-design';
    if (tabLabel === 'Interview Notes') return activeCategory === 'interview';
    return false;
  };

  const handleTabClick = (tabLabel: string) => {
    if (tabLabel === 'All') setActiveCategory('all');
    else if (tabLabel === 'Backend') setActiveCategory('backend');
    else if (tabLabel === 'Security') setActiveCategory('security');
    else if (tabLabel === 'Database') setActiveCategory('database');
    else if (tabLabel === 'DevOps') setActiveCategory('devops');
    else if (tabLabel === 'Distributed Systems') setActiveCategory('distributed-systems');
    else if (tabLabel === 'AI') setActiveCategory('ai');
    else if (tabLabel === 'System Design') setActiveCategory('system-design');
    else if (tabLabel === 'Interview Notes') setActiveCategory('interview');
  };

  /* Dynamic sorting order: Published -> In Progress -> Draft, then Date Descending */
  const sortedArticles = [...articles].sort((a, b) => {
    const statusPriority = { published: 1, 'in-progress': 2, draft: 3 };
    const priA = statusPriority[a.status];
    const priB = statusPriority[b.status];
    
    if (priA !== priB) {
      return priA - priB;
    }
    
    return new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime();
  });

  /* Filter Logic */
  const filtered = sortedArticles.filter(a => {
    const catMatch =
      activeCategory === 'all'      ? true :
      activeCategory === 'bookmarks'? bookmarks.includes(a.id) :
      activeCategory === 'security' ? (a.category === 'Security' || a.category === 'Authentication') :
      a.category.toLowerCase().replace(/\s+/g, '-') === activeCategory;

    const searchMatch = searchQuery.trim().length < 2
      ? true
      : a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));

    return catMatch && searchMatch;
  });

  const visibleArticles = filtered.slice(0, visibleCount);

  return (
    <>
      <div style={{ background: 'var(--bg)', minHeight: '100vh', paddingTop: '64px' }}>
        <style>{`
          .sticky-tabs {
            position: sticky;
            top: 64px;
            z-index: 90;
            background: var(--bg);
            border-bottom: 1px solid var(--border);
          }

          .horizontal-scroll-tabs {
            display: flex;
            gap: 8px;
            overflow-x: auto;
            scrollbar-width: none;
            -ms-overflow-style: none;
            padding: 10px 0;
            white-space: nowrap;
          }

          .horizontal-scroll-tabs::-webkit-scrollbar {
            display: none;
          }

          .category-tab {
            padding: 8px 16px;
            border: none;
            font-size: 13px;
            font-weight: 500;
            cursor: pointer;
            font-family: inherit;
            background: transparent;
            color: var(--text-dim);
            position: relative;
            transition: color 0.15s ease;
          }

          .category-tab:hover {
            color: var(--text);
          }

          .category-tab.active {
            color: var(--accent);
            font-weight: 600;
          }

          .category-tab.active::after {
            content: '';
            position: absolute;
            bottom: -10px;
            left: 16px;
            right: 16px;
            height: 2px;
            background: var(--accent);
            border-radius: 99px;
          }

          .sticky-sidebar {
            position: sticky;
            top: 132px;
            height: calc(100vh - 152px);
            overflow-y: auto;
            width: 190px;
            flex-shrink: 0;
          }

          .card-excerpt {
            display: -webkit-box;
            -webkit-line-clamp: 3;
            -webkit-box-orient: vertical;  
            overflow: hidden;
            text-overflow: ellipsis;
          }

          .article-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 16px;
          }

          .search-input-container:focus-within {
            border-color: var(--accent) !important;
            box-shadow: 0 0 0 3px var(--accent-glow) !important;
          }

          @media (max-width: 1100px) {
            .hidden-sidebar {
              display: none !important;
            }
            .article-list-container {
              max-width: 900px !important;
              margin: 0 auto;
            }
          }

          @media (max-width: 900px) {
            .article-grid {
              grid-template-columns: repeat(2, 1fr);
            }
          }

          @media (max-width: 768px) {
            .hidden-mobile {
              display: none !important;
            }
            .article-grid {
              grid-template-columns: 1fr;
            }
          }
        `}</style>

        {/* ── Hero ─────────────────────────────── */}
        <div style={{
          borderBottom: '1px solid var(--border)',
          padding: '56px 0 40px',
        }}>
          <div className="container" style={{ maxWidth: '1200px', padding: '0 1.5rem' }}>
            <div style={{ maxWidth: '700px' }}>
              <div style={{ marginBottom: '8px' }}>
                <span style={{
                  fontSize: '10px', fontWeight: 700, letterSpacing: '0.12em',
                  textTransform: 'uppercase', color: 'var(--accent)',
                  fontFamily: 'var(--font-mono)',
                }}>
                  SAIOS · KNOWLEDGE HUB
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
                lineHeight: 1.75, marginBottom: '32px',
              }}>
                Engineering notes on backend development, databases, security, distributed systems, DevOps, system design, and concepts I am actively learning and applying.
              </p>

              {/* Primary Global Search bar */}
              <div style={{
                display: 'flex', alignItems: 'center', gap: '12px',
                width: '100%', maxWidth: '480px',
                padding: '12px 16px',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-strong)',
                borderRadius: '8px',
                transition: 'all 0.15s ease',
              }}
                className="search-input-container"
              >
                <Search size={15} style={{ color: 'var(--text-dim)', flexShrink: 0 }} />
                <input
                  ref={searchInputRef}
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search engineering notes..."
                  aria-label="Search engineering notes"
                  style={{
                    flex: 1, background: 'none', border: 'none', outline: 'none',
                    color: 'var(--text)', fontSize: '13px', fontFamily: 'inherit',
                  }}
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-dim)', display: 'flex' }}
                  >
                    <X size={14} />
                  </button>
                )}
                <kbd style={{
                  fontSize: '10px', fontFamily: 'var(--font-mono)',
                  color: 'var(--text-dim)', border: '1px solid var(--border-strong)',
                  borderRadius: '4px', padding: '2px 7px',
                  background: 'var(--bg-secondary)',
                }}>
                  Ctrl K
                </kbd>
              </div>
            </div>
          </div>
        </div>

        {/* ── Sticky Filter Tabs ────────────────── */}
        <div className="sticky-tabs">
          <div className="container" style={{ maxWidth: '1200px', padding: '0 1.5rem' }}>
            <div className="horizontal-scroll-tabs">
              {FILTER_TABS.map(tab => {
                const isActive = isTabActive(tab);
                const count = getTabCount(tab);
                return (
                  <button
                    key={tab}
                    onClick={() => handleTabClick(tab)}
                    className={`category-tab ${isActive ? 'active' : ''}`}
                  >
                    {tab} <span style={{ fontSize: '10.5px', opacity: 0.6, fontFamily: 'var(--font-mono)', marginLeft: '3px' }}>({count})</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── Main layout: sidebar + content ── */}
        <div className="container" style={{ maxWidth: '1200px', display: 'flex', gap: '32px', paddingTop: '36px', paddingBottom: '80px', paddingLeft: '1.5rem', paddingRight: '1.5rem' }}>

          {/* Left Sidebar (Desktop only) */}
          <aside className="sticky-sidebar hidden-sidebar">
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
                {CATEGORIES.filter(c => c.id !== 'bookmarks').map(cat => {
                  const isActive = activeCategory === cat.id;
                  const count = getCategoryCount(cat.id);
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                      style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        textAlign: 'left', border: 'none', cursor: 'pointer', padding: '7px 10px',
                        borderRadius: '6px', fontSize: '12.5px', fontFamily: 'inherit',
                        fontWeight: isActive ? 700 : 500,
                        color: isActive ? 'var(--text)' : 'var(--text-muted)',
                        background: isActive ? 'var(--bg-secondary)' : 'transparent',
                        borderLeft: isActive ? '2px solid var(--accent)' : '2px solid transparent',
                        transition: 'all 0.15s',
                      }}
                    >
                      <span>{cat.label}</span>
                      <span style={{
                        fontSize: '10px', fontWeight: 650,
                        color: isActive ? 'var(--accent)' : 'var(--text-dim)',
                        fontFamily: 'var(--font-mono)',
                      }}>
                        {count}
                      </span>
                    </button>
                  );
                })}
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
                onClick={() => setActiveCategory('bookmarks')}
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
          <main className="article-list-container" style={{ flex: 1, minWidth: 0 }}>
            {/* Count & Search status header */}
            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              marginBottom: '20px', fontSize: '12.5px', color: 'var(--text-dim)',
              fontFamily: 'var(--font-mono)'
            }}>
              <span>
                {activeCategory === 'bookmarks' ? 'Saved Articles' : 'Engineering Notes'}
              </span>
              <span>
                {filtered.length} {searchQuery.trim().length >= 2 ? (filtered.length === 1 ? 'result' : 'results') : (filtered.length === 1 ? 'note' : 'notes')}
              </span>
            </div>

            {/* Article grid */}
            <AnimatePresence mode="wait">
              {visibleArticles.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <motion.div
                    key={`${activeCategory}-${searchQuery}-${visibleCount}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="article-grid"
                  >
                    {visibleArticles.map(article => (
                      <ArticleCard
                        key={article.id}
                        article={article}
                        bookmarks={bookmarks}
                        onToggleBookmark={toggleBookmark}
                      />
                    ))}
                  </motion.div>

                  {/* Load More Button */}
                  {filtered.length > visibleCount && (
                    <div style={{ display: 'flex', justifyContent: 'center', marginTop: '36px' }}>
                      <button
                        onClick={() => setVisibleCount(prev => prev + 12)}
                        className="btn-case"
                        style={{ padding: '10px 24px', fontSize: '13px' }}
                      >
                        Load More Notes
                      </button>
                    </div>
                  )}
                </div>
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
                  <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--text)', marginBottom: '6px' }}>
                    No engineering notes found.
                  </h3>
                  <p style={{ fontSize: '13px', color: 'var(--text-dim)', marginBottom: '16px' }}>
                    Try another keyword or category.
                  </p>
                  <button
                    onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}
                    className="btn-case"
                    style={{ padding: '8px 16px', fontSize: '12px' }}
                  >
                    Clear Filters
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </main>
        </div>
      </div>
    </>
  );
}

