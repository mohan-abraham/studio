"use client";

import { useState, useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Challenge } from "@/types";
import { ChallengeCard } from "./challenge-card";
import { getChallenges } from "@/lib/data";
import { Skeleton } from "./ui/skeleton";

interface ChallengeListProps {
  initialActiveChallenges: Challenge[];
}

export function ChallengeList({ initialActiveChallenges }: ChallengeListProps) {
  const [activeChallenges, setActiveChallenges] = useState<Challenge[]>(initialActiveChallenges);
  const [pastChallenges, setPastChallenges] = useState<Challenge[]>([]);
  const [isLoadingPast, setIsLoadingPast] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPastChallenges = async () => {
    if (pastChallenges.length > 0) return; // Don't refetch if we already have them
    
    setIsLoadingPast(true);
    setError(null);
    try {
      const { past, error: fetchError } = await getChallenges({ status: 'past' });
      if (fetchError) {
        throw new Error(fetchError);
      }
      setPastChallenges(past);
    } catch (e) {
      setError((e as Error).message || "Failed to load past challenges.");
    } finally {
      setIsLoadingPast(false);
    }
  };

  return (
    <Tabs defaultValue="active" className="w-full">
      <TabsList className="grid w-full grid-cols-2 md:mx-auto md:w-1/2 lg:w-1/3">
        <TabsTrigger value="active">Active Challenges</TabsTrigger>
        <TabsTrigger value="past" onClick={fetchPastChallenges}>Past Challenges</TabsTrigger>
      </TabsList>
      <TabsContent value="active" className="mt-6">
        {activeChallenges.length > 0 ? (
          <div className="grid animate-in fade-in-50 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {activeChallenges.map((challenge) => (
              <ChallengeCard key={challenge.id} challenge={challenge} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 text-muted-foreground font-body">
            No active challenges right now. Check back soon!
          </div>
        )}
      </TabsContent>
      <TabsContent value="past" className="mt-6">
        {isLoadingPast ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {[...Array(3)].map((_, i) => (
                    <CardSkeleton key={i} />
                ))}
            </div>
        ) : error ? (
            <div className="text-center py-16 text-destructive font-body">
                Error: {error}
            </div>
        ) : pastChallenges.length > 0 ? (
          <div className="grid animate-in fade-in-50 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {pastChallenges.map((challenge) => (
              <ChallengeCard key={challenge.id} challenge={challenge} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 text-muted-foreground font-body">
            No past challenges to show.
          </div>
        )}
      </TabsContent>
    </Tabs>
  );
}

const CardSkeleton = () => (
    <div className="flex flex-col space-y-3">
      <Skeleton className="h-[125px] w-full rounded-xl" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-[250px]" />
        <Skeleton className="h-4 w-[200px]" />
      </div>
    </div>
  );
