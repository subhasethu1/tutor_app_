import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';
import { tutors } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import TutorList from '@/components/tutor-list';
import { Badge } from '@/components/ui/badge';
import { Bot, Search, Sparkles } from 'lucide-react';

export default function Home() {
  const heroImage = PlaceHolderImages.find((p) => p.id === 'hero-image');

  return (
    <>
      <section className="w-full pt-12 md:pt-24 lg:pt-32 border-b">
        <div className="container px-4 md:px-6 space-y-10 xl:space-y-16">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="flex flex-col justify-center space-y-6">
              <Badge
                variant="outline"
                className="w-fit text-primary border-primary/50"
              >
                Personalized Learning, Unlocked
              </Badge>
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                Unlock Your Potential with Expert Tutors
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl">
                TutorConnect makes it easy to find and book sessions with
                qualified educators tailored to your learning style.
              </p>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Button asChild size="lg">
                  <Link href="#find-tutor">Find Your Tutor</Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/chatbot">Try AI Tutor</Link>
                </Button>
              </div>
            </div>
            {heroImage && (
              <div className="relative">
                <Image
                  src={heroImage.imageUrl}
                  alt={heroImage.description}
                  width={600}
                  height={600}
                  className="mx-auto aspect-square overflow-hidden rounded-xl object-cover"
                  data-ai-hint={heroImage.imageHint}
                  priority
                />
                <div className="absolute -bottom-8 -right-8 w-48 p-4 bg-card rounded-lg shadow-lg border">
                    <p className="font-bold text-sm">"Finally understood calculus!"</p>
                    <p className="text-xs text-muted-foreground mt-1">- Alex J.</p>
                    <div className="flex mt-2">
                        {Array.from({ length: 5 }).map((_, i) => (
                            <svg key={i} className="w-4 h-4 text-accent fill-accent" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                        ))}
                    </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
            <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">Why Choose TutorConnect?</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                We offer powerful tools for both students and tutors to make learning effective and engaging.
                </p>
            </div>
          </div>
          <div className="mx-auto grid items-start gap-8 sm:max-w-4xl sm:grid-cols-2 md:gap-12 lg:max-w-5xl lg:grid-cols-3">
              <div className="grid gap-2 text-center">
                <div className="flex justify-center items-center">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                        <Search className="w-8 h-8 text-primary" />
                    </div>
                </div>
                <h3 className="text-xl font-bold font-headline">Find Tutors</h3>
                <p className="text-muted-foreground">Easily search and filter from a wide range of qualified tutors to find your perfect match.</p>
              </div>
              <div className="grid gap-2 text-center">
                <div className="flex justify-center items-center">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                        <Bot className="w-8 h-8 text-primary" />
                    </div>
                </div>
                <h3 className="text-xl font-bold font-headline">AI-Powered Tools</h3>
                <p className="text-muted-foreground">Leverage our AI Subject Tutor for instant help and generate session summaries automatically.</p>
              </div>
              <div className="grid gap-2 text-center">
                <div className="flex justify-center items-center">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                        <Sparkles className="w-8 h-8 text-primary" />
                    </div>
                </div>
                <h3 className="text-xl font-bold font-headline">Seamless Experience</h3>
                <p className="text-muted-foreground">From booking sessions to getting help, our platform is designed to be intuitive and user-friendly.</p>
              </div>
          </div>
        </div>
      </section>

      <section id="find-tutor" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
                Discover Your Perfect Tutor
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Search by subject and availability to find the best match for your academic goals.
              </p>
            </div>
          </div>
          <div className="mx-auto max-w-5xl pt-12">
            <TutorList tutors={tutors} />
          </div>
        </div>
      </section>
    </>
  );
}
