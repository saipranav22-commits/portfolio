'use client';
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useTerminal } from '@/lib/store';
import { profile } from '@/data/profile';
import { skillCategories } from '@/data/skills';
import { projects } from '@/data/projects';

type Line = { type: 'cmd' | 'out' | 'error'; text: string };

const COMMANDS: Record<string, () => string[]> = {
  help: () => [
    '╭─────────────────────────────────────────╮',
    '│  Available commands:                      │',
    '│  help      — Show this help              │',
    '│  about     — About Sai                   │',
    '│  skills    — Technical skills            │',
    '│  projects  — Featured projects           │',
    '│  resume    — Open resume                 │',
    '│  contact   — Contact info                │',
    '│  github    — Open GitHub                 │',
    '│  leetcode  — Open LeetCode               │',
    '│  clear     — Clear terminal              │',
    '│  whoami    — Who are you?                │',
    '╰─────────────────────────────────────────╯',
  ],
  about: () => [
    `Name: ${profile.fullName}`,
    `Role: Software Engineer`,
    `Location: ${profile.location}`,
    `Mission: ${profile.currentMission}`,
    `Focus: ${profile.focusAreas.join(', ')}`,
    `Availability: ${profile.availability === 'open' ? '✅ Open to opportunities' : '❌ Not looking'}`,
  ],
  skills: () => skillCategories.map((cat) => `${cat.category}: ${cat.skills.map((s) => s.name).join(', ')}`),
  projects: () => projects.map((p) => `[${p.status.toUpperCase()}] ${p.title} — ${p.tagline}`),
  resume: () => { window.open(profile.resumeUrl, '_blank'); return ['Opening resume in new tab...']; },
  contact: () => [
    `Email: ${profile.socials.email}`,
    `LinkedIn: ${profile.socials.linkedin}`,
    `GitHub: ${profile.socials.github}`,
    `LeetCode: ${profile.socials.leetcode}`,
  ],
  github: () => { window.open(profile.socials.github, '_blank'); return ['Opening GitHub...']; },
  leetcode: () => { window.open(profile.socials.leetcode, '_blank'); return ['Opening LeetCode...']; },
  whoami: () => ['A software engineer specializing in scalable backend systems. Currently open to opportunities.'],
};

export function Terminal() {
  const { isOpen, close } = useTerminal();
  const [lines, setLines] = useState<Line[]>([
    { type: 'out', text: `Welcome to ${profile.name}'s terminal. Type 'help' for commands.` },
  ]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) setTimeout(() => inputRef.current?.focus(), 100);
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  const run = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    setLines((prev) => [...prev, { type: 'cmd', text: `$ ${cmd}` }]);

    if (trimmed === 'clear') {
      setLines([]);
      return;
    }

    const fn = COMMANDS[trimmed];
    if (fn) {
      const output = fn();
      setLines((prev) => [...prev, ...output.map((t) => ({ type: 'out' as const, text: t }))]);
    } else if (trimmed === '') {
      // do nothing
    } else {
      setLines((prev) => [...prev, { type: 'error', text: `command not found: ${cmd}. Type 'help'.` }]);
    }
  };

  const handleKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      run(input);
      if (input.trim()) setHistory((h) => [input, ...h]);
      setHistIdx(-1);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const next = Math.min(histIdx + 1, history.length - 1);
      setHistIdx(next);
      setInput(history[next] ?? '');
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = Math.max(histIdx - 1, -1);
      setHistIdx(next);
      setInput(next === -1 ? '' : history[next]);
    } else if (e.key === 'Escape') {
      close();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          style={{
            position: 'fixed', bottom: '24px', right: '24px', zIndex: 900,
            width: '560px', maxWidth: 'calc(100vw - 48px)',
          }}
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 40, scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        >
          <div className="terminal-window">
            <div className="terminal-bar">
              <div className="dot dot-red" onClick={close} style={{ cursor: 'pointer' }} />
              <div className="dot dot-yellow" />
              <div className="dot dot-green" />
              <span style={{ marginLeft: 'auto', fontSize: '12px', color: 'rgba(255,255,255,0.3)', fontFamily: 'var(--font-mono)' }}>
                sai@portfolio ~ %
              </span>
              <button onClick={close} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.3)' }}>
                <X size={14} />
              </button>
            </div>

            <div style={{ padding: '12px 16px', maxHeight: '320px', overflowY: 'auto' }}>
              {lines.map((line, i) => (
                <div key={i} style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '13px',
                  color: line.type === 'cmd' ? '#7c3aed' : line.type === 'error' ? '#ef4444' : '#00ff41',
                  marginBottom: '2px',
                  whiteSpace: 'pre-wrap',
                }}>
                  {line.text}
                </div>
              ))}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
                <span style={{ color: '#7c3aed', fontFamily: 'var(--font-mono)', fontSize: '13px' }}>$</span>
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKey}
                  style={{
                    flex: 1, background: 'transparent', border: 'none', outline: 'none',
                    color: '#00ff41', fontFamily: 'var(--font-mono)', fontSize: '13px',
                    caretColor: '#00ff41',
                  }}
                  autoComplete="off"
                  spellCheck={false}
                />
              </div>
              <div ref={bottomRef} />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
