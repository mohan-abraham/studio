
"use client";

import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea } from "./ui/scroll-area";
import { Skeleton } from "./ui/skeleton";
import { AlertTriangle, CalendarDays, Footprints } from "lucide-react";
import type { LeaderboardEntry, UserStepsResponse } from "@/types";
import { getUserSteps } from "@/lib/data";
import { format } from 'date-fns';

interface UserStepsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  challengeId: string;
  user: LeaderboardEntry;
}

export function UserStepsDialog({ open, onOpenChange, challengeId, user }: UserStepsDialogProps) {
  const [data, setData] = useState<UserStepsResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open && user) {
      const fetchSteps = async () => {
        setIsLoading(true);
        setError(null);
        const { steps, error } = await getUserSteps(challengeId, user.user_id);
        if (error) {
          setError(error);
        } else {
          setData(steps);
        }
        setIsLoading(false);
      };
      fetchSteps();
    }
  }, [open, challengeId, user]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Daily Steps for {user.username}</DialogTitle>
          <DialogDescription>
            A day-by-day breakdown of the steps taken in this challenge.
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
          ) : data && data.steps_json.length > 0 ? (
            <ScrollArea className="h-72 w-full rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>
                        <div className="flex items-center gap-2">
                            <CalendarDays className="h-4 w-4" />
                            Date
                        </div>
                    </TableHead>
                    <TableHead className="text-right">
                         <div className="flex items-center justify-end gap-2">
                            <Footprints className="h-4 w-4" />
                            Steps
                        </div>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.steps_json.map((day) => (
                    <TableRow key={day.dateTime}>
                      <TableCell className="font-medium">{format(new Date(day.dateTime), 'PPP')}</TableCell>
                      <TableCell className="text-right font-mono">
                        {parseInt(day.value, 10).toLocaleString()}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </ScrollArea>
          ) : (
             <div className="text-center py-16 text-muted-foreground font-body">
                No step data has been recorded for this user yet.
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
