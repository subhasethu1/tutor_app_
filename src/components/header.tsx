'use client';

import Link from 'next/link';
import { Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { useUser } from '@/firebase';
import UserNav from './user-nav';
import { Skeleton } from './ui/skeleton';
import { useState, useEffect } from 'react';

export default function Header() {
  const { user, isUserLoading } = useUser();
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center px-4 md:px-6">
        <Link
          href="/"
          className="mr-6 flex items-center space-x-2"
          aria-label="TutorConnect Home"
        >
          <Sparkles className="h-6 w-6 text-primary" />
          <span className="font-bold text-lg font-headline">TutorConnect</span>
        </Link>
        <nav className="hidden flex-col gap-6 text-lg font-medium md:flex md:flex-row md:items-center md:gap-5 md:text-sm lg:gap-6">
          <Link
            href="/#find-tutor"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            Find a Tutor
          </Link>
          <Link
            href="/summarize-session"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            Summarize Session
          </Link>
          <Link
            href="/chatbot"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            AI Tutor
          </Link>
        </nav>
        <div className="flex w-full items-center justify-end gap-4 md:ml-auto md:gap-2 lg:gap-4">
          {(!hasMounted || isUserLoading) ? (
            <Skeleton className="h-8 w-20" />
          ) : user ? (
            <UserNav user={user} />
          ) : (
            <div className="flex items-center gap-2">
              <Button asChild variant="ghost">
                <Link href="/login">Log In</Link>
              </Button>
              <Button asChild>
                <Link href="/signup">Sign Up</Link>
              </Button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
