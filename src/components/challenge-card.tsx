import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ChevronRight } from 'lucide-react';
import type { Challenge } from '@/types';
import { CountdownTimer } from './countdown-timer';
import { Badge } from './ui/badge';

export function ChallengeCard({ challenge }: { challenge: Challenge }) {
  const isActive = new Date(challenge.end_date) > new Date();

  return (
    <Link href={`/challenge/${challenge.id}`} className="group block h-full">
      <Card className="flex h-full flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
        <CardHeader>
          <CardTitle className="font-headline group-hover:text-primary transition-colors">
            {challenge.name}
          </CardTitle>
          <CardDescription className="font-body pt-1">{challenge.description}</CardDescription>
        </CardHeader>
        <CardContent className="flex-grow"></CardContent>
        <CardFooter className="flex justify-between items-center bg-card p-4 border-t">
          {isActive ? (
            <CountdownTimer endDate={challenge.end_date} />
          ) : (
            <Badge variant="outline">Challenge Ended</Badge>
          )}
          <div className="flex items-center text-primary font-bold font-body text-sm transition-transform group-hover:translate-x-1">
            View
            <ChevronRight className="h-5 w-5" />
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
