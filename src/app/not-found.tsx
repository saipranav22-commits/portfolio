'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Terminal, Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'radial-gradient(circle at center, #18181b 0%, #09090b 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      color: '#f4f4f5'
    }}>
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        style={{
          maxWidth: '480px',
          width: '100%',
          background: 'rgba(24, 24, 27, 0.45)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(255, 255, 255, 0.05)',
          borderRadius: '16px',
          padding: '40px',
          textAlign: 'center',
          boxShadow: '0 24px 50px rgba(0, 0, 0, 0.3)'
        }}
      >
        <div style={{
          width: '48px',
          height: '48px',
          borderRadius: '10px',
          background: 'rgba(239, 68, 68, 0.1)',
          border: '1px solid rgba(239, 68, 68, 0.2)',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#ef4444',
          marginBottom: '24px'
        }}>
          <Terminal size={22} />
        </div>

        <h1 style={{
          fontSize: '28px',
          fontWeight: 900,
          marginBottom: '12px',
          color: '#fff',
          letterSpacing: '-0.04em'
        }}>
          404 — System Out of Bounds
        </h1>

        <p style={{
          fontSize: '14px',
          color: 'var(--text-dim)',
          lineHeight: 1.6,
          marginBottom: '32px',
          fontWeight: 450
        }}>
          The page you are looking for does not exist or has been relocated to another address space. Let's redirect you back to safety.
        </p>

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
          <button 
            onClick={() => window.history.back()} 
            className="btn btn-outline" 
            style={{ padding: '10px 18px', fontSize: '13px', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
          >
            <ArrowLeft size={14} /> Go Back
          </button>
          
          <Link 
            href="/" 
            className="btn btn-primary" 
            style={{ padding: '10px 18px', fontSize: '13px', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
          >
            <Home size={14} /> Home Dashboard
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
