import type { Review } from '@/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star } from 'lucide-react';

type ReviewCardProps = {
  review: Review;
};

export default function ReviewCard({ review }: ReviewCardProps) {
  const initials = review.studentName
    .split(' ')
    .map((n) => n[0])
    .join('');

  return (
    <div className="flex items-start space-x-4">
      <Avatar>
        <AvatarImage src={review.avatarUrl} alt={review.studentName} />
        <AvatarFallback>{initials}</AvatarFallback>
      </Avatar>
      <div className="flex-1 space-y-1">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-semibold">{review.studentName}</p>
            <p className="text-xs text-muted-foreground">{new Date(review.date).toLocaleDateString()}</p>
          </div>
          <div className="flex items-center">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < review.rating ? 'text-accent fill-accent' : 'text-muted-foreground/30'
                }`}
              />
            ))}
          </div>
        </div>
        <p className="text-sm text-muted-foreground">{review.comment}</p>
      </div>
    </div>
  );
}
