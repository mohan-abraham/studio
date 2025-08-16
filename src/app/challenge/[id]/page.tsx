import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getChallengeAndLeaderboard } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { CountdownTimer } from '@/components/countdown-timer';
import { LeaderboardTable } from '@/components/leaderboard-table';
import { JoinChallengeButton } from '@/components/join-challenge-button';

export default async function ChallengePage({ params }: { params: { id: string } }) {
  const data = await getChallengeAndLeaderboard(params.id);

  if (!data) {
    notFound();
  }

  const { challenge, leaderboard } = data;
  const isActive = new Date(challenge.end_date) > new Date();

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto p-4 py-8 md:p-8">
        <header className="mb-8">
          <Button asChild variant="outline" className="mb-6">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              All Challenges
            </Link>
          </Button>
          <div className="text-center">
            <h1 className="font-headline text-4xl font-bold tracking-tight text-primary">
              {challenge.name}
            </h1>
            <p className="mt-2 font-body text-lg text-foreground/80 max-w-2xl mx-auto">
              {challenge.description}
            </p>
            <div className="mt-4 flex items-center justify-center gap-4">
              {isActive && (
                <>
                  <div className="inline-flex items-center rounded-full bg-accent/10 px-4 py-2 text-accent">
                    <CountdownTimer endDate={challenge.end_date} />
                  </div>
                  <JoinChallengeButton challengeId={challenge.id} />
                </>
              )}
            </div>
          </div>
        </header>

        <div className="animate-in fade-in-50">
          <LeaderboardTable leaderboard={leaderboard.entries} />
        </div>
      </main>
    </div>
  );
}
