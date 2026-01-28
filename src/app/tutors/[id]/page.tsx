import { notFound } from 'next/navigation';
import Image from 'next/image';
import { tutors } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Separator } from '@/components/ui/separator';
import { Star, GraduationCap, BookOpen } from 'lucide-react';
import ReviewCard from '@/components/review-card';
import BookingForm from '@/components/booking-form';

export default function TutorProfilePage({ params }: { params: { id: string } }) {
  const tutor = tutors.find((t) => t.id === params.id);

  if (!tutor) {
    notFound();
  }

  const profilePic = PlaceHolderImages.find((p) => p.id === tutor.profilePicUrlId);
  const galleryImages = tutor.galleryUrlIds.map(id => PlaceHolderImages.find(p => p.id === id)).filter(Boolean);

  return (
    <div className="container mx-auto max-w-6xl px-4 py-8 md:py-12 lg:py-16">
      <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
        {/* Main Content Column */}
        <div className="md:col-span-2 space-y-8">
          {/* Tutor Header */}
          <Card>
            <CardContent className="p-6 flex flex-col sm:flex-row items-start gap-6">
              {profilePic && (
                <Image
                  src={profilePic.imageUrl}
                  alt={`Profile picture of ${tutor.name}`}
                  width={128}
                  height={128}
                  className="rounded-full border-4 border-primary/20 object-cover"
                  data-ai-hint={profilePic.imageHint}
                />
              )}
              <div className="flex-1">
                <h1 className="text-3xl font-bold font-headline">{tutor.name}</h1>
                <p className="text-muted-foreground mt-1">{tutor.headline}</p>
                <div className="flex items-center gap-2 mt-2">
                  <Star className="w-5 h-5 text-accent fill-accent" />
                  <span className="font-bold">{tutor.rating.toFixed(1)}</span>
                  <span className="text-sm text-muted-foreground">({tutor.reviewsCount} reviews)</span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {tutor.subjects.map((subject) => (
                    <Badge key={subject} variant="secondary">{subject}</Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* About Me */}
          <Card>
            <CardHeader><CardTitle>About Me</CardTitle></CardHeader>
            <CardContent><p className="text-muted-foreground leading-relaxed">{tutor.bio}</p></CardContent>
          </Card>

          {/* Qualifications & Gallery */}
          <div className="grid lg:grid-cols-2 gap-8">
            <Card>
              <CardHeader><CardTitle className="flex items-center gap-2"><GraduationCap className="w-5 h-5" /> Qualifications</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                {tutor.qualifications.map((q, index) => (
                  <div key={index}>
                    <p className="font-semibold">{q.degree}</p>
                    <p className="text-sm text-muted-foreground">{q.institution}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            {galleryImages.length > 0 && (
              <Card className="lg:row-span-2">
                <CardHeader><CardTitle>Gallery</CardTitle></CardHeader>
                <CardContent>
                  <Carousel>
                    <CarouselContent>
                      {galleryImages.map((img, index) => img && (
                        <CarouselItem key={index}>
                          <Image
                            src={img.imageUrl}
                            alt={img.description}
                            width={800}
                            height={600}
                            className="rounded-lg object-cover aspect-[4/3]"
                            data-ai-hint={img.imageHint}
                          />
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                    <CarouselPrevious />
                    <CarouselNext />
                  </Carousel>
                </CardContent>
              </Card>
            )}
          </div>
          
          {/* Reviews */}
          <Card>
            <CardHeader><CardTitle>Student Reviews</CardTitle></CardHeader>
            <CardContent className="space-y-6">
              {tutor.reviews.length > 0 ? (
                tutor.reviews.map((review, index) => (
                  <>
                    <ReviewCard key={review.id} review={review} />
                    {index < tutor.reviews.length - 1 && <Separator />}
                  </>
                ))
              ) : (
                <p className="text-muted-foreground text-center py-4">No reviews yet.</p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar Column */}
        <div className="md:col-span-1">
          <div className="sticky top-24 space-y-8">
            <BookingForm tutor={tutor} />
          </div>
        </div>
      </div>
    </div>
  );
}
