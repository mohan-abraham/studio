import type { Challenge, LeaderboardEntry } from '@/types';
import { leaderboards } from './data-store';

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export async function getChallenges({ status }: { status: 'active' | 'past' | 'upcoming' }) {
  const apiBaseUrl = 'http://localhost:8000/api/v1';

  try {
    const response = await fetch(`${apiBaseUrl}/challenges/?status=${status}`, { next: { revalidate: 0 }, cache: 'no-store' });
     if (!response.ok) {
      console.error(`Failed to fetch ${status} challenges:`, { status: response.status });
      return { challenges: null, error: `Failed to fetch ${status} challenges from server.` };
    }
    const data: Challenge[] = await response.json();
    return { challenges: data, error: null };
  } catch (error) {
    console.error(`Error fetching ${status} challenges:`, error);
    return { challenges: null, error: 'Could not connect to the backend server.' };
  }
}

export async function getChallengeAndLeaderboard(id: string) {
  const apiBaseUrl = 'http://localhost:8000/api/v1';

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
