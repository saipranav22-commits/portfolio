'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ArrowRight, GitBranch, Code2, Mail, FileText, Zap, Star, BookOpen, Layers } from 'lucide-react';
import { useCommandPalette } from '@/lib/store';
import { profile } from '@/data/profile';
import { projects } from '@/data/projects';

interface CommandItem {
  id: string;
  label: string;
  icon: React.ComponentType<any>;
  action: () => void;
  group: string;
  shortcut?: string;
}

export function CommandPalette() {
  const { isOpen, close } = useCommandPalette();
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  // Group 1: Navigation Actions
  const navigationCommands: CommandItem[] = [
    {
      id: 'projects',
      label: 'View All Projects',
      icon: Star,
      action: () => window.location.href = '/projects',
      group: 'Navigate',
      shortcut: 'P'
    },
    {
      id: 'case-studies',
      label: 'Go to Case Studies Showcase',
      icon: Layers,
      action: () => {
        const el = document.getElementById('project-case-studies');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        else window.location.href = '/#project-case-studies';
      },
      group: 'Navigate',
      shortcut: 'C'
    },
    {
      id: 'contact',
      label: 'Get in Touch (Contact)',
      icon: Mail,
      action: () => {
        const el = document.getElementById('contact');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        else window.location.href = '/#contact';
      },
      group: 'Navigate',
      shortcut: 'M'
    },
    {
      id: 'notes',
      label: 'Open Engineering Notebook',
      icon: BookOpen,
      action: () => window.location.href = '/notebook',
      group: 'Engineering Notes',
      shortcut: 'N'
    }
  ];

  // Group 2: Document / External Links
  const documentCommands: CommandItem[] = [
    {
      id: 'resume',
      label: 'Download Resume (Coming Soon)',
      icon: FileText,
      action: () => {},
      group: 'Documents',
      shortcut: 'R'
    },
    {
      id: 'github',
      label: 'Open GitHub Profile',
      icon: GitBranch,
      action: () => window.open(profile.socials.github, '_blank'),
      group: 'GitHub',
      shortcut: 'G'
    }
  ];

  // Group 3: Architecture Deep-Dives
  const architectureCommands: CommandItem[] = [
    {
      id: 'arch-zero-trust',
      label: 'Zero Trust Security Platform Architecture',
      icon: Code2,
      action: () => window.location.href = '/projects/zero-trust-platform#architecture',
      group: 'Architecture'
    },
    {
      id: 'arch-expense',
      label: 'Smart Expense Tracker Architecture',
      icon: Code2,
      action: () => window.location.href = '/projects/smart-expense-tracker#architecture',
      group: 'Architecture'
    },
    {
      id: 'arch-rfid',
      label: 'RFID Returnable Packaging Architecture',
      icon: Code2,
      action: () => window.location.href = '/projects/rfid-packaging#architecture',
      group: 'Architecture'
    }
  ];

  // Group 4: Projects (Dynamic mapping)
  const projectCommands: CommandItem[] = projects.map((p) => ({
    id: `project-${p.slug}`,
    label: `${p.title} — Detail`,
    icon: Zap,
    action: () => window.location.href = `/projects/${p.slug}`,
    group: 'Projects',
    shortcut: undefined
  }));

  // Combine all searchable command options
  const allCommands = [
    ...navigationCommands,
    ...documentCommands,
    ...architectureCommands,
    ...projectCommands
  ];

  const filtered = query
    ? allCommands.filter((c) => 
        c.label.toLowerCase().includes(query.toLowerCase()) || 
        c.group.toLowerCase().includes(query.toLowerCase())
      )
    : allCommands;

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
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelected((s) => Math.min(s + 1, filtered.length - 1));
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelected((s) => Math.max(s - 1, 0));
    }
    if (e.key === 'Enter') {
      filtered[selected]?.action();
      close();
    }
    if (e.key === 'Escape') {
      close();
    }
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
            initial={{ scale: 0.96, y: -8, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.96, y: -8, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={handleKey}
          >
            {/* Search input */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '18px 20px', borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}>
              <Search size={18} style={{ color: 'var(--text-dim)', flexShrink: 0 }} />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelected(0);
                }}
                placeholder="Search projects, case studies, notebook..."
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: 'var(--text)',
                  fontSize: '14px',
                  fontFamily: 'inherit',
                }}
              />
              <kbd style={{
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '4px',
                padding: '2px 6px',
                fontSize: '10px',
                color: 'var(--text-dim)',
                fontFamily: 'var(--font-mono)'
              }}>ESC</kbd>
            </div>

            {/* Results */}
            <div style={{ maxHeight: '48vh', overflowY: 'auto', padding: '8px' }}>
              {filtered.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '32px', color: 'var(--text-dim)', fontSize: '13.5px' }}>
                  No results for &ldquo;{query}&rdquo;
                </div>
              ) : groups.map((group) => (
                <div key={group} style={{ marginBottom: '8px' }}>
                  <div style={{
                    fontSize: '10px',
                    fontWeight: 700,
                    color: 'var(--text-dim)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    padding: '6px 12px 4px 12px',
                    fontFamily: 'var(--font-mono)'
                  }}>{group}</div>
                  
                  {filtered.filter((c) => c.group === group).map((cmd) => {
                    const globalIndex = allCommands.indexOf(cmd);
                    const Icon = cmd.icon;
                    const isSelected = globalIndex === selected;

                    return (
                      <button
                        key={cmd.id}
                        onClick={() => {
                          cmd.action();
                          close();
                        }}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          width: '100%',
                          padding: '10px 12px',
                          borderRadius: '8px',
                          background: isSelected ? 'rgba(139, 92, 246, 0.08)' : 'transparent',
                          border: 'none',
                          cursor: 'pointer',
                          color: isSelected ? '#fff' : 'var(--text-muted)',
                          textAlign: 'left',
                          transition: 'all 0.15s cubic-bezier(0.16, 1, 0.3, 1)',
                          position: 'relative'
                        }}
                        onMouseEnter={() => setSelected(globalIndex)}
                      >
                        <Icon size={15} style={{ color: isSelected ? '#a855f7' : 'var(--text-dim)', flexShrink: 0 }} />
                        <span style={{ flex: 1, fontSize: '13.5px', fontWeight: isSelected ? 500 : 400 }}>{cmd.label}</span>
                        
                        {cmd.shortcut && (
                          <kbd style={{
                            background: 'rgba(255, 255, 255, 0.03)',
                            border: '1px solid rgba(255, 255, 255, 0.06)',
                            borderRadius: '4px',
                            padding: '1px 5px',
                            fontSize: '9.5px',
                            color: isSelected ? '#fff' : 'var(--text-dim)',
                            fontFamily: 'var(--font-mono)',
                          }}>{cmd.shortcut}</kbd>
                        )}
                        <ArrowRight size={13} style={{
                          color: 'var(--text-dim)',
                          opacity: isSelected ? 1 : 0,
                          transform: isSelected ? 'translateX(0)' : 'translateX(-4px)',
                          transition: 'all 0.15s ease'
                        }} />
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* Footer */}
            <div style={{
              padding: '12px 20px',
              borderTop: '1px solid rgba(255, 255, 255, 0.05)',
              display: 'flex',
              gap: '16px',
              fontSize: '11px',
              color: 'var(--text-dim)',
              fontFamily: 'var(--font-mono)'
            }}>
              <span>↑↓ Navigate</span>
              <span>↵ Enter</span>
              <span>ESC Close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
