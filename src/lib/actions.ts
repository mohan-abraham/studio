'use server';

import { Challenge } from '@/types';
import { revalidatePath } from 'next/cache';

interface CreateChallengePayload {
  name: string;
  description: string;
  start_date: string;
  end_date: string;
  goal_type: string;
  goal_value: number;
  is_public: boolean;
}

export async function createChallenge(payload: CreateChallengePayload): Promise<Challenge> {
    const apiBaseUrl = 'http://localhost:8000/api/v1';
    
    try {
        const response = await fetch(`${apiBaseUrl}/challenges/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
            cache: 'no-store',
        });

        if (!response.ok) {
            const errorData = await response.json();
            console.error('Failed to create challenge:', errorData);
            throw new Error(`Failed to create challenge: ${response.statusText}`);
        }

        const newChallenge: Challenge = await response.json();
        
        revalidatePath('/');
        
        return newChallenge;
    } catch (error) {
        console.error('Error creating challenge:', error);
        if (error instanceof TypeError && error.message.includes('fetch failed')) {
            throw new Error('Could not connect to the backend server. Please ensure it is running.');
        }
        throw new Error('Could not create the challenge due to a network or server error.');
    }
}
