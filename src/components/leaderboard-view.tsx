
"use client";

import { useState, useEffect, Suspense, useCallback, useMemo } from "react";
import { LeaderboardTable } from "./leaderboard-table";
import { getLeaderboard } from "@/lib/data";
import type { Challenge, LeaderboardData, LeaderboardEntry } from "@/types";
import { Skeleton } from "./ui/skeleton";
import { AlertTriangle, ArrowLeft, RefreshCw, Search, Filter } from "lucide-react";
import { Button } from "./ui/button";
import { JoinChallengeButton } from "./join-challenge-button";
import { cn } from "@/lib/utils";
import { UserStepsDialog } from "./user-steps-dialog";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Card, CardContent } from "./ui/card";

function LeaderboardViewContent({
  challenge,
  onBack,
}: {
  challenge: Challenge;
  onBack: () => void;
}) {
  const [leaderboard, setLeaderboard] = useState<LeaderboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedUser, setSelectedUser] = useState<LeaderboardEntry | null>(null);
  const [isStepsDialogOpen, setIsStepsDialogOpen] = useState(false);
  const [nameSearch, setNameSearch] = useState("");
  const [locationFilter, setLocationFilter] = useState("all");

  const fetchData = useCallback(async () => {
    setError(null);
    try {
      const data = await getLeaderboard(challenge.id);
      if (!data) {
        throw new Error("Leaderboard data not found.");
      }
      setLeaderboard(data);
    } catch (e) {
      setError((e as Error).message || "Failed to load leaderboard.");
    }
  }, [challenge.id]);

  useEffect(() => {
    const initialLoad = async () => {
        setIsLoading(true);
        await fetchData();
        setIsLoading(false);
    }
    if (challenge.id) {
        initialLoad();
    }
  }, [challenge.id, fetchData]);
  
  const handleRefresh = async () => {
    setIsRefreshing(true);
    await fetchData();
    setIsRefreshing(false);
  };
  
  const handleShowUserSteps = (entry: LeaderboardEntry) => {
    setSelectedUser(entry);
    setIsStepsDialogOpen(true);
  };

  const locations = useMemo(() => {
    if (!leaderboard) return [];
    const uniqueLocations = new Set(leaderboard.entries.map(e => e.location));
    return ["all", ...Array.from(uniqueLocations)];
  }, [leaderboard]);

  const filteredLeaderboard = useMemo(() => {
    if (!leaderboard) return [];
    return leaderboard.entries.filter(entry => {
        const nameMatch = entry.username.toLowerCase().includes(nameSearch.toLowerCase());
        const locationMatch = locationFilter === 'all' || entry.location === locationFilter;
        return nameMatch && locationMatch;
    });
  }, [leaderboard, nameSearch, locationFilter]);


  return (
    <div className="animate-in fade-in-50">
       <header className="mb-8">
        <Button onClick={onBack} variant="outline" className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Challenges
        </Button>
        <div className="flex justify-between items-center gap-4">
            <h1 className="font-headline text-4xl font-bold tracking-tight text-primary">
                {challenge.name}
            </h1>
            <div className="flex items-center gap-2">
                <Button onClick={handleRefresh} variant="outline" size="icon" disabled={isRefreshing}>
                    <RefreshCw className={cn("h-4 w-4", isRefreshing && "animate-spin")} />
                    <span className="sr-only">Refresh Leaderboard</span>
                </Button>
                <JoinChallengeButton challengeId={challenge.id} />
            </div>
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
            <>
            <Card className="mb-6 bg-muted/50">
              <CardContent className="p-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input 
                      placeholder="Search by name..." 
                      className="pl-10"
                      value={nameSearch}
                      onChange={(e) => setNameSearch(e.target.value)}
                    />
                  </div>
                  <div className="relative">
                     <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                     <Select value={locationFilter} onValueChange={setLocationFilter}>
                        <SelectTrigger className="pl-10">
                          <SelectValue placeholder="Filter by location" />
                        </SelectTrigger>
                        <SelectContent>
                          {locations.map(loc => (
                            <SelectItem key={loc} value={loc}>{loc === 'all' ? 'All Locations' : loc}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            <LeaderboardTable leaderboard={filteredLeaderboard} isRefreshing={isRefreshing} onShowUserSteps={handleShowUserSteps} />
            </>
        ) : null}
       </div>
        {selectedUser && (
            <UserStepsDialog
                open={isStepsDialogOpen}
                onOpenChange={setIsStepsDialogOpen}
                challengeId={challenge.id}
                user={selectedUser}
            />
        )}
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
