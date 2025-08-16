'use server';

import { Challenge } from '@/types';
import { revalidatePath } from 'next/cache';

export async function createChallenge(name: string, duration: number): Promise<Challenge> {
    const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
    if (!apiBaseUrl) {
        throw new Error('NEXT_PUBLIC_API_BASE_URL is not set');
    }

    const startDate = new Date();
    const endDate = new Date();
    endDate.setDate(startDate.getDate() + duration);

    const payload = {
        name: name,
        description: `A new challenge: ${name}`,
        start_date: startDate.toISOString(),
        end_date: endDate.toISOString(),
        goal_type: "total_steps",
        goal_value: 0,
        is_public: true
    };

    try {
        const response = await fetch(`${apiBaseUrl}/challenges/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
        });

        if (!response.ok) {
            const errorData = await response.json();
            console.error('Failed to create challenge:', errorData);
            throw new Error(`Failed to create challenge: ${response.statusText}`);
        }

        const newChallenge: Challenge = await response.json();
        
        // Revalidate the home page to show the new challenge
        revalidatePath('/');
        
        return newChallenge;
    } catch (error) {
        console.error('Error creating challenge:', error);
        throw new Error('Could not create the challenge due to a network or server error.');
    }
}
