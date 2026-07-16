'use client';
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ArrowRight, GitBranch, Code2, Mail, FileText, Zap, Star, Terminal } from 'lucide-react';
import { useCommandPalette } from '@/lib/store';
import { profile } from '@/data/profile';
import { projects } from '@/data/projects';

const staticCommands = [
  { id: 'github', label: 'Open GitHub', icon: GitBranch, action: () => window.open(profile.socials.github, '_blank'), group: 'Socials', shortcut: 'G' },
  { id: 'leetcode', label: 'Open LeetCode', icon: Code2, action: () => window.open(profile.socials.leetcode, '_blank'), group: 'Socials', shortcut: 'L' },
  { id: 'resume', label: 'Download Resume', icon: FileText, action: () => window.open(profile.resumeUrl, '_blank'), group: 'Actions', shortcut: 'R' },
  { id: 'contact', label: 'Contact Sai', icon: Mail, action: () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }), group: 'Navigate', shortcut: 'C' },
  { id: 'projects', label: 'View Projects', icon: Star, action: () => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }), group: 'Navigate', shortcut: 'P' },
  { id: 'terminal', label: 'Open Terminal', icon: Terminal, action: () => {}, group: 'Actions', shortcut: '`' },
];

export function CommandPalette() {
  const { isOpen, close } = useCommandPalette();
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const projectCommands = projects.map((p) => ({
    id: `project-${p.slug}`,
    label: p.title,
    icon: Zap,
    action: () => window.location.href = `/projects/${p.slug}`,
    group: 'Projects',
    shortcut: undefined as string | undefined,
  }));

  const all = [...staticCommands, ...projectCommands];
  const filtered = query
    ? all.filter((c) => c.label.toLowerCase().includes(query.toLowerCase()) || c.group.toLowerCase().includes(query.toLowerCase()))
    : all;

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
        setQuery('');
        setSelected(0);
      }, 50);
    }
  }, [isOpen]);

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSelected((s) => Math.min(s + 1, filtered.length - 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setSelected((s) => Math.max(s - 1, 0)); }
    if (e.key === 'Enter') { filtered[selected]?.action(); close(); }
    if (e.key === 'Escape') close();
  };

  const groups = [...new Set(filtered.map((c) => c.group))];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="cmd-palette-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={close}
        >
          <motion.div
            className="cmd-palette"
            initial={{ scale: 0.95, y: -20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: -20, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={handleKey}
          >
            {/* Search input */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '16px', borderBottom: '1px solid var(--border)' }}>
              <Search size={18} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => { setQuery(e.target.value); setSelected(0); }}
                placeholder="Search commands, projects, actions..."
                style={{
                  flex: 1, background: 'transparent', border: 'none', outline: 'none',
                  color: 'var(--text)', fontSize: '15px', fontFamily: 'inherit',
                }}
              />
              <kbd style={{
                background: 'var(--border)', border: '1px solid var(--border-strong)',
                borderRadius: '6px', padding: '2px 6px', fontSize: '11px', color: 'var(--text-muted)',
              }}>ESC</kbd>
            </div>

            {/* Results */}
            <div style={{ maxHeight: '60vh', overflowY: 'auto', padding: '8px' }}>
              {filtered.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '24px', color: 'var(--text-muted)', fontSize: '14px' }}>
                  No results for &ldquo;{query}&rdquo;
                </div>
              ) : groups.map((group) => (
                <div key={group} style={{ marginBottom: '8px' }}>
                  <div style={{
                    fontSize: '11px', fontWeight: 600, color: 'var(--text-dim)',
                    textTransform: 'uppercase', letterSpacing: '0.08em',
                    padding: '4px 8px', marginBottom: '4px',
                  }}>{group}</div>
                  {filtered.filter((c) => c.group === group).map((cmd) => {
                    const globalIndex = filtered.indexOf(cmd);
                    const Icon = cmd.icon;
                    return (
                      <button
                        key={cmd.id}
                        onClick={() => { cmd.action(); close(); }}
                        style={{
                          display: 'flex', alignItems: 'center', gap: '10px',
                          width: '100%', padding: '10px 8px', borderRadius: '8px',
                          background: globalIndex === selected ? 'var(--accent-glow)' : 'transparent',
                          border: globalIndex === selected ? '1px solid var(--accent)' : '1px solid transparent',
                          cursor: 'pointer', color: 'var(--text)', textAlign: 'left',
                          transition: 'all 0.1s',
                        }}
                        onMouseEnter={() => setSelected(globalIndex)}
                      >
                        <Icon size={16} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                        <span style={{ flex: 1, fontSize: '14px' }}>{cmd.label}</span>
                        {cmd.shortcut && (
                          <kbd style={{
                            background: 'var(--border)', border: '1px solid var(--border-strong)',
                            borderRadius: '4px', padding: '1px 5px', fontSize: '11px', color: 'var(--text-muted)',
                            fontFamily: 'var(--font-mono)',
                          }}>{cmd.shortcut}</kbd>
                        )}
                        <ArrowRight size={14} style={{ color: 'var(--text-dim)' }} />
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* Footer */}
            <div style={{
              padding: '10px 16px', borderTop: '1px solid var(--border)',
              display: 'flex', gap: '16px', fontSize: '11px', color: 'var(--text-dim)',
            }}>
              <span>↑↓ Navigate</span>
              <span>↵ Select</span>
              <span>ESC Close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
