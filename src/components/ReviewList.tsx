"use client";

import { useMemo, useState } from "react";
import { Review, ReviewSortOption } from "@/lib/types";
import { sortReviews } from "@/lib/reviews";
import ReviewCard from "./ReviewCard";
import ReviewSortControl from "./ReviewSortControl";
import EmptyState from "./EmptyState";

export default function ReviewList({ reviews }: { reviews: Review[] }) {
  const [sortBy, setSortBy] = useState<ReviewSortOption>("newest");
  const sorted = useMemo(() => sortReviews(reviews, sortBy), [reviews, sortBy]);

  if (reviews.length === 0) {
    return <EmptyState message="No reviews yet. Be the first to share your experience." />;
  }

  return (
    <div className="flex flex-col gap-4">
      <ReviewSortControl selected={sortBy} onSelect={setSortBy} />
      {sorted.map((review) => (
        <ReviewCard key={review.id} review={review} />
      ))}
    </div>
  );
}
