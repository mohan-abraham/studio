
"use client";

import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Skeleton } from "./ui/skeleton";
import { AlertTriangle } from "lucide-react";
import type { LeaderboardEntry, UserStepsResponse, UserDailySteps } from "@/types";
import { getUserSteps } from "@/lib/data";
import { format } from 'date-fns';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea } from "./ui/scroll-area";


interface UserStepsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  challengeId: string;
  user: LeaderboardEntry;
}

export function UserStepsDialog({ open, onOpenChange, challengeId, user }: UserStepsDialogProps) {
  const [data, setData] = useState<UserDailySteps[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open && user) {
      const fetchSteps = async () => {
        setIsLoading(true);
        setError(null);
        setData([]);
        const { steps, error } = await getUserSteps(challengeId, user.user_id);
        if (error) {
          setError(error);
        } else if (steps) {
          const sortedSteps = steps.steps_json.sort((a, b) => new Date(b.dateTime).getTime() - new Date(a.dateTime).getTime());
          setData(sortedSteps);
        }
        setIsLoading(false);
      };
      fetchSteps();
    }
  }, [open, challengeId, user]);
  

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Daily Steps for {user.username}</DialogTitle>
          <DialogDescription>
            A day-by-day log of steps taken in this challenge.
          </DialogDescription>
        </DialogHeader>
        <div className="mt-4">
          {isLoading ? (
            <div className="space-y-2">
                <Skeleton className="h-8 w-full" />
                <Skeleton className="h-8 w-full" />
                <Skeleton className="h-8 w-full" />
                <Skeleton className="h-8 w-full" />
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-destructive/50 bg-destructive/5 p-8 text-center text-destructive">
                <AlertTriangle className="h-10 w-10" />
                <h2 className="mt-4 text-lg font-bold">Could not load steps</h2>
                <p className="mt-1 text-sm">{error}</p>
            </div>
          ) : data && data.length > 0 ? (
            <ScrollArea className="h-[350px]">
              <Table>
                <TableHeader className="sticky top-0 bg-background">
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead className="text-right">Steps</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.map((entry) => (
                    <TableRow key={entry.dateTime}>
                      <TableCell className="font-medium">{format(new Date(entry.dateTime), 'PPP')}</TableCell>
                      <TableCell className="text-right font-mono">{parseInt(entry.value, 10).toLocaleString()}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </ScrollArea>
          ) : (
             <div className="text-center h-[350px] flex items-center justify-center text-muted-foreground font-body">
                No step data has been recorded for this user yet.
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
