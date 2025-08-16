
"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { LeaderboardTable } from "./leaderboard-table";
import { getChallengeAndLeaderboard } from "@/lib/data";
import type { Challenge, LeaderboardData } from "@/types";
import { Skeleton } from "./ui/skeleton";
import { AlertTriangle, X } from "lucide-react";
import { Button } from "./ui/button";

export function LeaderboardDialog({
  challengeId,
  onClose,
}: {
  challengeId: string;
  onClose: () => void;
}) {
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [leaderboard, setLeaderboard] = useState<LeaderboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!challengeId) return;

    const fetchData = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await getChallengeAndLeaderboard(challengeId);
        if (!data) {
          throw new Error("Challenge not found.");
        }
        setChallenge(data.challenge);
        setLeaderboard(data.leaderboard);
      } catch (e) {
        setError((e as Error).message || "Failed to load leaderboard.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [challengeId]);

  return (
    <Dialog open={!!challengeId} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          {isLoading ? (
             <Skeleton className="h-8 w-[300px]" />
          ) : error ? (
            <DialogTitle>Error</DialogTitle>
          ) : challenge ? (
            <DialogTitle>{challenge.name} - Leaderboard</DialogTitle>
          ) : null}
        </DialogHeader>
        {isLoading ? (
          <div className="space-y-4 py-4">
             <Skeleton className="h-10 w-full" />
             <Skeleton className="h-20 w-full" />
             <Skeleton className="h-20 w-full" />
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
         <Button variant="ghost" size="icon" className="absolute right-4 top-4" onClick={onClose}>
            <X className="h-4 w-4" />
            <span className="sr-only">Close</span>
        </Button>
      </DialogContent>
    </Dialog>
  );
}
