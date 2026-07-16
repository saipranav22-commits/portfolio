'use client';
import { useEffect } from 'react';
import { useCommandPalette, useTerminal } from '@/lib/store';
import { profile } from '@/data/profile';

export function KeyboardShortcuts() {
  const { open: openCmd } = useCommandPalette();
  const { open: openTerm } = useTerminal();

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName;
      const isInput = tag === 'INPUT' || tag === 'TEXTAREA' || (e.target as HTMLElement).isContentEditable;

      // Ctrl+K → command palette
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        openCmd();
        return;
      }

      // ` → terminal
      if (e.key === '`' && !isInput && !e.ctrlKey) {
        openTerm();
        return;
      }

      if (isInput) return;

      switch (e.key.toLowerCase()) {
        case 'g':
          window.open(profile.socials.github, '_blank');
          break;
        case 'l':
          window.open(profile.socials.leetcode, '_blank');
          break;
        case 'p':
          document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
          break;
        case 'r':
          window.open(profile.resumeUrl, '_blank');
          break;
        case 'c':
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
          break;
      }
    };

    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [openCmd, openTerm]);

  return null;
}
