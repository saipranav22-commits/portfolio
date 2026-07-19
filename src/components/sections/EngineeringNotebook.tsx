'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
  Shield, Database, Server, Layers, Terminal, ChevronRight, BookOpen
} from 'lucide-react';
import { NOTEBOOK_ENTRIES } from '@/data/notebook';

const CATEGORIES = ['All', 'Backend', 'Security', 'Database', 'Architecture', 'DevOps'];

const categoryIcon: Record<string, React.ReactNode> = {
  Security: <Shield size={16} />,
  Database: <Database size={16} />,
  Backend: <Server size={16} />,
  Architecture: <Layers size={16} />,
  DevOps: <Terminal size={16} />,
};

export function EngineeringNotebook() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? NOTEBOOK_ENTRIES
    : NOTEBOOK_ENTRIES.filter(e => e.category === activeCategory);

  return (
    <section id="notebook" className="section" style={{ background: 'var(--bg)', paddingTop: '52px' }}>
      <style>{`
        .filter-btn {
          padding: 6px 14px;
          border-radius: 6px;
          cursor: pointer;
          background: var(--bg-card);
          border: 1px solid var(--border-strong);
          color: var(--text-dim);
          font-weight: 600;
          font-size: 12.5px;
          font-family: inherit;
          transition: all 0.15s ease;
        }

        .filter-btn:hover {
          color: var(--text);
          border-color: var(--border);
          background: var(--bg-secondary);
        }

        .filter-btn.active {
          background: var(--accent);
          border-color: var(--accent);
          color: #fff;
        }

        .notebook-row {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 18px 24px;
          border: 1px solid var(--border);
          border-radius: 8px;
          background: var(--bg-card);
          text-decoration: none;
          transition: all 0.2s ease;
          cursor: pointer;
        }

        .notebook-row:hover {
          transform: translateY(-1px);
          background: var(--bg-secondary);
          border-color: var(--border-strong);
        }

        .notebook-row:hover .row-title {
          color: var(--text) !important;
        }

        .notebook-row:hover .arrow-icon {
          transform: translateX(4px);
          color: var(--text) !important;
        }

        @media (max-width: 768px) {
          .filters-wrapper {
            width: 100%;
            overflow-x: auto;
            scrollbar-width: none;
            -ms-overflow-style: none;
            display: flex;
            gap: 8px;
            white-space: nowrap;
            padding-bottom: 4px;
          }

          .filters-wrapper::-webkit-scrollbar {
            display: none;
          }

          .notebook-row {
            padding: 16px 20px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .notebook-row, .arrow-icon, .filter-btn {
            transition: none !important;
            transform: none !important;
          }
        }
      `}</style>

      <div className="container" style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 24px' }}>
        {/* Hero Section */}
        <div style={{ marginBottom: '40px' }}>
          <div style={{
            fontSize: '11px',
            fontWeight: 700,
            color: 'var(--accent)',
            textTransform: 'uppercase',
            letterSpacing: '0.12em',
            marginBottom: '16px',
            fontFamily: 'var(--font-mono)'
          }}>
            ENGINEERING JOURNAL
          </div>
          <h2 style={{
            fontSize: 'clamp(2rem, 5vw, 3rem)',
            fontWeight: 800,
            color: 'var(--text)',
            marginBottom: '14px',
            letterSpacing: '-0.03em'
          }}>
            Engineering Notebook
          </h2>
          <p style={{
            fontSize: '15.5px',
            color: 'var(--text-muted)',
            maxWidth: '650px',
            lineHeight: 1.7,
            margin: 0
          }}>
            A working journal of engineering decisions, debugging lessons, experiments, and technical discoveries documented while building software.
          </p>
        </div>

        {/* Filter categories bar */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
          marginBottom: '30px',
          borderBottom: '1px solid var(--border)',
          paddingBottom: '16px'
        }}>
          <div className="filters-wrapper">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`filter-btn ${isActive ? 'active' : ''}`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
          <span style={{
            fontSize: '12.5px',
            color: 'var(--text-dim)',
            fontFamily: 'var(--font-mono)'
          }}>
            {filtered.length} {filtered.length === 1 ? 'entry' : 'entries'}
          </span>
        </div>

        {/* Rows List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <AnimatePresence mode="popLayout">
            {filtered.map((entry) => {
              const icon = categoryIcon[entry.category] || <BookOpen size={16} />;
              return (
                <motion.div
                  key={entry.slug}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.18 }}
                >
                  <Link href={`/notebook/${entry.slug}`} className="notebook-row">
                    {/* Icon container */}
                    <div style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '8px',
                      flexShrink: 0,
                      background: entry.color + '10',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: `1px solid ${entry.color}20`
                    }}>
                      <span style={{ color: entry.color, display: 'flex' }}>
                        {icon}
                      </span>
                    </div>

                    {/* Title & Metadata */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div className="row-title" style={{
                        fontWeight: 650,
                        fontSize: '14.5px',
                        color: 'var(--text)',
                        marginBottom: '4px',
                        letterSpacing: '-0.01em',
                        transition: 'color 0.15s'
                      }}>
                        {entry.title}
                      </div>
                      <div style={{
                        display: 'flex',
                        gap: '10px',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        fontSize: '12px',
                        color: 'var(--text-dim)',
                        fontFamily: 'var(--font-mono)'
                      }}>
                        <span>{entry.date}</span>
                        <span>·</span>
                        <span style={{ color: entry.color, fontWeight: 600 }}>{entry.category}</span>
                        {entry.project && (
                          <>
                            <span>·</span>
                            <span style={{ color: 'var(--text-muted)' }}>{entry.project.name}</span>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Navigation Arrow */}
                    <ChevronRight className="arrow-icon" size={16} style={{
                      color: 'var(--text-dim)',
                      flexShrink: 0,
                      transition: 'all 0.2s ease'
                    }} />
                  </Link>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
