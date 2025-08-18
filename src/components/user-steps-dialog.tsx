
"use client";

import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Skeleton } from "./ui/skeleton";
import { AlertTriangle } from "lucide-react";
import type { LeaderboardEntry, UserStepsResponse } from "@/types";
import { getUserSteps } from "@/lib/data";
import { format } from 'date-fns';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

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
          // Sort the data chronologically
          const sortedSteps = steps?.steps_json.sort((a, b) => new Date(a.dateTime).getTime() - new Date(b.dateTime).getTime());
          if (steps) {
            setData({ ...steps, steps_json: sortedSteps || [] });
          }
        }
        setIsLoading(false);
      };
      fetchSteps();
    }
  }, [open, challengeId, user]);
  
  const chartData = data?.steps_json.map(d => ({
    date: format(new Date(d.dateTime), 'MMM d'),
    steps: parseInt(d.value, 10),
    fullDate: format(new Date(d.dateTime), 'PPP'),
  }));

  const chartConfig = {
    steps: {
      label: "Steps",
      color: "hsl(var(--primary))",
    },
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>Daily Steps for {user.username}</DialogTitle>
          <DialogDescription>
            A day-by-day visualization of steps taken in this challenge.
          </DialogDescription>
        </DialogHeader>
        <div className="mt-4">
          {isLoading ? (
            <div className="space-y-2">
                <Skeleton className="h-[300px] w-full" />
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-destructive/50 bg-destructive/5 p-8 text-center text-destructive">
                <AlertTriangle className="h-10 w-10" />
                <h2 className="mt-4 text-lg font-bold">Could not load steps</h2>
                <p className="mt-1 text-sm">{error}</p>
            </div>
          ) : chartData && chartData.length > 0 ? (
            <ChartContainer config={chartConfig} className="h-[350px] w-full">
              <BarChart data={chartData} margin={{ top: 20, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid vertical={false} />
                <XAxis 
                  dataKey="date" 
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  fontSize={12}
                />
                <YAxis 
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  fontSize={12}
                  tickFormatter={(value) => value > 999 ? `${(value/1000).toFixed(1)}k` : value}
                />
                 <ChartTooltip
                    cursor={false}
                    content={
                      <ChartTooltipContent
                        formatter={(value, name, props) => (
                           <div className="flex flex-col gap-0.5">
                            <span className="font-bold text-base">{props.payload.fullDate}</span>
                            <span className="text-sm">{`${Number(value).toLocaleString()} steps`}</span>
                           </div>
                        )}
                        labelClassName="text-sm"
                        indicator="dot"
                      />
                    }
                  />
                <Bar dataKey="steps" fill="var(--color-steps)" radius={4} />
              </BarChart>
            </ChartContainer>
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
