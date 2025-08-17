
"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { JoinChallengeDialog } from "./join-challenge-dialog";
import { Check, Loader2 } from "lucide-react";
import { useSearchParams } from "next/navigation";

export function JoinChallengeButton({ challengeId }: { challengeId: string }) {
  const [isJoined, setIsJoined] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const searchParams = useSearchParams();

  useEffect(() => {
    // Check for query params that indicate a successful return from Fitbit
    const joinedChallengeId = searchParams.get('joined_challenge_id');
    if (joinedChallengeId === challengeId) {
      setIsJoined(true);
    }
  }, [searchParams, challengeId]);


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
      onSuccess={() => {
        // This will be called after successful auth, which now happens via redirect.
        // We'll use a query param to confirm.
        setIsJoined(true);
        setIsDialogOpen(false);
      }}
    >
      <Button onClick={() => setIsDialogOpen(true)}>
        Join Challenge
      </Button>
    </JoinChallengeDialog>
  );
}
