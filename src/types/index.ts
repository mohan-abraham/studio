export interface Challenge {
  id: string;
  name: string;
  description: string;
  start_date: string;
  end_date: string;
  goal_type: string;
  goal_value: number;
  is_public: boolean;
  // Kept for mapping, but we'll rely on date comparison
  status?: 'active' | 'past'; 
}

export interface ChallengeListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Challenge[];
}

export interface LeaderboardEntry {
  id: string;
  rank: number;
  name: string;
  steps: number;
  avatar_url: string;
}

export interface LeaderboardData {
  challenge_id: number;
  entries: LeaderboardEntry[];
}
