import { Star } from "lucide-react";

interface RatingStarsProps {
  rating?: number | null;
  reviewCount?: number;
}

/**
 * Renders recipe rating stars strictly when real rating data exists in MongoDB.
 */
export default function RatingStars({ rating, reviewCount }: RatingStarsProps) {
  if (!rating || rating <= 0) {
    return null;
  }

  const rounded = Math.round(rating * 2) / 2;
  const fullStars = Math.floor(rounded);

  return (
    <div
      className="inline-flex items-center gap-1.5 text-sm text-ink"
      aria-label={`Rated ${rating.toFixed(1)} out of 5`}
    >
      <div className="flex items-center gap-0.5 text-mustard">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-4 w-4 ${
              star <= fullStars
                ? "fill-mustard text-mustard"
                : "fill-transparent text-border-warm"
            }`}
          />
        ))}
      </div>
      <span className="font-semibold">{rating.toFixed(1)}</span>
      {typeof reviewCount === "number" && reviewCount > 0 && (
        <span className="text-muted">({reviewCount})</span>
      )}
    </div>
  );
}
