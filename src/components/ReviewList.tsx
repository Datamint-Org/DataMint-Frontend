import { Review } from "@/lib/types";
import ReviewCard from "./ReviewCard";
import EmptyState from "./EmptyState";

export default function ReviewList({ reviews }: { reviews: Review[] }) {
  if (reviews.length === 0) {
    return <EmptyState message="No reviews yet. Be the first to share your experience." />;
  }

  return (
    <div className="flex flex-col gap-4">
      {reviews.map((review) => (
        <ReviewCard key={review.id} review={review} />
      ))}
    </div>
  );
}
