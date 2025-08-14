"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { joinChallenge } from "@/lib/data";
import { useToast } from "@/hooks/use-toast";
import { Check, Loader2 } from "lucide-react";

export function JoinChallengeButton({ challengeId }: { challengeId: string }) {
  const [isLoading, setIsLoading] = useState(false);
  const [isJoined, setIsJoined] = useState(false);
  const { toast } = useToast();

  const handleClick = async () => {
    setIsLoading(true);
    try {
      const result = await joinChallenge(challengeId);
      if (result.success) {
        toast({
          title: "Success!",
          description: result.message,
        });
        setIsJoined(true);
      } else {
        toast({
          title: "Error",
          description: "Could not join the challenge.",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (isJoined) {
    return (
      <Button disabled>
        <Check className="mr-2 h-4 w-4" />
        Joined
      </Button>
    );
  }

  return (
    <Button onClick={handleClick} disabled={isLoading}>
      {isLoading ? (
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      ) : null}
      Join Challenge
    </Button>
  );
}
