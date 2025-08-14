'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { createChallenge } from '@/lib/actions';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

const formSchema = z.object({
  name: z.string().min(2, {
    message: 'Challenge name must be at least 2 characters.',
  }),
  duration: z.coerce.number().positive({
    message: 'Duration must be a positive number of days.',
  }),
});

export default function AdminPage() {
  const { toast } = useToast();
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      duration: 30,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      await createChallenge(values.name, values.duration);
      toast({
        title: 'Success!',
        description: `Challenge "${values.name}" has been created.`,
      });
      router.push('/');
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Could not create the challenge.',
        variant: 'destructive',
      });
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto p-4 py-8 md:p-8">
        <header className="mb-8">
            <Button asChild variant="outline" className="mb-6">
                <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Challenges
                </Link>
            </Button>
            <h1 className="font-headline text-4xl font-bold tracking-tight text-primary">
                Create New Challenge
            </h1>
        </header>

        <Card className="max-w-2xl mx-auto">
            <CardHeader>
                <CardTitle className="font-headline">Challenge Details</CardTitle>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                        <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Challenge Name</FormLabel>
                            <FormControl>
                                <Input placeholder="e.g., City Sprint Challenge" {...field} />
                            </FormControl>
                            <FormDescription>
                                This is the public name of your challenge.
                            </FormDescription>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                        <FormField
                        control={form.control}
                        name="duration"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Duration (in days)</FormLabel>
                            <FormControl>
                                <Input type="number" placeholder="e.g., 30" {...field} />
                            </FormControl>
                            <FormDescription>
                                How many days will the challenge last?
                            </FormDescription>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                        <Button type="submit" disabled={form.formState.isSubmitting}>
                        {form.formState.isSubmitting ? 'Creating...' : 'Create Challenge'}
                        </Button>
                    </form>
                </Form>
            </CardContent>
        </Card>
      </main>
    </div>
  );
}
