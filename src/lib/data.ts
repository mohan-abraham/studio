
import type { Challenge, LeaderboardData, User, UserStepsResponse } from '@/types';

const apiBaseUrl = 'http://localhost:8000/api/v1';

export async function getChallenges({ status }: { status: 'active' | 'past' | 'upcoming' }): Promise<{ challenges: Challenge[] | null, error: string | null }> {
  try {
    const response = await fetch(`${apiBaseUrl}/challenges/?status=${status}`, { 
      next: { revalidate: 0 }, 
      cache: 'no-store',
      credentials: 'include' 
    });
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

export async function getChallengeById(id: string): Promise<{ challenge: Challenge | null, error: string | null }> {
  try {
    const response = await fetch(`${apiBaseUrl}/challenges/${id}/`, { 
      next: { revalidate: 0 },
      cache: 'no-store',
      credentials: 'include'
    });
    if (!response.ok) {
      console.error(`Failed to fetch challenge ${id}:`, { status: response.status, statusText: response.statusText });
      return { challenge: null, error: `Failed to fetch challenge from server.` };
    }
    const data: Challenge = await response.json();
    return { challenge: data, error: null };
  } catch (error) {
    console.error(`Error fetching challenge ${id}:`, error);
    return { challenge: null, error: 'Could not connect to the backend server.' };
  }
}

export async function getLeaderboard(id: string): Promise<LeaderboardData | null> {
  try {
    const leaderboardRes = await fetch(`${apiBaseUrl}/challenges/${id}/leaderboard/`, { 
      next: { revalidate: 0 },
      credentials: 'include'
    });
    if (!leaderboardRes.ok) {
      // If leaderboard fails, we can still show the challenge info with an empty leaderboard
      return { challenge_id: parseInt(id), entries: [] };
    }
    const leaderboard: LeaderboardData = await leaderboardRes.json();
    return leaderboard;

  } catch (error) {
    console.error(`Error fetching leaderboard for challenge ${id}:`, error);
    return null;
  }
}

export async function getUserProfile(): Promise<{ user: User | null, error: string | null, status: number }> {
    try {
      const response = await fetch(`${apiBaseUrl}/user/profile/`, {
        next: { revalidate: 0 },
        cache: 'no-store',
        credentials: 'include'
      });
  
      if (!response.ok) {
        return { user: null, error: `Failed to fetch profile.`, status: response.status };
      }
      const data: User = await response.json();
      return { user: data, error: null, status: response.status };
    } catch (error) {
      console.error(`Error fetching user profile:`, error);
      return { user: null, error: 'Could not connect to the backend server.', status: 500 };
    }
  }


export async function checkUserJoinedChallenge(challengeId: string): Promise<{ isJoined: boolean, error: string | null }> {
    try {
        const response = await fetch(`${apiBaseUrl}/user/challenge-profile?challenge_id=${challengeId}`, {
            next: { revalidate: 0 },
            cache: 'no-store',
            credentials: 'include'
        });

        if (response.ok) {
            return { isJoined: true, error: null };
        } else {
            return { isJoined: false, error: 'User not joined.' };
        }
    } catch (error) {
        console.error(`Error checking user challenge profile:`, error);
        return { isJoined: false, error: 'Could not connect to the backend server.' };
    }
}

export async function getUserSteps(challengeId: string, userId: number): Promise<{ steps: UserStepsResponse | null, error: string | null }> {
    try {
        const response = await fetch(`${apiBaseUrl}/challenges/user-steps-json/${challengeId}/${userId}`, {
            next: { revalidate: 0 },
            cache: 'no-store',
            credentials: 'include'
        });

        if (!response.ok) {
            return { steps: null, error: 'Failed to fetch user steps.' };
        }

        const data: UserStepsResponse = await response.json();
        return { steps: data, error: null };
    } catch (error) {
        console.error(`Error fetching user steps:`, error);
        return { steps: null, error: 'Could not connect to the backend server.' };
    }
}
