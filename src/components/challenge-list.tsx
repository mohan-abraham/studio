
"use client";

import { useState, useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Challenge } from "@/types";
import { ChallengeCard } from "./challenge-card";
import { getChallenges } from "@/lib/data";
import { Skeleton } from "./ui/skeleton";
import { AlertTriangle } from "lucide-react";

export function ChallengeList() {
  const [activeChallenges, setActiveChallenges] = useState<Challenge[]>([]);
  const [pastChallenges, setPastChallenges] = useState<Challenge[]>([]);
  const [isLoadingActive, setIsLoadingActive] = useState(true);
  const [isLoadingPast, setIsLoadingPast] = useState(false);
  const [activeError, setActiveError] = useState<string | null>(null);
  const [pastError, setPastError] = useState<string | null>(null);

  useEffect(() => {
    const fetchActiveChallenges = async () => {
      setIsLoadingActive(true);
      setActiveError(null);
      try {
        const { active, error } = await getChallenges({ status: 'active' });
        if (error) {
          throw new Error(error);
        }
        setActiveChallenges(active || []);
      } catch (e) {
        setActiveError((e as Error).message || "Failed to load active challenges.");
      } finally {
        setIsLoadingActive(false);
      }
    };
    fetchActiveChallenges();
  }, []);


  const fetchPastChallenges = async () => {
    if (pastChallenges.length > 0 || isLoadingPast) return; 
    
    setIsLoadingPast(true);
    setPastError(null);
    try {
      const { past, error } = await getChallenges({ status: 'past' });
      if (error) {
        throw new Error(error);
      }
      setPastChallenges(past || []);
    } catch (e) {
      setPastError((e as Error).message || "Failed to load past challenges.");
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
        {isLoadingActive ? (
           <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
             {[...Array(3)].map((_, i) => (
                 <CardSkeleton key={i} />
             ))}
         </div>
        ) : activeError ? (
            <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-destructive/50 bg-destructive/5 p-12 text-center text-destructive">
                <AlertTriangle className="h-12 w-12" />
                <h2 className="mt-4 text-xl font-bold">Could not connect to server</h2>
                <p className="mt-2 max-w-md text-sm">
                There was an error fetching the challenges. Please make sure the backend server is running at http://localhost:8000 and is accessible.
                </p>
            </div>
        ) : activeChallenges.length > 0 ? (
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
        ) : pastError ? (
            <div className="text-center py-16 text-destructive font-body">
                Error: {pastError}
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
