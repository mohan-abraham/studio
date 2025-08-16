import type { Challenge, ChallengeListResponse, LeaderboardEntry } from '@/types';
import { leaderboards } from './data-store';

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export async function getChallenges() {
  const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000/api/v1';

  try {
    const [activeRes, pastRes] = await Promise.all([
      fetch(`${apiBaseUrl}/challenges/?status=active`, { next: { revalidate: 0 }, cache: 'no-store' }),
      fetch(`${apiBaseUrl}/challenges/?status=past`, { next: { revalidate: 0 }, cache: 'no-store' })
    ]);

    if (!activeRes.ok || !pastRes.ok) {
      console.error(`Failed to fetch challenges:`, {
        activeStatus: activeRes.status,
        pastStatus: pastRes.status
      });
      return { active: [], past: [], error: 'Failed to fetch challenges from server.' };
    }
    
    const activeData: ChallengeListResponse = await activeRes.json();
    const pastData: ChallengeListResponse = await pastRes.json();
    
    return { active: activeData.results, past: pastData.results, error: null };
  } catch (error) {
    console.error('Error fetching challenges:', error);
    return { active: [], past: [], error: 'Could not connect to the backend server.' };
  }
}

export async function getChallengeAndLeaderboard(id: string) {
  const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000/api/v1';

  try {
    const response = await fetch(`${apiBaseUrl}/challenges/${id}/`, { next: { revalidate: 0 } });
     if (!response.ok) {
      return null;
    }
    const challenge: Challenge = await response.json();
    
    // Using mock leaderboard data for now
    const leaderboard = leaderboards[id] || [];
    return { challenge, leaderboard };

  } catch (error) {
    console.error(`Error fetching challenge ${id}:`, error);
    return null;
  }
}

export async function joinChallenge(id: string): Promise<{ success: boolean; message: string }> {
  await delay(500);
  console.log(`Joined challenge ${id}`);
  // In a real app, you'd have some logic to add the user to the challenge.
  // For this mock, we can also return a success message.
  return { success: true, message: `Successfully joined challenge!` };
}
