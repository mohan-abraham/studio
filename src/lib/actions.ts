'use server';

import { Challenge } from '@/types';
import { challenges, leaderboards } from './data-store';

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export async function createChallenge(name: string, duration: number): Promise<Challenge> {
    await delay(500);
    const newChallenge: Challenge = {
        id: `${name.toLowerCase().replace(/\s+/g, '-')}-${challenges.length + 1}`,
        name,
        description: `A new challenge: ${name}`,
        endDate: new Date(new Date().setDate(new Date().getDate() + duration)).toISOString(),
        status: 'active',
    };
    challenges.unshift(newChallenge);
    leaderboards[newChallenge.id] = [];
    console.log('Created new challenge:', newChallenge);
    return newChallenge;
}
