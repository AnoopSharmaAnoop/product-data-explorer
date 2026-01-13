import { ThumbsUp, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { RatingStars } from '@/components/ui/RatingStars';
import type { Review } from '@/types/models';
import { format } from 'date-fns';

interface ProductReviewsProps {
  reviews: Review[];
}

export function ProductReviews({ reviews }: ProductReviewsProps) {
  if (reviews.length === 0) {
    return (
      <div className="rounded-lg border border-border bg-card p-8 text-center">
        <p className="text-muted-foreground">
          No reviews yet. Be the first to review this product!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {reviews.map((review, index) => (
        <article
          key={review.id}
          className="rounded-lg border border-border bg-card p-5 animate-fade-in-up"
          style={{
            animationDelay: `${index * 0.1}s`,
            opacity: 0,
            animationFillMode: 'forwards',
          }}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary">
                <User className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <p className="font-medium text-foreground">{review.author}</p>
                <p className="text-sm text-muted-foreground">
                  {format(new Date(review.createdAt), 'MMM d, yyyy')}
                </p>
              </div>
            </div>
            <RatingStars rating={review.rating} showValue={false} size="sm" />
          </div>

          <p className="mt-4 text-foreground leading-relaxed">{review.text}</p>

          <div className="mt-4 flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              className="h-8 gap-1.5 text-muted-foreground hover:text-foreground"
            >
              <ThumbsUp className="h-3.5 w-3.5" />
              Helpful ({review.helpful})
            </Button>
          </div>
        </article>
      ))}
    </div>
  );
}
