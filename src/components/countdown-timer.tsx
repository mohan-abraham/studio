"use client";

import { useEffect, useState } from 'react';
import { intervalToDuration, isPast } from 'date-fns';
import { Timer } from 'lucide-react';

interface CountdownTimerProps {
  endDate: string;
}

export function CountdownTimer({ endDate }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState('...');
  const targetDate = new Date(endDate);

  useEffect(() => {
    const calculateTimeLeft = () => {
      if (isPast(targetDate)) {
        setTimeLeft('Time up!');
        return null;
      }
      
      const duration = intervalToDuration({ start: new Date(), end: targetDate });
      
      const parts = [];
      if (duration.days) parts.push(`${duration.days}d`);
      if (duration.hours) parts.push(`${duration.hours}h`);
      if (duration.minutes) parts.push(`${duration.minutes}m`);
      if (parts.length < 3) parts.push(`${duration.seconds}s`);

      setTimeLeft(parts.join(' '));
      return true;
    };

    if (calculateTimeLeft()) {
      const timer = setInterval(() => {
        if (!calculateTimeLeft()) {
          clearInterval(timer);
        }
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [endDate]);

  return (
    <div className="flex items-center gap-2 text-sm font-semibold text-accent font-body">
      <Timer className="h-4 w-4" />
      <span>{timeLeft}</span>
    </div>
  );
}
