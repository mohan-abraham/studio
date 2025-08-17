
"use client";

import { useState, useEffect, Suspense } from "react";
import { LeaderboardTable } from "./leaderboard-table";
import { getLeaderboard } from "@/lib/data";
import type { Challenge, LeaderboardData } from "@/types";
import { Skeleton } from "./ui/skeleton";
import { AlertTriangle, ArrowLeft } from "lucide-react";
import { Button } from "./ui/button";
import { JoinChallengeButton } from "./join-challenge-button";

function LeaderboardViewContent({
  challenge,
  onBack,
}: {
  challenge: Challenge;
  onBack: () => void;
}) {
  const [leaderboard, setLeaderboard] = useState<LeaderboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!challenge.id) return;

    const fetchData = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await getLeaderboard(challenge.id);
        if (!data) {
          throw new Error("Leaderboard data not found.");
        }
        setLeaderboard(data);
      } catch (e) {
        setError((e as Error).message || "Failed to load leaderboard.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [challenge.id]);

  return (
    <div className="animate-in fade-in-50">
       <header className="mb-8">
        <Button onClick={onBack} variant="outline" className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Challenges
        </Button>
        <div className="flex justify-between items-center">
            <h1 className="font-headline text-4xl font-bold tracking-tight text-primary">
                {challenge.name}
            </h1>
            <JoinChallengeButton challengeId={challenge.id} />
        </div>
       </header>

       <div className="mt-6">
        {isLoading ? (
          <div className="space-y-4 py-4">
             <Skeleton className="h-12 w-full" />
             <Skeleton className="h-24 w-full" />
             <Skeleton className="h-24 w-full" />
          </div>
        ) : error ? (
            <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-destructive/50 bg-destructive/5 p-12 text-center text-destructive">
                <AlertTriangle className="h-12 w-12" />
                <h2 className="mt-4 text-xl font-bold">Could not load leaderboard</h2>
                <p className="mt-2 max-w-md text-sm">{error}</p>
            </div>
        ) : leaderboard ? (
          <LeaderboardTable leaderboard={leaderboard.entries} />
        ) : null}
       </div>
    </div>
  );
}


export function LeaderboardView({
    challenge,
    onBack,
  }: {
    challenge: Challenge;
    onBack: () => void;
  }) {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <LeaderboardViewContent challenge={challenge} onBack={onBack} />
        </Suspense>
    )
}
