
'use client';

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { HelpCircle, Info } from 'lucide-react';

export function HelpPopover() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="icon" className="rounded-full">
          <HelpCircle className="h-5 w-5" />
          <span className="sr-only">Open help</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80" align="end">
        <div className="space-y-4">
            <div className="flex items-center gap-3">
                <Info className="h-6 w-6 text-primary" />
                <h3 className="text-lg font-bold font-headline">How to Join & Sync</h3>
            </div>
            <div className="space-y-3 text-sm font-body text-foreground/90">
                <p>
                    <strong>1. Install Fitbit:</strong> Make sure you have the Fitbit app installed and set up on your phone.
                </p>
                <p>
                    <strong>2. Connect Your Account:</strong> When you click 'Join Challenge', you'll be asked to log in to your Fitbit account and approve access for our app to read your activity data.
                </p>
                <p>
                    <strong>3. Keep Your Fitbit Synced:</strong> Remember to sync your Fitbit device with the Fitbit app on your phone regularly. This ensures we get your latest steps!
                </p>
                <p className="text-xs text-muted-foreground p-3 bg-muted/50 rounded-md">
                    <strong>Note on Data Accuracy:</strong> We fetch your steps from Fitbit periodically. If your steps on the leaderboard don't match your Fitbit app exactly, don't worry! They will catch up soon as our background jobs update the data.
                </p>
            </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
