import { notFound } from 'next/navigation';
import { getArticleBySlug, articles } from '@/data/knowledge';
import { ArticleDetail } from '@/components/knowledge/ArticleDetail';
import type { Metadata } from 'next';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: 'Article Not Found' };
  return {
    title: `${article.title} — SAIOS Knowledge Hub`,
    description: article.excerpt,
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  // Find related articles: same category, up to 3 (excluding current article)
  const relatedArticles = articles
    .filter((a) => a.category === article.category && a.id !== article.id)
    .slice(0, 3);

  return <ArticleDetail article={article} relatedArticles={relatedArticles} />;
}
