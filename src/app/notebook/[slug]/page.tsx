import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Code } from 'lucide-react';
import { NOTEBOOK_ENTRIES } from '@/data/notebook';
import type { Metadata } from 'next';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return NOTEBOOK_ENTRIES.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const entry = NOTEBOOK_ENTRIES.find((e) => e.slug === slug);
  if (!entry) return { title: 'Entry Not Found' };
  return {
    title: `${entry.title} — Engineering Notebook`,
    description: entry.summary,
  };
}

export default async function NotebookEntryPage({ params }: Props) {
  const { slug } = await params;
  const entry = NOTEBOOK_ENTRIES.find((e) => e.slug === slug);
  if (!entry) notFound();

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', paddingTop: '64px', paddingBottom: '100px' }}>
      <style>{`
        .notebook-container {
          max-width: 720px;
          margin: 0 auto;
          padding: 40px 24px;
        }

        .return-link:hover {
          color: var(--text) !important;
        }

        .project-link:hover {
          color: var(--accent) !important;
          text-decoration: underline !important;
        }

        .related-link:hover {
          text-decoration: underline !important;
        }
      `}</style>

      <div className="notebook-container">
        {/* Return Button */}
        <Link href="/notebook" className="return-link" style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '13px',
          color: 'var(--text-dim)',
          textDecoration: 'none',
          marginBottom: '32px',
          transition: 'color 0.15s',
          fontFamily: 'var(--font-mono)'
        }}>
          <ArrowLeft size={14} /> Return to Notebook
        </Link>

        {/* Eyebrow */}
        <div style={{
          fontSize: '10px',
          fontWeight: 700,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          color: entry.color,
          fontFamily: 'var(--font-mono)',
          marginBottom: '8px'
        }}>
          ENGINEERING JOURNAL · {entry.category}
        </div>

        {/* Title */}
        <h1 style={{
          fontSize: 'clamp(1.8rem, 4.5vw, 2.3rem)',
          fontWeight: 800,
          color: 'var(--text)',
          letterSpacing: '-0.025em',
          lineHeight: 1.25,
          marginBottom: '20px'
        }}>
          {entry.title}
        </h1>

        {/* Metadata Bar */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: '12px',
          paddingBottom: '20px',
          borderBottom: '1px solid var(--border)',
          marginBottom: '32px',
          fontSize: '12.5px',
          color: 'var(--text-dim)'
        }}>
          <span style={{ fontFamily: 'var(--font-mono)' }}>{entry.date}</span>
          <span style={{ width: '3px', height: '3px', borderRadius: '50%', background: 'var(--border-strong)' }} />
          <span style={{ display: 'flex', gap: '6px' }}>
            {entry.tags.map(tag => (
              <span key={tag} style={{ color: entry.color, fontWeight: 600, fontFamily: 'var(--font-mono)', fontSize: '11.5px' }}>
                #{tag}
              </span>
            ))}
          </span>
          {entry.project && (
            <>
              <span style={{ width: '3px', height: '3px', borderRadius: '50%', background: 'var(--border-strong)' }} />
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ color: 'var(--text-muted)' }}>Project:</span>
                <Link href={`/projects/${entry.project.slug}`} className="project-link" style={{
                  color: 'var(--text)',
                  fontWeight: 650,
                  textDecoration: 'none',
                  transition: 'color 0.15s'
                }}>
                  {entry.project.name}
                </Link>
              </span>
            </>
          )}
        </div>

        {/* Context */}
        <section style={{ marginBottom: '32px' }}>
          <h2 style={{
            fontSize: '13px',
            fontWeight: 700,
            color: 'var(--text-dim)',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            marginBottom: '8px',
            fontFamily: 'var(--font-mono)'
          }}>
            01. Context
          </h2>
          <p style={{ fontSize: '15px', color: 'var(--text-muted)', lineHeight: 1.75, margin: 0 }}>
            {entry.context}
          </p>
        </section>

        {/* Problem */}
        <section style={{ marginBottom: '32px' }}>
          <h2 style={{
            fontSize: '13px',
            fontWeight: 700,
            color: 'var(--text-dim)',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            marginBottom: '8px',
            fontFamily: 'var(--font-mono)'
          }}>
            02. The Problem
          </h2>
          <p style={{ fontSize: '15px', color: 'var(--text-muted)', lineHeight: 1.75, margin: 0 }}>
            {entry.problem}
          </p>
        </section>

        {/* Investigation */}
        <section style={{ marginBottom: '32px' }}>
          <h2 style={{
            fontSize: '13px',
            fontWeight: 700,
            color: 'var(--text-dim)',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            marginBottom: '8px',
            fontFamily: 'var(--font-mono)'
          }}>
            03. Investigation
          </h2>
          <p style={{ fontSize: '15px', color: 'var(--text-muted)', lineHeight: 1.75, margin: 0 }}>
            {entry.investigation}
          </p>
        </section>

        {/* Key Learning Callout */}
        <div style={{
          padding: '20px 24px',
          borderRadius: '8px',
          background: `${entry.color}0a`,
          border: `1px solid ${entry.color}20`,
          marginBottom: '32px'
        }}>
          <div style={{
            fontSize: '11px',
            fontWeight: 700,
            color: entry.color,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            marginBottom: '6px',
            fontFamily: 'var(--font-mono)'
          }}>
            💡 Key Learning
          </div>
          <p style={{ fontSize: '14.5px', color: 'var(--text)', lineHeight: 1.7, margin: 0 }}>
            {entry.whatILearned}
          </p>
        </div>

        {/* Solution */}
        <section style={{ marginBottom: '32px' }}>
          <h2 style={{
            fontSize: '13px',
            fontWeight: 700,
            color: 'var(--text-dim)',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            marginBottom: '8px',
            fontFamily: 'var(--font-mono)'
          }}>
            04. Solution & Implementation
          </h2>
          <p style={{ fontSize: '15px', color: 'var(--text-muted)', lineHeight: 1.75, margin: 0 }}>
            {entry.solution}
          </p>
        </section>

        {/* Code Snippet */}
        {entry.codeSnippet && (
          <div style={{ position: 'relative', marginBottom: '32px' }}>
            <pre style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '12.5px',
              lineHeight: 1.7,
              color: '#e2e8f0',
              background: '#09090b',
              padding: '18px',
              borderRadius: '8px',
              overflow: 'auto',
              border: '1px solid var(--border-strong)',
              margin: 0
            }}>
              <code>{entry.codeSnippet}</code>
            </pre>
          </div>
        )}

        {/* Trade-offs */}
        <section style={{ marginBottom: '32px' }}>
          <h2 style={{
            fontSize: '13px',
            fontWeight: 700,
            color: 'var(--text-dim)',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            marginBottom: '8px',
            fontFamily: 'var(--font-mono)'
          }}>
            05. Trade-offs Considered
          </h2>
          <p style={{ fontSize: '15px', color: 'var(--text-muted)', lineHeight: 1.75, margin: 0 }}>
            {entry.tradeOffs}
          </p>
        </section>

        {/* Key Takeaway */}
        <div style={{
          borderLeft: `3px solid ${entry.color}`,
          paddingLeft: '18px',
          margin: '40px 0',
          display: 'flex',
          flexDirection: 'column',
          gap: '4px'
        }}>
          <span style={{
            fontSize: '11px',
            fontWeight: 700,
            color: 'var(--text-dim)',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            fontFamily: 'var(--font-mono)'
          }}>
            Takeaway
          </span>
          <p style={{ fontSize: '15.5px', fontWeight: 600, color: 'var(--text)', lineHeight: 1.6, margin: 0 }}>
            {entry.keyTakeaway}
          </p>
        </div>

        {/* Related Knowledge Hub Links */}
        {entry.relatedKnowledge && entry.relatedKnowledge.length > 0 && (
          <div style={{ marginTop: '48px', paddingTop: '32px', borderTop: '1px solid var(--border)' }}>
            <h3 style={{
              fontSize: '12px',
              fontWeight: 700,
              color: 'var(--text-dim)',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: '14px',
              fontFamily: 'var(--font-mono)'
            }}>
              Related Knowledge Notes
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {entry.relatedKnowledge.map(k => (
                <Link key={k.slug} href={`/knowledge/${k.slug}`} className="related-link" style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '13.5px',
                  color: 'var(--accent)',
                  textDecoration: 'none',
                  fontWeight: 600,
                  width: 'fit-content'
                }}>
                  <span>{k.title}</span> <ArrowRight size={13} />
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
