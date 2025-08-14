import type { Challenge, LeaderboardEntry } from '@/types';
import { challenges, leaderboards } from './data-store';
import { createChallenge as createChallengeAction } from './actions';

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export async function getChallenges() {
  await delay(100);
  const active = challenges.filter(c => c.status === 'active');
  const past = challenges.filter(c => c.status === 'past');
  return { active, past };
}

export async function getChallengeAndLeaderboard(id: string) {
  await delay(100);
  const challenge = challenges.find(c => c.id === id);
  if (!challenge) {
    return null;
  }
  const leaderboard = leaderboards[id] || [];
  return { challenge, leaderboard };
}

export async function joinChallenge(id: string): Promise<{ success: boolean; message: string }> {
  await delay(500);
  console.log(`Joined challenge ${id}`);
  // In a real app, you'd have some logic to add the user to the challenge.
  // For this mock, we can just return a success message.
  return { success: true, message: `Successfully joined challenge!` };
}

export async function createChallenge(name: string, duration: number): Promise<Challenge> {
    return createChallengeAction(name, duration);
}
