export interface Challenge {
  id: string;
  name: string;
  description: string;
  endDate: string;
  status: 'active' | 'past';
}

export interface LeaderboardEntry {
  id: string;
  rank: number;
  name: string;
  steps: number;
  avatarUrl: string;
}
