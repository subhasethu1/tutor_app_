import type { Tutor } from '@/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Star, BookOpen, Clock, Wallet } from 'lucide-react';

type TutorCardProps = {
  tutor: Tutor;
};

export default function TutorCard({ tutor }: TutorCardProps) {
  const profilePic = PlaceHolderImages.find((p) => p.id === tutor.profilePicUrlId);

  return (
    <Card className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <CardHeader className="p-0">
        {profilePic && (
          <div className="aspect-w-4 aspect-h-3">
            <Image
              src={profilePic.imageUrl}
              alt={`Profile picture of ${tutor.name}`}
              width={400}
              height={300}
              className="object-cover w-full"
              data-ai-hint={profilePic.imageHint}
            />
          </div>
        )}
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <div className="flex items-start gap-4">
          <div>
            <CardTitle className="text-xl font-headline mb-1">{tutor.name}</CardTitle>
            <p className="text-sm text-muted-foreground">{tutor.headline}</p>
            <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-accent fill-accent" />
                    <span>{tutor.rating.toFixed(1)} ({tutor.reviewsCount} reviews)</span>
                </div>
                <div className="flex items-center gap-1">
                    <Wallet className="w-4 h-4" />
                    <span>${tutor.hourlyRate}/hr</span>
                </div>
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button asChild className="w-full">
          <Link href={`/tutors/${tutor.id}`}>View Profile</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
