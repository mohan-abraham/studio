
'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { ChallengeList } from '@/components/challenge-list';
import { LeaderboardView } from '@/components/leaderboard-view';
import { Trophy } from 'lucide-react';
import type { Challenge } from '@/types';
import { getChallenges } from '@/lib/data';
import { Skeleton } from '@/components/ui/skeleton';

function HomePageContent() {
  const [selectedChallenge, setSelectedChallenge] = useState<Challenge | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [allChallenges, setAllChallenges] = useState<Challenge[]>([]);

  const searchParams = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    const fetchAndSelectChallenge = async () => {
      setIsLoading(true);
      try {
        const [active, upcoming, past] = await Promise.all([
          getChallenges({ status: 'active' }),
          getChallenges({ status: 'upcoming' }),
          getChallenges({ status: 'past' }),
        ]);

        const challenges = [
          ...(active.challenges || []),
          ...(upcoming.challenges || []),
          ...(past.challenges || []),
        ];
        setAllChallenges(challenges);

        // Now that all challenges are loaded, check the URL param.
        const challengeId = searchParams.get('challenge_id');
        if (challengeId) {
          const challengeToSelect = challenges.find(c => c.id === challengeId);
          if (challengeToSelect) {
            setSelectedChallenge(challengeToSelect);
          }
        }
      } catch (error) {
        console.error("Failed to fetch challenges:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchAndSelectChallenge();
    // The dependency on searchParams is correct here, as we need to react
    // to its presence on initial load.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);


  const handleViewLeaderboard = (challenge: Challenge) => {
    setSelectedChallenge(challenge);
  };

  const handleBackToList = () => {
    setSelectedChallenge(null);
    // When going back, we can clean up the URL
    router.replace(window.location.pathname, { scroll: false });
  };
  
  // A more specific loading state for when we expect a challenge to be selected from the URL
  if (isLoading && searchParams.get('challenge_id')) {
    return (
      <div className="min-h-screen bg-background">
        <main className="container mx-auto p-4 py-8 md:p-8">
            <div className="space-y-4 py-4">
             <Skeleton className="h-12 w-1/2" />
             <Skeleton className="h-24 w-full" />
             <Skeleton className="h-24 w-full" />
             <Skeleton className="h-24 w-full" />
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto p-4 py-8 md:p-8">
        {!selectedChallenge ? (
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
          <LeaderboardView challenge={selectedChallenge} onBack={handleBackToList} />
        )}
      </main>
    </div>
  );
}

export default function Home() {
    return (
        <React.Suspense fallback={<div>Loading...</div>}>
            <HomePageContent />
        </React.Suspense>
    )
}
