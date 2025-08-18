
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { LeaderboardEntry } from "@/types";
import { Footprints, MapPin, Trophy } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";

export function LeaderboardTable({ leaderboard, onShowUserSteps, isRefreshing }: { leaderboard: LeaderboardEntry[], onShowUserSteps: (entry: LeaderboardEntry) => void, isRefreshing?: boolean }) {
  const getTrophyColor = (rank: number) => {
    switch (rank) {
      case 1: return "text-yellow-400";
      case 2: return "text-gray-400";
      case 3: return "text-orange-400";
      default: return "text-muted-foreground";
    }
  };

  return (
    <Card>
      <CardHeader>
         <CardTitle className="flex items-center gap-3 font-headline">
           <Trophy className="h-6 w-6 text-primary" />
           Leaderboard
         </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className={cn("overflow-x-auto transition-opacity", isRefreshing && "opacity-50")}>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[80px] text-center font-headline">Rank</TableHead>
                <TableHead className="font-headline">Participant</TableHead>
                <TableHead className="font-headline">Location</TableHead>
                <TableHead className="text-right font-headline">Steps</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {leaderboard.map((entry) => (
                <TableRow key={entry.user_id} className={entry.rank <= 3 ? 'bg-primary/5' : ''}>
                  <TableCell className="text-center font-bold text-lg font-body">
                    <div className="flex justify-center items-center gap-2">
                      {entry.rank <= 3 ? (
                        <Trophy className={`h-6 w-6 ${getTrophyColor(entry.rank)}`} />
                      ) : (
                        entry.rank
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-4">
                      <Avatar>
                        <AvatarImage src="" alt={entry.username} data-ai-hint="person face" />
                        <AvatarFallback>{entry.username ? entry.username.substring(0, 2).toUpperCase() : 'NA'}</AvatarFallback>
                      </Avatar>
                      <span className="font-medium font-body">{entry.username || 'Anonymous'}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                     <div className="flex items-center gap-2 text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        <span>{entry.location}</span>
                     </div>
                  </TableCell>
                  <TableCell className="text-right font-semibold font-mono text-base">
                     <Button variant="ghost" onClick={() => onShowUserSteps(entry)} className="w-full justify-end">
                        <div className="flex items-center justify-end gap-2">
                            {(entry.total_steps || 0).toLocaleString()}
                            <Footprints className="h-4 w-4 text-muted-foreground" />
                        </div>
                     </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        {leaderboard.length === 0 && (
          <div className="text-center p-16 text-muted-foreground font-body">
              The leaderboard is still empty. Start walking to get on the board!
          </div>
        )}
      </CardContent>
    </Card>
  );
}

