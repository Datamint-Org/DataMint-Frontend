"use client";

import { useMemo, useState } from "react";
import { Review, ReviewSortOption } from "@/lib/types";
import { sortReviews } from "@/lib/reviews";
import { pluralize } from "@/lib/format";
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
      <div className="flex items-center justify-between">
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          {pluralize(reviews.length, "review")}
        </p>
        <ReviewSortControl selected={sortBy} onSelect={setSortBy} />
      </div>
      {sorted.map((review) => (
        <ReviewCard key={review.id} review={review} />
      ))}
    </div>
  );
}
