import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';
import { tutors } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import TutorList from '@/components/tutor-list';

export default function Home() {
  const heroImage = PlaceHolderImages.find((p) => p.id === 'hero-image');

  return (
    <>
      <section className="w-full bg-card">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-16 items-center min-h-[calc(100vh-4rem)] lg:min-h-[600px]">
            <div className="flex flex-col justify-center space-y-4">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                Unlock Your Potential with Expert Tutors
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl">
                TutorConnect makes it easy to find and book sessions with
                qualified educators tailored to your learning style.
              </p>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                  <Link href="#find-tutor">Find Your Tutor</Link>
                </Button>
              </div>
            </div>
            {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                width={600}
                height={600}
                className="mx-auto aspect-square overflow-hidden rounded-xl object-cover"
                data-ai-hint={heroImage.imageHint}
                priority
              />
            )}
          </div>
        </div>
      </section>
      <section id="find-tutor" className="w-full py-12 md:py-24 lg:py-32">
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
