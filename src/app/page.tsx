
import { ChallengeList } from '@/components/challenge-list';
import { getChallenges } from '@/lib/data';
import { Trophy, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default async function Home() {
  const { active, error } = await getChallenges({ status: 'active' });

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto p-4 py-8 md:p-8">
        <header className="mb-8 flex justify-between items-center">
            <div className="flex items-center gap-4">
              <Trophy className="h-12 w-12 text-primary" />
              <h1 className="font-headline text-4xl font-bold tracking-tight text-primary md:text-5xl">
                Stride Leaderboard
              </h1>
            </div>
            <Button asChild>
              <Link href="/admin">Create Challenge</Link>
            </Button>
        </header>

        <div className="text-center mb-8">
          <p className="mt-4 max-w-2xl mx-auto font-body text-lg text-foreground/80">
            Join an active challenge, track your progress, and climb the ranks to victory!
          </p>
        </div>
        
        {error ? (
          <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-destructive/50 bg-destructive/5 p-12 text-center text-destructive">
            <AlertTriangle className="h-12 w-12" />
            <h2 className="mt-4 text-xl font-bold">Could not connect to server</h2>
            <p className="mt-2 max-w-md text-sm">
              There was an error fetching the challenges. Please make sure the backend server is running at http://localhost:8000 and is accessible.
            </p>
          </div>
        ) : (
          <ChallengeList initialActiveChallenges={active} />
        )}
      </main>
    </div>
  );
}
