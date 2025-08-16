import { ChallengeList } from '@/components/challenge-list';
import { getChallenges } from '@/lib/data';
import { Trophy } from 'lucide-react';

export default async function Home() {
  const { active, past } = await getChallenges();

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
        <ChallengeList activeChallenges={active} pastChallenges={past} />
      </main>
    </div>
  );
}
