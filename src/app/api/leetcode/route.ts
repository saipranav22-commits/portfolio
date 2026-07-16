import { NextResponse } from 'next/server';

const LC_USERNAME = process.env.LEETCODE_USERNAME || 'saipranav_22';

export async function GET() {
  try {
    const query = `
      query getUserProfile($username: String!) {
        matchedUser(username: $username) {
          submitStats: submitStatsGlobal {
            acSubmissionNum {
              difficulty
              count
              submissions
            }
          }
          profile {
            ranking
            reputation
            starRating
          }
        }
        userContestRanking(username: $username) {
          rating
          globalRanking
          totalParticipants
          topPercentage
          attendedContestsCount
        }
      }
    `;

    const res = await fetch('https://leetcode.com/graphql', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, variables: { username: LC_USERNAME } }),
      next: { revalidate: 3600 },
    });

    if (!res.ok) throw new Error('LeetCode API error');

    const data = await res.json();
    const stats = data?.data?.matchedUser?.submitStats?.acSubmissionNum || [];
    const contest = data?.data?.userContestRanking;
    const profile = data?.data?.matchedUser?.profile;

    const getCount = (difficulty: string) =>
      stats.find((s: { difficulty: string }) => s.difficulty === difficulty)?.count || 0;

    return NextResponse.json({
      solved: getCount('All'),
      easy: getCount('Easy'),
      medium: getCount('Medium'),
      hard: getCount('Hard'),
      ranking: profile?.ranking || 0,
      contestRating: Math.round(contest?.rating || 0),
      contestsAttended: contest?.attendedContestsCount || 0,
      topPercentage: contest?.topPercentage || 0,
    });
  } catch (err) {
    console.error('LeetCode API error:', err);
    // Return fallback mock data so the dashboard still renders
    return NextResponse.json({
      solved: 175, easy: 72, medium: 83, hard: 20,
      ranking: 185420, contestRating: 1420, contestsAttended: 8, topPercentage: 15.2,
    });
  }
}
