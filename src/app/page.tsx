import { ChallengeList } from '@/components/challenge-list';
import { getChallenges } from '@/lib/data';
import { Trophy, AlertTriangle } from 'lucide-react';

export default async function Home() {
  const { active, past, error } = await getChallenges();

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto p-4 py-8 md:p-8">
        <header className="mb-8 text-center">
          <div className="inline-flex items-center gap-4">
            <Trophy className="h-12 w-12 text-primary" />
            <h1 className="font-headline text-4xl font-bold tracking-tight text-primary md:text-5xl">
              Stride Leaderboard
            </h1>
          </div>
          <p className="mt-4 max-w-2xl mx-auto font-body text-lg text-foreground/80">
            Join an active challenge, track your progress, and climb the ranks to victory!
          </p>
        </header>
        {error ? (
          <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-destructive/50 bg-destructive/5 p-12 text-center text-destructive">
            <AlertTriangle className="h-12 w-12" />
            <h2 className="mt-4 text-xl font-bold">Could not connect to server</h2>
            <p className="mt-2 max-w-md text-sm">
              There was an error fetching the challenges. Please make sure the backend server is running and accessible.
            </p>
          </div>
        ) : (
          <ChallengeList activeChallenges={active} pastChallenges={past} />
        )}
      </main>
    </div>
  );
}
