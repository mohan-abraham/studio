
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from 'next/navigation';
import { useState } from "react";

const formSchema = z.object({
  location: z.string().min(2, {
    message: "Location must be at least 2 characters.",
  }),
  gpnId: z.string().min(1, {
    message: "GPN ID cannot be empty.",
  }),
});

interface JoinChallengeDialogProps {
  challengeId: string;
  children: React.ReactNode;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: () => void;
}

export function JoinChallengeDialog({ challengeId, children, open, onOpenChange, onSuccess }: JoinChallengeDialogProps) {
  const { toast } = useToast();
  const router = useRouter();
  const [isConnecting, setIsConnecting] = useState(false);


  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      location: "",
      gpnId: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsConnecting(true);
    try {
      // Construct the redirect URL for the Fitbit login
      const params = new URLSearchParams({
        location: values.location,
        gpn_id: values.gpnId,
        challenge_id: challengeId,
      });
      
      const fitbitLoginUrl = `http://localhost:8000/api/v1/fitbit/login?${params.toString()}`;
      
      // Redirect the user to the Fitbit login page
      window.location.href = fitbitLoginUrl;

      // The page will redirect, so we don't need to call onSuccess here
      // or reset the loading state immediately. If the redirect fails,
      // the user will stay on the page and can try again.

    } catch (error) {
      setIsConnecting(false);
      toast({
        title: "Error",
        description: (error as Error).message || 'Could not initiate connection with Fitbit.',
        variant: "destructive",
      });
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Connect with Fitbit</DialogTitle>
          <DialogDescription>
            Enter your details below to join the challenge and sync your steps with Fitbit.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 py-4">
            <FormField
              control={form.control}
              name="location"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Location</FormLabel>
                   <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a location" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Chennai">Chennai</SelectItem>
                      <SelectItem value="Trivandrum">Trivandrum</SelectItem>
                      <SelectItem value="Coachin">Coachin</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="gpnId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>GPN ID</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter your GPN ID" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={isConnecting}>
              {isConnecting ? 'Connecting...' : 'Connect and Join'}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
