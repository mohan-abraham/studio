"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Challenge } from "@/types";
import { ChallengeCard } from "./challenge-card";

interface ChallengeListProps {
  activeChallenges: Challenge[];
  pastChallenges: Challenge[];
}

export function ChallengeList({ activeChallenges, pastChallenges }: ChallengeListProps) {
  return (
    <Tabs defaultValue="active" className="w-full">
      <TabsList className="grid w-full grid-cols-2 md:mx-auto md:w-1/2 lg:w-1/3">
        <TabsTrigger value="active">Active Challenges</TabsTrigger>
        <TabsTrigger value="past">Past Challenges</TabsTrigger>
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
        {pastChallenges.length > 0 ? (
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
