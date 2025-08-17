
'use client';

import { useState, useEffect } from 'react';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { User as UserIcon, MapPin, Fingerprint, AlertCircle } from 'lucide-react';
import { getUserProfile } from '@/lib/data';
import type { User } from '@/types';
import { Skeleton } from './ui/skeleton';

export function UserProfile() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorStatus, setErrorStatus] = useState<number | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      setIsLoading(true);
      setErrorStatus(null);
      const { user, error, status } = await getUserProfile();
      if (user) {
        setUser(user);
      } else {
        console.warn('Failed to fetch user profile:', error);
        setErrorStatus(status);
      }
      setIsLoading(false);
    };

    fetchUser();
  }, []);

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex items-center space-x-4 p-4">
          <Skeleton className="h-12 w-12 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-[150px]" />
            <Skeleton className="h-4 w-[100px]" />
          </div>
        </div>
      );
    }
    
    if (errorStatus === 403 || !user) {
        return (
            <div className="p-4 flex flex-col items-center text-center">
                <AlertCircle className="h-10 w-10 text-muted-foreground mb-3" />
                <p className="font-semibold">Not Connected</p>
                <p className="text-sm text-muted-foreground mt-1">
                    Join a challenge to connect your Fitbit account and see your profile here.
                </p>
            </div>
        );
    }

    if (user) {
      return (
        <div className="p-4 space-y-4">
            <div className="flex items-center gap-4">
                 <Avatar className="h-16 w-16">
                    <AvatarImage src={user.avatar} alt={user.name} data-ai-hint="person face" />
                    <AvatarFallback>{user.name.substring(0, 2).toUpperCase()}</AvatarFallback>
                </Avatar>
                <div>
                    <h3 className="text-lg font-bold font-headline">{user.name}</h3>
                    <p className="text-sm text-muted-foreground">{user.email}</p>
                </div>
            </div>
            <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-foreground/80">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span>{user.location}</span>
                </div>
                <div className="flex items-center gap-2 text-foreground/80">
                    <Fingerprint className="h-4 w-4 text-primary" />
                    <span>GPN: {user.gpn_id}</span>
                </div>
            </div>
        </div>
      );
    }

    return null;
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="icon" className="rounded-full">
          <UserIcon className="h-5 w-5" />
          <span className="sr-only">Open user profile</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80" align="end">
        {renderContent()}
      </PopoverContent>
    </Popover>
  );
}
