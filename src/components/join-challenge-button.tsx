
"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { JoinChallengeDialog } from "./join-challenge-dialog";
import { Check, Loader2 } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { checkUserJoinedChallenge } from "@/lib/data";

export function JoinChallengeButton({ challengeId }: { challengeId: string }) {
  const [isJoined, setIsJoined] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const searchParams = useSearchParams();

  useEffect(() => {
    // This is the primary indicator that a user has just successfully joined via redirect.
    const justJoinedChallengeId = searchParams.get('challenge_id');
    if (justJoinedChallengeId === challengeId) {
      setIsJoined(true);
      setIsLoading(false);
      return;
    }

    const verifyChallengeStatus = async () => {
        setIsLoading(true);
        const { isJoined, error } = await checkUserJoinedChallenge(challengeId);
        if (isJoined) {
            setIsJoined(true);
        } else {
            setIsJoined(false);
        }
        setIsLoading(false);
    };

    verifyChallengeStatus();

  }, [challengeId, searchParams]);

  if (isLoading) {
    return (
        <Button disabled>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Checking...
        </Button>
      );
  }

  if (isJoined) {
    return (
      <Button disabled>
        <Check className="mr-2 h-4 w-4" />
        Joined
      </Button>
    );
  }

  return (
    <JoinChallengeDialog 
      challengeId={challengeId}
      open={isDialogOpen}
      onOpenChange={setIsDialogOpen}
    >
      <Button onClick={() => setIsDialogOpen(true)}>
        Join Challenge
      </Button>
    </JoinChallengeDialog>
  );
}
