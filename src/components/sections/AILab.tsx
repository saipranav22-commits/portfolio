'use client';
import { motion } from 'framer-motion';
import { Brain, Database, Cpu, GitBranch, Layers, MessageSquare, Search, Zap } from 'lucide-react';

const AI_CARDS = [
  {
    title: 'RAG Pipeline',
    icon: Database,
    color: '#7c3aed',
    status: 'Built',
    description: 'Retrieval-Augmented Generation: documents chunked, embedded, stored in vector DB, retrieved by semantic similarity at query time.',
    stack: ['LangChain', 'ChromaDB', 'OpenAI Embeddings', 'FAISS'],
  },
  {
    title: 'LangChain Orchestration',
    icon: GitBranch,
    color: '#10b981',
    status: 'Built',
    description: 'Chain-of-thought reasoning with memory, tools, and custom agents. Document loaders, text splitters, and retrieval chains.',
    stack: ['LangChain', 'ConversationalRetrievalChain', 'PromptTemplate', 'OutputParser'],
  },
  {
    title: 'Vector Embeddings',
    icon: Cpu,
    color: '#06b6d4',
    status: 'Built',
    description: 'High-dimensional vector representations of text. Semantic similarity search enabling "find documents related to" not just keyword match.',
    stack: ['OpenAI ada-002', 'ChromaDB', 'Cosine similarity', 'HNSW index'],
  },
  {
    title: 'Prompt Engineering',
    icon: MessageSquare,
    color: '#f59e0b',
    status: 'Practiced',
    description: 'System prompts, few-shot examples, chain-of-thought, output formatting. The difference between a toy and a production AI feature.',
    stack: ['System prompts', 'Few-shot', 'CoT', 'JSON mode'],
  },
  {
    title: 'Anomaly Detection ML',
    icon: Search,
    color: '#ef4444',
    status: 'Built',
    description: 'Isolation Forest for unsupervised threat detection. Trained on access patterns, flags statistical outliers as potential threats.',
    stack: ['Scikit-learn', 'Isolation Forest', 'Feature engineering', 'Threshold tuning'],
  },
  {
    title: 'AI Threat Explanation',
    icon: Brain,
    color: '#8b5cf6',
    status: 'Built',
    description: 'LLM-powered incident explanation. Takes raw security events, generates human-readable threat summaries for non-technical stakeholders.',
    stack: ['OpenAI GPT', 'Structured prompts', 'JSON output', 'Spring AI'],
  },
  {
    title: 'LLM Integration',
    icon: Zap,
    color: '#06b6d4',
    status: 'Learning',
    description: 'Direct OpenAI API integration. Function calling, streaming responses, token counting, context window management.',
    stack: ['OpenAI API', 'Spring AI', 'Streaming', 'Function calling'],
  },
  {
    title: 'AI Pipeline Architecture',
    icon: Layers,
    color: '#10b981',
    status: 'Designed',
    description: 'End-to-end ML pipeline: data ingestion → preprocessing → model inference → post-processing → API response. Production patterns.',
    stack: ['Apache Kafka', 'Spring Batch', 'Model serving', 'A/B testing'],
  },
];

const STATUS_STYLE: Record<string, { bg: string; color: string }> = {
  Built: { bg: 'rgba(16,185,129,0.12)', color: '#10b981' },
  Practiced: { bg: 'rgba(124,58,237,0.12)', color: '#7c3aed' },
  Learning: { bg: 'rgba(245,158,11,0.12)', color: '#f59e0b' },
  Designed: { bg: 'rgba(6,182,212,0.12)', color: '#06b6d4' },
};

export function AILab() {
  return (
    <section id="ai-lab" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ marginBottom: '56px' }}
        >
          <div style={{ fontSize: '13px', fontWeight: 600, color: '#8b5cf6', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '12px' }}>AI Engineering</div>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, marginBottom: '12px' }}>
            AI <span className="text-gradient">concepts & implementations</span>
          </h2>
          <p style={{ fontSize: '16px', color: 'var(--text-muted)', maxWidth: '600px', lineHeight: 1.6 }}>
            Applied AI in production security systems. RAG pipelines, anomaly detection, LLM-powered threat explanation.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
          {AI_CARDS.map((card, i) => {
            const Icon = card.icon;
            const st = STATUS_STYLE[card.status];
            return (
              <motion.div
                key={card.title}
                className="card"
                style={{ padding: '20px' }}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -4, transition: { duration: 0.25, ease: [0.16, 1, 0.3, 1] } }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                  <div style={{
                    width: '40px', height: '40px', borderRadius: '10px',
                    background: card.color + '18', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Icon size={20} style={{ color: card.color }} />
                  </div>
                  <span style={{
                    fontSize: '10px', fontWeight: 700, padding: '3px 8px', borderRadius: '99px',
                    background: st.bg, color: st.color, textTransform: 'uppercase', letterSpacing: '0.06em',
                  }}>{card.status}</span>
                </div>
                <h3 style={{ fontWeight: 700, fontSize: '15px', marginBottom: '8px' }}>{card.title}</h3>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '12px' }}>{card.description}</p>
                <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
                  {card.stack.map((s) => (
                    <span key={s} style={{
                      fontSize: '10px', padding: '2px 7px', borderRadius: '4px',
                      background: 'var(--border)', color: 'var(--text-dim)',
                      fontFamily: 'var(--font-mono)', border: '1px solid var(--border-strong)',
                    }}>{s}</span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
