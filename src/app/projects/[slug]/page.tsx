import { notFound } from 'next/navigation';
import { getProjectBySlug, projects } from '@/data/projects';
import { ProjectDetail } from '@/components/project/ProjectDetail';
import { ZeroTrustPlatformDetail } from '@/components/project/ZeroTrustPlatformDetail';
import { SmartExpenseTrackerDetail } from '@/components/project/SmartExpenseTrackerDetail';
import { UserAuthSystemDetail } from '@/components/project/UserAuthSystemDetail';
import { RFIDPackagingDetail } from '@/components/project/RFIDPackagingDetail';
import type { Metadata } from 'next';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: 'Project Not Found' };
  return {
    title: `${project.title} — Sai Pranav`,
    description: project.tagline,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();
  if (slug === 'zero-trust-platform') {
    return <ZeroTrustPlatformDetail project={project} />;
  }
  if (slug === 'smart-expense-tracker') {
    return <SmartExpenseTrackerDetail project={project} />;
  }
  if (slug === 'auth-system') {
    return <UserAuthSystemDetail project={project} />;
  }
  if (slug === 'rfid-packaging') {
    return <RFIDPackagingDetail project={project} />;
  }
  return <ProjectDetail project={project} />;
}
