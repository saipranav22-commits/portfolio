import { NextResponse } from 'next/server';

const GITHUB_USERNAME = process.env.GITHUB_USERNAME || 'saipranav22-commits';
const GITHUB_TOKEN = process.env.GITHUB_TOKEN || '';

export async function GET() {
  try {
    const headers: HeadersInit = {
      Accept: 'application/vnd.github.v3+json',
      ...(GITHUB_TOKEN ? { Authorization: `Bearer ${GITHUB_TOKEN}` } : {}),
    };

    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, { headers, next: { revalidate: 3600 } }),
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=stars&per_page=6`, { headers, next: { revalidate: 3600 } }),
    ]);

    if (!userRes.ok) throw new Error('GitHub API error');

    const user = await userRes.json();
    const repos = reposRes.ok ? await reposRes.json() : [];

    const topLanguages: Record<string, number> = {};
    for (const repo of repos) {
      if (repo.language) topLanguages[repo.language] = (topLanguages[repo.language] || 0) + 1;
    }

    return NextResponse.json({
      name: user.name || user.login,
      bio: user.bio,
      publicRepos: user.public_repos,
      followers: user.followers,
      following: user.following,
      avatarUrl: user.avatar_url,
      repos: repos.map((r: { name: string; description: string; stargazers_count: number; forks_count: number; language: string; html_url: string }) => ({
        name: r.name,
        description: r.description,
        stars: r.stargazers_count,
        forks: r.forks_count,
        language: r.language,
        url: r.html_url,
      })),
      topLanguages: Object.entries(topLanguages)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
        .map(([name, count]) => ({ name, count })),
    });
  } catch (err) {
    console.error('GitHub API error:', err);
    return NextResponse.json({ error: 'Failed to fetch GitHub data' }, { status: 500 });
  }
}
