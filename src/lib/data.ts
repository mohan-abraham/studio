import type { Challenge, LeaderboardEntry } from '@/types';

const challenges: Challenge[] = [
  {
    id: 'city-sprint-challenge-1',
    name: 'City Sprint Challenge',
    description: 'Walk the most steps in 30 days and win amazing prizes!',
    endDate: new Date(new Date().setDate(new Date().getDate() + 28)).toISOString(),
    status: 'active',
  },
  {
    id: 'summer-step-a-thon-2',
    name: 'Summer Step-a-Thon',
    description: 'Stay active this summer and compete with friends.',
    endDate: new Date(new Date().setDate(new Date().getDate() + 50)).toISOString(),
    status: 'active',
  },
  {
    id: 'new-year-resolution-3',
    name: 'New Year Resolution',
    description: 'Kickstart your new year with a healthy walking habit.',
    endDate: new Date(new Date().setDate(new Date().getDate() - 5)).toISOString(),
    status: 'past',
  },
  {
    id: 'autumn-amble-4',
    name: 'Autumn Amble',
    description: 'Enjoy the autumn colors while climbing the leaderboard.',
    endDate: new Date(new Date().setDate(new Date().getDate() - 40)).toISOString(),
    status: 'past',
  },
  {
    id: 'spring-forward-5',
    name: 'Spring Forward',
    description: 'Shake off the winter chill with our spring challenge.',
    endDate: new Date(new Date().setDate(new Date().getDate() - 100)).toISOString(),
    status: 'past',
  },
];

const leaderboards: Record<string, LeaderboardEntry[]> = {
  'city-sprint-challenge-1': [
    { id: 'user-1', rank: 1, name: 'Ava Garcia', steps: 312543, avatarUrl: 'https://placehold.co/40x40.png' },
    { id: 'user-2', rank: 2, name: 'Liam Rodriguez', steps: 298765, avatarUrl: 'https://placehold.co/40x40.png' },
    { id: 'user-3', rank: 3, name: 'Sophia Chen', steps: 281432, avatarUrl: 'https://placehold.co/40x40.png' },
    { id: 'user-4', rank: 4, name: 'Noah Patel', steps: 275891, avatarUrl: 'https://placehold.co/40x40.png' },
    { id: 'user-5', rank: 5, name: 'Isabella Kim', steps: 260123, avatarUrl: 'https://placehold.co/40x40.png' },
    { id: 'user-6', rank: 6, name: 'Mason Williams', steps: 254321, avatarUrl: 'https://placehold.co/40x40.png' },
  ].sort((a, b) => b.steps - a.steps).map((u, i) => ({...u, rank: i+1})),
  'summer-step-a-thon-2': [
    { id: 'user-7', rank: 1, name: 'Olivia Brown', steps: 154321, avatarUrl: 'https://placehold.co/40x40.png' },
    { id: 'user-8', rank: 2, name: 'Elijah Jones', steps: 149876, avatarUrl: 'https://placehold.co/40x40.png' },
    { id: 'user-9', rank: 3, name: 'Emma Davis', steps: 130211, avatarUrl: 'https://placehold.co/40x40.png' },
    { id: 'user-10', rank: 4, name: 'James Miller', steps: 125432, avatarUrl: 'https://placehold.co/40x40.png' },
  ].sort((a, b) => b.steps - a.steps).map((u, i) => ({...u, rank: i+1})),
  'new-year-resolution-3': [
    { id: 'user-11', rank: 1, name: 'Charlotte Wilson', steps: 401234, avatarUrl: 'https://placehold.co/40x40.png' },
    { id: 'user-12', rank: 2, name: 'William Taylor', steps: 389012, avatarUrl: 'https://placehold.co/40x40.png' },
    { id: 'user-13', rank: 3, name: 'Amelia Anderson', steps: 375432, avatarUrl: 'https://placehold.co/40x40.png' },
  ].sort((a, b) => b.steps - a.steps).map((u, i) => ({...u, rank: i+1})),
};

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
