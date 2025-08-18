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
  user_id: number;
  rank: number;
  username: string;
  total_steps: number;
  location: string;
}

export interface LeaderboardData {
  challenge_id: number;
  entries: LeaderboardEntry[];
}

export interface User {
    id: number;
    email: string;
    name: string;
    avatar: string;
    fitbit_connected: boolean;
    fitbit_user_id: string;
    location: string;
    gpn_id: string;
    created_at: string;
  }

export interface UserDailySteps {
    dateTime: string;
    value: string;
}

export interface UserStepsResponse {
    user_id: number;
    steps_json: UserDailySteps[];
}
