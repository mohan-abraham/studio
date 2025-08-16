
'use client';

import { useState } from 'react';
import { ChallengeList } from '@/components/challenge-list';
import { LeaderboardView } from '@/components/leaderboard-view';
import { Trophy } from 'lucide-react';
import type { Challenge } from '@/types';

export default function Home() {
  const [selectedChallengeId, setSelectedChallengeId] = useState<string | null>(null);

  const handleViewLeaderboard = (challengeId: string) => {
    setSelectedChallengeId(challengeId);
  };

  const handleBackToList = () => {
    setSelectedChallengeId(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto p-4 py-8 md:p-8">
        {!selectedChallengeId ? (
          <>
            <header className="mb-8 flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <Trophy className="h-12 w-12 text-primary" />
                  <h1 className="font-headline text-4xl font-bold tracking-tight text-primary md:text-5xl">
                    Stride Leaderboard
                  </h1>
                </div>
            </header>

            <div className="text-center mb-8">
              <p className="mt-4 max-w-2xl mx-auto font-body text-lg text-foreground/80">
                Join an active challenge, track your progress, and climb the ranks to victory!
              </p>
            </div>
            
            <ChallengeList onViewLeaderboard={handleViewLeaderboard} />
          </>
        ) : (
          <LeaderboardView challengeId={selectedChallengeId} onBack={handleBackToList} />
        )}
      </main>
    </div>
  );
}
