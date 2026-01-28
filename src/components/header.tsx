import Link from 'next/link';
import { BookOpen, Sparkles } from 'lucide-react';
import { Button } from './ui/button';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card shadow-sm">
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
        </nav>
        <div className="flex w-full items-center justify-end gap-4 md:ml-auto md:gap-2 lg:gap-4">
           <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
                <Link href="/#find-tutor">Get Started</Link>
            </Button>
        </div>
      </div>
    </header>
  );
}
