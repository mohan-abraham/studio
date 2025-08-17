
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { JoinChallengeDialog } from "./join-challenge-dialog";
import { Check, Loader2 } from "lucide-react";

export function JoinChallengeButton({ challengeId }: { challengeId: string }) {
  const [isJoined, setIsJoined] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  // In a real app, we'd check if the user has already joined this challenge.
  // For now, we'll just use local state after a successful "join".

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
